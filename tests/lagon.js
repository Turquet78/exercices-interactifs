/* ============================================================================
   MON TANGUE ET SON LAGON — {#tangue-lagon} de la Seconde, dans un vrai navigateur
   ============================================================================
   Joué par tests/navigateur.js (section « 5 quater »), et seul :
     node tests/lagon.js secondes.html
   Il ouvre l'écran par la carte de l'accueil, achète, porte, glisse, répond au
   carnet, et relit À CHAQUE FOIS la ligne enregistrée : ce qui s'affiche sans
   s'enregistrer serait perdu à la connexion suivante. */
'use strict';
const path = require('path');

module.exports = async function lagon({ chromium, ml, ouvrir, connecter, verifier }){
  let s = null;
  try {
    /* ---- 1. LE BARÈME, sur des copies écrites à la main ---- */
    s = await ouvrir(chromium, ml);
    const q = s.page, pause = ms => q.waitForTimeout(ms);
    const semer = async () => q.evaluate(() => {
      const [a, b] = THEMES[1].ids, t = THEMES[2].ids[0];
      const l = (test, percent, h, plus) => ({ id: 'n' + h, eleve_id: window.__faux.lignes('eleves_2nde')[0].id, created_at: new Date(Date.UTC(2026, 9, 1, h)).toISOString(),
        score: percent / 10, total: 10, percent, details: Object.assign({ test, mode: 'train', answers: [] }, plus) });
      window.__faux.semer('resultats_2nde', [
        l(a, 40, 1), l(a, 90, 2),                          /* 5 + 5 bien + 10 progrès + 1 refait + 5 chapitre */
        l(b, 100, 3, { mode: 'soutien', dm: 'dm_x' }),     /* soutien plafonné à 5 : 5 + 5 devoir, pas « bien » */
        l(t, 10, 4),                                       /* presque vide : rien, pas même le chapitre */
        l(t, 100, 5, { state: 'paused' })                  /* une pause n'est pas un exercice fait */
      ]);
    });
    await semer();
    const espace = await connecter(q); await pause(500);
    const carte = () => q.evaluate(() => { const c = document.getElementById('carteTangue'); return c.hidden ? '(cachée)' : c.querySelector('.ds').textContent.replace(/\s+/g, ' ').trim(); });
    const c1 = await carte();
    verifier('la carte « Mon tangue » dit les letchis gagnés par les exercices DÉJÀ faits (36)', espace === 'scr-space' && c1 === 'Tu as 36 à dépenser.', c1);

    /* ---- 2. ACHETER, PORTER, RANGER ---- */
    const ligne = () => q.evaluate(() => { const l = window.__faux.lignes('lagons_2nde'); return { n: l.length, e: l[0] ? JSON.parse(JSON.stringify(l[0].etat)) : null }; });
    const vu = () => q.evaluate(() => ({ solde: document.getElementById('tglSolde').textContent.trim(), mot: document.getElementById('tglMot').textContent }));
    await q.click('#carteTangue .ttl'); await pause(400);
    const vierge = await ligne();
    await q.click('#scr-lagon [data-a="surf"]'); await pause(200);
    const cher = await vu();
    verifier('un accessoire trop cher ne s\'achète pas, et la page dit combien il manque', vierge.n === 0 && (await ligne()).n === 0 && /^Il te manque 114 letchis/.test(cher.mot) && cher.solde === '36', JSON.stringify(cher));
    await q.click('#scr-lagon [data-a="chaine"]'); await pause(300);
    const l1 = await ligne(), v1 = await vu();
    verifier('un accessoire acheté se paie, se porte et s\'enregistre', v1.solde === '6' && l1.n === 1 && l1.e.a.chaine === 30 && l1.e.m.cou === 'chaine'
      && await q.evaluate(() => document.querySelector('#scr-lagon [data-a="chaine"]').textContent.includes('Porté')), JSON.stringify([v1, l1]));
    await q.click('#scr-lagon [data-a="chaine"]'); await pause(300);
    const l2 = await ligne(), v2 = await vu();
    verifier('le toucher de nouveau le range sans le reprendre', v2.solde === '6' && l2.e.a.chaine === 30 && !l2.e.m.cou, JSON.stringify([v2, l2]));

    /* ---- 3. LE CARNET : une réponse fausse retire la question, une juste paie une seule fois ---- */
    await q.click('#scr-lagon [data-t="carnet"]'); await pause(150);
    const lireQ = () => q.evaluate(() => document.querySelector('#scr-lagon .tgl-q').textContent.replace(/\u00a0/g, ' '));
    const q1 = await lireQ();
    await q.fill('#tglRep', '7919'); await q.press('#tglRep', 'Enter'); await pause(200);
    const q2 = await lireQ(), faux = await vu();
    verifier('au carnet, une réponse fausse ne gagne rien et change la question', q1 !== q2 && /^Non, ce n’est pas 7919/.test(faux.mot) && faux.solde === '6' && !(await ligne()).e.f.hanoi, q1 + ' → ' + q2 + ' · ' + faux.mot);
    await q.fill('#tglRep', String(2 ** (+q2.match(/(\d+) palets/)[1]) - 1)); await q.click('#tglForm button'); await pause(300);
    const juste = await vu(), l3 = await ligne();
    verifier('une réponse juste donne 30 letchis, le tampon et l\'objet rare', juste.solde === '36' && !!l3.e.f.hanoi && l3.e.l.includes('tour') && /^Bravo/.test(juste.mot)
      && await q.evaluate(() => !document.getElementById('tglForm')), JSON.stringify([juste, l3.e]));
    await q.click('#scr-lagon [data-o="dominos"]'); await pause(150);
    const qd = await lireQ(), n = +qd.match(/(\d+) colonnes/)[1], fib = [1, 1]; while(fib.length <= n) fib.push(fib[fib.length - 1] + fib[fib.length - 2]);
    await q.fill('#tglRep', String(fib[n])); await q.press('#tglRep', 'Enter'); await pause(300);
    verifier('la question des dominos accepte le bon nombre de façons', (await vu()).solde === '66', qd + ' ' + fib[n] + ' · ' + JSON.stringify(await vu()));

    /* ---- 4. GLISSER un habitant : la place s'enregistre ---- */
    await q.click('#scr-lagon [data-t="lagon"]'); await pause(100);
    await q.click('#scr-lagon [data-a="etoile"]'); await pause(2200);   /* le saut de joie est fini */
    await q.locator('#tglScene [data-i="etoile"]').scrollIntoViewIfNeeded();
    const b = await q.locator('#tglScene [data-i="etoile"]').boundingBox();
    await q.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await q.mouse.down(); await q.mouse.move(b.x + 150, b.y, { steps: 5 }); await q.mouse.up(); await pause(400);
    const p1 = (await ligne()).e.pos.etoile;
    await q.focus('#tglScene [data-i="etoile"]'); await q.keyboard.press('ArrowLeft'); await pause(900);
    const p2 = (await ligne()).e.pos.etoile;
    verifier('un habitant glissé à la souris, puis déplacé au clavier, garde sa place', !!p1 && p1[0] > 300 && p2[0] === p1[0] - 20 && p2[1] === p1[1], JSON.stringify([p1, p2]));

    /* ---- 5. RIEN NE SE PERD, ET RIEN NE MENT ---- */
    await q.evaluate(() => ouvrirEspace()); await pause(400); const c2 = await carte();
    await q.click('#carteTangue .ttl'); await pause(400);
    const revenu = await q.evaluate(() => [...document.querySelectorAll('#tglScene [data-i]')].map(g => g.dataset.i).sort().join());
    verifier('revenu par l\'accueil, l\'élève retrouve sa bourse et son lagon', c2 === 'Tu as 46 à dépenser.' && revenu === 'etoile,tour', c2 + ' · ' + revenu);
    await q.click('#scr-lagon [data-t="gagner"]'); await pause(100);
    verifier('« Gagner » détaille tout ce qui a été gagné (96)', /Gagnés en tout\s*96/.test(await q.evaluate(() => document.getElementById('tglCorps').textContent)), await q.evaluate(() => document.getElementById('tglCorps').textContent.replace(/\s+/g, ' ')));
    await q.click('#scr-lagon [data-t="tangue"]'); /* RLS refuse un UPDATE sans le dire : 0 ligne, aucune erreur (le double ne le joue que pour DELETE) */
    await q.evaluate(() => { window.__sbFrom = sb.from; sb.from = t => { const r = window.__sbFrom(t); if(t === 'lagons_2nde') r.update = () => ({ eq: () => ({ select: async () => ({ data: [], error: null }) }) }); return r; }; });
    await q.click('#scr-lagon [data-a="savates"]'); await pause(300);
    const refus = await vu(); await q.evaluate(() => { sb.from = window.__sbFrom; });
    verifier('un refus muet de la base ne dépense rien et se dit', refus.solde === '46' && /n’a pas été enregistré/.test(refus.mot) && !(await ligne()).e.a.savates, JSON.stringify(refus));
    await q.evaluate(() => { window.__faux.lignes('lagons_2nde')[0].etat.a.soleil = 40; });      /* acheté entre-temps dans un autre onglet */
    await q.click('#scr-lagon [data-a="savates"]'); await pause(300);
    verifier('un achat fait dans un autre onglet n\'est ni effacé ni dépensé deux fois', /Il te manque 19 letchis/.test((await vu()).mot) && (await ligne()).e.a.soleil === 40, JSON.stringify([await vu(), await ligne()]));

    /* un objet retiré du rayon (la cape, janvier 2027) est remboursé, et la page le dit */
    const avantRetrait = (await vu()).solde;
    await q.evaluate(() => { const e = window.__faux.lignes('lagons_2nde')[0].etat; e.a.cape = 90; e.m.dos = 'cape'; ouvrirEspace(); }); await pause(400);
    await q.click('#carteTangue .ttl'); await pause(400);
    const retrait = await vu();
    verifier('un accessoire retiré du rayon rend ses letchis, et la page le dit', retrait.solde === avantRetrait && /les 90 letchis de tes anciens achats te sont rendus/.test(retrait.mot), avantRetrait + ' ' + JSON.stringify(retrait));

    /* ---- 6. LA MISE EN PAGE ---- */
    const formes = [];
    for(const w of [1280, 820, 390]){
      await q.setViewportSize({ width: w, height: 900 });
      for(const t of ['tangue', 'lagon', 'carnet', 'gagner']){
        await q.click('#scr-lagon [data-t="' + t + '"]'); await pause(120);
        const d = await q.evaluate(() => ({ deborde: document.documentElement.scrollWidth - innerWidth,
          coupes: [...document.querySelectorAll('#scr-lagon .tgl button')].filter(b => b.scrollWidth > b.clientWidth + 1 || b.offsetHeight < 44).map(b => b.textContent.trim()) }));
        if(d.deborde > 0 || d.coupes.length) formes.push(w + ' px, ' + t + ' : ' + JSON.stringify(d));
        if(process.env.LAGON_VUES) await q.screenshot({ path: path.join(process.env.LAGON_VUES, w + '-' + t + '.png'), fullPage: true });
      }
    }
    verifier('l\'écran du tangue tient dans la page, boutons entiers, de l\'ordinateur au téléphone', formes.length === 0, formes.join(' | '));
    await q.setViewportSize({ width: 1280, height: 900 });

    /* ---- 7. LE PORTAIL : un message venu d'ailleurs, l'énigme une fois par jour ---- */
    const message = (origin, letchis) => q.evaluate(a => window.dispatchEvent(new MessageEvent('message', { origin: a.origin, data: { letchis: a.letchis } })), { origin, letchis });
    await q.evaluate(() => { window.__faux.lignes('lagons_2nde')[0].etat.en = 0; ouvrirEspace(); }); await pause(400);
    await message('https://ailleurs.example', 'enigme'); await pause(400);
    const ailleurs = (await ligne()).e.en;
    await message('https://math974.fr', 'enigme'); await pause(600); const un = (await ligne()).e.en;
    await message('https://math974.fr', 'enigme'); await pause(600); const deux = (await ligne()).e.en;
    verifier('l\'énigme du jour réussie sur le portail compte une fois par jour, et du portail seul', !ailleurs && un === 1 && deux === 1, [ailleurs, un, deux].join());
    /* pendant un exercice, rien ne s'ouvre */
    await q.evaluate(() => { currentMode = 'train'; openTest(TEST_ORDER[0]); TESTS[TEST_ORDER[0]].start(); }); await pause(500);
    const exo = await q.evaluate(() => document.querySelector('.screen.on').id); await message('https://math974.fr', 'dominos'); await pause(500);
    verifier('un message du portail n\'interrompt jamais un exercice', exo === await q.evaluate(() => document.querySelector('.screen.on').id) && !/lagon|space|login/.test(exo), exo);

    /* ---- 8. UN AUTRE ÉLÈVE sur le même poste n'hérite de rien ---- */
    await q.evaluate(() => { logout(); currentEleve = { id: 'autre-eleve', prenom: 'Autre' }; return ouvrirEspaceSuite(); }); await pause(500);
    await q.evaluate(() => ouvrirLagon()); await pause(500);
    verifier('un autre élève sur le même poste a son propre lagon, vide', (await vu()).solde === '0' && await q.evaluate(() => !document.querySelector('#tglScene [data-i]')), JSON.stringify(await vu()));
    verifier('« Mon tangue » ne lève aucune erreur JavaScript', s.erreurs.length === 0, s.erreurs.slice(0, 2).join(' | '));
    await s.nav.close(); s = null;

    /* ---- 9. L'ADRESSE QUE LE PORTAIL DONNE, et la table absente ---- */
    s = await ouvrir(chromium, ml, { fragment: '#letchis=dominos' });
    await connecter(s.page); await s.page.waitForTimeout(700);
    const lien = await s.page.evaluate(() => ({ e: document.querySelector('.screen.on').id, t: (document.querySelector('.tgl-carte h3') || {}).textContent, h: location.hash }));
    verifier('« #letchis=dominos » mène, une fois connecté, à la question des dominos', lien.e === 'scr-lagon' && lien.t === 'Dominos' && lien.h === '', JSON.stringify(lien));
    await s.page.evaluate(async () => { const v = sb.from; sb.from = t => { if(t !== 'lagons_2nde') return v(t); const c = { select: () => c, eq: () => c, maybeSingle: async () => ({ data: null, error: { code: 'PGRST205', message: 'table absente' } }) }; return c; }; await ouvrirEspace(); });
    await s.page.waitForTimeout(500);
    const absente = await s.page.evaluate(() => ({ e: document.querySelector('.screen.on').id, c: getComputedStyle(document.getElementById('carteTangue')).display, f: document.querySelectorAll('#tglFermee').length }));
    verifier('tant que la table n\'existe pas, la carte reste cachée et l\'accueil ne change pas', absente.e === 'scr-space' && absente.c === 'none' && absente.f === 1 && s.erreurs.length === 0, JSON.stringify(absente) + s.erreurs.slice(0, 2).join(' | '));
  } catch(e){
    verifier('« Mon tangue » se parcourt sans incident', false, e.message);
  } finally { if(s && s.nav) await s.nav.close().catch(() => {}); }
};

if(require.main === module) (async () => {
  const { chromium } = require('playwright'), { ouvrir, connecter } = require('./navigateur.js'), ml = require('./mathlive-cache.js').mathlive ? require('./mathlive-cache.js').mathlive() : '';
  let ko = 0;
  await module.exports({ chromium, ml, ouvrir, connecter, verifier: (t, ok, d) => { if(!ok) ko++; console.log((ok ? '  ✓ ' : '  ✗ ') + t + (ok ? '' : '\n      → ' + d)); } });
  console.log(ko ? '\n✗ ' + ko + ' échec(s)' : '\n✓ Le lagon tient.'); process.exit(ko ? 1 : 0);
})();
