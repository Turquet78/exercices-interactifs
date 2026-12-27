#!/usr/bin/env node
// Régénère la Partie 3 (« Méthodes du site ») de CONSIGNE-IA-TERMINALE.md
// depuis les rappels RAP_* de terminale.html, en texte lisible par une IA :
// barres des événements contraires (A̅), indices (Uₙ, P_A(B)), exposants
// (0,306ⁿ, e^(2x)), fractions LaTeX en (a)/(b). Sans ce script, la recopie
// perdait tout cela : « P(A) = 1 − P(A) », « 0,83n < 0,001 ».
//
//   node docs/consignes-ia/generer-methodes.js          réécrit le fichier
//   node docs/consignes-ia/generer-methodes.js --verif  échoue si le fichier n'est pas à jour
// Il ouvre terminale.html dans Chromium (Playwright) pour relever, sous
// chaque méthode, les exercices du site qui l’affichent en rappel.
//
// La Partie 1, la Partie 2 et l'en-tête de la Partie 3 ne sont pas touchés.
// Une section dont aucun rappel ne porte le titre garde son texte, seul son
// LaTeX est converti.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const RACINE = path.join(__dirname, '..', '..');
const FICHIER = path.join(__dirname, 'CONSIGNE-IA-TERMINALE.md');

// ---- 1. les rappels, évalués tels que la page les construit
const L = fs.readFileSync(path.join(RACINE, 'terminale.html'), 'utf8').split('\n');
// chaque déclaration « const RAP_… = … ; » de la page, où qu'elle soit, dans l'ordre
const decl = [];
for (let i = 0; i < L.length; i++) {
  if (!/^const RAP_\w+=/.test(L[i])) continue;
  let j = i, bloc = L[i];
  while (!(/;\s*$/.test(L[j]) && ((bloc.match(/(^|[^\\])`/g) || []).length % 2 === 0))) bloc += '\n' + L[++j];
  decl.push(bloc.replace(/^const (RAP_\w+)=/, 'var $1=')); i = j;
}
if (decl.length < 50) throw new Error('rappels RAP_* introuvables dans terminale.html');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(decl.join('\n'), ctx);
// les noms des exercices, pour les références {identifiant} des rappels
const NOMS = {};
for (const m of L.join('\n').matchAll(/^  '([a-z0-9-]+)': \{ name:'((?:[^'\\]|\\.)*)'/gm)) NOMS[m[1]] = JSON.parse('"' + m[2].replace(/"/g, '\\"') + '"');
const RAP = Object.fromEntries(Object.keys(ctx).filter(k => /^RAP_/.test(k)).map(k => [k, ctx[k]]));

// ---- 2. écriture mathématique en texte
const SUP = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','−':'⁻','-':'⁻','n':'ⁿ','x':'ˣ','k':'ᵏ','e':'ᵉ','i':'ⁱ','t':'ᵗ','a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','u':'ᵘ','r':'ʳ','(':'⁽',')':'⁾' };
const SUB = { '0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉','+':'₊','−':'₋','-':'₋','n':'ₙ','k':'ₖ','i':'ᵢ','x':'ₓ','e':'ₑ','a':'ₐ','t':'ₜ' };
const enUnicode = (s, T) => { s = s.replace(/\s+/g, ''); return [...s].every(c => T[c]) ? [...s].map(c => T[c]).join('') : null; };
const exposant = s => { s = s.trim(); if (s === '′' || s === '″') return s; return enUnicode(s, SUP) || (s.length === 1 ? '^' + s : '^(' + s + ')'); };
const indice = s => { s = s.trim(); return enUnicode(s, SUB) || (/^[A-Za-z]\u0305?$/.test(s) ? '_' + s : '_(' + s + ')'); };
const barre = s => [...s].map(c => /\s/.test(c) ? c : c + '̅').join('');
const atome = s => { // parenthèses seulement si le terme a un opérateur hors parenthèses
  let d = 0;
  for (const [j, c] of [...s].entries()) { if (c === '(') d++; else if (c === ')') d--;
    else if (d === 0 && (/[ +×=/÷]/.test(c) || (c === '−' && j > 0))) return '(' + s + ')'; }
  return s;
};

function latex(t) {
  let i = 0;
  const groupe = () => { // {…} ou un seul jeton
    while (t[i] === ' ') i++;
    if (t[i] === '{') { i++; const r = suite('}'); i++; return r; }
    if (t[i] === '\\') return commande();
    return t[i++] || '';
  };
  const commande = () => {
    i++; // « \ »
    const m = /^[a-zA-Z]+/.exec(t.slice(i));
    if (!m) { const c = t[i++]; return c === '\\' ? ' ; ' : (c === ',' || c === ' ' || c === ';' ? ' ' : c); }
    const n = m[0]; i += n.length;
    switch (n) {
      case 'frac': case 'dfrac': case 'tfrac': { const p = groupe(), q = groupe(); return atome(p) + '/' + atome(q); }
      case 'binom': { const p = groupe(), q = groupe(); return '(' + q + ' parmi ' + p + ')'; }
      case 'sqrt': { const p = groupe(); return '√' + atome(p); }
      case 'overline': case 'bar': return barre(groupe());
      case 'overrightarrow': case 'vec': return 'vecteur ' + groupe();
      case 'left': case 'right': { const c = t[i++]; return c === '.' ? '' : (c === '\\' ? t[i++] : c); }
      case 'begin': { const env = groupe(); const corps = suite('\\end'); i += 4; groupe();
        return /matrix/.test(env) ? '(' + corps.split(' ; ').map(s => s.trim()).join(' ; ') + ')' : corps; }
      case 'text': case 'mathrm': case 'textrm': case 'mathbf': case 'operatorname': return groupe();
      case 'mathbb': { const p = groupe(); return ({ R: 'ℝ', N: 'ℕ', Z: 'ℤ', Q: 'ℚ' })[p] || p; }
      default: {
        const S = { times:'×', cap:'∩', cup:'∪', ln:'ln ', exp:'exp', Delta:'Δ', ell:'ℓ', le:'≤', leq:'≤', ge:'≥', geq:'≥', ne:'≠', neq:'≠',
          infty:'∞', to:'→', lim:'lim', pm:'±', in:'∈', cdot:'×', prime:'′', Leftrightarrow:'⟺', iff:'⟺', Rightarrow:'⟹', approx:'≈',
          quad:' ', qquad:' ', alpha:'α', beta:'β', lambda:'λ', mu:'μ', sigma:'σ', Omega:'Ω', emptyset:'∅', ldots:'…', dots:'…', div:'÷' };
        if (!(n in S)) throw new Error('commande LaTeX inconnue : \\' + n + ' dans ' + t);
        return S[n];
      }
    }
  };
  const suite = fin => {
    let r = '';
    while (i < t.length && !t.startsWith(fin, i)) {
      const c = t[i];
      if (c === '\\') r += commande();
      else if (c === '{') { i++; r += suite('}'); i++; }
      else if (c === '^') { i++; r += exposant(groupe()); }
      else if (c === '_') { i++; r += indice(groupe()); }
      else if (c === "'") { i++; r += '′'; }
      else if (c === '-') { i++; r += '−'; }
      else { r += c; i++; }
    }
    return r;
  };
  let r = suite('\u0000');
  // espaces autour des opérateurs, comme le reste du texte
  r = r.replace(/\s*([=×∩∪≤≥≠⟺≈])\s*/g, ' $1 ').replace(/([^\s(^_\/=])([+−])(?=[^\s)⁰-⁹ⁿ])/g, (m, p, o) => /[\d,]/.test(p) && o === '−' ? m : p + ' ' + o + ' ');
  return r.replace(/ {2,}/g, ' ').trim();
}
const convertirLatex = s => s.replace(/\\\\\((.*?)\\\\\)|\\\((.*?)\\\)/gs, (m, p, q) => latex((p || q).replace(/\\\\/g, '\\')));

function texte(html) {
  let s = html;
  s = convertirLatex(s);
  s = s.replace(/<h4[^>]*>.*?<\/h4>/s, '').replace(/^<b>.*?<\/b>(<br>)?/s, '');
  s = s.replace(/<i class="apb-nb">(.*?)<\/i>/g, (m, p) => barre(p.replace(/<[^>]+>/g, '')));
  s = s.replace(/<span class="elg-vec">(.*?)<\/span>/g, (m, p) => 'vecteur ' + p.replace(/<[^>]+>/g, ''));
  for (let k = 0; k < 3; k++) { // imbrications
    s = s.replace(/<sup>((?:(?!<\/?sup>).)*)<\/sup>/gs, (m, p) => exposant(p.replace(/<[^>]+>/g, '')));
    s = s.replace(/<sub>((?:(?!<\/?sub>).)*)<\/sub>/gs, (m, p) => indice(p.replace(/<[^>]+>/g, '')));
  }
  s = s.replace(/<code>(.*?)<\/code>/gs, '`$1`');
  s = s.replace(/<li[^>]*>/g, '\n\n• ').replace(/<\/li>/g, '');
  s = s.replace(/<br\s*\/?>|<\/?p[^>]*>|<\/?ul[^>]*>|<\/?div[^>]*>/g, '\n\n');
  s = s.replace(/<[^>]+>/g, '');
  s = s.replace(/\b(au|dans) (?=\{[a-z0-9-]+\})/g, (m, p) => p === 'au' ? 'à ' : m);
  s = s.replace(/\{([a-z0-9]+(?:-[a-z0-9]+)+)\}/g, (m, id) => {
    if (!NOMS[id]) throw new Error('référence inconnue : ' + m);
    return 'l’exercice « ' + NOMS[id] + ' » du site';
  });
  s = s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  s = s.replace(/ /g, ' ').replace(/[ \t]+/g, ' ');
  return s.split(/\n\s*\n/).map(x => x.trim()).filter(Boolean).join('\n\n');
}
const nettoyerTitre = s => s.replace(/<[^>]+>/g, '').replace(/^[^\p{L}\d(]+/u, '').replace(/^Rappel( de cours)? — /, '')
  .replace(/^./, c => c.toUpperCase()).replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
const titreDe = h => { const m = h.match(/<h4[^>]*>(.*?)<\/h4>/s) || h.match(/^<b>(.*?)<\/b>/s); return m ? nettoyerTitre(texte('<p>' + m[1] + '</p>')) : null; };
const cle = s => s.normalize('NFKD').replace(/[^\p{L}\d]/gu, '').toLowerCase();

// ---- 3. les exercices du site, par rappel : chaque exercice est ouvert dans
// un vrai Chromium (hors connexion, élève fictif), et l'on relève le rappel
// qu'il affiche — RAPPELS_ID[id] ou RAPPELS[test.kind], comme rappelHTML().
async function exercicesParRappel() {
  const { chromium } = require('playwright');
  // le même Chromium que tests/navigateur.js (chercherChromium)
  let executablePath = process.env.CHROMIUM;
  if (!executablePath) {
    const base = process.env.PLAYWRIGHT_BROWSERS_PATH || '/opt/pw-browsers';
    try {
      const d = fs.readdirSync(base).filter(x => /^chromium-\d+$/.test(x)).sort().pop();
      const bin = d && path.join(base, d, 'chrome-linux', 'chrome');
      if (bin && fs.existsSync(bin)) executablePath = bin;
    } catch (e) {}
    if (!executablePath && fs.existsSync(path.join(base, 'chromium'))) executablePath = path.join(base, 'chromium');
  }
  const nav = await chromium.launch({ executablePath });
  try {
    const page = await nav.newPage();
    page.on('dialog', d => d.dismiss());
    await page.goto('file://' + path.join(RACINE, 'terminale.html'));
    await page.waitForFunction(() => typeof TEST_NUM !== 'undefined' && Object.keys(TEST_NUM).length > 0, null, { timeout: 30000 });
    return await page.evaluate(async () => {
      currentEleve = { id: 1, prenom: 'Test', nom: 'T' };
      loadConfig = async () => ({});
      const out = [];
      for (const id of Object.keys(TEST_NUM)) {
        try { currentMode = 'train'; currentDM = null; currentTestId = id; await TESTS[id].start(); } catch (e) {}
        try { clearTimeout(test.qTimer); clearTimeout(test.fbTimer); } catch (e) {}
        const rap = RAPPELS_ID[id] || (test && RAPPELS[test.kind]) || '';
        const m = rap.match(/<h4[^>]*>(.*?)<\/h4>/s) || rap.match(/^<b>(.*?)<\/b>/s);
        out.push({ id, num: TEST_NUM[id], nom: TESTS[id].name, titre: m ? m[1] : null });
      }
      return out;
    });
  } finally { await nav.close(); }
}
const ordreNum = n => n.split('.').map(x => x.padStart(3, '0')).join('.');

(async () => {
const EXOS = {};
for (const e of await exercicesParRappel()) {
  if (!e.titre) continue;
  const k = cle(nettoyerTitre(texte('<p>' + e.titre + '</p>')));
  (EXOS[k] = EXOS[k] || []).push(e);
}
const ligneExos = titre => {
  const l = (EXOS[cle(titre)] || []).sort((a, b) => ordreNum(a.num) < ordreNum(b.num) ? -1 : 1);
  if (!l.length) return '';
  const vus = l.slice(0, 8).map(e => e.num + ' « ' + e.nom.replace(/\s+/g, ' ').trim() + ' »');
  return '\n\nS’entraîner sur le site : ' + vus.join(' ; ') + (l.length > 8 ? ' ; et ' + (l.length - 8) + ' autres' : '') + '.';
};

// ---- 4. les sections du fichier, regénérées
const md = fs.readFileSync(FICHIER, 'utf8').replace(/\r/g, '');
const p3 = md.indexOf('\n## Partie 3');
if (p3 < 0) throw new Error('Partie 3 introuvable');
const avant = md.slice(0, p3), partie = md.slice(p3);
const parTitre = {};
for (const [k, h] of Object.entries(RAP)) { const t = titreDe(h); if (t) (parTitre[cle(t)] = parTitre[cle(t)] || []).push(k); }
const proximite = (x, y) => { const A = new Set(cle(x).match(/.{4}/g)), B = cle(y).match(/.{4}/g) || []; return B.filter(z => A.has(z)).length; };
const utilises = new Set();
let sortie = partie.replace(/^#### (.+)\n([\s\S]*?)(?=^#{2,4} |(?![\s\S]))/gm, (m, titre, corps) => {
  const cands = parTitre[cle(convertirLatex(titre).replace(/ /g, ' '))];
  let nouveau;
  if (cands) {
    const k = cands.slice().sort((x, y) => proximite(corps, texte(RAP[y])) - proximite(corps, texte(RAP[x])))[0];
    cands.forEach(c => utilises.add(c));
    titre = titreDe(RAP[k]);
    nouveau = texte(RAP[k]) + ligneExos(titre);
  } else nouveau = convertirLatex(corps.replace(/\\\\/g, '\\')).trim();
  return '#### ' + nettoyerTitre(convertirLatex(titre)) + '\n\n' + nouveau + '\n\n\n';
});

// ---- 5. les rappels de cours absents du fichier, rangés par thème
const THEMES = [
  ['### Suites et récurrence', ['RAP_SUITES', 'RAP_SAL', 'RAP_REC', 'RAP_RR', 'RAP_RFR', 'RAP_RC', 'RAP_ENC']],
  ['### Étude de fonction : dérivée, limites, TVI, tangente, convexité', ['RAP_DER', 'RAP_DEXP', 'RAP_DEXPQ', 'RAP_LR', 'RAP_LIM',
    'RAP_DHV', 'RAP_SV', 'RAP_EF', 'RAP_EQ', 'RAP_S1', 'RAP_S2', 'RAP_SP', 'RAP_SPC', 'RAP_TG', 'RAP_TX', 'RAP_TVI', 'RAP_TVICE',
    'RAP_TVINS', 'RAP_TVG', 'RAP_ASG', 'RAP_ECV', 'RAP_EFB', 'RAP_EAV', 'RAP_EC']],
  ['### Primitives et intégrales', ['RAP_PRM', 'RAP_PRC', 'RAP_PRU', 'RAP_PRG', 'RAP_PRA'], 'fin'],
  ['### Dénombrement', ['RAP_DFA', 'RAP_DNB', 'RAP_DCA'], 'fin'],
  ['### Sujets de synthèse (devoir de vacances)', ['RAP_DV1', 'RAP_DV2', 'RAP_DV3', 'RAP_DV4', 'RAP_DV5', 'RAP_DV6', 'RAP_DV7'], 'fin'],
];
for (const [entete, liste, ou] of THEMES) {
  const ajout = liste.filter(k => RAP[k] && !utilises.has(k)).map(k => { utilises.add(k); return '#### ' + titreDe(RAP[k]) + '\n\n' + texte(RAP[k]) + ligneExos(titreDe(RAP[k])) + '\n\n\n'; }).join('');
  if (!ajout) continue;
  const at = sortie.indexOf('\n' + entete + '\n');
  if (at >= 0) { // à la fin de la section existante
    const fin = sortie.indexOf('\n### ', at + 1);
    sortie = fin < 0 ? sortie + '\n' + ajout : sortie.slice(0, fin) + '\n' + ajout + sortie.slice(fin);
  } else { // nouvelle section, avant « Logarithme et exponentielle »
    const at2 = ou === 'fin' ? -1 : sortie.indexOf('\n### Logarithme');
    const bloc = '\n' + entete + '\n\n' + ajout;
    sortie = at2 < 0 ? sortie + bloc : sortie.slice(0, at2) + bloc + sortie.slice(at2);
  }
}
sortie = sortie.replace(/\n{4,}/g, '\n\n\n').replace(/\s*$/, '\n');
const resultat = avant + sortie;
const restes = resultat.match(/\\\(|\\frac|rac\{|[\f\v]|<\/?(i|b|sub|sup)>/g);
if (restes) throw new Error('écriture non convertie : ' + [...new Set(restes)].join(' '));
if (process.argv.includes('--verif')) {
  if (resultat !== md) { console.error('CONSIGNE-IA-TERMINALE.md n\'est pas à jour : node docs/consignes-ia/generer-methodes.js'); process.exit(1); }
  console.log('Consigne à jour.');
} else {
  fs.writeFileSync(FICHIER, resultat);
  console.log('Partie 3 régénérée :', utilises.size, 'rappels.');
}
})().catch(e => { console.error(e); process.exit(1); });
