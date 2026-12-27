#!/usr/bin/env node
/* ============================================================================
   BANC DE LA FONCTION EDGE — corriger-definition, réellement exécutée
   ============================================================================
   Cette fonction porte TOUTE l'aide IA des trois niveaux : les conseils, les
   questions à l'IA, la vérification des réponses rédigées, les rédactions du
   TVI, les définitions des ensembles de nombres. Elle tient la clé du modèle,
   et c'est elle qui décide de ce que l'élève lit — un indice, un verdict, ou
   une erreur.

   Et jusqu'en octobre 2026 AUCUN banc ne l'exécutait. Le banc navigateur
   remplace Supabase par un double et ne l'appelle jamais ; des contrôles de
   tests/verifier.js LISENT sa source (la borne MAX_CTX, les troncatures de
   « question », « attendu » et « reponse »), mais aucun ne la fait tourner.
   Le passage de Claude Haiku 4.5 à Claude Haiku 5.5 (décision de Turquet,
   octobre 2026) l'a rendu intenable : Haiku 5.5 refuse d'un 400 ce que Haiku
   4.5 acceptait, réfléchit AVANT de répondre — la réponse commence par un bloc
   « thinking » —, et peut décliner une demande par un HTTP 200 sans un mot de
   texte. Rien de cela ne se voit à la relecture.

   Comme tests/fonction-edge.js pour admin-eleve, ce banc la charge dans Node
   avec le minimum de substitutions : l'import de supabase-js, Deno.serve, et
   Deno.env. Le reste du fichier est exécuté TEL QUEL — c'est le vrai code qui
   répond, pas une copie.

   Il double AUSSI le réseau : fetch vers api.anthropic.com est servi par un
   FAUX MODÈLE, qui note chaque requête (corps et en-têtes) et rend la réponse
   que le contrôle a écrite — la réflexion en premier, toujours, comme Haiku 5.5
   la rend. Tout autre fetch fait échouer le banc, bruyamment : aucun contrôle
   ne doit approcher le vrai modèle ni le vrai projet Supabase, et il n'y a de
   toute façon aucune clé ici.

   CE QU'IL NE VOIT PAS, et le dire vaut mieux que de le taire : ce qui est
   DÉPLOYÉ chez Supabase (la fonction ne se met jamais à jour toute seule —
   après toute modification, redéployer), et la QUALITÉ réelle des réponses du
   modèle. Il tient la forme de ce qui part et de ce qui revient ; il ne juge
   pas un indice.
   ========================================================================== */
const fs   = require('fs');
const os   = require('os');
const path = require('path');

const SOURCE = path.join(__dirname, '..', 'supabase/functions/corriger-definition/index.ts');
const SRC    = fs.readFileSync(SOURCE, 'utf8');

/* Le modèle EXIGÉ. Il est écrit ici et dans la fonction, et nulle part
   ailleurs : changer de modèle se fait aux deux endroits, et un changement fait
   d'un seul côté fait rougir ce banc — c'est voulu. Un identifiant de modèle ne
   se devine pas : celui-ci n'a pas de suffixe de date. */
const MODELE_EXIGE = 'claude-haiku-5-5';

/* Un compteur de PROCESSUS, pas d'état : Node met en cache les modules par
   chemin. Deux chargements sous le même nom de fichier et le second ne
   s'exécute pas — la fonction n'enregistre rien, et le banc croit qu'elle a
   changé de forme. */
let nCharge = 0;

let echecs = 0, controles = 0;
function verifier(intitule, ok, detail){
  controles++;
  console.log('   ' + (ok ? '✓' : '✗') + ' ' + intitule + (ok || !detail ? '' : '  → ' + detail));
  if(!ok) echecs++;
}
function titre(t){ console.log('\n' + t); }

/* Les bornes de la fonction se LISENT dans sa source, jamais ne se recopient :
   une borne recopiée ici resterait vraie le jour où la fonction change, et le
   contrôle mesurerait une fonction qui n'existe plus. Introuvable, elle se dit. */
function lireBorne(nom){
  const m = SRC.match(new RegExp('const ' + nom + '\\s*=\\s*(\\d+)'));
  return m ? parseInt(m[1], 10) : null;
}
const DAILY_LIMIT_PER_ELEVE = lireBorne('DAILY_LIMIT_PER_ELEVE');
const HOURLY_GLOBAL_LIMIT   = lireBorne('HOURLY_GLOBAL_LIMIT');
const MAX_CTX               = lireBorne('MAX_CTX');
const COPIE_PAGES_MAX       = lireBorne('COPIE_PAGES_MAX');
const ORIGINE = (SRC.match(/ALLOWED_ORIGINS\s*=\s*\[\s*"([^"]+)"/) || [])[1] || null;

/* ---------------------------------------------------------------------------
   Un faux Supabase : les tables d'élèves des trois niveaux, et corrections_ia,
   la table qui sert à la fois de journal (le professeur y lit ce que l'IA a
   répondu) et de compteur (les quotas comptent ses lignes). Le compte rendu
   par corrections_ia est RÉGLÉ par le contrôle : c'est ainsi qu'on joue un
   quota atteint sans écrire cent lignes.
   ------------------------------------------------------------------------- */
function faireSupabase(etat){
  return function createClient(){
    function table(nom){
      const filtres = [];
      let op = null, charge = null, compte = false;

      function executer(){
        if(op === 'insert'){
          etat.journal.push({ table: nom, ligne: charge });
          return { data: null, error: null };
        }
        if(nom === 'corrections_ia'){
          /* La fonction ne lit corrections_ia que pour COMPTER. Toute autre
             lecture n'est pas modélisée, et doit se voir plutôt que de passer
             pour vraie. */
          if(!compte) throw new Error('lecture de corrections_ia sans « count » : non modélisée');
          const parEleve = filtres.some(f => f[0] === 'eleve_id');
          return { data: null, count: parEleve ? etat.compteEleve : etat.compteGlobal, error: null };
        }
        const lignes = etat.tables[nom];
        /* Comme le vrai : une table absente rend une erreur, sans lever. */
        if(!lignes) return { data: null, error: { message: 'relation "' + nom + '" does not exist' } };
        return { data: lignes.filter(x => filtres.every(f =>
          f[1] !== '=' || String(x[f[0]]) === String(f[2]))), error: null };
      }

      const b = {
        select(_cols, opts){
          op = op || 'select';
          if(opts && opts.count === 'exact' && opts.head) compte = true;
          return b;
        },
        insert(x){ op = 'insert'; charge = x; return b; },
        eq(c, v){ filtres.push([c, '=', v]); return b; },
        gte(c, v){ filtres.push([c, '>=', v]); return b; },
        maybeSingle(){
          const r = executer();
          return Promise.resolve({ data: (r.data || [])[0] || null, error: r.error || null });
        },
        then(ok, ko){ return Promise.resolve().then(executer).then(ok, ko); },
      };
      return b;
    }
    return { from: table };
  };
}

/* ---------------------------------------------------------------------------
   Le FAUX MODÈLE. Il remplace fetch : une requête vers api.anthropic.com est
   notée (corps, en-têtes) puis servie par le scénario du contrôle ; toute
   autre adresse est un appel réseau que rien ne devait faire. La fonction
   l'avalerait en « Impossible de joindre l'IA » : le banc le crie donc dès le
   premier, puis le compte UNE fois en fin de banc — la même erreur répétée à
   chaque appel n'est pas autant de mesures.
   ------------------------------------------------------------------------- */
const etrangers = [];
/* DEUX blocs de réflexion par défaut, pas un : la réponse de Haiku 5.5
   « peut commencer par un ou plusieurs blocs thinking ». Avec un seul, lire
   content[1] — la « correction » naïve d'une migration, « puisque le texte est
   maintenant le second bloc » — passait tout le banc (relecture d'octobre
   2026). Le texte de la réflexion, s'il y en a, va sur le dernier. */
function reponseModele(texte, opts){
  const o = opts || {};
  const n = o.nReflexions == null ? 2 : o.nReflexions;
  const contenu = [];
  for(let i = 0; i < n; i++)
    contenu.push({ type: 'thinking', thinking: i === n - 1 ? (o.reflexion || '') : '', signature: 'sig' + i });
  if(texte !== null) contenu.push({ type: 'text', text: texte });
  return { id: 'msg_banc', type: 'message', role: 'assistant', model: MODELE_EXIGE,
           stop_reason: o.stop || 'end_turn', stop_details: o.details || null, content: contenu,
           usage: { input_tokens: 10, output_tokens: 10 } };
}
function faireFetch(etat){
  return async function fetch(url, init){
    const u = String(url && url.url || url);
    if(!/^https:\/\/api\.anthropic\.com\//.test(u)){
      if(!etrangers.length) console.log('   ! fetch inattendu vers ' + u + ' — compté en fin de banc');
      etrangers.push(u);
      throw new Error('fetch inattendu vers ' + u);
    }
    const entetes = {};
    new Headers((init && init.headers) || {}).forEach((v, k) => { entetes[k] = v; });
    let corps = null;
    try{ corps = JSON.parse(init && init.body); }catch(e){ corps = { __illisible: String(init && init.body) }; }
    etat.requetes.push({ url: u, methode: init && init.method, entetes, corps });

    const sc = etat.scenario(corps);
    if(sc.leve) throw new Error(sc.leve);
    if(sc.statut) return new Response(sc.corps || '', { status: sc.statut });
    return new Response(JSON.stringify(sc.reponse), { status: 200, headers: { 'content-type': 'application/json' } });
  };
}

/* ---------------------------------------------------------------------------
   Charger la VRAIE fonction, avec le minimum de substitutions
   ------------------------------------------------------------------------- */
async function charger(etat){
  /* Le faux fetch est posé AVANT l'import : un appel réseau lancé au chargement
     de la fonction partirait sinon par le fetch natif de Node — vers le vrai
     service, sans être compté. */
  globalThis.fetch = faireFetch(etat);
  let src = SRC;
  src = src.replace(/^import \{ createClient \}.*$/m,
                    'const createClient = globalThis.__createClient;');
  src = src.replace(/Deno\.serve\(/, 'globalThis.__poser(');
  if(src === SRC || /^import /m.test(src) || /Deno\.serve\(/.test(src))
    throw new Error('substitutions impossibles : la fonction a changé de forme');

  globalThis.__createClient = faireSupabase(etat);
  let recu = null;
  globalThis.__poser = h => { recu = h; };

  const f = path.join(os.tmpdir(), 'edge-ia-' + process.pid + '-' + (++nCharge) + '.ts');
  fs.writeFileSync(f, src);
  try{ await import('file://' + f); } finally { fs.unlinkSync(f); }
  if(!recu) throw new Error('la fonction n\'a rien enregistré : Deno.serve introuvable');
  return recu;
}

function etatNeuf(){
  return {
    env: { SUPABASE_URL: 'https://x.supabase.co',
           SUPABASE_SERVICE_ROLE_KEY: 'CLE-DE-SERVICE',
           ANTHROPIC_API_KEY: 'CLE-DU-MODELE-banc' },
    /* Un élève par niveau : la fonction cherche dans les trois tables, et la
       Première a des identifiants entiers. */
    tables: { eleves_2nde: [{ id: 'e2' }], eleves_1ere: [{ id: 17 }], eleves: [{ id: 't1' }] },
    compteEleve: 0, compteGlobal: 0,
    journal: [], requetes: [], traces: [],
    scenario: () => ({ reponse: reponseModele('{"correct": true, "feedback": "Juste."}') }),
  };
}

/* Un appel à la fonction. Deno.env et fetch sont posés pour CET état à chaque
   appel : plusieurs chargements coexistent dans le processus, et chacun doit
   lire son environnement, pas celui du dernier chargé. Les traces de la
   fonction (console.warn / console.error) sont recueillies plutôt
   qu'imprimées : elles font partie de ce qu'on vérifie. */
async function appel(h, etat, corps, opts){
  const o = opts || {};
  globalThis.Deno  = { env: { get: n => etat.env[n] } };
  globalThis.fetch = faireFetch(etat);
  const enTete = { 'Content-Type': 'application/json' };
  if(o.origine !== null) enTete.Origin = o.origine || ORIGINE;
  const req = new Request('https://f/', {
    method: o.methode || 'POST', headers: enTete,
    body: (o.methode === 'OPTIONS') ? undefined : JSON.stringify(corps),
  });
  const w = console.warn, e = console.error;
  console.warn  = (...a) => etat.traces.push(['warn'].concat(a.map(String)).join(' '));
  console.error = (...a) => etat.traces.push(['error'].concat(a.map(String)).join(' '));
  let r;
  try{ r = await h(req); } finally { console.warn = w; console.error = e; }
  const texte = await r.text();
  let json = null;
  try{ json = JSON.parse(texte); }catch(_e){ json = null; }
  return { statut: r.status, json, texte, entetes: r.headers };
}

/* Les cinq actions, chacune avec un élève d'un niveau différent. « photo » :
   la photo d'une rédaction sur papier (Terminale, thème 9) — une image de
   1 × 1 pixel suffit au banc, qui ne juge que ce qui part et ce qui revient. */
const PIXEL = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=';
const DEMANDES = {
  conseil:    { eleve_id: 'e2', action: 'conseil', contexte: 'Calcule 3/4 + 1/6 et donne le résultat sous forme irréductible.' },
  verif:      { eleve_id: '17', action: 'verif', question: 'Résoudre 2x = 6.',
                attendu: 'x = 3. RÈGLE : correct si et seulement si la réponse vaut 3.', reponse: 'x = 3' },
  redaction:  { eleve_id: 't1', action: 'redaction', balises: true,
                question: 'f continue et strictement croissante sur [0 ; 2], de -1 à 5 ; k = 2.',
                reponse: 'f est continue et strictement croissante sur [0;2], elle varie de -1 à 5, donc f(x) = 2 admet une unique solution.' },
  definition: { eleve_id: 'e2', action: 'definition', ensemble: 'N',
                texte: 'Ce sont les nombres entiers positifs 0, 1, 2, 3 et ainsi de suite.' },
  photo:      { eleve_id: 't1', action: 'photo', balises: true, media_type: 'image/png', image: PIXEL,
                question: 'Résoudre sur ℝ l’équation e^(x) − 4 = 0.',
                attendu: 'e^(x) − 4 = 0\n⟺ e^(x) = 4\n⟺ ln(e^(x)) = ln(4)\n⟺ x = ln 4' },
  /* LA COPIE D'UN DM SUR PAPIER (Terminale, décembre 2026) : plusieurs pages,
     chacune avec ses dimensions ; la réponse est un JSON de remarques placées */
  copie:      { eleve_id: 't1', action: 'copie', balises: true,
                images: [{ data: PIXEL, media_type: 'image/png', l: 1000, h: 1400 }, { data: PIXEL, media_type: 'image/jpeg', l: 800, h: 1100 }],
                question: 'Question 1 : Démontre que f′(x) = (x + 1)e^x.\nQuestion 2 : Étudie le signe de f′(x).',
                attendu: 'Question 1 : f′(x) = e^x + x e^x = (x + 1)e^x\nQuestion 2 : f′(x) > 0 pour x > −1' },
};
const TEXTES = {
  conseil:    'Commence par chercher un dénominateur commun à 4 et à 6.',
  verif:      '{"correct": true, "feedback": "Bravo, x = 3 est juste."}',
  redaction:  '{"criteres":{"variation":true,"continuite":true,"monotonie":true,"unicite":true},"correct":true,"feedback":"Tout y est."}',
  definition: '{"correct": true, "feedback": "Ta définition est juste."}',
  photo:      'Il y a quelque chose à revoir. [KO]Ta ligne 2 oublie le ln.[/KO]',
  copie:      '{"bilan": "Ta dérivée est juste. Un point à revoir.", "remarques": ['
            + '{"page": 1, "x": 100, "y": 400, "l": 500, "h": 80, "forme": "encadrer", "type": "erreur", "question": "2", "cite": "−10", "suites": [{"x": 300, "y": 600, "l": 120, "h": 70}, {"x": 900, "y": 1300, "l": 400, "h": 400}, {"x": 5, "y": 5, "l": 2, "h": 2}], "commentaire": "Le signe de x + 1 est faux pour x < −1.", "indice": "Fais le tableau de signes de x + 1."},'
            + '{"page": 2, "x": 700, "y": 1000, "l": 900, "h": 900, "forme": "souligner", "type": "imprecision", "question": "3", "commentaire": "Précise la limite."},'
            + '{"page": 0, "x": 0, "y": 0, "l": 0, "h": 0, "forme": "encadrer", "type": "oubli", "question": "5", "commentaire": "Tu n’as pas traité la question 5."},'
            + '{"page": 5, "x": 1, "y": 1, "l": 50, "h": 50, "forme": "vague", "type": "autre", "question": "4", "suites": [{"x": 10, "y": 10, "l": 50, "h": 50}], "commentaire": "La question 4 manque."},'
            + '{"page": 1, "x": 10, "y": 10, "l": 50, "h": 50, "commentaire": ""}],'
            + ' "a_finir": [{"question": "3", "indice": "Commence par calculer f(0)."}, {"question": "4", "indice": ""}, "rien", {"indice": "Reprends la dérivée du produit."}]}',
};

/* Et dès le départ, avant le moindre chargement : le fetch natif n'est
   jamais à portée de la fonction. */
globalThis.fetch = faireFetch({ requetes: [], scenario: () => { throw new Error('fetch hors d\'un appel'); } });

/* LES QUESTIONS D'ÉLÈVE, telles que les trois pages les envoient. La fenêtre
   « Pose ta question à l'IA » part en action « conseil », mais exige souvent
   un exemple numérique complet : la fonction la reconnaît au marqueur que
   chaque page pose en tête du contexte (« MISSION « réponse à une question
   d'élève » »), et l'envoie à un effort plus haut que l'indice. Le marqueur
   est LU dans les pages, jamais recopié : une page qui le reformulerait
   ferait retomber ses questions à l'effort de l'indice, sans que rien ne le
   dise — sauf ce banc. */
const QUESTIONS = ['secondes.html', 'premiere-specifique.html', 'terminale.html'].map(f => {
  let texte = null;
  try{
    const src = fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
    const m = src.match(/const mission="(MISSION[^"\\]{0,60})/);
    if(m) texte = JSON.parse('"' + m[1] + '"');
  }catch(e){ texte = null; }
  return { page: f, texte };
});

/* ========================================================================== */
(async () => {
console.log('\n══════════════════════════════════════════════════════════');
console.log('BANC DE LA FONCTION EDGE — corriger-definition (aide IA)');
console.log('══════════════════════════════════════════════════════════');

/* Les bornes lues dans la source : si l'une manque, les contrôles qui s'en
   servent n'ont rien à mesurer, et cela se dit ici plutôt que de passer. */
titre('0. CE QUE LE BANC LIT DANS LA FONCTION');
verifier('les bornes DAILY_LIMIT_PER_ELEVE, HOURLY_GLOBAL_LIMIT et MAX_CTX se lisent dans la source',
  DAILY_LIMIT_PER_ELEVE > 0 && HOURLY_GLOBAL_LIMIT > 0 && MAX_CTX > 0,
  'lu : DAILY=' + DAILY_LIMIT_PER_ELEVE + ', HOURLY=' + HOURLY_GLOBAL_LIMIT + ', MAX_CTX=' + MAX_CTX);
verifier('la première origine autorisée se lit dans la source', !!ORIGINE, 'ALLOWED_ORIGINS introuvable');

/* ---------------------------------------------------------------------------
   1. CE QUI PART AU MODÈLE
   -------------------------------------------------------------------------
   Haiku 5.5 rejette d'un 400 un échantillonnage réglé, un préremplissage, un
   budget de réflexion, une liste de replis : chacun de ces 400 se lirait chez
   l'élève « L'IA a renvoyé une erreur (code 400) », sur TOUTE l'aide des trois
   niveaux. Un appel par action, et chaque propriété tenue sur les quatre. */
titre('1. CE QUI PART AU MODÈLE');
{
  const e = etatNeuf();
  const h = await charger(e);
  const parAction = {};
  for(const action of Object.keys(DEMANDES)){
    e.scenario = () => ({ reponse: reponseModele(TEXTES[action]) });
    const avant = e.requetes.length;
    await appel(h, e, DEMANDES[action]);
    if(e.requetes.length > avant) parAction[action] = e.requetes[e.requetes.length - 1];
  }
  const vues = Object.keys(parAction);

  /* Le second bord : un contrôle qui n'a rien à mesurer ne mesure rien, et
     doit le dire — sans quoi une fonction qui n'appelle plus le modèle
     passerait tous les contrôles ci-dessous sans en avoir subi un seul. */
  verifier('les six actions (conseil, verif, redaction, definition, photo, copie) ont bien interrogé le modèle',
    vues.length === Object.keys(DEMANDES).length, 'requêtes notées pour : ' + (vues.join(', ') || 'aucune — rien mesuré'));

  function surChaque(intitule, defaut){
    if(!vues.length){ verifier(intitule, false, 'rien mesuré : aucune requête notée par le faux modèle'); return; }
    const fautes = vues.map(a => { const d = defaut(parAction[a], a); return d ? a + ' : ' + d : null; }).filter(Boolean);
    verifier(intitule, fautes.length === 0, fautes.join(' | '));
  }

  surChaque('la requête part en POST vers https://api.anthropic.com/v1/messages', q =>
    (q.url === 'https://api.anthropic.com/v1/messages' && q.methode === 'POST') ? null : q.methode + ' ' + q.url);
  surChaque('le modèle demandé est exactement « ' + MODELE_EXIGE + ' »', q =>
    q.corps.model === MODELE_EXIGE ? null : 'model = ' + JSON.stringify(q.corps.model));
  surChaque('aucun paramètre d\'échantillonnage (temperature, top_p, top_k) : Haiku 5.5 les refuse', q => {
    const l = ['temperature', 'top_p', 'top_k'].filter(k => k in q.corps);
    return l.length ? l.map(k => k + ' = ' + JSON.stringify(q.corps[k])).join(', ') : null;
  });
  surChaque('la conversation finit par un message « user » : aucun préremplissage', q => {
    const m = q.corps.messages;
    if(!Array.isArray(m) || !m.length) return 'messages absent ou vide';
    return m[m.length - 1].role === 'user' ? null : 'dernier message : ' + m[m.length - 1].role;
  });
  surChaque('la réflexion est absente ou adaptative, sans budget_tokens', q => {
    const t = q.corps.thinking;
    if(t === undefined) return null;
    return (t && t.type === 'adaptive' && !('budget_tokens' in t)) ? null : 'thinking = ' + JSON.stringify(t);
  });
  surChaque('l\'effort vaut « low » pour l\'indice du bouton Conseil, « medium » pour verif, redaction, definition, photo et copie', (q, a) => {
    const voulu = a === 'conseil' ? 'low' : 'medium';
    const vu = q.corps.output_config && q.corps.output_config.effort;
    return vu === voulu ? null : 'output_config.effort = ' + JSON.stringify(vu) + ', attendu « ' + voulu + ' »';
  });
  surChaque('max_tokens laisse place à la réflexion (≥ 8000)', q =>
    (typeof q.corps.max_tokens === 'number' && q.corps.max_tokens >= 8000) ? null : 'max_tokens = ' + JSON.stringify(q.corps.max_tokens));
  surChaque('aucun repli demandé : ni champ « fallbacks », ni en-tête anthropic-beta de repli', q => {
    const d = [];
    if('fallbacks' in q.corps) d.push('fallbacks = ' + JSON.stringify(q.corps.fallbacks));
    if(/fallback/i.test(q.entetes['anthropic-beta'] || '')) d.push('anthropic-beta = ' + q.entetes['anthropic-beta']);
    return d.length ? d.join(', ') : null;
  });
  surChaque('la clé part dans x-api-key, et nulle part dans le corps', q => {
    const d = [];
    if(q.entetes['x-api-key'] !== e.env.ANTHROPIC_API_KEY) d.push('x-api-key = ' + JSON.stringify(q.entetes['x-api-key']));
    if(JSON.stringify(q.corps).includes(e.env.ANTHROPIC_API_KEY)) d.push('la clé est dans le corps');
    return d.length ? d.join(', ') : null;
  });
  surChaque('les en-têtes anthropic-version (2023-06-01) et content-type (application/json) sont envoyés', q => {
    const d = [];
    if(q.entetes['anthropic-version'] !== '2023-06-01') d.push('anthropic-version = ' + JSON.stringify(q.entetes['anthropic-version']));
    if(!/^application\/json/.test(q.entetes['content-type'] || '')) d.push('content-type = ' + JSON.stringify(q.entetes['content-type']));
    return d.length ? d.join(', ') : null;
  });

  /* La question d'élève de CHAQUE page, avec son vrai marqueur. */
  const sansMarqueur = QUESTIONS.filter(x => !x.texte).map(x => x.page);
  const efforts = [];
  for(const x of QUESTIONS.filter(x => x.texte)){
    e.scenario = () => ({ reponse: reponseModele('Voici un exemple complet.') });
    const avant = e.requetes.length;
    await appel(h, e, { eleve_id: 'e2', action: 'conseil', contexte: x.texte + ' Sa question : « montre-moi un exemple ».' });
    const q = e.requetes.length > avant ? e.requetes[e.requetes.length - 1] : null;
    efforts.push(x.page + ' → ' + (q ? JSON.stringify(q.corps.output_config && q.corps.output_config.effort) : 'aucune requête'));
    if(!q || !q.corps.output_config || q.corps.output_config.effort !== 'medium') sansMarqueur.push(x.page + ' (effort ' + (q ? JSON.stringify(q.corps.output_config && q.corps.output_config.effort) : 'non mesuré') + ')');
  }
  verifier('une question d\'élève (marqueur MISSION lu dans les trois pages) part à l\'effort « medium », l\'indice reste à « low »',
    sansMarqueur.length === 0 && efforts.length === 3,
    sansMarqueur.length ? 'en défaut : ' + sansMarqueur.join(', ') : efforts.join(' | '));

  /* LE PAS À PAS EN CASES (décembre 2026) : la page demande un PLAN en JSON,
     marqué en tête du contexte (PAP_MARQUE, LU dans chaque page comme le
     marqueur des questions). Il part avec sa propre consigne — celle du
     conseil impose « deux ou trois phrases » —, sans balisage couleur même
     si la page en demande, et à l'effort de la question d'élève. */
  const marques = ['secondes.html', 'premiere-specifique.html', 'terminale.html'].map(f => {
    const src = fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
    const m = src.match(/const PAP_MARQUE='([^']+)'/);
    return { page: f, texte: m ? m[1] : null };
  });
  const papDefauts = marques.filter(x => !x.texte).map(x => x.page + ' (PAP_MARQUE introuvable)');
  const papVus = [];
  for(const x of marques.filter(x => x.texte)){
    e.scenario = () => ({ reponse: reponseModele('{"etapes":[]}') });
    const avant = e.requetes.length;
    await appel(h, e, { eleve_id: 'e2', action: 'conseil', balises: true, contexte: x.texte + ' — l\'élève demande la méthode pas à pas.' });
    const q = e.requetes.length > avant ? e.requetes[e.requetes.length - 1] : null;
    const sys = q ? JSON.stringify(q.corps.system || '') : '';
    const eff = q && q.corps.output_config && q.corps.output_config.effort;
    papVus.push(x.page + ' → ' + JSON.stringify(eff));
    const d = [];
    if(!q) d.push('aucune requête');
    else {
      if(eff !== 'medium') d.push('effort ' + JSON.stringify(eff));
      if(sys.indexOf('PAS À PAS EN CASES') < 0) d.push('consigne du pas à pas absente');
      if(/2 à 3 phrases/.test(sys)) d.push('consigne du conseil envoyée');
      if(sys.indexOf('BALISAGE COULEUR') >= 0) d.push('balisage couleur envoyé');
    }
    if(d.length) papDefauts.push(x.page + ' (' + d.join(', ') + ')');
  }
  verifier('le pas à pas en cases (marqueur PAP_MARQUE lu dans les trois pages) part avec sa consigne, sans balisage, à l\'effort « medium »',
    papDefauts.length === 0 && papVus.length === 3,
    papDefauts.length ? 'en défaut : ' + papDefauts.join(', ') : papVus.join(' | '));
}

/* ---------------------------------------------------------------------------
   2. CE QUI REVIENT À L'ÉLÈVE
   -------------------------------------------------------------------------
   Haiku 5.5 rend sa réflexion AVANT sa réponse : content[0] est un bloc
   « thinking », dont le texte est vide par défaut. Lire content[0] comme la
   réponse, c'est rendre du vide à l'élève — et sur un verdict, rendre
   « correct: false » à une réponse juste. Les blocs se lisent par TYPE. */
titre('2. CE QUI REVIENT À L\'ÉLÈVE');
{
  const e = etatNeuf();
  const h = await charger(e);
  const lignes = [];
  async function jouer(action, texte, opts){
    e.scenario = () => ({ reponse: reponseModele(texte, opts) });
    const n = e.journal.length;
    const r = await appel(h, e, DEMANDES[action]);
    lignes.push({ action, eleve: DEMANDES[action].eleve_id, nouvelles: e.journal.slice(n) });
    return r.json || {};
  }

  let j = await jouer('conseil', TEXTES.conseil);
  verifier('conseil : l\'élève reçoit le texte du bloc « text », pas la réflexion',
    j.feedback === TEXTES.conseil, JSON.stringify(j));

  /* La réflexion résumée (display « summarized ») porte du texte : il ne doit
     pas davantage arriver à l'élève. */
  j = await jouer('conseil', TEXTES.conseil, { reflexion: 'RÉFLEXION-INTERNE : la réponse est 11/12.' });
  verifier('conseil : une réflexion qui porte du texte ne part pas à l\'élève',
    j.feedback === TEXTES.conseil && !/RÉFLEXION-INTERNE|11\/12/.test(JSON.stringify(j)), JSON.stringify(j));

  j = await jouer('verif', TEXTES.verif);
  verifier('verif : un JSON « correct: true » placé APRÈS un bloc thinking rend { correct: true, feedback }',
    j.correct === true && j.feedback === 'Bravo, x = 3 est juste.', JSON.stringify(j));

  j = await jouer('verif', TEXTES.verif, { nReflexions: 3 });
  verifier('verif : trois blocs thinking avant le texte rendent encore { correct: true }',
    j.correct === true && j.feedback === 'Bravo, x = 3 est juste.', JSON.stringify(j));

  j = await jouer('verif', '{"correct": false, "feedback": "Revois la division par 2."}');
  verifier('verif : un JSON « correct: false » rend correct: false et son feedback',
    j.correct === false && j.feedback === 'Revois la division par 2.', JSON.stringify(j));

  j = await jouer('redaction', TEXTES.redaction);
  const tous = { variation: true, continuite: true, monotonie: true, unicite: true };
  verifier('redaction : les quatre critères sont rendus, et correct vaut true quand ils sont vrais',
    j.correct === true && JSON.stringify(j.criteres) === JSON.stringify(tous) && j.feedback === 'Tout y est.',
    JSON.stringify(j));

  /* Le modèle peut se contredire ; c'est la fonction qui tranche, critère
     par critère. */
  j = await jouer('redaction', '{"criteres":{"variation":true,"continuite":true,"monotonie":false,"unicite":true},"correct":true,"feedback":"Presque."}');
  verifier('redaction : un critère faux rend correct: false, même si le modèle dit true',
    j.correct === false && j.criteres && j.criteres.monotonie === false, JSON.stringify(j));

  j = await jouer('definition', TEXTES.definition);
  verifier('definition : correct et feedback sont rendus',
    j.correct === true && j.feedback === 'Ta définition est juste.', JSON.stringify(j));

  /* LA PHOTO D'UNE RÉDACTION : l'image part au modèle en bloc « image »
     base64, AVANT le texte qui porte l'énoncé et la chaîne d'étapes
     corrigée ; l'élève reçoit le texte tel quel (balises comprises, que la
     Terminale rend) ; le journal ne garde JAMAIS l'image. */
  {
    const avant = e.requetes.length;
    j = await jouer('photo', TEXTES.photo);
    const q = e.requetes.length > avant ? e.requetes[e.requetes.length - 1] : null;
    const c = q && q.corps.messages && q.corps.messages[0] && q.corps.messages[0].content;
    const img = Array.isArray(c) ? c[0] : null, txt = Array.isArray(c) ? c[1] : null;
    verifier('photo : l\'image part en bloc « image » base64, avant le texte (énoncé et étapes corrigées)',
      !!img && img.type === 'image' && img.source && img.source.type === 'base64' && img.source.media_type === 'image/png'
        && img.source.data === PIXEL && !!txt && txt.type === 'text' && /e\^\(x\) − 4 = 0/.test(txt.text) && /x = ln 4/.test(txt.text),
      JSON.stringify(c).slice(0, 300));
    /* « S = {…} » n'est jamais exigé (9.3.1, décembre 2026 : le modèle le
       réclamait sur une photo juste) — la consigne le dit au modèle */
    const sysPhoto = q && q.corps ? JSON.stringify(q.corps.system || '') : '';
    verifier('photo : la consigne dit que « S = {…} » est facultatif, la conclusion « x = … » suffit',
      /S = \{…\}/.test(sysPhoto) && /FACULTATIVE/.test(sysPhoto) && /Ne la réclame jamais/.test(sysPhoto), sysPhoto.slice(0, 200));
    verifier('photo : l\'élève reçoit les remarques du modèle, intactes',
      j.feedback === TEXTES.photo && !('correct' in j), JSON.stringify(j));
    const l = lignes[lignes.length - 1];
    const ligne = l && l.nouvelles[0] ? JSON.stringify(l.nouvelles[0].ligne) : '';
    verifier('photo : le journal note la relecture (ensemble « photo »), jamais l\'image',
      /"ensemble":"photo"/.test(ligne) && !ligne.includes(PIXEL), ligne.slice(0, 300));
  }
  /* Ce qui n'est pas une photo ne part PAS au modèle : un type refusé, une
     chaîne qui n'est pas du base64, une image trop lourde, aucune image. */
  {
    const fautes = [];
    const mauvais = [
      ['un PDF', { media_type: 'application/pdf' }],
      ['du texte au lieu de base64', { image: 'ceci <n’est> pas du base64 !' }],
      ['une image trop lourde', { image: 'A'.repeat(4000004) }],
      ['aucune image', { image: '' }],
    ];
    for(const [nom, change] of mauvais){
      e.scenario = () => ({ reponse: reponseModele(TEXTES.photo) });
      const q = e.requetes.length, n = e.journal.length;
      const r = await appel(h, e, Object.assign({}, DEMANDES.photo, change));
      const k = r.json || {};
      if(e.requetes.length !== q || e.journal.length !== n || typeof k.error !== 'string' || k.feedback)
        fautes.push(nom + ' → ' + (r.texte || '').slice(0, 120) + (e.requetes.length !== q ? ' (le modèle a été appelé)' : ''));
    }
    verifier('photo : un fichier qui n\'est pas une photo lisible rend une erreur, sans appeler le modèle ni écrire au journal',
      fautes.length === 0, fautes.join(' | '));
  }

  /* LA COPIE D'UN DM SUR PAPIER : chaque page part en bloc « image »,
     annoncée par son numéro et ses dimensions, AVANT le texte (l'énoncé, la
     correction de référence) ; la réponse est VALIDÉE champ par champ — une
     page qui n'existe pas, un rectangle qui sort de l'image, une forme ou un
     type inconnus ne se dessinent pas au hasard ; le journal ne garde ni
     image ni correction. */
  {
    const avant = e.requetes.length;
    j = await jouer('copie', TEXTES.copie);
    const q = e.requetes.length > avant ? e.requetes[e.requetes.length - 1] : null;
    const c = q && q.corps.messages && q.corps.messages[0] && q.corps.messages[0].content;
    const forme = Array.isArray(c) ? c.map(b => b.type === 'image' ? 'image:' + b.source.media_type : (/^Page \d+ \(\d+ × \d+ pixels\)/.test(b.text) ? 'page:' + b.text : 'texte')).join(' | ') : '';
    verifier('copie : chaque page part en image, annoncée par son numéro et ses dimensions, puis l\'énoncé et la correction',
      forme === 'page:Page 1 (1000 × 1400 pixels) : | image:image/png | page:Page 2 (800 × 1100 pixels) : | image:image/jpeg | texte'
        && /Étudie le signe/.test(c[4].text) && /\(x \+ 1\)e\^x/.test(c[4].text), forme);
    const sys = q && q.corps ? String(q.corps.system || '') : '';
    verifier('copie : la consigne demande le JSON des remarques placées au plus serré, avec leurs conséquences, et de ne pas donner la solution',
      /"remarques"/.test(sys) && /"suites"/.test(sys) && /SEULEMENT l'écriture fautive/.test(sys) && /souligner/.test(sys) && /encadrer/.test(sys) && /Ne donne PAS la bonne réponse/.test(sys) && /Ne réclame JAMAIS de phrase de conclusion/.test(sys) && !/conclusion fausse ou absente/.test(sys), sys.slice(0, 200));
    /* LA BONNE OCCURRENCE (Turquet, décembre 2026 : deux « + » dans le même
       numérateur, le mauvais souligné sur la photo) : "ligne" désigne laquelle
       AVANT les pixels — l'ordre des champs compte, le modèle écrit de gauche
       à droite —, et un signe seul se montre avec le terme qui le suit. */
    verifier('copie : la consigne fait désigner la bonne occurrence de l\'écriture fautive ("ligne", entre ⟦ et ⟧) avant ses pixels, et montrer un signe seul avec le terme qui le suit',
      /LA BONNE OCCURRENCE/.test(sys) && /UN SIGNE SEUL/.test(sys) && /"cite": "[^"]*", "ligne": "[^"]*⟦[^"]*⟧[^"]*", "x":/.test(sys), sys.slice(0, 200));
    /* AUCUN OUBLI, ET RIEN SUR UNE LIGNE QUI NE SERT PAS (Turquet, décembre 2026) */
    verifier('copie : la consigne interdit de signaler un oubli et de commenter une ligne qui n\'est pas indispensable à la résolution',
      /Ne signale JAMAIS un oubli/.test(sys) && /Ne commente QUE les lignes INDISPENSABLES à la résolution/.test(sys) && !/"oubli"/.test(sys) && !/Pour un OUBLI/.test(sys), sys.slice(0, 200));
    verifier('copie : la consigne demande un indice par remarque, et range les questions à finir dans "a_finir", jamais dans les remarques',
      /"indice"/.test(sys) && /"a_finir"/.test(sys) && /Jamais la valeur attendue/.test(sys) && /ne sont PAS des remarques/.test(sys), sys.slice(0, 200));
    const R = j.remarques || [];
    verifier('copie : l\'élève reçoit le bilan et les remarques, validées (page, rectangle borné, écriture citée, conséquences bornées à la page de l\'erreur, forme, type) — et la remarque « oubli » est retirée ; les questions à finir arrivent avec leur indice',
      j.bilan === 'Ta dérivée est juste. Un point à revoir.' && R.length === 3
        && JSON.stringify(R[0]) === JSON.stringify({ page: 1, x: 100, y: 400, l: 500, h: 80, suites: [{ x: 300, y: 600, l: 120, h: 70 }, { x: 900, y: 1300, l: 100, h: 100 }], cite: '−10', forme: 'encadrer', type: 'erreur', question: '2', commentaire: 'Le signe de x + 1 est faux pour x < −1.', indice: 'Fais le tableau de signes de x + 1.' })
        && R[1].indice === '' && JSON.stringify(j.a_finir) === JSON.stringify([{ question: '3', indice: 'Commence par calculer f(0).' }, { question: '', indice: 'Reprends la dérivée du produit.' }])
        && JSON.stringify(R[1].suites) === '[]' && R[1].cite === '' && JSON.stringify(R[2].suites) === '[]'
        && R[1].page === 2 && R[1].x + R[1].l <= 800 && R[1].y + R[1].h <= 1100 && R[1].forme === 'souligner' && R[1].type === 'imprecision'
        && !R.some(m => /question 5/.test(m.commentaire))
        && R[2].page === 0 && R[2].l === 0 && R[2].forme === 'encadrer' && R[2].type === 'erreur',
      JSON.stringify(j));
    const l = lignes[lignes.length - 1];
    const ligne = l && l.nouvelles[0] ? JSON.stringify(l.nouvelles[0].ligne) : '';
    verifier('copie : le journal note la relecture (ensemble « copie », nombre de pages), jamais les images',
      /"ensemble":"copie"/.test(ligne) && /\[copie, 2 page\(s\)\]/.test(ligne) && !ligne.includes(PIXEL), ligne.slice(0, 300));
    e.scenario = () => ({ reponse: reponseModele('Ta copie est très bien, bravo !') });
    const n = e.journal.length;
    const r = await appel(h, e, DEMANDES.copie);
    verifier('copie : une réponse qui n\'est pas le JSON demandé rend une erreur, jamais une copie « sans remarque »',
      r.json && typeof r.json.error === 'string' && /illisible/.test(r.json.error) && !('remarques' in r.json) && e.journal.length === n + 1,
      r.texte.slice(0, 200));
  }
  /* LA COPIE RECOPIÉE EN UN SEUL DOCUMENT (Turquet, décembre 2026) : chaque
     réponse sous son exercice et sa question, l'erreur en [[Rk]], ses
     conséquences en [[Ok]] — k suit la remarque dans la liste RENDUE ; la
     balise d'une remarque écartée tombe, le texte reste. Une réponse coupée
     dans la copie recopiée garde ses remarques. */
  {
    const copie = ', "copie": [{"exercice": "", "question": "2", "lignes": ["f\u2032(x) = [[R1]]\u221210[[/R1]]x", "f\u2032(x) < 0 donc [[O1]]f d\u00e9croissante[[/O1]]", 42, ""]},'
      + ' {"exercice": "", "question": "4", "lignes": ["[[R3]]x = 2[[/R3]] et [[R4]]y = 1[[/R4]] [[B1]]rien[[/B1]]"]},'
      + ' {"exercice": "", "question": "5", "lignes": []}, "rien"]}';
    e.scenario = () => ({ reponse: reponseModele(TEXTES.copie.replace(/\}$/, copie)) });
    const r = await appel(h, e, DEMANDES.copie);
    const C = (r.json || {}).copie;
    const q = e.requetes[e.requetes.length - 1], sys = q ? String(q.corps.system || '') : '';
    verifier('copie : la consigne demande la copie recopiée question par question, fidèlement, l\'erreur en [[Rk]] et ses conséquences en [[Ok]]',
      /"copie"/.test(sys) && /\[\[Rk\]\]/.test(sys) && /\[\[Ok\]\]/.test(sys) && /FIDÈLEMENT/.test(sys) && /EN DERNIER/.test(sys), sys.slice(-600));
    verifier('copie : la copie recopiée revient validée — les lignes vides ou non textuelles écartées, une entrée sans ligne écartée, les marques renumérotées comme les remarques rendues (l\'« oubli » écarté), toute autre balise retirée',
      JSON.stringify(C) === JSON.stringify([{ exercice: '', question: '2', lignes: ['f\u2032(x) = [[R1]]\u221210[[/R1]]x', 'f\u2032(x) < 0 donc [[O1]]f d\u00e9croissante[[/O1]]', '42'] },
        { exercice: '', question: '4', lignes: ['x = 2 et [[R3]]y = 1[[/R3]] rien'] }]) && (r.json.remarques || []).length === 3,
      JSON.stringify(C));
    /* LES FORMULES DE LA COPIE RECOPIÉE (Word, décembre 2026) : la consigne les
       demande en LaTeX entre \\( \\), les balises DANS la formule ; un
       antislash simple (« \\frac » écrit sans le doubler dans le JSON) devenait
       au parse un saut de page : la commande est rendue. */
    verifier('copie : la consigne demande les formules de la copie recopiée en LaTeX entre \\( \\), les balises DANS la formule, jamais une formule coupée',
      /Dans ces lignes SEULEMENT, chaque écriture mathématique s'écrit en LaTeX entre \\\( et \\\)/.test(sys) && /balises se posent DANS la formule, sans jamais la couper/.test(sys) && /CHAQUE remarque a sa balise dans "copie"/.test(sys)
        && sys.includes('\\(\\frac{2(x+5) [[R1]]+[[/R1]] 2x}{(x+5)^2}\\)') && !/HORS des formules|coupe la formule/.test(sys), sys.slice(-900));
    e.scenario = () => ({ reponse: reponseModele(TEXTES.copie.replace(/\}$/, ', "copie": [{"exercice": "", "question": "2", "lignes": ["\\\\(x =\\\\) [[R1]]\\(\\frac{1}{4} \\times 2\\)[[/R1]]"]}]}')) });
    const rl = await appel(h, e, DEMANDES.copie);
    const L0 = (((rl.json || {}).copie || [])[0] || {}).lignes || [];
    verifier('copie : un « \\frac » ou un « \\times » à un seul antislash dans le JSON du modèle revient en LaTeX, pas en caractère de contrôle',
      L0.length === 1 && L0[0] === '\\(x =\\) [[R1]]\\(\\frac{1}{4} \\times 2\\)[[/R1]]', JSON.stringify(L0));
    /* L'ARBRE PONDÉRÉ recopié en une ligne [[ARBRE]] (décembre 2026) : la consigne le demande ; la balise
       revient (la seule balise d'une autre sorte gardée, et en tête seulement), sa probabilité fausse renumérotée, la ligne au-delà de 400 caractères */
    const longue = 'A : 0,3 ; ' + Array.from({ length: 30 }, (_, k) => 'A \u2192 B' + k + ' : 0,01').join(' ; ');
    e.scenario = () => ({ reponse: reponseModele(TEXTES.copie.replace(/\}$/, ', "copie": [{"exercice": "", "question": "1", "lignes": ["[[ARBRE]] A : 0,3 ; A \u2192 B : [[R1]]0,4[[/R1]] [[ARBRE]]", "[[ARBRE]] ' + longue + '"]}]}')) });
    const ra = await appel(h, e, DEMANDES.copie);
    const LA = (((ra.json || {}).copie || [])[0] || {}).lignes || [];
    const sysA = String((e.requetes[e.requetes.length - 1] || { corps: {} }).corps.system || '');
    verifier('copie : la consigne demande l\'arbre pondéré en une ligne [[ARBRE]], chaque branche par son chemin et sa probabilité ; la balise revient, en tête seulement, la probabilité fausse balisée, et la ligne d\'un arbre n\'est pas coupée à 400 caractères',
      /UN ARBRE PONDÉRÉ/.test(sysA) && /\[\[ARBRE\]\] A : 0,3 ;/.test(sysA) && LA.length === 2 && LA[0] === '[[ARBRE]] A : 0,3 ; A \u2192 B : [[R1]]0,4[[/R1]]'
        && LA[1] === '[[ARBRE]] ' + longue && LA[1].length > 400, JSON.stringify(LA).slice(0, 300));
    const coupe = TEXTES.copie.replace(/\}$/, ', "copie": [{"exercice": "", "question": "2", "lignes": ["f\u2032(x) = [[R1]]\u22121');
    e.scenario = () => ({ reponse: reponseModele(coupe) });
    const r2 = await appel(h, e, DEMANDES.copie);
    verifier('copie : une réponse coupée dans la copie recopiée garde son bilan et ses remarques, sans copie recopiée',
      r2.json && r2.json.bilan === 'Ta dérivée est juste. Un point à revoir.' && (r2.json.remarques || []).length === 3 && JSON.stringify(r2.json.copie) === '[]', r2.texte.slice(0, 300));
  }
  /* LE DEVOIR ENTIER SUR PAPIER (décembre 2026) : un barème part avec la
     copie, et les MODÈLES DU SITE ; le modèle rend les points de chaque
     exercice, BORNÉS ici au demi-point et à leur maximum — un exercice sans
     points n'en reçoit pas d'inventés. Et sans barème, aucune note ne
     revient : la copie d'un exercice seul ne se note pas. */
  {
    const avant = e.requetes.length;
    const reponse = TEXTES.copie.replace(/\]\}$/, '], "points": [{"page": 1, "exercice": "1", "points": 4.3}, {"page": 2, "exercice": "1", "points": 7},'
      + ' {"page": 2, "exercice": "2", "points": 14}, {"page": 9, "exercice": "1", "points": 2}, {"page": 1, "exercice": "9", "points": 5}]}');
    e.scenario = () => ({ reponse: reponseModele(reponse) });
    const r = await appel(h, e, Object.assign({}, DEMANDES.copie, {
      modeles: 'Modèle de rédaction du site : 4x − 10 = 1 ⟺ 4x = 11 ⟺ x = 11/4',
      bareme: [{ exercice: '1', titre: 'Dérivée', sur: 10 }, { exercice: '2', titre: 'Signe', sur: 10 }, { exercice: '3', titre: 'Limite', sur: 10 }] }));
    const q = e.requetes.length > avant ? e.requetes[e.requetes.length - 1] : null;
    const c = q && q.corps.messages[0].content, txt = Array.isArray(c) ? c[c.length - 1].text : '';
    const sys = q ? String(q.corps.system || '') : '';
    verifier('copie du devoir entier : le barème et les modèles du site partent avec l\'énoncé, la consigne demande les points de chaque exercice et des indices pris aux modèles',
      /BARÈME :\nExercice 1 \(Dérivée\) : sur 10 points\nExercice 2 \(Signe\) : sur 10 points\nExercice 3/.test(txt) && /MODÈLES DU SITE/.test(txt) && /4x = 11/.test(txt)
        && /"points"/.test(sys) && /SUR CETTE PAGE/.test(sys) && /Ex\. 2 — 1\.a/.test(sys) && /MODÈLES DU SITE/.test(sys) && /Nomme l'étape du modèle/.test(sys),
      txt.slice(-400) + ' || ' + sys.slice(-300));
    const N = (r.json || {}).notes, PP = (r.json || {}).points;
    verifier('copie du devoir entier : les points rendus PAGE PAR PAGE sont bornés au demi-point, chaque exercice à son barème (pages servies dans l\'ordre), une page ou un exercice inconnus écartés',
      JSON.stringify(PP) === JSON.stringify([{ page: 1, exercice: '1', points: 4.5 }, { page: 2, exercice: '1', points: 5.5 }, { page: 2, exercice: '2', points: 10 }])
        && Array.isArray(r.json.remarques), r.texte.slice(0, 400));
    verifier('copie du devoir entier : les points de chaque exercice en découlent, un exercice absent de la copie vaut 0',
      JSON.stringify(N) === JSON.stringify([{ exercice: '1', points: 10, sur: 10 }, { exercice: '2', points: 10, sur: 10 }, { exercice: '3', points: 0, sur: 10 }]),
      JSON.stringify(N));
    e.scenario = () => ({ reponse: reponseModele(reponse) });
    const r2 = await appel(h, e, DEMANDES.copie);
    const q2 = e.requetes[e.requetes.length - 1];
    verifier('copie d\'un exercice seul : ni barème ni note',
      r2.json && !('notes' in r2.json) && !('points' in r2.json) && !/NOTE PROPOSÉE/.test(String(q2.corps.system || '')), r2.texte.slice(0, 200));
  }
  /* LE DOCUMENT CORRIGÉ (.odt, décembre 2026) : le texte tapé par l'élève
     part SANS pages (« document ») ; la consigne le dit, le texte arrive entre
     ses bornes, aucune image ne part ; une remarque placée sur une page est
     ramenée à la page 0 ; les points se donnent pour la page 1 (le document
     entier) ; la réponse le signale (« document: true »). Une copie ET un
     document, ou un document trop long, sont refusés sans appeler le modèle. */
  {
    const avant = e.requetes.length;
    const reponse = TEXTES.copie.replace(/\]\}$/, '], "points": [{"page": 1, "exercice": "1", "points": 6}, {"page": 2, "exercice": "1", "points": 3}]}');
    e.scenario = () => ({ reponse: reponseModele(reponse) });
    const doc = 'Exercice 1 — Question 1\n4x − 10 = 1\n4x = 11\nx = 11/4';
    const r = await appel(h, e, Object.assign({}, DEMANDES.copie, { images: [], document: doc, bareme: [{ exercice: '1', titre: 'Équation', sur: 10 }] }));
    const q = e.requetes.length > avant ? e.requetes[e.requetes.length - 1] : null;
    const c = q && q.corps.messages[0].content;
    const txt = Array.isArray(c) ? c.map(x => x.text || '').join(' ') : String(c || '');
    const images = Array.isArray(c) ? c.filter(x => x.type === 'image').length : 0;
    const sys = q ? String(q.corps.system || '') : '';
    const j = r.json || {};
    verifier('copie en document .odt : le texte de l\'élève part entre ses bornes, sans image, la consigne le dit (page 0, points sur la page 1)',
      !!q && images === 0 && /DÉBUT DU DOCUMENT[^]*x = 11\/4\nFIN DU DOCUMENT/.test(txt) && /DOCUMENT TAPÉ/.test(sys) && /"page" vaut 0/.test(sys),
      txt.slice(-300) + ' || ' + sys.slice(-300));
    verifier('copie en document .odt : la réponse dit « document », les remarques sont sans page, les points de la page 1 seuls comptent',
      j.document === true && Array.isArray(j.remarques) && j.remarques.length === 3 && j.remarques.every(m => m.page === 0 && m.l === 0 && m.suites.length === 0)
        && JSON.stringify(j.points) === JSON.stringify([{ page: 1, exercice: '1', points: 6 }]),
      r.texte.slice(0, 400));
    const l = e.journal[e.journal.length - 1];
    verifier('copie en document .odt : le journal note un document et sa longueur, pas son texte',
      !!l && /\[copie, document de \d+ caractères\]/.test(JSON.stringify(l)) && !/11\/4/.test(JSON.stringify(l)), JSON.stringify(l).slice(0, 300));
    const r2 = await appel(h, e, Object.assign({}, DEMANDES.copie, { document: doc }));
    e.scenario = () => ({ reponse: reponseModele(TEXTES.copie) });
    const n = e.requetes.length;
    const r3 = await appel(h, e, Object.assign({}, DEMANDES.copie, { images: [], document: 'x'.repeat(30001) }));
    const r4 = await appel(h, e, DEMANDES.copie);
    verifier('copie en document .odt : une copie ET un document, ou un document trop long, sont refusés sans appeler le modèle ; une copie en photos ne dit pas « document »',
      r2.json && /pas les deux/.test(r2.json.error || '') && r3.json && /trop long/.test(r3.json.error || '') && e.requetes.length === n + 1 && r4.json && !('document' in r4.json),
      [r2.texte, r3.texte, r4.texte].map(t => (t || '').slice(0, 120)).join(' | '));
  }
  {
    const fautes = [];
    const neuf = Array.from({ length: (COPIE_PAGES_MAX || 16) + 1 }, () => ({ data: PIXEL, media_type: 'image/png', l: 10, h: 10 }));
    const lourd = Array.from({ length: 5 }, () => ({ data: 'A'.repeat(3999996), media_type: 'image/png', l: 10, h: 10 }));
    const mauvais = [
      ['aucune page', { images: [] }],
      ['une page de trop (' + ((COPIE_PAGES_MAX || 16) + 1) + ')', { images: neuf }],
      ['une page en PDF', { images: [{ data: PIXEL, media_type: 'application/pdf', l: 10, h: 10 }] }],
      ['une page qui n\'est pas du base64', { images: [{ data: 'pas <du> base64 !', media_type: 'image/png' }] }],
      ['une copie trop lourde en tout', { images: lourd }],
      ['un énoncé vide', { question: '' }],
    ];
    for(const [nom, change] of mauvais){
      e.scenario = () => ({ reponse: reponseModele(TEXTES.copie) });
      const q = e.requetes.length, n = e.journal.length;
      const r = await appel(h, e, Object.assign({}, DEMANDES.copie, change));
      const k = r.json || {};
      if(e.requetes.length !== q || e.journal.length !== n || typeof k.error !== 'string' || k.remarques)
        fautes.push(nom + ' → ' + (r.texte || '').slice(0, 120) + (e.requetes.length !== q ? ' (le modèle a été appelé)' : ''));
    }
    verifier('copie : des pages absentes, trop nombreuses, illisibles ou trop lourdes rendent une erreur, sans appeler le modèle',
      fautes.length === 0, fautes.join(' | '));
  }

  /* Une ligne par appel, au nom de l'élève : c'est elle que comptent les
     quotas, et elle que lit le professeur. */
  const fautes = lignes.filter(l => l.nouvelles.length !== 1
      || l.nouvelles[0].table !== 'corrections_ia'
      || String(l.nouvelles[0].ligne.eleve_id) !== String(l.eleve))
    .map(l => l.action + ' : ' + JSON.stringify(l.nouvelles));
  verifier('chaque appel réussi écrit UNE ligne dans corrections_ia, au nom de l\'élève',
    lignes.length > 0 && fautes.length === 0, lignes.length ? fautes.join(' | ') : 'rien mesuré');
}

/* ---------------------------------------------------------------------------
   3. REFUS ET COUPURES
   -------------------------------------------------------------------------
   Deux fins de Haiku 5.5 rendent un HTTP 200 sans réponse exploitable : le
   REFUS d'un classificateur de sécurité (stop_reason « refusal », content
   souvent vide, et aucun repli côté serveur), et la COUPURE (stop_reason
   « max_tokens »), parfois avant le moindre texte. Dans les deux cas l'élève
   doit lire une ERREUR — jamais un « correct: true », jamais le texte de
   secours « Je n'ai pas de conseil », jamais un JSON coupé recopié brut. Les
   pages affichent d.error, et pour « verif » basculent sur leur juge local. */
titre('3. REFUS, COUPURES ET RÉPONSES ILLISIBLES');
{
  const e = etatNeuf();
  const h = await charger(e);
  /* Chaque cas exige trois choses : la réponse du faux modèle a bien été
     SERVIE (une requête de plus — sinon une erreur rendue AVANT le modèle, par
     une garde, satisferait le contrôle sans qu'il ait rien mesuré), le message
     PROPRE au cas, et jamais un « correct: true ». */
  async function cas(action, scenario, opts){
    e.scenario = scenario;
    const n = e.journal.length, t = e.traces.length, q = e.requetes.length;
    const corps = (opts && opts.corps) || DEMANDES[action];
    const r = await appel(h, e, corps);
    return { r, j: r.json || {}, servi: e.requetes.length === q + 1,
             lignes: e.journal.slice(n), traces: e.traces.slice(t) };
  }
  function exiger(intitule, c, message, autres){
    const d = [];
    if(!c.servi) d.push('rien mesuré : la réponse du faux modèle n\'a pas été servie');
    if(typeof c.j.error !== 'string' || !message.test(c.j.error)) d.push('message : ' + c.r.texte);
    if(c.j.correct === true) d.push('correct: true rendu');
    (autres || []).forEach(a => { if(a) d.push(a); });
    verifier(intitule, d.length === 0, d.join(' ; '));
  }
  const REFUS = /n.a pas pu (relire|donner|répondre)/;
  const refus = details => ({ id: 'msg_banc', type: 'message', role: 'assistant', model: MODELE_EXIGE, content: [],
                              stop_reason: 'refusal', stop_details: details, usage: { input_tokens: 10, output_tokens: 0 } });
  const GH = { type: 'refusal', category: 'general_harms', explanation: 'déclinée' };

  /* Le REFUS, sous ses trois formes : content vide (avant toute sortie),
     content partiel (après un début de réflexion — ou de texte), et
     stop_details à null. Une fonction qui guetterait « content vide » au lieu
     de stop_reason, ou lirait stop_details sans garde, passait le banc
     (relecture d'octobre 2026). */
  let c = await cas('verif', () => ({ reponse: refus(GH) }));
  exiger('un refus du modèle sur « verif » rend une erreur qui le dit, jamais correct: true', c, REFUS);
  verifier('le refus est journalisé dans corrections_ia, catégorie comprise',
    c.lignes.length === 1 && c.lignes[0].table === 'corrections_ia'
      && /refus/i.test(c.lignes[0].ligne.feedback || '') && /general_harms/.test(c.lignes[0].ligne.feedback || '')
      && String(c.lignes[0].ligne.eleve_id) === DEMANDES.verif.eleve_id,
    JSON.stringify(c.lignes));
  verifier('le refus laisse une trace dans les journaux de la fonction, catégorie comprise',
    c.traces.some(x => /general_harms/.test(x)), JSON.stringify(c.traces));

  c = await cas('verif', () => ({ reponse: reponseModele(null, { stop: 'refusal', details: GH }) }));
  exiger('un refus survenu APRÈS la réflexion (content partiel) rend la même erreur', c, REFUS);

  c = await cas('verif', () => ({ reponse: reponseModele('{"correct": true, "feedback": "Bravo', { stop: 'refusal', details: GH }) }));
  exiger('un refus survenu au milieu du texte ne montre rien de ce texte', c, REFUS,
    [/Bravo/.test(c.r.texte) ? 'le texte partiel est montré à l\'élève' : null]);

  c = await cas('verif', () => ({ reponse: refus(null) }));
  exiger('un refus sans stop_details rend la même erreur, et se journalise', c, REFUS,
    [c.lignes.length === 1 && /refus/i.test(c.lignes[0].ligne.feedback || '') ? null : 'journal : ' + JSON.stringify(c.lignes)]);

  /* Le message suit ce que l'élève a fait : l'indice est fabriqué par la page,
     l'élève n'a rien à reformuler. */
  c = await cas('conseil', () => ({ reponse: refus(GH) }));
  exiger('un refus sur l\'indice du bouton Conseil dit qu\'aucun indice n\'a pu être donné, sans texte de secours', c, /n.a pas pu donner d.indice/,
    [/pas de conseil/.test(c.r.texte) ? 'le texte de secours « Je n\'ai pas de conseil » est rendu' : null]);
  const question = QUESTIONS.find(x => x.texte);
  if(question){
    c = await cas('conseil', () => ({ reponse: refus(GH) }), { corps: { eleve_id: 'e2', action: 'conseil', contexte: question.texte + ' Sa question : « pourquoi ? »' } });
    exiger('un refus sur une question d\'élève l\'invite à la reformuler', c, /n.a pas pu répondre à cette question/);
  }else verifier('un refus sur une question d\'élève l\'invite à la reformuler', false, 'rien mesuré : aucun marqueur MISSION lu dans les pages');

  /* La COUPURE : la réflexion a pris toute la borne, ou le JSON d'un verdict
     s'arrête au milieu, le « true » déjà écrit. Ni le deviner, ni le montrer. */
  c = await cas('conseil', () => ({ reponse: reponseModele(null, { stop: 'max_tokens' }) }));
  exiger('une coupure (max_tokens, la réflexion seule) rend une erreur qui le dit', c, /coupée/,
    [c.lignes.length === 1 && /coup/i.test(c.lignes[0].ligne.feedback || '') ? null : 'journal : ' + JSON.stringify(c.lignes)]);
  c = await cas('verif', () => ({ reponse: reponseModele('{"correct": true, "feedb', { stop: 'max_tokens' }) }));
  exiger('une coupure au milieu du JSON de « verif » rend une erreur, ni correct: true ni le JSON brut', c, /coupée/,
    [/feedb/.test(c.r.texte) ? 'le JSON coupé est montré à l\'élève' : null]);

  /* La réponse ILLISIBLE : un 200 sans texte, ou un texte qui n'est pas le
     JSON demandé. La fonction rendait jusqu'ici un verdict « faux » de
     secours — ou la prose du modèle (« bravo ! ») comptée fausse : copie
     verrouillée en Terminale, juge local de la Seconde et de la Première
     court-circuité. Une erreur, comme le refus. */
  c = await cas('verif', () => ({ reponse: reponseModele(null) }));
  exiger('une réponse sans texte sur « verif » rend une erreur, jamais un verdict', c, /illisible/,
    ['correct' in c.j ? 'un verdict est rendu : correct = ' + c.j.correct : null,
     c.lignes.length === 1 && /illisible/.test(c.lignes[0].ligne.feedback || '') ? null : 'journal : ' + JSON.stringify(c.lignes)]);
  c = await cas('verif', () => ({ reponse: reponseModele('Ta réponse x = 3 est correcte, bravo !') }));
  exiger('un texte qui n\'est pas le JSON demandé, sur « verif », rend une erreur, jamais correct: false', c, /illisible/,
    ['correct' in c.j ? 'un verdict est rendu : correct = ' + c.j.correct : null]);
  c = await cas('redaction', () => ({ reponse: reponseModele('{"correct": true, "feedback": "Tout y est."}') }));
  exiger('une rédaction jugée sans ses critères rend une erreur', c, /illisible/);
  c = await cas('conseil', () => ({ reponse: reponseModele(null) }));
  exiger('un indice sans texte rend une erreur, pas le texte de secours', c, /illisible/,
    [/pas de conseil/.test(c.r.texte) ? 'le texte de secours est rendu' : null]);

  /* Les erreurs HTTP : une SURCHARGE se réessaie (Haiku 5.5 n'a aucun repli
     côté serveur), une erreur de CONFIGURATION concerne le professeur ; aucune
     des deux ne demande à l'élève de vérifier une clé d'API. Le code reste
     dans le message : c'est lui que la notice apprend à lire. */
  c = await cas('verif', () => ({ statut: 529, corps: '{"type":"error","error":{"type":"overloaded_error","message":"Overloaded"}}' }));
  exiger('une surcharge (HTTP 529) dit de réessayer, et cite le code', c, /sollicitée.*529/,
    [/clé API/.test(c.r.texte) ? 'l\'élève lit « clé API »' : null]);
  c = await cas('verif', () => ({ statut: 404, corps: '{"type":"error","error":{"type":"not_found_error","message":"model"}}' }));
  exiger('une erreur de configuration (HTTP 404) dit de prévenir le professeur, et cite le code', c, /mal configurée.*404/,
    [/clé API/.test(c.r.texte) ? 'l\'élève lit « clé API »' : null]);

  c = await cas('conseil', () => ({ leve: 'ECONNRESET' }));
  exiger('un fetch qui lève rend « Impossible de joindre l\'IA »', c, /Impossible de joindre l.IA/);
}

/* ---------------------------------------------------------------------------
   4. LES GARDES AVANT LE MODÈLE
   -------------------------------------------------------------------------
   Chaque garde doit arrêter la demande AVANT le modèle : zéro requête au faux
   modèle. Le témoin, d'abord : le même appel, sans garde, l'atteint bien —
   sans lui, « zéro requête » ne prouverait rien. Et là où une borne se joue,
   ses deux bords : à la borne, refusé ; juste en dessous, servi. */
titre('4. LES GARDES AVANT LE MODÈLE');
{
  async function garde(intitule, preparer, corps, opts, attendu){
    const e = etatNeuf();
    preparer(e);
    const h = await charger(e);
    const r = await appel(h, e, corps, opts);
    const j = r.json || {};
    const n = e.requetes.length;
    if(attendu === 'servi'){
      verifier(intitule, n === 1 && !j.error, n + ' requête(s) au modèle — ' + r.texte);
    }else{
      verifier(intitule, n === 0 && typeof j.error === 'string' && j.error.length > 0,
        n + ' requête(s) au modèle — ' + r.texte);
    }
  }
  const rien = () => {};

  await garde('témoin : sans garde, le même appel atteint le modèle', rien, DEMANDES.verif, {}, 'servi');

  await garde('un élève inconnu n\'atteint pas le modèle', rien,
    Object.assign({}, DEMANDES.verif, { eleve_id: 'inconnu' }), {}, 'refuse');

  if(DAILY_LIMIT_PER_ELEVE > 0){
    await garde('quota journalier atteint (' + DAILY_LIMIT_PER_ELEVE + ', lu dans la source) : rien ne part',
      e => { e.compteEleve = DAILY_LIMIT_PER_ELEVE; }, DEMANDES.verif, {}, 'refuse');
    await garde('juste sous le quota journalier (' + (DAILY_LIMIT_PER_ELEVE - 1) + '), l\'appel passe',
      e => { e.compteEleve = DAILY_LIMIT_PER_ELEVE - 1; }, DEMANDES.verif, {}, 'servi');
  }else verifier('quota journalier', false, 'rien mesuré : DAILY_LIMIT_PER_ELEVE introuvable dans la source');

  if(HOURLY_GLOBAL_LIMIT > 0){
    await garde('plafond horaire atteint (' + HOURLY_GLOBAL_LIMIT + ', lu dans la source) : rien ne part',
      e => { e.compteGlobal = HOURLY_GLOBAL_LIMIT; }, DEMANDES.verif, {}, 'refuse');
    await garde('juste sous le plafond horaire (' + (HOURLY_GLOBAL_LIMIT - 1) + '), l\'appel passe',
      e => { e.compteGlobal = HOURLY_GLOBAL_LIMIT - 1; }, DEMANDES.verif, {}, 'servi');
  }else verifier('plafond horaire', false, 'rien mesuré : HOURLY_GLOBAL_LIMIT introuvable dans la source');

  await garde('une origine étrangère n\'atteint pas le modèle', rien, DEMANDES.verif,
    { origine: 'https://exemple.invalid' }, 'refuse');

  if(MAX_CTX > 0){
    await garde('un contexte de conseil au-delà de MAX_CTX (' + MAX_CTX + ', lu dans la source) n\'atteint pas le modèle', rien,
      Object.assign({}, DEMANDES.conseil, { contexte: 'a'.repeat(MAX_CTX + 1) }), {}, 'refuse');
    await garde('un contexte de conseil de MAX_CTX caractères tout juste est servi', e => {
      e.scenario = () => ({ reponse: reponseModele(TEXTES.conseil) });
    }, Object.assign({}, DEMANDES.conseil, { contexte: 'a'.repeat(MAX_CTX) }), {}, 'servi');
  }else verifier('borne MAX_CTX', false, 'rien mesuré : MAX_CTX introuvable dans la source');

  await garde('sans clé ANTHROPIC_API_KEY, rien ne part', e => { delete e.env.ANTHROPIC_API_KEY; },
    DEMANDES.verif, {}, 'refuse');

  /* Le préflight du navigateur : sans un 200, la page ne peut même pas
     poser sa question. */
  {
    const e = etatNeuf();
    const h = await charger(e);
    const r = await appel(h, e, null, { methode: 'OPTIONS' });
    verifier('la requête OPTIONS de préflight rend 200, sans rien demander au modèle',
      r.statut === 200 && e.requetes.length === 0
        && r.entetes.get('access-control-allow-origin') === ORIGINE,
      'statut ' + r.statut + ', ' + e.requetes.length + ' requête(s), allow-origin '
        + r.entetes.get('access-control-allow-origin'));
  }
}

verifier('aucun appel réseau n\'est sorti du faux modèle', etrangers.length === 0,
  etrangers.length + ' appel(s) vers ' + Array.from(new Set(etrangers)).join(', '));

console.log('\n──────────────────────────────────────────────────────────');
if(echecs){
  console.log('✗ ' + echecs + ' échec(s) sur ' + controles + ' contrôles. NE PAS déployer.');
  process.exit(1);
}
console.log('✓ ' + controles + ' contrôles passés. La fonction peut être déployée.');
})().catch(e => { console.error('\n' + (e && e.stack || e)); process.exit(1); });
