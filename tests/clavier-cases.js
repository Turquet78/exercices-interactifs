/* ============================================================================
   TOUTE CASE D'EXERCICE OUVRE LE CLAVIER DE LA PAGE — le relevé
   ============================================================================
   Règle de Turquet (décembre 2026) : sur tablette, une case où l'élève écrit
   ouvre le clavier de l'EXERCICE — le clavier mathématique pour une case
   MathLive, le pavé pour un <input> —, jamais celui de l'appareil. Seules y
   échappent les cases où l'élève écrit des mots ou du code : elles se
   DÉCLARENT dans tests/profils.js (« clavierAppareil »).

   Le relevé est posé DANS la page : à chaque ajout d'éléments, il note les
   cases en texte de l'écran d'exercice ouvert que le pavé ne sert pas
   (PAVE_CASES, la constante même que lit le moteur). Deux bancs s'en servent :
   la visite de la section 9 (tests/navigateur.js), dans les deux modes, et le
   banc des notes (tests/notes.js), qui mène chaque exercice à sa fin — une
   case qui n'apparaît qu'à la quatrième question y est vue. */
'use strict';

/* exécuté dans la page */
const POSER = () => {
  if(window.__clavierReleve) return;
  const R = window.__clavierReleve = { exo: '', n: 0, cases: {}, sansListe: typeof PAVE_CASES !== 'string' };
  const vues = new WeakSet();
  const HORS = /^(hidden|checkbox|radio|button|submit|reset|range|file|color|image)$/;
  const lire = () => {
    if(!R.exo) return;
    document.querySelectorAll('section.screen.on input, section.screen.on textarea, section.screen.on [contenteditable="true"]').forEach(e => {
      /* une case née verrouillée (une correction écrite par la page) n'est pas
         une case où l'élève écrit ; déverrouillée, elle sera relue */
      if(vues.has(e) || HORS.test(e.type || '') || e.readOnly || e.disabled || e.closest('math-field')) return;
      vues.add(e); R.n++;
      if(!R.sansListe && (e.matches(PAVE_CASES) || e.hasAttribute('data-pave'))) return;
      /* le nom de la case : ses classes d'écriture, sans les classes d'état */
      const c = [...e.classList].filter(x => !/^(ok|bad|sol|vide|pts-.*)$/.test(x)).join('.');
      const nom = e.tagName.toLowerCase() + (c ? '.' + c : e.id ? '#' + e.id : '');
      const k = R.exo + '|' + nom;
      if(!R.cases[k]) R.cases[k] = { exo: R.exo, nom, id: e.id || '', dit: (e.getAttribute('aria-label') || e.placeholder || '').slice(0, 60), sel: [] };
      (window.__clavierSels || []).forEach(s => { if(e.matches(s) && R.cases[k].sel.indexOf(s) < 0) R.cases[k].sel.push(s); });
      if(!(window.__clavierSels || []).some(s => e.matches(s))) R.cases[k].nu = true;
    });
  };
  R.lire = lire;
  new MutationObserver(lire).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'disabled', 'readonly'] });
};

const decls = P => P.clavierAppareil || [];

async function poser(page, P){
  await page.evaluate(s => { window.__clavierSels = s; }, decls(P).map(d => d.champ));
  await page.evaluate(POSER);
}
/* le relevé suit l'exercice : à appeler juste avant de l'ouvrir */
const suivre = (page, id) => page.evaluate(i => { const R = window.__clavierReleve; if(R){ R.lire(); R.exo = i; } }, id);

/* les verdicts : aucune case sans clavier de page hors des déclarées, et le
   bord opposé — un relevé vide ne mesure rien */
async function juger(page, P, verifier){
  const r = await page.evaluate(() => { const R = window.__clavierReleve; if(!R) return null; R.lire();
    return { n: R.n, sansListe: R.sansListe, cases: Object.values(R.cases).map(c => ({ ...c, num: TEST_NUM[c.exo] || '' })) }; });
  const NOM = 'sur tablette, toute case d\'un exercice ouvre le clavier de la page (mots et code déclarés : clavierAppareil)';
  if(!r || r.sansListe){ verifier(NOM, false, r ? 'la page n\'a pas de PAVE_CASES : le contrôle ne mesure rien' : 'le relevé n\'est pas posé'); return; }
  if(process.env.CLAVIERDETAIL) require('fs').writeFileSync(process.env.CLAVIERDETAIL, JSON.stringify(r, null, 1));
  const nues = r.cases.filter(c => c.nu);
  verifier(NOM, r.n > 0 && nues.length === 0,
    r.n === 0 ? 'aucune case en texte relevée : le contrôle ne mesure rien'
      : nues.length + ' cas — ' + nues.slice(0, 8).map(c => c.num + ' ' + c.exo + ' : ' + c.nom + (c.dit ? ' « ' + c.dit + ' »' : '')).join(' | ')
        + ' — donne ses touches à la case (data-pave-plus) ou inputmode="numeric", ou déclare-la si elle attend des mots ou du code');
  const dormantes = decls(P).filter(d => !r.cases.some(c => c.sel.indexOf(d.champ) >= 0));
  if(dormantes.length) console.log('   ℹ clavier : déclaration(s) sans case relevée sur cette visite : ' + dormantes.map(d => d.champ).join(', '));
}

module.exports = { poser, suivre, juger };
