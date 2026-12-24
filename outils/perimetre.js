// =====================================================================
//  PÉRIMÈTRE DES CONTRÔLES (novembre 2026). Quels niveaux une pull request
//  touche-t-elle ? L'action « Contrôles » ne rejoue les bancs lourds (jsdom,
//  navigateur, notes, pause) que pour ceux-là : une PR qui ne change que la
//  Terminale ne fait plus tourner les douze travaux de la Seconde et de la
//  Première, qui ne voient rien de nouveau.
//
//  La règle, et elle penche toujours du côté de « tout contrôler » :
//    * une page (secondes.html…), son .webmanifest, ses dessins/<niveau>/
//      → ce niveau ;
//    * la consigne pour l'IA (docs/consignes-ia/) → la Terminale : son
//      contrôle « à jour » vit dans le travail navigateur de ce niveau ;
//    * la documentation (docs/, tout fichier .md) → aucun niveau ;
//    * les réglages de Claude Code (.claude/) → aucun niveau : aucune page ni
//      aucun banc ne les lit ;
//    * TOUT LE RESTE (tests/, outils/, package*.json, .github/, supabase/,
//      sw.js, prof.html, fichier inconnu…) → les trois niveaux : un banc
//      partagé qui change peut rougir sur une page qu'on n'a pas touchée ;
//    * une poussée sur main, un lancement à la main, ou la moindre erreur
//      de git → les trois niveaux.
//
//  Écrit « niveaux=… » (noms de fichiers séparés par des espaces) sur la
//  sortie standard, pour $GITHUB_OUTPUT. Les fichiers changés se lisent sur
//  le commit de fusion que l'action extrait : HEAD^1 est la base de la PR.
//  Essai à la main : PERIMETRE_FICHIERS="terminale.html docs/x.md" node outils/perimetre.js
// =====================================================================
'use strict';
const { execSync } = require('child_process');

const NIVEAUX = ['premiere-specifique.html', 'secondes.html', 'terminale.html'];
const DESSINS = { secondes: 'secondes.html', premiere: 'premiere-specifique.html', 'premiere-specifique': 'premiere-specifique.html', terminale: 'terminale.html' };

function niveauxDe(fichiers) {
  const touches = new Set();
  for (const f of fichiers) {
    if (NIVEAUX.includes(f)) { touches.add(f); continue; }
    const manifeste = f.match(/^([a-z-]+)\.webmanifest$/);
    if (manifeste && NIVEAUX.includes(manifeste[1] + '.html')) { touches.add(manifeste[1] + '.html'); continue; }
    if (/^docs\/consignes-ia\//.test(f)) { touches.add('terminale.html'); continue; }
    if (/^docs\//.test(f) || /^\.claude\//.test(f) || /\.md$/i.test(f)) continue;
    const dessin = f.match(/^dessins\/([^/]+)\//);
    if (dessin && DESSINS[dessin[1]]) { touches.add(DESSINS[dessin[1]]); continue; }
    return NIVEAUX.slice();               // un fichier partagé : tout contrôler
  }
  return NIVEAUX.filter(n => touches.has(n));
}

function fichiersChanges() {
  if (process.env.PERIMETRE_FICHIERS !== undefined)
    return process.env.PERIMETRE_FICHIERS.split(/\s+/).filter(Boolean);
  if (process.env.GITHUB_EVENT_NAME !== 'pull_request') return null;
  try {
    return execSync('git diff --name-only HEAD^1 HEAD', { encoding: 'utf8' }).split('\n').filter(Boolean);
  } catch (e) {
    console.error('perimetre : git diff impossible (' + e.message.split('\n')[0] + ') — les trois niveaux');
    return null;
  }
}

if (require.main === module) {
  const fichiers = fichiersChanges();
  const niveaux = fichiers ? niveauxDe(fichiers) : NIVEAUX.slice();
  console.error('Fichiers changés : ' + (fichiers ? fichiers.join(', ') || '(aucun)' : '(tous les niveaux d\'office)'));
  console.error('Niveaux contrôlés : ' + (niveaux.join(', ') || 'aucun (documentation ou réglages de Claude seuls)'));
  console.log('niveaux=' + niveaux.join(' '));
  // LES BLOCS COMMUNS (29 novembre 2026). Les contrôles « … identique à celui
  // de la Terminale, au caractère près » vivent dans les bancs de la Seconde et
  // de la Première : ils comparent LEUR page à terminale.html. Une PR qui ne
  // touche que la Terminale sautait ces bancs, et #1256 a fait diverger
  // l'éditeur ligne par ligne sans que rien ne rougisse avant main. Quand la
  // Terminale est touchée, le banc jsdom de la Première (≈ 5 min) rejoue donc
  // aussi : il compare les mêmes blocs que celui de la Seconde (≈ 45 min).
  const jsdom = niveaux.includes('terminale.html') && !niveaux.includes('premiere-specifique.html')
    ? NIVEAUX.filter(n => n === 'premiere-specifique.html' || niveaux.includes(n)) : niveaux;
  if (jsdom.length !== niveaux.length) console.error('Banc jsdom en plus : premiere-specifique.html (blocs communs avec la Terminale)');
  console.log('jsdom=' + jsdom.join(' '));
}

module.exports = { niveauxDe, NIVEAUX };
