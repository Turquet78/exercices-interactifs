// =====================================================================
//  LA FILE DES PULL REQUESTS, TENUE PAR L'ACTION (novembre 2026).
//  CLAUDE.md, règle 2 : au plus trois PR actives, et jamais deux PR actives
//  qui touchent le même niveau. Écrite seulement, la règle a été manquée six
//  fois le 29 novembre (des PR ouvertes alors que leur niveau était pris) :
//  chaque fois, 20 à 30 minutes de bancs lourds pour rien, puis une
//  annulation à la main. Ce travail la tient : il regarde les autres
//  lancements « Contrôles » de pull request en file ou en cours, et ÉCHOUE
//  en quelques secondes si un lancement PLUS ANCIEN d'une autre PR touche un
//  niveau de celle-ci, ou si trois PR plus anciennes sont déjà actives. Les
//  bancs lourds en dépendent : ils ne partent pas.
//
//  Le premier arrivé garde la place : seul le lancement le plus récent
//  échoue, jamais celui qui tenait le niveau. Une PR de documentation seule
//  (aucun niveau) ne bloque personne et n'est jamais bloquée.
//
//  Il penche vers « laisser passer » quand il ne sait pas : une erreur de
//  l'API GitHub, une PR dont on ne lit pas les fichiers → avertissement, pas
//  d'échec. Un contrôle qui bloquerait toute la file sur une panne réseau
//  ferait plus de mal que la règle qu'il tient.
//
//  Pour reprendre sa place une fois libérée : relancer ce lancement
//  (« Re-run », ou actions_run_trigger rerun_workflow_run), ou pousser.
//  Essai sans réseau : node outils/file-pr.js --essai
// =====================================================================
'use strict';
const fs = require('fs');
const { niveauxDe, NIVEAUX } = require('./perimetre.js');

const MAX_ACTIVES = 3;

// Le verdict, à partir de données déjà lues — pure, donc essayable.
//   moi    : { pr, debut, niveaux: [...] }
//   autres : [{ pr, debut, niveaux: [...] | null }]  (null = fichiers illisibles)
function verdict(moi, autres) {
  const avant = autres.filter(a => a.pr !== moi.pr && a.debut < moi.debut);
  const parPr = new Map();
  for (const a of avant) {
    const deja = parPr.get(a.pr);
    if (!deja || a.debut < deja.debut) parPr.set(a.pr, a);
  }
  const actives = [...parPr.values()];
  const conflits = moi.niveaux.length === 0 ? [] : actives.filter(a =>
    a.niveaux && a.niveaux.some(n => moi.niveaux.includes(n)));
  if (conflits.length) return { ok: false, raison: 'niveau', conflits };
  const comptees = actives.filter(a => a.niveaux === null || a.niveaux.length > 0);
  if (moi.niveaux.length && comptees.length >= MAX_ACTIVES)
    return { ok: false, raison: 'places', conflits: comptees };
  return { ok: true };
}

async function api(chemin) {
  const r = await fetch('https://api.github.com' + chemin, {
    headers: Object.assign({
      accept: 'application/vnd.github+json',
      'x-github-api-version': '2022-11-28',
    }, process.env.GITHUB_TOKEN ? { authorization: 'Bearer ' + process.env.GITHUB_TOKEN } : {}),
  });
  if (!r.ok) throw new Error(chemin + ' → HTTP ' + r.status);
  return r.json();
}

async function fichiersDe(depot, pr) {
  const tous = [];
  for (let page = 1; page <= 30; page++) {
    const lot = await api(`/repos/${depot}/pulls/${pr}/files?per_page=100&page=${page}`);
    tous.push(...lot.map(f => f.filename));
    if (lot.length < 100) break;
  }
  return tous;
}

async function principal() {
  const depot = process.env.GITHUB_REPOSITORY;
  const evenement = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
  const monPr = evenement.pull_request && evenement.pull_request.number;
  if (!monPr) { console.log('Pas une pull request : la file ne s\'applique pas.'); return 0; }
  const monRun = Number(process.env.GITHUB_RUN_ID);
  const mesNiveaux = (process.env.NIVEAUX || '').split(/\s+/).filter(Boolean);

  let runs = [];
  try {
    for (const statut of ['in_progress', 'queued', 'waiting', 'requested']) {
      const r = await api(`/repos/${depot}/actions/workflows/controles.yml/runs?event=pull_request&status=${statut}&per_page=100`);
      runs.push(...r.workflow_runs);
    }
  } catch (e) {
    console.log('::warning::File des PR non vérifiée (' + e.message + ') : on laisse passer.');
    return 0;
  }
  const moi = runs.find(r => r.id === monRun);
  const monDebut = moi ? moi.created_at : new Date().toISOString();
  const autres = [];
  for (const r of runs) {
    if (r.id === monRun) continue;
    const pr = r.pull_requests && r.pull_requests[0] && r.pull_requests[0].number;
    if (!pr || pr === monPr) continue;
    let niveaux = null;
    try { niveaux = niveauxDe(await fichiersDe(depot, pr)); }
    catch (e) { console.log('::warning::Fichiers de la PR #' + pr + ' illisibles (' + e.message + ').'); }
    autres.push({ pr, debut: r.created_at, niveaux, titre: r.display_title, url: r.html_url });
  }

  console.log('Cette PR (#' + monPr + ') touche : ' + (mesNiveaux.join(', ') || 'aucun niveau (documentation)'));
  for (const a of autres)
    console.log('  active : #' + a.pr + ' depuis ' + a.debut + ' — ' + (a.niveaux ? a.niveaux.join(', ') || 'aucun niveau' : 'niveaux inconnus'));

  const v = verdict({ pr: monPr, debut: monDebut, niveaux: mesNiveaux }, autres);
  if (v.ok) { console.log('✓ Place libre : les contrôles peuvent tourner.'); return 0; }
  const liste = v.conflits.map(a => '#' + a.pr + ' (' + (a.niveaux || ['?']).join(', ') + ')').join(', ');
  const pourquoi = v.raison === 'niveau'
    ? 'une PR plus ancienne tient déjà un niveau de celle-ci : ' + liste
    : 'trois PR plus anciennes sont déjà actives : ' + liste;
  console.log('::error::Place prise (CLAUDE.md, règle 2) — ' + pourquoi + '. Les bancs lourds ne partent pas. ' +
    'Attendre la fusion de la PR qui tient la place, puis relancer ce lancement ou pousser.');
  return 1;
}

function essai() {
  const S = 'secondes.html', T = 'terminale.html', P = 'premiere-specifique.html';
  const cas = [
    ['seule', { pr: 1, debut: '10', niveaux: [S] }, [], true],
    ['même niveau, plus ancienne → refus', { pr: 2, debut: '20', niveaux: [S] }, [{ pr: 1, debut: '10', niveaux: [S] }], false],
    ['même niveau, plus récente → passe (le premier garde la place)', { pr: 1, debut: '10', niveaux: [S] }, [{ pr: 2, debut: '20', niveaux: [S] }], true],
    ['autre niveau → passe', { pr: 2, debut: '20', niveaux: [T] }, [{ pr: 1, debut: '10', niveaux: [S] }], true],
    ['trois niveaux face à une PR active → refus', { pr: 3, debut: '30', niveaux: [P, S, T] }, [{ pr: 1, debut: '10', niveaux: [T] }], false],
    ['documentation seule → jamais bloquée', { pr: 3, debut: '30', niveaux: [] }, [{ pr: 1, debut: '10', niveaux: [P, S, T] }], true],
    ['une PR de documentation active ne bloque pas', { pr: 2, debut: '20', niveaux: [S] }, [{ pr: 1, debut: '10', niveaux: [] }], true],
    ['trois places prises → refus', { pr: 9, debut: '90', niveaux: [P] },
      [{ pr: 1, debut: '10', niveaux: [S] }, { pr: 2, debut: '20', niveaux: [T] }, { pr: 3, debut: '30', niveaux: null }], false],
    ['niveaux inconnus ne font pas de conflit de niveau', { pr: 2, debut: '20', niveaux: [S] }, [{ pr: 1, debut: '10', niveaux: null }], true],
    ['deux lancements de la même PR comptent une fois', { pr: 5, debut: '50', niveaux: [T] },
      [{ pr: 1, debut: '10', niveaux: [S] }, { pr: 1, debut: '11', niveaux: [S] }, { pr: 2, debut: '20', niveaux: [P] }], true],
  ];
  let echecs = 0;
  for (const [nom, moi, autres, attendu] of cas) {
    const v = verdict(moi, autres);
    const bon = v.ok === attendu;
    if (!bon) echecs++;
    console.log((bon ? '✓ ' : '✗ ') + nom);
  }
  // Le niveau d'une PR, d'après ses fichiers (outils/perimetre.js).
  const perimetres = [
    ['réglages de Claude seuls → aucun niveau', ['.claude/settings.json'], []],
    ['réglages de Claude et une page → ce niveau', ['.claude/settings.json', S], [S]],
    ['réglages de Claude et un banc partagé → les trois', ['.claude/settings.json', 'tests/profils.js'], [P, S, T]],
    ['documentation seule → aucun niveau', ['CLAUDE.md', 'docs/journal/x.md'], []],
    ['un fichier inconnu → les trois', ['inconnu.txt'], [P, S, T]],
  ];
  for (const [nom, fichiers, attendu] of perimetres) {
    const bon = niveauxDe(fichiers).join() === attendu.join();
    if (!bon) echecs++;
    console.log((bon ? '✓ ' : '✗ ') + nom);
  }
  console.log(echecs ? '✗ ' + echecs + ' cas faux' : '✓ ' + (cas.length + perimetres.length) + ' cas justes');
  return echecs ? 1 : 0;
}

if (require.main === module) {
  if (process.argv.includes('--essai')) process.exit(essai());
  principal().then(c => process.exit(c), e => {
    console.log('::warning::File des PR non vérifiée (' + e.message + ') : on laisse passer.');
    process.exit(0);
  });
}

module.exports = { verdict, principal, MAX_ACTIVES, NIVEAUX };
