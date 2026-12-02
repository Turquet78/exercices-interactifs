/* ============================================================================
   BANC DE L'INDICE DE SIGNE — une erreur de signe seule se corrige par l'élève
   ============================================================================
       node tests/signe.js <fichier.html>

   LA RÈGLE (décembre 2026, #signe-indice en fin de chaque page) : en
   entraînement, quand « Vérifier » ne trouve fausses que des cases dont le
   SIGNE seul est faux, la vérification est défaite — rien n'est compté, la
   question reste ouverte, les saisies restent — et chaque case en cause
   s'entoure d'orange, « signe ? » au-dessus. La vérification suivante est
   ordinaire.

   LE GESTE RISQUÉ est le retour en arrière : la porte remet la photo d'avant
   (test, saisies) par le geste de la reprise (afficherQuestionEnCours,
   remettreSaisies). Un exercice que ce geste remet mal perdrait le travail
   de l'élève. Le banc l'éprouve donc sur CHAQUE exercice du menu, en deux
   temps, dans un vrai Chromium :

   1. LE RETOUR, FORCÉ (window.indiceSigneForcer) : une copie remplie de « 3 »,
      « Vérifier » ; la porte prend toute case fausse pour une erreur de signe.
      Exigé : aucune réponse ni aucun point de plus, la question ouverte, le
      même écran, chaque saisie à sa place, la figure inchangée (ses tracés
      SVG comptés), les cases en cause entourées — et rien qui bouge 2,5 s
      plus tard (une minuterie orpheline passerait à la suite). Puis
      « Vérifier » encore : la correction ordinaire.
   2. LA RECONNAISSANCE, VRAIE : la même séance relancée (tirage à graine),
      chaque case fausse reçoit la correction que la page avait écrite, une
      seule l'opposé ; « Vérifier » doit donner l'indice sur elle, et la case
      remise au bon signe, la question juste.

   Un exercice où la porte ne s'applique pas (aucune case fausse lisible, un
   choix, une figure) est compté « hors champ », pas en échec : la porte n'y
   agit pas. Le banc exige d'avoir mesuré.

   AUCUN TEST NE TOUCHE LA VRAIE BASE (ouvrir() du banc navigateur).
   SIGNE_EXERCICES=id1,id2 restreint le banc. Sortie 0 si tout passe, 1 sinon.
   ========================================================================== */
const { mathlive } = require('./mathlive-cache');
const { ouvrir, connecter, CIBLE, P } = require('./navigateur');

const DM = 'dm_controle_du_signe';
let echecs = 0, controles = 0;
function verifier(intitule, condition, detail){
  controles++;
  if(condition){ console.log('   ✓ ' + intitule); }
  else { echecs++; console.log('   ✗ ' + intitule + (detail ? '  → ' + detail : '')); }
}

function graine(id){ let h = 2166136261; for(const c of id){ h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
const SEMER = g => {
  let a = g >>> 0;
  Math.random = function(){ a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
};
const SAUT = () => {
  const on = document.querySelector('section.screen.on'); if(!on) return false;
  const visible = e => { if(!e || e.hidden) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).display !== 'none'; };
  const b = [...on.querySelectorAll('button')].filter(visible)
    .find(x => !x.disabled && /^(Commencer|Démarrer|C'est parti|Niveau 1|J’ai compris|Type 1\b)/.test(x.textContent.trim()));
  if(b){ b.click(); return true; }
  return false;
};

/* Ce que le banc lit de l'écran : l'état de la séance, chaque case (valeur,
   faute), la figure (le nombre de tracés de chaque calque SVG). */
const LIRE = () => {
  const on = document.querySelector('section.screen.on');
  const t = (typeof test !== 'undefined') ? test : {};
  const vis = e => e && e.isConnected && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
  const FAC = '.pose-fac,.hors-note,.dexp-facblock,.dq-mirror,.mp-carry,.carry1,.ret,.asp-ret,.sub-ret,.sub-retb,[data-facultatif],#paveNum,.pave,.dexp2-sheet,.ardoise';
  const cases = on ? [...on.querySelectorAll('input,math-field')].filter(e => vis(e) && !e.disabled && !e.readOnly && !e.closest(FAC) && !/^(hidden|checkbox|radio|button|submit|range|file|color)$/i.test(e.type || '')) : [];
  const val = e => { if(e.tagName === 'MATH-FIELD'){ try{ return e.getValue(); }catch(x){ return e.value; } } return e.value; };
  return {
    ecran: on ? on.id : '', n: (t.answers || []).length, score: t.score || 0, idx: t.idx || 0, locked: !!t.locked,
    fini: !!(document.getElementById('scr-results') || {}).classList && document.getElementById('scr-results').classList.contains('on'),
    vals: cases.map(val),
    faux: cases.map(e => e.classList.contains('bad') || e.classList.contains('sol')),
    indices: on ? on.querySelectorAll('.signe-a-revoir').length : 0,
    rouges: on ? [...on.querySelectorAll('.bad,.sol')].filter(vis).length : 0,
    figure: on ? [...on.querySelectorAll('svg')].filter(vis).map(s => s.querySelectorAll('line,path,circle,polygon,polyline,rect,ellipse,text').length).join(',') : '',
    issue: (window.indiceSigneDernier || {}).issue || '',
    raison: (window.indiceSigneDernier || {}).raison || ''
  };
};
const BOUTON = () => {
  const on = document.querySelector('section.screen.on'); if(!on) return false;
  const vis = e => e && !e.disabled && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
  const b = [...on.querySelectorAll('button')].filter(vis).find(x => /^\s*(re)?(vérifier|valider)\b/i.test(x.textContent || ''));
  if(!b) return false;
  b.click(); return true;
};
/* chaque case vide reçoit « 3 » (une liste, son premier choix) */
const REMPLIR = () => {
  const on = document.querySelector('section.screen.on'); if(!on) return 0;
  const vis = e => e && e.isConnected && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden' && !e.disabled && !e.readOnly;
  let n = 0;
  on.querySelectorAll('input').forEach(i => { if(vis(i) && /^(text|number|tel|)$/.test(i.type || '') && !String(i.value || '').trim()){ i.value = '3'; i.dispatchEvent(new Event('input', { bubbles: true })); n++; } });
  on.querySelectorAll('math-field').forEach(m => { if(vis(m) && !String(m.value || '').trim()){ try{ m.value = '3'; m.dispatchEvent(new Event('input', { bubbles: true })); n++; }catch(e){} } });
  on.querySelectorAll('select').forEach(s => { if(vis(s) && !s.value && s.options.length > 1){ s.selectedIndex = 1; s.dispatchEvent(new Event('change', { bubbles: true })); } });
  return n;
};
/* les corrections que la page a écrites, case par case (null : juste, ou
   illisible) — par l'outil même de la porte */
const CORRECTIONS = () => {
  const on = document.querySelector('section.screen.on');
  const vis = e => e && e.isConnected && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
  const FAC = '.pose-fac,.hors-note,.dexp-facblock,.dq-mirror,.mp-carry,.carry1,.ret,.asp-ret,.sub-ret,.sub-retb,[data-facultatif],#paveNum,.pave,.dexp2-sheet,.ardoise';
  const cases = on ? [...on.querySelectorAll('input,math-field,select')].filter(e => vis(e) && !e.closest(FAC) && !/^(hidden|checkbox|radio|button|submit|range|file|color)$/i.test(e.type || '')) : [];
  const O = window.indiceSigneOutils;
  return cases.map(e => {
    if(!(e.classList.contains('bad') || e.classList.contains('sol'))) return { juste: true };
    const c = O.correctionLue(e);
    return { c: c, tag: e.tagName };
  });
};
/* écrit des valeurs dans les cases, dans l'ordre de LIRE (null : laissée) */
const ECRIRE = vals => {
  const on = document.querySelector('section.screen.on');
  const vis = e => e && e.isConnected && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
  const FAC = '.pose-fac,.hors-note,.dexp-facblock,.dq-mirror,.mp-carry,.carry1,.ret,.asp-ret,.sub-ret,.sub-retb,[data-facultatif],#paveNum,.pave,.dexp2-sheet,.ardoise';
  const cases = [...on.querySelectorAll('input,math-field')].filter(e => vis(e) && !e.disabled && !e.readOnly && !e.closest(FAC) && !/^(hidden|checkbox|radio|button|submit|range|file|color)$/i.test(e.type || ''));
  vals.forEach((v, i) => { const e = cases[i]; if(!e || v === null) return;
    if(e.tagName === 'MATH-FIELD'){ try{ e.setValue(v); }catch(x){ e.value = v; } } else e.value = v;
    e.dispatchEvent(new Event('input', { bubbles: true })); });
  return cases.length;
};

async function lancer(page, id){
  await page.evaluate(SEMER, graine(id));
  const r = await page.evaluate(async a => {
    try{ await lancerDevoirExo(a.DM, a.id, 'train'); return ''; }
    catch(e){ return 'démarrage : ' + (e && e.message || e); }
  }, { id, DM });
  await page.waitForTimeout(250);
  for(let hop = 0; hop < 3; hop++){ if(!await page.evaluate(SAUT)) break; await page.waitForTimeout(400); }
  return r;
}

async function retour(page, id){
  if(await lancer(page, id)) return { hors: 'démarrage' };
  const n = await page.evaluate(REMPLIR);
  if(!n) return { hors: 'aucune case à remplir' };
  /* le curseur dans la première case, comme la porte l'y mettra : une figure
     qui montre ce que dit la case qui a le curseur (le pavage du 8.1.9) se
     compare à elle-même */
  await page.evaluate(() => { const on = document.querySelector('section.screen.on');
    const c = [...on.querySelectorAll('input,math-field')].find(e => e.getClientRects().length && !e.disabled && !e.readOnly && String(e.value || '').trim());
    if(c){ try{ c.focus(); }catch(x){} } });
  await page.waitForTimeout(100);
  const e0 = await page.evaluate(LIRE);
  await page.evaluate(() => { window.indiceSigneActif = true; window.indiceSigneForcer = true; window.indiceSigneDernier = null; });
  const ok = await page.evaluate(BOUTON);
  await page.evaluate(() => { window.indiceSigneForcer = false; });
  if(!ok) return { hors: 'pas de bouton « Vérifier »' };
  await page.waitForTimeout(300);
  const e1 = await page.evaluate(LIRE);
  if(e1.issue !== 'indice') return { hors: 'porte non appliquée (' + (e1.issue || 'rien') + ')' };
  await page.waitForTimeout(2500);
  const e2 = await page.evaluate(LIRE);
  const pb = [];
  if(e1.n !== e0.n || e1.score !== e0.score) pb.push('compté : ' + e0.n + '/' + e0.score + ' → ' + e1.n + '/' + e1.score);
  if(e1.locked) pb.push('question verrouillée');
  if(e1.ecran !== e0.ecran) pb.push('écran ' + e0.ecran + ' → ' + e1.ecran);
  if(JSON.stringify(e1.vals) !== JSON.stringify(e0.vals)) pb.push('saisies changées : ' + JSON.stringify(e0.vals).slice(0, 80) + ' → ' + JSON.stringify(e1.vals).slice(0, 80));
  if(e1.figure !== e0.figure) pb.push('figure changée : ' + e0.figure + ' → ' + e1.figure);
  if(!e1.indices) pb.push('aucune case entourée');
  if(e1.rouges) pb.push(e1.rouges + ' marque(s) rouge/verte restée(s)');
  if(e2.idx !== e1.idx || e2.locked !== e1.locked || e2.n !== e1.n || e2.ecran !== e1.ecran) pb.push('2,5 s plus tard, la séance a bougé (minuterie orpheline ?)');
  /* puis « Vérifier » encore : la correction ordinaire */
  await page.evaluate(() => { window.indiceSigneDernier = null; });
  await page.evaluate(BOUTON);
  await page.waitForTimeout(700);
  const e3 = await page.evaluate(LIRE);
  if(e3.issue === 'indice') pb.push('second indice sur la même question');
  if(!(e3.locked || e3.n > e1.n || e3.rouges || e3.fini || e3.ecran !== e1.ecran)) pb.push('la vérification suivante ne corrige pas');
  return { pb };
}

async function reconnaissance(page, id){
  if(await lancer(page, id)) return { hors: 'démarrage' };
  if(!await page.evaluate(REMPLIR)) return { hors: 'aucune case' };
  await page.evaluate(() => { window.indiceSigneActif = false; });
  if(!await page.evaluate(BOUTON)) return { hors: 'pas de bouton' };
  await page.waitForTimeout(500);
  if(process.env.SIGNE_BAVARD) console.log('       ' + await page.evaluate(() => { const on = document.querySelector('section.screen.on'); return (on && on.id) + ' ' + (on ? on.querySelectorAll('input,math-field').length : -1) + ' ' + typeof window.indiceSigneOutils; }));
  const cor = await page.evaluate(CORRECTIONS);
  const fausses = cor.filter(x => !x.juste);
  if(!fausses.length || fausses.some(x => x.c === null || !String(x.c).trim())) return { hors: 'correction illisible', cor };
  /* la même séance, relancée : les corrections lues, une seule à l'opposé */
  if(await lancer(page, id)) return { hors: 'relance' };
  const plan = await page.evaluate(c => {
    const O = window.indiceSigneOutils, nettoyer = s => String(s).replace(/^[\s→=:]+/, '').trim();
    let cible = -1;
    const vals = c.map((x, i) => { if(x.juste) return null; const v = nettoyer(x.c); if(cible < 0 && O.oppose(v)) cible = i; return v; });
    if(cible < 0) return null;
    const bonne = vals[cible];
    vals[cible] = O.oppose(bonne);
    return { vals, cible, bonne };
  }, cor);
  if(!plan) return { hors: 'aucune correction non nulle' };
  await page.evaluate(REMPLIR);
  await page.evaluate(ECRIRE, plan.vals);
  const e0 = await page.evaluate(LIRE);
  await page.evaluate(() => { window.indiceSigneActif = true; window.indiceSigneDernier = null; });
  await page.evaluate(BOUTON);
  await page.waitForTimeout(400);
  const e1 = await page.evaluate(LIRE);
  if(e1.issue !== 'indice') return { manque: 'issue « ' + (e1.issue || 'rien') + ' » au lieu de l\'indice (case ' + plan.cible + ', ' + JSON.stringify(plan.vals[plan.cible]) + ')' + (e1.raison ? ' — ' + e1.raison : '') };
  const pb = [];
  if(e1.n !== e0.n || e1.score !== e0.score || e1.locked) pb.push('la question a été comptée');
  /* la case remise au bon signe : la question juste */
  await page.evaluate(a => { const v = a.vals.map(() => null); v[a.cible] = a.bonne; return v; }, plan).then(v => page.evaluate(ECRIRE, v));
  const avant = await page.evaluate(LIRE);
  if(avant.indices) pb.push('la case reprise garde son indice');
  await page.evaluate(() => { window.indiceSigneDernier = null; });
  await page.evaluate(BOUTON);
  await page.waitForTimeout(700);
  const e2 = await page.evaluate(LIRE);
  if(e2.issue === 'indice') pb.push('un second indice');
  if(e2.ecran === e1.ecran && e2.faux.some(Boolean)) pb.push('la copie remise au bon signe n\'est pas juste');
  return { pb };
}

(async () => {
  let chromium;
  try { ({ chromium } = require('playwright')); }
  catch(e){ console.error('Playwright est absent : npm install'); process.exit(2); }
  console.log('Banc de l\'indice de signe — ' + CIBLE + '  (' + P.niveau + ')');
  console.log('\nEN ENTRAÎNEMENT, UNE ERREUR DE SIGNE SEULE SE CORRIGE PAR L\'ÉLÈVE');
  const s = await ouvrir(chromium, mathlive());
  const ecran = await connecter(s.page);
  if(ecran !== 'scr-space'){ verifier('l\'élève d\'essai se connecte', false, 'écran atteint : ' + ecran); process.exit(1); }
  const tous = await s.page.evaluate(() => Object.keys(TEST_NUM));
  const seuls = (process.env.SIGNE_EXERCICES || '').split(',').map(x => x.trim()).filter(Boolean);
  const ids = seuls.length ? tous.filter(x => seuls.includes(x)) : tous;
  if(seuls.length) console.log('   (restreint par SIGNE_EXERCICES à ' + ids.length + ' exercice(s) : ce n\'est PAS le verdict du niveau)');
  await s.page.evaluate(a => { mesDevoirs = [{ id: a.DM, genre: 'dm', actif: true, num: 97, titre: 'Contrôle du signe',
    exercices: a.ids.map(i => ({ id: i, nbQ: 2 })) }]; }, { DM, ids: tous });

  const casses = [], manques = [];
  let retours = 0, reconnues = 0;
  const debut = Date.now();
  const borne = (p, t) => Promise.race([p, new Promise(z => setTimeout(() => z({ hors: 'plus de ' + t / 1000 + ' s' }), t))]);
  const ranger = async () => s.page.evaluate(() => { try{ window.indiceSigneActif = false; window.indiceSigneForcer = false; clearTimeout(test.fbTimer); clearTimeout(test.qTimer); show('space'); }catch(e){} });
  for(const id of ids){
    const num = await s.page.evaluate(x => TEST_NUM[x], id);
    let r;
    try{ r = await borne(retour(s.page, id), 30000); }catch(e){ r = { pb: ['erreur du banc : ' + e.message] }; }
    await ranger();
    if(process.env.SIGNE_BAVARD) console.log('     ' + num + ' ' + id + ' retour : ' + JSON.stringify(r));
    if(r.pb){ retours++; if(r.pb.length) casses.push(num + ' ' + id + ' — ' + r.pb.join(' ; ')); }
    try{ r = await borne(reconnaissance(s.page, id), 30000); }catch(e){ r = { pb: ['erreur du banc : ' + e.message] }; }
    await ranger();
    if(process.env.SIGNE_BAVARD) console.log('     ' + num + ' ' + id + ' reconnaissance : ' + JSON.stringify(r));
    if(r.manque) manques.push(num + ' ' + id + ' — ' + r.manque);
    else if(r.pb){ reconnues++; if(r.pb.length) casses.push(num + ' ' + id + ' (reconnaissance) — ' + r.pb.join(' ; ')); }
  }
  const duree = Math.round((Date.now() - debut) / 1000);
  console.log('   (' + retours + ' exercice(s) où la porte a défait une vérification forcée, ' + reconnues + ' où une vraie erreur de signe a été reconnue, sur ' + ids.length + ' ; ' + duree + ' s)');
  if(manques.length) console.log('   (erreur de signe non reconnue — la porte a laissé la correction ordinaire :\n        ' + manques.join('\n        ') + ')');
  verifier('le contrôle mesure : la porte a défait des vérifications', retours > 0, 'aucune');
  verifier('le contrôle mesure : de vraies erreurs de signe ont été reconnues', reconnues > 0, 'aucune');
  verifier('l\'indice de signe défait la vérification sans rien perdre (saisies, figure, séance), et la suivante corrige',
    casses.length === 0, casses.length + ' exercice(s) :\n        ' + casses.join('\n        '));
  verifier('aucune erreur JavaScript pendant les séances', s.erreurs.length === 0, s.erreurs.slice(0, 5).join(' | '));
  await s.nav.close().catch(() => {});
  console.log('\n' + '─'.repeat(58));
  console.log(echecs === 0
    ? '✓ ' + controles + ' contrôles passés. Une erreur de signe seule se corrige par l\'élève.'
    : '✗ ' + echecs + ' échec(s) sur ' + controles + ' contrôles. NE PAS mettre en ligne.');
  process.exit(echecs ? 1 : 0);
})();
