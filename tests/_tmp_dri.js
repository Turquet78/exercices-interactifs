/* ============================================================================
   BANC NAVIGATEUR — la page est ouverte pour de vrai, et un exercice est fait
   ============================================================================
       node tests/navigateur.js <fichier.html>

   Le banc principal (tests/verifier.js) charge les pages dans jsdom : un DOM
   sans mise en page, sans MathLive, sans un pixel calculé. Il attrape beaucoup,
   mais pas ce qui ne se voit qu'à l'écran. Celui-ci ouvre un vrai Chromium,
   exécute le VRAI MathLive, connecte un élève en cliquant, fait l'exercice
   question par question et regarde ce qui s'affiche.

   Deux précautions valent d'être dites :

   1. AUCUN TEST NE TOUCHE LA VRAIE BASE. La requête vers supabase-js est
      interceptée et remplacée par tests/faux-supabase.js, qui tient les lignes
      en mémoire. Le projet Supabase des élèves n'est jamais contacté, et aucune
      note fantôme ne peut apparaître dans leur progression.

   2. MathLive est servi depuis une copie locale (tests/.cache/), téléchargée à
      la première exécution. Sans elle, l'élément <math-field> ne s'enregistre
      pas et les contrôles de rendu ne veulent rien dire : ils se déclarent alors
      « non applicable » au lieu de passer au vert sans rien vérifier.

   Sortie 0 si tout passe, 1 sinon.
   ========================================================================== */
const fs = require('fs');
const path = require('path');
const PROFILS = require('./profils');
const { mathlive } = require('./mathlive-cache');   /* le cache, et pourquoi il ne se lit qu'entier */

const RACINE = path.resolve(__dirname, '..');

/* Le code de l'élève d'essai, et un code faux de même longueur. Les deux sont
   déduits de la longueur exigée par le fichier contrôlé — elle est passée de 4
   à 6 chiffres, et un banc qui l'aurait gardée en dur aurait continué à passer
   sans jamais éprouver la nouvelle. */
let CODE_CONTROLE = '', CODE_FAUX = '';
/* Le prénom de l'élève d'essai. Il porte un ACCENT et une MAJUSCULE, exprès :
   dans le repli de transition (la liste fermée par la 009), un contrôle entre
   en tapant « CONTROLE » et doit être reconnu, et la création de compte doit
   refuser « controle » — un prénom de contrôle sans accent ne mesurerait
   rien. Il est écrit ici, une fois, et lu par ouvrir() qui le sème et par
   connecter() qui clique SA pastille. */
const PRENOM_CONTROLE = 'Contrôle';
/* Le mot de passe du professeur d'essai : il ne vit que dans ce banc, et le
   double le compare lui-même — comme le ferait Supabase. */
const MDP_PROF = 'mot-de-passe-du-professeur-de-controle';
const MDP_PROF_FAUX = 'ce-n-est-pas-le-bon';

const CIBLE = process.argv[2] || 'premiere-specifique.html';
const P = PROFILS[CIBLE];
if(!P || !P.navigateur){
  console.error('Aucun profil « navigateur » pour « ' + CIBLE + ' ». Voir tests/profils.js.');
  process.exit(2);
}

let echecs = 0, controles = 0, ignores = 0;
function verifier(intitule, condition, detail){
  controles++;
  if(condition){ console.log('   ✓ ' + intitule); }
  else { echecs++; console.log('   ✗ ' + intitule + (detail ? '  → ' + detail : '')); }
}
function ignorer(intitule, raison){
  ignores++;
  console.log('   ○ ' + intitule + '  — non applicable : ' + raison);
}
function titre(t){ console.log('\n' + t); }

/* ---------- Chromium ---------- */
function chercherChromium(){
  if(process.env.CHROMIUM) return process.env.CHROMIUM;
  const base = process.env.PLAYWRIGHT_BROWSERS_PATH || '/opt/pw-browsers';
  try {
    const dossier = fs.readdirSync(base).filter(d => /^chromium-\d+$/.test(d)).sort().pop();
    if(dossier){
      const bin = path.join(base, dossier, 'chrome-linux', 'chrome');
      if(fs.existsSync(bin)) return bin;
    }
  } catch(e){}
  return undefined;                      /* Playwright cherchera son propre navigateur */
}

/* ---------- un serveur HTTP local, pour ce que file:// ne sait pas ----------
   Un service worker ne s'enregistre pas depuis file:// (origine « null ») :
   la section 11 bis sert donc la racine du dépôt en HTTP sur 127.0.0.1, le
   temps de la mesure. FERMER ce serveur coupe le réseau pour de vrai — c'est
   ainsi qu'on mesure « hors connexion », plutôt que par une émulation que le
   service worker, qui vit hors de la page, pourrait ne pas voir. Les
   connexions gardées ouvertes par le navigateur sont détruites avec lui,
   sans quoi « fermer » attendrait qu'elles expirent. */
function servirRacine(){
  const http = require('http');
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
                  '.webmanifest': 'application/manifest+json', '.json': 'application/json',
                  '.png': 'image/png', '.webp': 'image/webp', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml' };
  const prises = new Set();
  const serveur = http.createServer((req, res) => {
    let fichier;
    try{ fichier = path.join(RACINE, path.normalize(decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname))); }
    catch(e){ fichier = ''; }
    if(!fichier.startsWith(RACINE + path.sep) || !fs.existsSync(fichier) || fs.statSync(fichier).isDirectory()){
      res.writeHead(404); res.end(); return;
    }
    res.writeHead(200, { 'Content-Type': types[path.extname(fichier)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(fs.readFileSync(fichier));
  });
  serveur.on('connection', p => { prises.add(p); p.on('close', () => prises.delete(p)); });
  return new Promise(resolve => serveur.listen(0, '127.0.0.1', () => resolve({
    url: 'http://127.0.0.1:' + serveur.address().port,
    fermer: () => new Promise(r => { prises.forEach(p => p.destroy()); serveur.close(() => r()); }),
  })));
}

/* ---------- ouverture d'une page ---------- */
/* UN SEUL NAVIGATEUR POUR TOUT LE BANC (octobre 2026). Chaque ouvrir()
   lançait son propre Chromium — 118 lancements pour la Seconde — et le
   refermait avec s.nav.close(). Le navigateur est désormais lancé une fois,
   à la première demande ; chaque ouverture reçoit un CONTEXTE neuf (cookies,
   stockage, fenêtre : rien n'est partagé d'une section à l'autre), et c'est
   le contexte que s.nav.close() ferme. Le navigateur lui-même se ferme à la
   sortie du processus. */
let navigateurPartage = null;
async function navigateur(chromium){
  if(!navigateurPartage){
    navigateurPartage = await chromium.launch({
      executablePath: chercherChromium(),
      /* bypass : sans lui, Chromium envoie AUSSI 127.0.0.1 au mandataire, qui
         répond 405 — la page servie en HTTP local (section 11 bis) arrivait
         vide, sans une erreur qui le dise. */
      proxy: (process.env.HTTPS_PROXY || process.env.https_proxy)
        ? { server: process.env.HTTPS_PROXY || process.env.https_proxy, bypass: '127.0.0.1,localhost' } : undefined,
    });
    process.on('exit', () => { try { navigateurPartage.close(); } catch(e){} });
  }
  return navigateurPartage;
}
async function ouvrir(chromium, ml, options){
  options = options || {};
  const nav = await navigateur(chromium);
  /* hasTouch : un contexte TACTILE — MathLive y déploie son clavier complet au
     focus (politique « auto »), exactement ce que le pavé compact doit empêcher
     sur les cases qu'on lui confie ; la requête média pointer:coarse, elle,
     reste au navigateur (le banc force le pavé par window.__paveForce). */
  const ctx = await nav.newContext({ ignoreHTTPSErrors: true, viewport: options.viewport || { width: 1280, height: 900 },
                                     hasTouch: options.hasTouch === true });
  /* ce que les sections ferment par s.nav.close() : le contexte, pas le
     navigateur partagé */
  const poignee = { close: () => ctx.close() };
  const page = await ctx.newPage();
  /* la boîte « Il reste des cases vides » (#confirmer-vides) est coupée par
     défaut : bien des contrôles vérifient exprès une copie incomplète. La
     visite de tous les exercices (section 9) la rallume et l'éprouve. */
  /* le décor saisonnier (Noël, du 1er au 25 décembre) est coupé : ses
     animations chargeaient la machine de l'action, et les contrôles qui
     TAPENT au clavier rougissaient en décembre seulement — un banc ne doit
     pas changer de verdict avec le mois (décembre 2026) */
  await page.addInitScript(() => { window.confirmerCasesVides = false; window.indiceSigneActif = false; window.verifierEvaluerActif = false; window.decorSaisonnier = false; });
  const erreurs = [];
  page.on('pageerror', e => erreurs.push(String(e.message)));
  /* Les avertissements que la page ÉCRIT EN CONSOLE sont une promesse faite à
     Turquet (« la panne se lit sans ouvrir l'onglet Réseau ») : on les garde,
     et deux contrôles de la connexion les exigent. */
  const avertissements = [];
  page.on('console', m => { if(m.type() === 'warning') avertissements.push(m.text()); });

  /* les polices distantes ne changent rien à ce qu'on vérifie, et le réseau des
     tests peut ne pas les servir : on coupe court plutôt que d'attendre */
  await page.route('**/fonts.googleapis.com/**', r => r.abort().catch(() => {}));
  await page.route('**/fonts.gstatic.com/**', r => r.abort().catch(() => {}));

  /* supabase-js remplacé par le double : la vraie base n'est jamais contactée */
  const faux = fs.readFileSync(path.join(__dirname, 'faux-supabase.js'), 'utf8');

  /* Le code de l'élève ne vit plus dans la table : il vit dans son compte, et
     c'est le double qui le compare — comme le ferait Supabase. On sème donc les
     deux, et le prénom seul dans la table.
     Le domaine est LU dans le fichier contrôlé plutôt que recopié ici : s'il y
     change, le banc suit. Recopié, il aurait fini par diverger en silence et le
     banc aurait échoué à se connecter sans que rien n'explique pourquoi. */
  const source = fs.readFileSync(path.join(RACINE, CIBLE), 'utf8');
  const domaine = (source.match(/const DOMAINE_COMPTES\s*=\s*'([^']+)'/) || [])[1];
  if(!domaine) throw new Error('DOMAINE_COMPTES introuvable dans ' + CIBLE + ' — le banc ne peut pas connecter d’élève');
  /* Supabase refuse un mot de passe de moins de 6 caractères : la page envoie
     donc le code préfixé. Le préfixe est LU ici, jamais recopié — recopié, il
     aurait fini par diverger et le banc n'aurait plus rien connecté. */
  const prefixe = (source.match(/const PREFIXE_CODE\s*=\s*'([^']*)'/) || [])[1];
  if(prefixe === undefined) throw new Error('PREFIXE_CODE introuvable dans ' + CIBLE);
  /* « cle » et non « id » : l'adresse du compte en est dérivée, et « id » n'a
     pas le même type d'un niveau à l'autre — uuid en Terminale et en Seconde,
     bigint en Première. Le double acceptait n'importe quoi ; la vraie base,
     non. C'est le banc de la base qui couvre ce point (tests/base.js § 5). */
  const eleve = { id: 'eleve-controle', prenom: PRENOM_CONTROLE,
                  cle: 'cle-controle', user_id: 'compte-controle' };
  /* La longueur du code est LUE dans le fichier, jamais recopiée : elle est
     passée de 4 à 6 chiffres, et un banc qui aurait gardé « 1234 » en dur
     n'aurait plus rien connecté — ou pire, aurait continué à passer sans
     éprouver la nouvelle longueur. */
  const nChiffres = parseInt((source.match(/const CHIFFRES_CODE\s*=\s*(\d+)/) || [])[1], 10);
  if(!nChiffres) throw new Error('longueur du code introuvable dans ' + CIBLE);
  CODE_CONTROLE = '123456789'.slice(0, nChiffres);
  CODE_FAUX     = '987654321'.slice(0, nChiffres);
  /* Le compte du professeur, et son inscription dans « professeurs » : la page
     d'aiguillage demande le mot de passe AVANT de montrer les trois niveaux, et
     les trois pages reprennent la session ouverte là-bas. Le courriel est LU
     dans le fichier, jamais recopié — recopié, il aurait fini par diverger. */
  const courrielProf = (source.match(/const COURRIEL_PROF\s*=\s*"([^"]+)"/) || [])[1];
  if(!courrielProf) throw new Error('COURRIEL_PROF introuvable dans ' + CIBLE);
  await page.route('**/supabase-js**', r => r.fulfill({
    contentType: 'application/javascript',
    body: faux
      + '\nwindow.__faux.semer(' + JSON.stringify(P.tableEleves) + ',' + JSON.stringify([eleve]) + ');'
      + '\nwindow.__faux.semerCompte(' + JSON.stringify(eleve.cle + '@' + domaine) + ','
        + JSON.stringify(prefixe + CODE_CONTROLE) + ',' + JSON.stringify(eleve.user_id) + ');'
      + '\nwindow.__faux.semerCompte(' + JSON.stringify(courrielProf) + ','
        + JSON.stringify(MDP_PROF) + ',' + JSON.stringify('compte-prof-controle') + ');'
      + '\nwindow.__faux.semer("professeurs",[{user_id:"compte-prof-controle"}]);',
  }));

  /* MathLive servi depuis le cache ; les polices restent au réseau (elles ne
     changent pas l'ordre des éléments, seulement leur dessin) */
  if(ml){
    await page.route('**/mathlive@0.110.0**', r => {
      const url = r.request().url();
      if(/\.(woff2?|css|json)(\?|$)/.test(url) || /\/fonts\//.test(url)) return r.abort().catch(() => {});
      return r.fulfill({ contentType: 'text/javascript; charset=utf-8', body: ml });
    });
    await page.route('**/esm.run/mathlive**', r =>
      r.fulfill({ contentType: 'text/javascript; charset=utf-8', body: ml }));
  }

  /* le QR code (« 📱 Prendre la photo avec mon téléphone ») : la bibliothèque
     du CDN servie depuis node_modules, à la MÊME version exacte */
  await page.route('**/qrcode-generator@1.4.4/**', r => r.fulfill({
    contentType: 'text/javascript; charset=utf-8',
    body: fs.readFileSync(path.join(RACINE, 'node_modules/qrcode-generator/qrcode.js'), 'utf8') }));

  /* REMPART DUR. Le double ci-dessus suffit tant que l'interception fonctionne ;
     ce rempart-ci rend l'accident impossible plutôt qu'improbable. Si le motif
     d'URL cessait un jour de correspondre — changement de CDN, auto-hébergement,
     autre nom de fichier — le vrai client serait chargé, et le premier clic
     lirait la liste réelle des élèves avant que quoi que ce soit ne s'en
     aperçoive. Toute requête vers le projet de production est donc coupée net. */
  const projet = (fs.readFileSync(path.join(RACINE, CIBLE), 'utf8')
    .match(/https:\/\/([a-z0-9-]+)\.supabase\.co/) || [])[1];
  if(projet) await page.route('**' + projet + '.supabase.co**', r => r.abort().catch(() => {}));

  /* options.fragment ouvre la page comme le ferait un favori : « #prof » est la
     seule porte du professeur depuis qu'elle n'a plus de bouton. */
  /* options.adresse ouvre la page ailleurs qu'en file:// — servie en HTTP
     local par servirRacine(), pour ce que file:// ne sait pas faire. */
  await page.goto(options.adresse || ('file://' + path.join(RACINE, CIBLE) + (options.fragment || '')),
    { waitUntil: 'domcontentloaded', timeout: 60000 });
  /* L'ATTENTE EST UNE CONDITION, PLUS UNE DURÉE (octobre 2026). Chaque
     ouverture attendait 3,5 s à plat — 118 ouvertures pour la Seconde, près
     de sept minutes à ne rien mesurer. On attend maintenant ce que ces 3,5 s
     couvraient : la page entièrement chargée, le double de Supabase en place
     et, quand MathLive est servi, <math-field> enregistré ; puis un répit de
     1,2 s. Le script module de la page pose, APRÈS cet enregistrement, des
     réglages différés par setTimeout — raccourcis de frappe à 0 et 350 ms,
     menu, ajustement du clavier jusqu'à 620 ms : à 400 ms de répit, le 4.6
     de la Première tapait « 1/2 + 1/2 × 3/2 » avant que les raccourcis ne
     soient réglés, et sa copie juste rougissait. Sans MathLive servi (ml
     vide), le délai d'avant reste, et le garde du bas tranche comme avant. */
  try {
    await page.waitForFunction(attendML => document.readyState === 'complete' && !!window.__faux
      && (!attendML || !!customElements.get('math-field')), !!ml, { timeout: 15000 });
  } catch(e){ /* le garde ci-dessous et la section 1 (« <math-field> est enregistré ») diront ce qui manque */ }
  await page.waitForTimeout(ml ? 1200 : 1500);

  /* Et on refuse de continuer si le double n'est pas en place : mieux vaut ne
     rien tester que tester en écrivant dans la vraie base. */
  if(!await page.evaluate(() => !!window.__faux)){
    await poignee.close().catch(() => {});
    throw new Error('interception de supabase-js échouée — aucun test ne démarre');
  }
  return { nav: poignee, page, erreurs, avertissements, eleve };
}

const ecranVisible = page => page.evaluate(() =>
  ([...document.querySelectorAll('section.screen')].find(s => s.classList.contains('on')) || {}).id || '(aucun)');

/* ---------- le parcours d'un élève ---------- */
/* La pastille d'un élève : celle dont le texte est CE prénom — pas « la
   première » : un contrôle qui sème d'autres élèves (une « Anaïs » passe
   devant « Contrôle ») cliquerait sinon le premier venu. S'il n'y a qu'une
   pastille, c'est elle. Rend false, sans lever, si la liste ne vient pas ou
   si aucune pastille ne convient : l'appelant le dit. */
async function cliquerPastille(page, prenom, delai){
  try { await page.waitForSelector('#nameChips .chip', { timeout: delai || 15000 }); }
  catch(e){ return false; }
  const i = await page.evaluate(p => {
    const b = [...document.querySelectorAll('#nameChips .chip')];
    const k = b.findIndex(x => x.textContent.trim() === p);
    return k >= 0 ? k : (b.length === 1 ? 0 : -1);
  }, prenom);
  if(i < 0) return false;
  await page.locator('#nameChips .chip').nth(i).click();
  await page.waitForTimeout(150);                              /* la page met le focus au code après 60 ms */
  return true;
}
/* Le dernier chiffre du code lance la connexion tout seul (octobre 2026) :
   le banc ne clique plus « Entrer » — un second appel derrière un code refusé
   lirait la case vidée et répondrait « Écris ton code » par-dessus « Code
   incorrect ». Il attend que la tentative ait rendu son verdict. Le bouton
   « Entrer » a disparu (octobre 2026) : la touche Entrée garde son contrôle
   propre (section de la connexion). */
async function saisirCode(page, code){
  await page.fill('#loginPin', code);
  await page.waitForFunction(() => typeof connexionEnCours === 'undefined' || !connexionEnCours, null, { timeout: 5000 }).catch(() => {});
}
/* Prendre un mode sur la page des modes. Une pause REMPLACE la carte de
   départ par « Reprendre » : avant novembre 2026 elle reprenait d'un clic,
   elle ouvre désormais le choix « Continuer / Recommencer » (#sortie-reprise).
   On garde ici l'ancien geste — continuer — que les contrôles supposaient. */
async function prendreMode(page, mode){
  const sel = '#modeChoices button[onclick*="\'' + mode + '\'"]';
  await page.waitForSelector(sel, { timeout: 30000 });
  const reprise = await page.evaluate(sel => document.querySelector(sel).classList.contains('resume'), sel);
  await page.click(sel);
  if(reprise){ await page.waitForSelector('#crContinuer', { state: 'visible' }); await page.click('#crContinuer'); }
}
async function connecter(page){
  /* La page s'ouvre DIRECTEMENT sur la connexion : l'écran « Choisis ton rôle »
     a disparu avec le bouton du professeur. Le banc n'a donc plus de premier
     clic à donner — et s'il en donnait un, il chercherait un écran absent.
     L'élève CLIQUE son prénom (les pastilles sont revenues, décision de
     Turquet du 14 octobre 2026) : la case du code n'apparaît qu'après. */
  if(!await cliquerPastille(page, PRENOM_CONTROLE)) return ecranVisible(page);
  await saisirCode(page, CODE_CONTROLE);
  await page.waitForTimeout(500);
  return ecranVisible(page);
}

async function parcours(page, N){
  const espace = await connecter(page);

  /* Si la connexion n'a pas abouti, continuer ne mesure plus rien : openTest()
     puis le code de réponse travailleraient sur un état inexistant, et l'échec
     ressortirait en « Cannot read properties of undefined » à cinquante lignes
     de sa cause. On s'arrête ici, et les contrôles suivants disent ce qu'il en
     est. Depuis que le code est vérifié par le serveur, cette voie est bien
     plus facile à emprunter : une configuration Supabase incomplète suffit. */
  if(espace !== 'scr-space') return { espace, tours: 0, bloque: true };

  await page.evaluate(id => openTest(id), N.exercice);        /* la page des modes de l'exercice */
  await page.waitForTimeout(400);
  await prendreMode(page, 'train');        /* « M’entraîner » */
  await page.waitForTimeout(600);
  /* la boîte « Il reste des cases vides » rallumée : une copie JUSTE et
     complète ne doit jamais l'ouvrir (#confirmer-vides) */
  await page.evaluate(() => { window.confirmerCasesVides = true; });
  let boitesVides = 0;

  let tours = 0;
  while(tours++ < 40){
    const fini = await page.evaluate(() =>
      document.getElementById('scr-results') && document.getElementById('scr-results').classList.contains('on'));
    if(fini) break;
    const pose = await page.evaluate(code => eval(code), N.repondre);
    if(!pose) break;
    await page.click(N.valider);
    if(await page.evaluate(() => { const b = document.getElementById('confirmVides');
        if(!b || b.hidden) return false; document.getElementById('cvQuandMeme').click(); return true; }))
      boitesVides++;
    if(N.suivant){
      /* Un sélecteur « suivant » qui ne désigne rien ne casse pas : la boucle
         retombe sur « valider » quarante fois de suite, et le banc met vingt
         minutes à ne rien dire. On s'arrête au premier tour — le contrôle
         « l'exercice se déroule jusqu'à l'écran de résultats » rougit alors
         tout de suite. C'est arrivé sur un profil dont la clé « suivant »
         était écrite deux fois, la seconde l'emportant en silence. */
      const vu = await page.waitForSelector(N.suivant, { timeout: 4000 }).then(() => true).catch(() => false);
      if(!vu && tours === 1) break;
      await page.click(N.suivant).catch(() => {});
      await page.waitForTimeout(150);
    } else {
      await page.waitForTimeout(1800);                        /* le moteur enchaîne tout seul */
    }
  }
  await page.evaluate(() => { window.confirmerCasesVides = false; });
  return { espace, tours, boitesVides };
}

/* ---------- déroulement ----------
   Lancé seul (node tests/navigateur.js …), le banc se déroule ; REQUIS par un
   autre banc (tests/notes.js), il prête seulement ses outils — ouvrir(),
   connecter() — sans rien lancer : une seule ouverture de page, jamais
   recopiée, et donc jamais divergente. */
if(require.main === module) (async () => {
  let chromium;
  try { ({ chromium } = require('playwright')); }
  catch(e){
    console.error('Playwright n\'est pas installé : npm install');
    process.exit(2);
  }
  const ml = mathlive();
  console.log('Navigateur réel — ' + CIBLE + '  (' + P.niveau + ')');
  const N = P.navigateur;

  /* ===== 0. la numérotation du banc =====
     Les numéros de section (« 6 vicies ter », « 11 quater ») ne pilotent rien :
     ils servent à RETROUVER une section, dans cette sortie et dans les
     paragraphes de CLAUDE.md qui la citent. Deux d'entre eux désignaient donc
     deux sections à la fois — « 6 octodecies » et « 6 vicies ter » —, et un
     TROISIÈME, « 6 vicies quater », vivait dans l'en-tête de la synthèse sans
     qu'aucun titre() ne l'imprime : ses quatre contrôles se rangeaient sous le
     titre de la section d'AVANT. Rien ne cassait, et c'est précisément pour ça
     que personne ne l'avait vu — un contrôle qui s'affiche sous le nom d'un
     autre est pire qu'un contrôle sans nom : on va corriger l'exercice qu'il ne
     mesure pas.
     Le banc lit donc sa PROPRE source, dans les DEUX SENS — et il a fallu
     les deux, chacun laissant passer ce que l'autre attrape. Un titre est
     ANNONCÉ par l'en-tête juste au-dessus de lui : ce sens nomme la moitié
     renommée seule, et l'ambiguïté d'origine (le titre d'une section annoncé
     par l'en-tête de la précédente). Et tout en-tête IMPRIME son titre : ce
     sens-là seul voit un titre retiré — pris dans l'autre sens, un en-tête
     devenu muet ne se distingue plus d'un sous-bloc et le sabotage reste vert.
     Les SOUS-BLOCS sont donc NOMMÉS ici plutôt que de faire taire le bord :
     « 1 bis » vit dans la section 1 et « 12 » dans la section 11, leurs
     contrôles appartiennent à bon droit à la section qui les entoure. Un
     sous-bloc ajouté demain rougit et se déclare ici — et le second contrôle
     de la liste exige que chaque nom désigne encore un en-tête, sans quoi une
     exemption survivrait à ce qu'elle protégeait.
     Un contrôle qui n'a rien à mesurer le DIT plutôt que de passer. */
  let s = null;
  try {
    /* ---- 11 tricies. Au 11.16 (Seconde), deux droites tracées, leur point
       d'intersection lu puis calculé ----
       Demande de Turquet (décembre 2026) : « créer un exercice comme le pdf
       [deux droites, le point d'intersection lu, puis retrouvé par le
       calcul], on aidera l'élève à tracer les droites comme dans l'exercice
       11.8, on pourra mettre un bouton indice ; le point d'intersection en
       nombres entiers ou décimaux à 1 chiffre ». Le contrôle mène la
       séance au geste : les deux droites (dont un trait sur la droite de f à
       l'étape de g, refusé), la lecture de A (inversée, rouge et bloquante,
       puis juste), l'indice, le calcul juste — « x = □/□ = … » compris —, puis
       une seconde question avec une case fausse et une vide. */
    titre('11 tricies. AU 11.16, DEUX DROITES TRACÉES, LEUR POINT D\'INTERSECTION LU PUIS CALCULÉ');
    {
      s = await ouvrir(chromium, ml, { viewport: { width: 1280, height: 900 } });
      const present = await s.page.evaluate(() => typeof TESTS !== 'undefined' && !!TESTS['droites-intersection']);
      if(!present){
        ignorer('au 11.16, les deux droites se tracent, A se lit puis se calcule', 'ce niveau n\'a pas le 11.16 (Seconde)');
      } else {
        const p = s.page;
        await connecter(p);
        await p.evaluate(() => openTest('droites-intersection')); await p.waitForTimeout(300);
        await p.evaluate(() => { const b = [...document.querySelectorAll('#modeChoices button')].find(x => (x.getAttribute('onclick') || '').indexOf('train') >= 0); if(b) b.click(); });
        await p.waitForTimeout(900);
        const pt = (x, y) => p.evaluate(a => { const m = document.querySelector('#driDessin svg').getScreenCTM(); return { x: m.a * driSx(a.x) + m.e, y: m.d * driSy(a.y) + m.f }; }, { x, y });
        const glisser = async (a, b) => { const A = await pt(a[0], a[1]), B = await pt(b[0], b[1]);
          await p.mouse.move(A.x, A.y); await p.mouse.down(); await p.mouse.move((A.x + B.x) / 2, (A.y + B.y) / 2, { steps: 4 });
          await p.mouse.move(B.x, B.y, { steps: 4 }); await p.mouse.up(); await p.waitForTimeout(250); };
        const toucher = async (x, y) => { const A = await pt(x, y); await p.mouse.click(A.x, A.y); await p.waitForTimeout(250); };
        const etat = () => p.evaluate(() => { const st = driEtat(); return { cur: st.cur, etapes: st.L.map(l => l.etape),
          consigne: (document.getElementById('driConsigne') || {}).textContent || '',
          rouge: !!document.querySelector('#driDessin .eag-faux, #driDessin .eag-faux-pt, #driHost input.bad, #driHost math-field.bad'),
          droites: document.querySelectorAll('#driDessin .dri-droite').length, A: !!document.querySelector('#driDessin .dri-A'),
          proj: document.querySelectorAll('#driDessin .dri-proj').length, calc: !!document.getElementById('dri-t1'),
          suite: !!document.getElementById('driNext'), score: test.score, rangees: test.answers.length,
          retour: (document.getElementById('driFeedback') || {}).textContent || '' }; });
        const tracer = async (q, i) => {
          const d = q.d[i];
          if(d.L === 1) await p.fill('#dri-d', '1'); else { await p.fill('#dri-n', String(d.h)); await p.fill('#dri-d', String(d.L)); }
          await p.click('#driOk'); await p.waitForTimeout(250);
          await toucher(0, d.b);
          await glisser([0, d.b], [d.L, d.b]);
          await glisser([d.L, d.b], [d.L, d.b + d.h]);
        };
        const nb = v => String(v).replace('.', ',').replace('-', '−');
        /* les cases du 11.16 sont des champs MathLive : on y pose du LaTeX, comme la frappe le ferait */
        const lx = v => String(v).replace('.', '{,}');
        const ecrire = (id, latex) => p.evaluate(a => { const el = document.getElementById(a.id); el.value = a.latex;
          el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); }, { id, latex });
        const tirage = await p.evaluate(() => test.questions.map(q => ({ d: q.d, A: driInter(q) })));
        verifier('au 11.16, la 1re question a deux coefficients entiers, la 2e deux demis, et A a des coordonnées entières ou à « ,5 » entre −4,5 et 4,5',
          tirage.length >= 2 && tirage[0].d.every(d => d.L === 1) && tirage[1].d.every(d => d.L === 2)
          && tirage.every(t => [t.A.x, t.A.y].every(v => Math.abs(v * 2 - Math.round(v * 2)) < 1e-9 && Math.abs(v) <= 4.5)), JSON.stringify(tirage));
        const R = {}; let souci = '';
        try{
          const q = tirage[0];
          R.debut = await etat();
          await tracer(q, 0);
          R.fH = await etat();
          await glisser([0, q.d[0].b], [q.d[0].L, q.d[0].b + q.d[0].h]);
          R.f = await etat();
          await tracer(q, 1);
          await glisser([0, q.d[0].b], [q.d[0].L, q.d[0].b + q.d[0].h]);   /* la droite de f, à l'étape de g : refusée */
          R.gF = await etat();
          await glisser([0, q.d[1].b], [q.d[1].L, q.d[1].b + q.d[1].h]);
          R.g = await etat();
          await p.click('#driIndBtn'); await p.waitForTimeout(150);
          R.indLec = await p.evaluate(() => { const b = document.getElementById('driIndice'); return b && !b.hidden ? b.textContent : ''; });
          await ecrire('dri-Lx', lx(q.A.y === q.A.x ? q.A.x + 1 : q.A.y)); await ecrire('dri-Ly', lx(q.A.x));
          await p.click('#driOk'); await p.waitForTimeout(250);
          R.lecF = await etat();
          await ecrire('dri-Lx', lx(q.A.x)); await ecrire('dri-Ly', lx(q.A.y));
          await p.click('#driOk'); await p.waitForTimeout(300);
          R.lec = await etat();
          const c = await p.evaluate(() => { const q = test.questions[test.idx], a1 = driA(q.d[0]), a2 = driA(q.d[1]);
            return { a1, c1: driR(a1 - a2), c2: q.d[1].b - q.d[0].b, b1: q.d[0].b }; });
          await ecrire('dri-t1', (c.a1 === 1 ? '' : c.a1 === -1 ? '-' : lx(c.a1)) + 'x');
          await ecrire('dri-t2', (c.b1 > 0 ? '-' : '+') + Math.abs(c.b1));
          await ecrire('dri-c1', lx(c.c1)); await ecrire('dri-c2', lx(c.c2));
          /* la division écrite en fraction empilée, suivie de son résultat */
          await ecrire('dri-x', '\\frac{' + lx(c.c2) + '}{' + lx(c.c1) + '}=' + lx(q.A.x));
          R.xFrac = await p.evaluate(() => { const m = document.getElementById('dri-x'); return { frac: !!(m.shadowRoot && m.shadowRoot.querySelector('.ML__mfrac, .ML__frac, .vlist')), lu: driVal(m) }; });
          for(const id of ['dri-ab', 'dri-rx', 'dri-Ax']) await ecrire(id, lx(q.A.x));
          /* f(…) : le calcul suivi de son résultat, sur une ligne */
          await ecrire('dri-fy', lx(c.a1) + '\\times' + (q.A.x < 0 ? '(' + lx(q.A.x) + ')' : lx(q.A.x)) + (c.b1 < 0 ? '' : '+') + c.b1 + '=' + lx(q.A.y));
          for(const id of ['dri-or', 'dri-Ay']) await ecrire(id, lx(q.A.y));
          await p.waitForTimeout(150);
          R.miroirs = await p.evaluate(() => [...document.querySelectorAll('#driHost .dri-mir')].map(m => m.textContent));
          await p.click('#driActions .btn-primary'); await p.waitForTimeout(300);
          R.fin = await etat(); await p.screenshot({path:'/tmp/claude-0/s/896421389382/scratchpad/d3.png', fullPage:true});
          R.cases = await p.evaluate(() => ({ ok: document.querySelectorAll('#driHost math-field.dri-mf.ok').length, bad: document.querySelectorAll('#driHost .bad').length }));
          await p.click('#driNext'); await p.waitForTimeout(400);
          /* question 2 : les demis, une case fausse et une vide */
          const q2 = tirage[1];
          await tracer(q2, 0); await glisser([0, q2.d[0].b], [q2.d[0].L, q2.d[0].b + q2.d[0].h]);
          await tracer(q2, 1); await glisser([0, q2.d[1].b], [q2.d[1].L, q2.d[1].b + q2.d[1].h]);
          await ecrire('dri-Lx', lx(q2.A.x)); await ecrire('dri-Ly', lx(q2.A.y));
          await p.click('#driOk'); await p.waitForTimeout(300);
          R.demi = await p.evaluate(() => [...document.querySelectorAll('#driHost .dri-calc .dri-c')].map(e => e.textContent.replace(/\s+/g, ' ').trim()));
          await ecrire('dri-ab', lx(q2.A.x + 1));
          await p.click('#driActions .btn-primary'); await p.waitForTimeout(300);
          R.fin2 = await etat(); await p.screenshot({path:'/tmp/claude-0/s/896421389382/scratchpad/d4.png', fullPage:true});
          R.cases2 = await p.evaluate(() => ({ bad: [...document.querySelectorAll('#driHost .bad')].map(e => e.id), badVide: [...document.querySelectorAll('#driHost math-field.bad')].filter(e => !String(e.value).trim()).length,
            sol: document.querySelectorAll('#driHost math-field.sol').length }));
        }catch(e){ souci = e.message; }
        const dit = souci || JSON.stringify(R);
        verifier('au 11.16, la séance s\'ouvre sur la droite de f, étape 1, sans dessin ni calcul', R.debut && R.debut.cur === 0 && R.debut.etapes[0] === 0 && !R.debut.droites && !R.debut.calc, dit);
        verifier('au 11.16, la fraction, le point, la largeur et la hauteur de f ouvrent sa droite, qui passe à g', R.fH && R.fH.etapes[0] === 4 && R.f && R.f.cur === 1 && R.f.droites === 1, dit);
        verifier('au 11.16, à l\'étape de g, un trait sur la droite de f rougit et le dit', R.gF && R.gF.cur === 1 && R.gF.rouge && /droite de f/.test(R.gF.consigne), dit);
        verifier('au 11.16, les deux droites tracées, A se marque avec ses pointillés vers les axes', R.g && R.g.cur === 2 && R.g.droites === 2 && R.g.A && R.g.proj === 2, dit);
        verifier('au 11.16, le bouton « Indice » écrit l\'indice de l\'étape en cours', /pointillé/.test(R.indLec || ''), dit);
        verifier('au 11.16, des coordonnées de A fausses rougissent, donnent un indice et bloquent le calcul', R.lecF && R.lecF.cur === 2 && R.lecF.rouge && !R.lecF.calc && /Change ce nombre/.test(R.lecF.consigne), dit);
        verifier('au 11.16, les bonnes coordonnées ouvrent le calcul', R.lec && R.lec.cur === 3 && R.lec.calc, dit);
        verifier('au 11.16, la valeur remplacée se recopie seule dans f(…) = a × … + b', R.miroirs && R.miroirs.length === 3 && R.miroirs.every(m => m.indexOf(nb(Math.abs(tirage[0].A.x))) >= 0), dit);
        verifier('au 11.16, les cases du calcul sont des champs MathLive : la division s\'y écrit en fraction empilée, et se lit', R.xFrac && R.xFrac.frac && Math.abs(R.xFrac.lu - tirage[0].A.x) < 1e-9, dit);
        verifier('au 11.16, un calcul juste (« x = □/□ = … » compris) : onze cases bleues, la question parfaite', R.fin && R.fin.cur === 4 && R.fin.score === 1 && R.fin.suite && R.cases && R.cases.ok === 11 && R.cases.bad === 0, dit);
        verifier('au 11.16, avec des demis, la fiche écrit la ligne décimale (0,5x…) avant les termes entourés', R.demi && R.demi.some(t => /\d,5 ?x/.test(t) || /^−?x /.test(t)), dit);
        verifier('au 11.16, une case fausse rougit, aucune case vide ne rougit, les oubliées reçoivent la correction', R.fin2 && R.fin2.cur === 4 && R.fin2.score === 1 && R.cases2 && R.cases2.bad.indexOf('dri-ab') >= 0 && R.cases2.badVide === 0 && R.cases2.sol === 10, dit);
        verifier('le 11.16 ne lève aucune erreur JavaScript', s.erreurs.length === 0, s.erreurs.slice(0, 2).join(' | '));
      }
      await s.nav.close(); s = null;
    }

  } catch(e){
    verifier('le parcours se déroule sans incident', false, e.message);
  } finally {
    if(s && s.nav) await s.nav.close().catch(() => {});
  }

  console.log('\n' + '─'.repeat(58));
  const suffixe = ignores ? ' (' + ignores + ' non applicable' + (ignores > 1 ? 's' : '') + ')' : '';
  console.log(echecs === 0
    ? '✓ ' + controles + ' contrôles passés' + suffixe + '. La page se comporte bien dans un vrai navigateur.'
    : '✗ ' + echecs + ' échec(s) sur ' + controles + ' contrôles' + suffixe + '. NE PAS mettre en ligne.');
  process.exit(echecs ? 1 : 0);
})();

/* Comme parcours(), mais sans la connexion : l'exercice est déjà lancé. */
async function parcours2(page, N){
  let tours = 0;
  while(tours++ < 40){
    const fini = await page.evaluate(() =>
      document.getElementById('scr-results') && document.getElementById('scr-results').classList.contains('on'));
    if(fini) break;
    const pose = await page.evaluate(code => eval(code), N.repondre);
    if(!pose) break;
    await page.click(N.valider);
    if(N.suivant){
      await page.waitForSelector(N.suivant, { timeout: 4000 }).catch(() => {});
      await page.click(N.suivant).catch(() => {});
      await page.waitForTimeout(150);
    } else {
      await page.waitForTimeout(1800);
    }
  }
}

/* Les outils prêtés à tests/notes.js (voir « déroulement »). */
module.exports = { ouvrir, connecter, ecranVisible, CIBLE, P, PRENOM_CONTROLE };
