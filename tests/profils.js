/* ============================================================================
   PROFILS — ce que chaque application sait faire, et ce qu'elle ne sait pas
   ============================================================================
   Le banc de contrôles est le même pour les trois niveaux, mais les trois
   fichiers ne se ressemblent pas : la Seconde n'a pas de fenêtre « Question à
   l'IA », la Terminale place ses boutons d'aide en ligne au lieu d'une rangée,
   chacun a ses propres générateurs. Sans ce fichier, le banc supposait partout
   les symboles de la Première et mourait sur un ReferenceError avant d'avoir
   rendu le moindre verdict.

   Chaque profil déclare donc :

     temoin     l'exercice que le banc pilote pour ce fichier
     aide       ce qui existe du dispositif d'aide (rangée, IA, conseil, styles)
     pause      ce que la mise en pause doit savoir conserver
     relance    le « Recommencer » à vérifier
     rappels    l'expression qui liste les exercices sans rappel de cours
     specifique le bloc de contrôles propres au fichier (aujourd'hui : Première)
     lacunes    ce qui MANQUE à ce fichier, affiché à chaque exécution

   La liste « lacunes » est la partie importante. Un contrôle qu'on retire en
   silence est pire que pas de contrôle du tout : il rend le banc vert sur un
   fichier qu'il ne vérifie plus. Tout ce qui est retiré doit donc être écrit
   ici, et s'affiche en clair à la fin de chaque exécution.
   ========================================================================== */

/* Les 13 exercices de la Première dont le contexte part au modèle. */
const KINDS_PREMIERE = [
  ['pct','genPercent()'], ['pctq','genPctTaux()'], ['aug','genAug()'],
  ['augq','genAugTaux()'], ['dim','genDim()'], ['mp','genMultPosee()'],
  ['md','genMultDec()'], ['u','genU()'], ['fp','genFP()'],
  ['ag2','genAugAdd()'], ['ag2q','genDimTauxSub()'], ['syn','genSyn()'],
  ['pcol','genPctCol()'], ['bs','genBaisses()'], ['lc','genLireCoef()'], ['hs','genHausses()'], ['hsc','genHaussesCent()'],
  ['psl','genPctRes()'], ['ac','genAC()'],
];

/* Les mêmes moteurs en Seconde, où la synthèse des pourcentages s'appelle
   « psyn » : « syn » y est déjà la synthèse des fonctions. Et {tableau-coefficients}
   (« tc »), qui n'existe qu'en Seconde — le tableau de la fiche papier, dans
   les deux sens à la fois. */
const KINDS_SECONDE_PCT = KINDS_PREMIERE
  .map(k => k[0] === 'syn' ? ['psyn', k[1]] : k)
  .concat([['tc', "genTCQuestion('avant',1,40)"]]);

/* Identifiant d'exercice -> clé de la table RAPPELS, pour la Première. */
const RAPPELS_PREMIERE = `(function(){
  const cles={ 'calcul-mental':'cm','pourcentage':'pct','pourcentage-depart':'pctq','pourcentage-taux':'pctq',
    'augmenter-pourcentage':'aug','augmenter-depart':'augq','augmenter-taux':'augq',
    'diminuer-pourcentage':'dim','multiplication-posee':'mp','mult-decimaux':'md',
    'mult-dec-un':'u','fractions-decimales':'fracp','fraction-pourcentage':'fp','pourcentage-colonnes':'pcol',
    'augmenter-addition':'ag2','diminuer-soustraction':'ag2','augmenter-depart-addition':'ag2q',
    'diminuer-taux-soustraction':'ag2q','augmenter-taux-addition':'ag2q',
    'diminuer-depart-soustraction':'ag2q','synthese-pourcentages':'syn','synthese-augmentations':'syn','synthese-diminutions':'syn','baisses-successives':'bs','lire-coefficient':'lc','hausses-successives':'hs','hausses-successives-cent':'hsc','baisses-successives-dix':'bsd','synthese-evolutions-successives':'ess',
    'tables-multiplication':'tm','tables-multiplication-2':'tm','somme-fractions':'sf','tableau-probabilites':'pb','lire-probabilites':'pb','probabilites-fiche':'pb','probabilites-ecriture':'pb','revision-fractions':'rvf',
    'croiser-denominateurs':'sf','somme-fractions-2':'sf','multiplier-fractions':'mlt','diviser-fractions':'mlt',
    'somme-produit-fractions':'spf','ecriture-decimale-somme':'eds','ecriture-decimale-fractions':'sdec','valeur-approchee':'vap','sens-variation-affine':'afv','vocabulaire-calcul':'voc','vocabulaire-calcul-2':'voc','ranger-croissant':'rgc','lire-image-animation':'ima','image-antecedents-libre':'ima' };
  const manquants=[];
  Object.keys(TESTS).forEach(function(id){
    /* un exercice peut avoir SON rappel, indépendant du kind : deux exercices
       partagent parfois le même moteur sans avoir les mêmes réflexes à
       rappeler. */
    if(typeof RAPPELS_ID!=='undefined' && RAPPELS_ID[id]) return;
    const k=cles[id];
    /* un identifiant que ce contrôle ne connaît pas était IGNORÉ : un exercice
       ajouté sans rappel passait donc au vert sans que rien ne le dise. */
    if(!k){ manquants.push(id+' (le contrôle ne connaît pas son kind)'); return; }
    if(!RAPPELS[k]) manquants.push(id);
  });
  return manquants.join(', ');
})()`;

/* En Terminale, RAPPELS est indexé par kind et RAPPELS_ID par identifiant : on
   vérifie qu'aucune des deux tables ne contient d'entrée vide. */
const RAPPELS_TERMINALE = `(function(){
  const vides=[];
  [['RAPPELS',typeof RAPPELS!=='undefined'?RAPPELS:null],
   ['RAPPELS_ID',typeof RAPPELS_ID!=='undefined'?RAPPELS_ID:null]].forEach(function(p){
    if(!p[1]) return;
    Object.keys(p[1]).forEach(function(k){
      const v=p[1][k];
      if(!v || !String(typeof v==='function'?v():v).trim()) vides.push(p[0]+'.'+k);
    });
  });
  return vides.join(', ');
})()`;


/* En Seconde, un rappel par kind ; RAPPELS_ID distingue les deux niveaux
   d'ensembles, qui partagent le kind 'ens'. */
const RAPPELS_SECONDE = `(function(){
  const cles={ 'ensembles-nombres':'ens','ensembles-nombres-2':'ens','definitions-ensembles':'def',
               'plus-petit-ensemble':'pge','lecture-variations':'lv','tableau-variation':'tvd','lecture-signes':'ls','signes-variations':'lsv','signes-variations-grand':'gsv','choisir-tableau-variation':'vtq','maximum-minimum':'mmx','maximum-minimum-tableau':'mmt','tableau-equations':'tve','tableau-vrai-faux':'tvf','image-nombre':'img','placer-image':'pim','antecedent-nombre':'ant','antecedents-droite':'adr','inequation-droite':'iqd','inequation-graphique':'ing','equation-graphique':'eqg','lecture-deux-courbes':'ifg','resolutions-graphiques':'eig','tableau-signes-graphique':'tsg','solutions-graphique':'tvg','construire-fonction':'cfx','construire-max-min':'cfx','pourcentage':'pct',
               'augmenter-pourcentage':'aug','diminuer-pourcentage':'dim','intervalles':'itv','intervalles-inegalite':'itq',
               'appartient-intervalle':'app','appartient-intervalle-2':'app','somme-fractions':'sf',
               'pourcentage-depart':'pctq','pourcentage-taux':'pctq','pourcentage-synthese':'pctq','pourcentage-synthese-libre':'psl','pourcentage-boite':'pctb','pourcentage-chaine':'pctc','pourcentage-schema':'pcs','pourcentage-phrases':'pcp','pourcentage-schema-cadres':'pcc','pourcentage-schema-vide':'psv',
               'augmenter-depart':'augq','augmenter-taux':'augq','diminuer-depart':'augq','diminuer-taux':'augq',
               'fraction-pourcentage':'fp','pourcentage-colonnes':'pcol','augmenter-addition':'ag2','diminuer-soustraction':'ag2',
               'augmenter-depart-addition':'ag2q','diminuer-taux-soustraction':'ag2q','augmenter-taux-addition':'ag2q','diminuer-depart-soustraction':'ag2q',
               'synthese-pourcentages':'psyn','synthese-augmentations':'psyn','synthese-diminutions':'psyn','synthese-evolutions':'evb','evolutions-successives':'evs','schema-evolution':'sev','evolutions-successives-coef':'evc','evolutions-successives-phrases':'evp','synthese-pourcentages-redigee':'spr','pourcentages-problemes':'ppb','pourcentages-problemes-sans-aide':'ppb',
               'synthese-pourcentages-libre':'sal','synthese-augmentations-libre':'sal','synthese-diminutions-libre':'sal',
               'baisses-successives':'bs','lire-coefficient':'lc','tableau-coefficients':'tc','hausses-successives':'hs','hausses-successives-cent':'hsc','baisses-successives-dix':'bsd',
               'reconnaitre-coefficient':'ck','associer-coefficient':'ac',
               'calcul-mental':'cm','addition-soustraction':'asp','tables-multiplication':'tm','tables-multiplication-2':'tm',
               'multiplication-posee':'mp','fractions-decimales':'fracp','mult-decimaux':'md','mult-dec-un':'u',
               'placer-intervalle':'plc','croiser-denominateurs':'sf','simplifier-fractions':'sf',
               'somme-fractions-libre':'sfl','simplifier-barres':'smp',
               'multiplier-fractions':'mlt','multiplier-fractions-libre':'mll',
               'diviser-fractions':'mlt','diviser-fractions-libre':'mll','priorite-fractions':'pf',
               'somme-produit-fractions':'spf','produit-difference-fractions':'pqd','quotient-difference-fractions':'pqd','quotient-double-fractions':'qdb','triple-somme-fractions':'tsf',
               'ordre-croissant':'ord','ecrire-solutions':'ecs','python-completer':'pyx','python-affichage':'py','python-types':'pty','python-afficher-variable':'pyc','python-noms-variables':'pvn',
               'ordre-croissant':'ord','ecrire-solutions':'ecs','python-affichage':'py','python-types':'pty','python-afficher-variable':'pyc',
               'ordre-croissant':'ord','ecrire-solutions':'ecs','python-affichage':'py','python-types':'pty','python-nom-variable':'pnv',
               'python-type-resultat':'pwy', 'python-texte-nombre':'pws', 'python-egal-affectation':'pwe', 'python-x-plus-pas-a-pas':'pwx', 'python-accumulateur':'pwa', 'python-priorites':'pwp', 'python-division-entiere':'pwd', 'python-arrondir':'pwr', 'python-valeur-depart':'pwv', 'python-meme-resultat':'pwm', 'python-choisir-programme':'pwc', 'python-ordre-lignes':'pwo', 'python-variable-inconnue':'pwn', 'python-debogage':'pwg', 'python-formule':'pwf', 'python-traduire-algo':'pwt',
               'equation-deplacer-terme':'eqr', 'equation-resoudre-glisser':'eqd', 'equation-resoudre-etapes':'eqf', 'fonction-affine-exemple':'faf', 'fonction-affine-taux':'fta', 'sens-variation-affine':'afv', 'expression-affine-graphique':'eag', 'expression-affine-fleches':'eag', 'expression-affine-marche':'eag', 'expression-affine-lecture':'eag', 'expression-affine-sans-cases':'eag', 'expression-affine-fractions':'eag', 'expression-affine-points':'eag', 'expression-affine-droite-seule':'eag', 'tracer-fonction-affine':'eag', 'tracer-fonction-affine-fraction':'eag', 'droites-intersection':'dri', 'intersection-calcul':'dfi', 'coefficient-directeur-dessin':'qcd', 'droite-choisir-dessin':'afd', 'expression-choisir-dessin':'afd', 'tableau-signes-courbe':'tsc', 'lire-image-animation':'ima', 'image-antecedents-libre':'ima', 'tracer-droite':'trd', 'tracer-droite-libre':'trd', 'tracer-droite-pouce':'trd', 'image-second-degre':'isd', 'image-second-degre-libre':'isdl', 'image-second-degre-pouce':'isdl', 'equation-fractions-modeles':'eqm', 'equation-resoudre-rediger':'eqe', 'equation-resoudre-deux-membres':'eqb', 'equation-moins-aide':'eqh', 'equation-nombre-solutions':'eqn', 'graphe-topologie':'gtp', 'graphe-distances':'gds', 'graphe-excentricite':'gex', 'graphe-amis':'gam', 'snt-historique-donnees':'snh', 'snt-formats-metadonnees':'snf', 'snt-cloud':'snc', 'equation-coefficients-fractions':'eqq', 'equation-trouver-erreur':'eqz', 'equation-programme-calcul':'eqp', 'equation-probleme-concret':'eqc', 'equation-choisir-traduction':'eqk', 'equation-resoudre-libre':'eqw', 'centre-gravite-vecteurs':'cgv', 'coordonnees-vecteur-lire':'vco', 'coordonnees-vecteur-associer':'vca', 'coordonnees-vecteur-compter':'vcs', 'coordonnees-vecteur-calculer':'vcd', 'coordonnees-vecteur-parallelogramme':'vcp', 'coordonnees-vecteur-quatrieme-point':'vcm', 'coordonnees-vecteur-demontrer-parallelogramme':'vpg', 'coordonnees-vecteur-quatrieme-point-choisi':'vqs', 'coordonnees-vecteur-somme':'vsm', 'coordonnees-vecteur-somme-placer':'vsm', 'coordonnees-vecteur-colineaires':'vcl', 'coordonnees-vecteur-devoir':'vcl', 'coordonnees-vecteur-devoir-fractions':'vdf', 'coordonnees-vecteur-tracer':'tvx', 'coordonnees-vecteur-tracer-decompose':'tvx', 'construire-multiple-vecteur':'tvx', 'identifier-multiple-vecteur':'kvi', 'identifier-multiple-non-entier':'kvi', 'vecteurs-colineaires-figure':'kco', 'colineaires-sens-longueur':'kss', 'placer-point-colineaire':'kpl', 'phrase-relation-colineaire':'kph', 'milieux-parallele-vecteurs':'kmi', 'demontrer-colineaires':'dco', 'demontrer-egalite-reels':'dcr', 'synthese-fonction':'syn', 'translation-antecedent':'tan', 'chasles-inserer-point':'chi', 'translation-pavage':'tpv', 'demontrer-parallelogramme':'dpa', 'vrai-faux-vecteurs':'vfh', 'vecteurs-criteres':'vcr', 'vecteur-egal-figure':'vef', 'vecteurs-egaux-justifier':'vej', 'lire-somme-dessin':'lsd', 'demontrer-chasles':'dch', 'demontrer-chasles-inserer':'dch', 'milieu-vecteurs-egaux':'vmi', 'somme-trois-vecteurs':'stv', 'vecteurs-egaux':'veg', 'relation-chasles':'chs', 'chasles-sans-figure':'chl', 'chasles-trois-vecteurs':'ctv', 'chasles-simplifier':'csp', 'point-somme-difference':'cvp', 'chasles-alignes':'cha', 'additionner-relatifs':'rel', 'associer-expressions':'asx', 'vecteurs-egaux-tableau':'vgt', 'nombres-relatifs':'rgp', 'bonhomme-relatifs':'bhr', 'bonhomme-deplacer':'bhd', 'relatifs-regle-cent':'bhg', 'bonhomme-schema':'bhs', 'reduire-somme':'red', 'calcul-itere':'cit', 'multiplier-relatifs':'mrl', 'soustraire-relatifs':'srl', 'reduire-produit':'rpd', 'developper-distributivite':'dvl', 'developper-double':'dvd', 'developper-double-nu':'dvn', 'valeur-expression':'cvl', 'vrai-faux-calcul':'vfl', 'developper-reduire':'dvr', 'developper-signe-moins':'dvm', 'developper-signe-moins-nu':'dvs', 'developper-distributivite-nu':'dvo', 'parallelogramme-point':'vec', 'egalite-vectorielle-point':'vep', 'somme-vecteurs':'svc', 'somme-vecteurs-libre':'svc', 'point-somme-vecteurs':'cps', 'translations-successives':'tcp', 'regle-parallelogramme':'spg', 'tracer-vecteurs-egaux':'tvx', 'tracer-vecteurs-opposes':'tvx', 'somme-vecteurs-repere':'svr', 'translation-grille':'vtr', 'tableau-proportions':'tdp', 'tableau-proportions-lettres':'tdl', 'tableau-proportions-lettres-tirees':'tdl', 'tableau-proportions-directes':'tdl', 'tableau-proportions-parmi':'tdl', 'tableau-proportions-trois-colonnes':'tdc', 'tableau-proportions-trois-colonnes-directes':'tdc', 'python-print':'pyp', 'python-input':'pyi', 'python-input-reponse':'pyn', 'python-input-pas-a-pas':'pnp','python-input-sport':'psf', 'python-deux-lignes':'pyd', 'python-placer-variables':'pyv', 'python-tableau-valeurs':'ptv', 'python-changer-valeurs':'pcv', 'python-operations':'pop', 'python-double-triple-carre':'pdc', 'python-chaines':'pch', 'python-chaine-len':'pcl', 'python-for-range':'pfr', 'python-for-pas-a-pas':'pfp', 'python-input-int':'pii', 'python-input-float':'pii', 'python-input-calcul':'pia', 'python-input-somme':'pis', 'python-input-moyenne':'pmy', 'python-triangle-etoiles':'ptr', 'python-for-oui-non':'pfo', 'python-input-rectangle':'prc','python-if-frais-port':'pcf', 'python-input-prix':'pkg', 'python-input-concat':'pcz', 'python-input-erreur-type':'pte', 'python-qcm-erreur':'pqe', 'python-input-int-float':'pfl', 'python-input-conversion':'pqc', 'python-input-predire':'ppr', 'python-input-ordre':'pod', 'python-input-arrondi':'prd', 'python-input-monnaie':'pmo', 'python-input-image':'pfx', 'python-pile-face':'pof', 'python-for-nom':'pfn', 'python-if-plus-grand':'pxy', 'python-tables-multiplication':'pmt', 'python-for-table':'ptm', 'python-if-plus-grand-trois':'pgt', 'python-if-qcm-ordre':'pqo', 'translation-quadrillage':'trl', 'python-input-duree-secondes':'phm', 'python-input-evolution':'pvo', 'python-input-duree':'pdu', 'python-for-erreur':'pfe', 'python-inverser-lettres':'pbl', 'python-moyenne-notes':'pmn', 'python-for-moyenne-notes':'pmn', 'python-for-renommer':'pfv', 'python-for-images-entiers':'pfk','python-trois-des':'ptds', 'python-for-depart-fin':'pfd', 'python-for-couples':'pfc', 'python-for-multiples':'pfq', 'python-for-images':'pfi', 'python-if-location':'plo', 'python-if-else':'pce', 'python-samoussa':'psm', 'python-if-cinema':'pci', 'python-if-qcm':'pqm', 'python-if-qcm-une':'pqu', 'python-qcm':'pqp', 'python-calcul-mental':'pcm', 'python-nombre-mystere':'pjm', 'python-pierre-feuille-ciseaux':'pjf', 'python-de-frequence':'pjd', 'python-jeu-nim':'pjn', 'python-course-vingt':'pjc', 'python-annee-bissextile':'pjb', 'python-if-elif':'pie', 'python-randint':'pra', 'python-calcul-trous':'pkt', 'python-calcul-boucle':'pkb', 'python-calcul-erreur':'pke', 'python-calcul-predire':'pkp', 'python-remplacer-lettre':'prl', 'python-chaine-tirets':'ptt', 'python-pas-a-pas':'pap', 'python-boites-memoire':'pbm', 'python-boites-calcul':'pbc', 'python-boites-echange':'pbe', 'python-valeur-case':'pvm', 'python-pas-a-pas-calcul':'ppc', 'python-pas-a-pas-chaine':'ppd', 'python-echange-variables':'pev', 'python-pas-a-pas-multiplication':'ppm', 'python-echange-par-lettres':'pel', 'python-phrases-memoire':'pph', 'python-programme-calcul':'pgc', 'revision-fractions':'rvf' };
  const manquants=[];
  Object.keys(TESTS).forEach(function(id){
    const k=cles[id];
    if(!k){ manquants.push(id+' (le contrôle ne connaît pas son kind)'); return; }
    if(!RAPPELS_ID[id] && !RAPPELS[k]) manquants.push(id);
  });
  return manquants.join(', ');
})()`;

module.exports = {

  /* ------------------------------------------------------------------ */
  'premiere-specifique.html': {
    /* les cartes colorées de l'accueil, sans cadre au marqueur (Turquet,
       décembre 2026) — banc navigateur, « 5 bis » */
    cartesColorees: 6,
    /* les images de l'accueil */
    dessins: { dossier: 'dessins/premiere' },
    /* LES PARENTHÈSES À LA HAUTEUR DE LEURS CASES (Turquet, novembre 2026 :
       « appliquer cette consigne pour tous les nouveaux exercices du site »).
       Ces exercices existaient avant la règle et gardent la parenthèse du
       texte : ils sont NOMMÉS, pas dispensés en silence — un exercice ajouté
       demain est mesuré sans rien déclarer, et un exercice d'ici corrigé fait
       rougir sa déclaration, pour qu'on l'en retire (banc navigateur, section 9). */
    /* aucune case de mots ni de code à ce niveau : toutes ouvrent le clavier de
       la page (tests/clavier-cases.js ; le format est dans la Seconde) */
    clavierAppareil: [],
    parenthesesCases: { anterieurs: ['evolutions-successives','lire-image-animation','tracer-droite'] },
    /* Le sous-thème 1.2 « Nombres relatifs » (décembre 2026) : les 1.9 à 1.12
       et 7.1 à 7.4, 7.7 de la Seconde, portés avec leurs contrôles jsdom
       (tests/verifier.js). Ces contrôles vérifiaient la place en Seconde et le
       bouton des tables, que la Première n'a pas : ici, ils vérifient le
       numéro que donne cette table. */
    relatifsPortes: { numeros: { 'bonhomme-relatifs': '1.2.1', 'bonhomme-deplacer': '1.2.2', 'bonhomme-schema': '1.2.3',
      'relatifs-regle-cent': '1.2.4', 'additionner-relatifs': '1.2.5', 'nombres-relatifs': '1.2.6',
      'multiplier-relatifs': '1.2.7', 'calcul-itere': '1.2.8', 'soustraire-relatifs': '1.2.9' } },
    /* Le thème 5, Calcul littéral (novembre 2026) : les 7.8 à 7.10 de la
       Seconde, portés avec leurs cases de TEXTE (litPave : x, x², +, ( )) —
       les mêmes déclarations que la Seconde, pour les mêmes contrôles. */
    casesCalculTexte: { fois: false },
    clavierLitteral: { touches: ['x', 'x²', '^', '+', '(', ')'],
      exercices: ['reduire-produit', 'developper-distributivite', 'developper-double'] },
    /* Le thème 6, Étude de fonction (novembre 2026) : le 6.1 dessine la courbe
       de la Seconde (lvGraphSVG, l'étiquette Cf posée par etqLibre). Le banc
       navigateur « 6 tricies » mesure l'étiquette RENDUE contre sa courbe, sur
       l'exercice ouvert puis sur quarante dessins de plus faits par
       imaGraphSVG — le moteur « ima » : ce niveau n'a ni adrSVG ni afGraphSVG. */
    etiquetteCourbe: { moteur: 'ima', exercices: ['lire-image-animation', 'image-antecedents-libre'] },
    /* … et chaque question guidée suivie de sa rédigée : n questions par
       séance (six pages, quatre — chacune doublée), un point chacune. Le 5.1
       n'a PLUS de rédigée (retirée à la demande de Turquet, novembre 2026) :
       redige:false, ses deux pages seules, comme en Seconde. */
    calculLitteralRedige: { theme: 5, exercices: { 'reduire-produit': { num: '5.1', n: 2, redige: false },
      'developper-distributivite': { num: '5.2', n: 12 }, 'developper-double': { num: '5.3', n: 8,
        /* le tirage de la Première (novembre 2026) : (ax + b)(cx + d), a et c
           valent 1 ou 2, b et d relatifs de −5 à 5 sauf 0, sur chaque page */
        petitsNombres: true } } },
    /* {augmentation-tableau} (7.1, thème 7 « Suites », novembre 2026) : la
       fiche « Exercice augmentation tableau » de Turquet, sans argent. Une
       séance = nb contextes, chacun en trois questions (le tableau, la valeur
       au bout de N pas, le pas du seuil) ; tous les nombres de toutes les
       étapes n'ont qu'un seul chiffre non nul ; dans une question, une donnée
       écrite se recopie dans les cases suivantes (miroirs). La page a SUI_NB,
       ici sa copie : deux sources. */
    augmentationTableau: { exercice: 'augmentation-tableau', num: '7.1', theme: 'Suites', nb: 2 },
    /* Les tirages par familles : voir le profil de la Terminale. */
    tiragesParFamilles: {
      startReconnaitreCoef: 'aug, dim, pre : trois familles différentes',
      startEsl: 'essSeance() tire ses paires SANS REMISE dans le vivier'
    },

    /* Une fonction déclarée DEUX fois au niveau global : la seconde écrase la
       première en silence (octobre 2026, ctxPyn écrit ctxPyi a remplacé le
       contexte de {python-input} sans une erreur). Ceux qui préexistaient au
       contrôle sont une dette nommée — la liste ne grandit jamais. */
    fonctionsEnDouble: ['fmtNote', 'qiaEstExemple', 'qiaEstRedaction'],

    /* Le signalement : la table du niveau, et le nom de la fonction de rendu de
       l'exercice témoin. Le banc dépose un signalement comme le ferait un élève,
       puis le rejoue comme le ferait le professeur. */
    signalement: { table: 'signalements_1ere', exercice: 'pourcentage' },
    /* Le professeur pose une note sur un exercice d'un devoir ou d'une fiche
       (demande de Turquet, octobre 2026 : depuis un signalement, « aller
       directement à la note de l'élève […] pour pouvoir la modifier », les
       trois niveaux). En Première l'onglet s'appelle « devoirs », et les
       champs vivent dans le DÉTAIL d'un élève, ouvert au clic. */
    notesDevoir: { exercice: 'pourcentage', tableParametres: 'parametres_1ere', tableResultats: 'resultats_1ere',
      onglet: 'devoirs', detail: true },
    /* LE MOT « BONUS » AVEC LE TITRE DE L'EXERCICE (demande de Turquet,
       novembre 2026 : « dans les fiches de travail ou les devoirs maison ou
       les évaluations ou la SNT… ») — le banc navigateur « 6 sexies bis ».
       Sa liste des devoirs est compacte : la page du devoir tient l'annonce.
       Le papier des devoirs maison y est venu en novembre 2026 : le trajet
       passe aussi par l'énoncé papier. */
    bonusEcrit: { table: 'parametres_1ere', bonus: 'pourcentage', normal: 'calcul-mental', mot: 'Bonus' },
    /* LE DEVOIR MAISON SUR PAPIER, porté de la Terminale (demande de Turquet,
       novembre 2026 : « exactement comme en terminale »). Le témoin : le 2.1.4,
       ses quatre questions, une phrase d'énoncé qui reste, et une étape du
       guidage de l'écran (« Choisis la valeur initiale ») qui part. Le papier
       n'est qu'un choix du DEVOIR MAISON : ni fiche, ni évaluation. */
    devoirPapier: { exercice: 'pourcentage-depart', questions: 4, texte: 'Retrouve',
                    aide: 'Choisis la valeur initiale', sansPapier: ['fiche', 'eval'],
                    /* l'écran papier ne montre pas l'énoncé : les boutons seuls,
                       la correction proposée d'emblée (Turquet, novembre 2026, DM n°4) */
                    boutonsSeuls: true },
    dmPdf: { exercice: 'pourcentage-depart', aide: 'Choisis la valeur initiale', question: 'Retrouve', boutonsSeuls: true,
             /* le PDF s'ouvre dans un seul onglet (Turquet, novembre 2026) */
             onglet: true,
             /* LA CORRECTION AUX ÉTAPES DES COUPS DE POUCE (Turquet, novembre
                2026, DM n°4) : chaque question entièrement corrigée, aucun
                pointillé ; la fiche d'un seul écran (le 3.13) en un seul bloc */
             pouce: ['bac-blanc-automatismes', 'augmentation-tableau-pouce', 'tracer-droite-pouce',
                     'image-second-degre-pouce', 'frequences-probabilites-pouce', 'developper-double'],
             ficheUnEcran: 'frequences-probabilites-pouce' },
    /* UNE NOTE QUE LA BASE REFUSE NE SE PERD PAS (novembre 2026 : « new row
       violates row-level security policy for table resultats_1ere » sous
       l'écran de fin, et la fiche gardait l'exercice suivant verrouillé). Le
       banc fait refuser l'envoi au moment de la fin, puis « reconnecte » : la
       note doit partir, et l'exercice suivant de la fiche s'ouvrir. */
    noteRefusee: { table: 'resultats_1ere', exercice: 'croiser-denominateurs', suivant: 'revision-fractions' },
    /* La fenêtre « Soutien » se saisit n'importe où, et pas seulement par sa
       barre de titre. Un exercice de ce niveau qui a un mode soutien suffit :
       le banc y ouvre la fenêtre, la traîne par son texte, puis vérifie que
       ses boutons n'ont pas été avalés par la poignée. */
    fenetreSoutien: { exercice: 'pourcentage' },
    /* ET LA FENÊTRE FERMÉE SE ROUVRE. Détachée, sa carte est DÉPLACÉE dans la
       fenêtre du système : la page ne l’a plus. Fermer la fenêtre, puis
       recliquer, n’ouvrait plus rien (signalé par Turquet sur le 6.14,
       septembre 2026). Le banc rejoue le GESTE sur chaque fenêtre déclarée ;
       la Seconde ne détache que la Question à l’IA, son soutien reste en page.
       « bouton » est le nom de la fonction que l’onclick appelle : c’est le
       bouton de l’écran, celui que l’élève a sous la souris — sans vrai clic,
       Chromium bloque la pop-up et le contrôle mesurerait le repli en page. */
    fenetresDetachees: { exercice: "pourcentage", fenetres: [
      { nom: 'Soutien', bouton: 'conseilCourant', carte: '.conseil-card' },
      { nom: 'Question à l’IA', bouton: 'ouvrirQIA', carte: '.qia-card' },
    ] },
    /* La Première l'a depuis toujours ; on le mesure pour que les deux
       niveaux ne divergent pas — c'est d'elle que la Seconde tient sa
       largeur. « somme-fractions » partage son moteur avec la Seconde. */
    pleineLargeur: { exercices: ['pourcentage', 'mult-decimaux', 'somme-fractions'],
                     chaine: [['pourcentage', 1], ['somme-fractions', 1]] },

    /* UN « = » NE SE SÉPARE JAMAIS DE LA CASE QU'IL ANNONCE (demande de
       Turquet, septembre 2026, en deux temps : « quand on affiche "= 0 ," avec
       une case à côté, si la case passe à la ligne je veux que le "= 0" passe
       aussi à la ligne », puis « en fait dès qu'une case passe à la ligne et
       qu'il y a un "=" devant, mettre le "=" aussi à la ligne »). La rangée est
       un flex qui se replie, et le repli tombait entre le signe et la case où
       l'élève répond — une égalité qui se lit comme deux, une virgule décimale
       coupée de ses décimales. Un seul endroit assemble le groupe
       (« fabrique », dont « raccourci » est la forme sans tête), et « classe »
       est le flex qui le tient d'un seul tenant, du même écart que « rangee ».
       Le banc jsdom exige que plus aucun groupe ne soit écrit à la main, que la
       classe soit vraiment un flex, et que le rendu en pose au moins « minimum » ;
       le banc navigateur ouvre les exercices déclarés à une largeur où la rangée
       SE REPLIE pour de vrai, et mesure que la tête et sa case restent sur la
       même ligne.
       La Seconde le déclare aussi (demande de Turquet, septembre 2026 : « fais
       la même chose en seconde ») ; la Terminale, qui n'a pas ces rangées, s'y
       affiche « non applicable » plutôt que d'être tue. */
    teteCollee: { fabrique: 'fEqTete', raccourci: 'fEq', classe: 'f-grp', rangee: 'pt-row',
                  minimum: 6,
                  exercices: ['diminuer-pourcentage', 'augmenter-pourcentage',
                              'baisses-successives', 'hausses-successives', 'hausses-successives-cent',
                              'somme-fractions', 'mult-decimaux', 'fraction-pourcentage',
                              'augmenter-addition', 'pourcentage'],
                  largeurs: [[820, 1180], [600, 900], [390, 844]] },

    /* LE CADRE D'UN EXERCICE PREND TOUTE LA LARGEUR QUE LE CONTENEUR OFFRE
       (demande de Turquet, septembre 2026, pour la Seconde, « comme en
       Première »). La Terminale ne le déclare PAS, et ce n'est pas un oubli :
       elle donne à ses cartes une largeur propre par une variable unique
       (--card-max, paliers 560 / 780 / 1040 / 1200), avec une gouttière
       voulue — son fichier l'écrit en toutes lettres et interdit de la
       redéclarer. Le banc l'affiche « non applicable » plutôt que de le taire.
       (En PORTRAIT, depuis octobre 2026, la Terminale lève elle aussi cette
       borne sur ses écrans d'exercice — body.ecran-exo ; le banc visite en
       paysage, où les paliers restent la règle.) */
    cadrePleineLargeur: true,


    /* Un résidu MathLive INVISIBLE en fin de case ne doit pas rendre fausse une
       réponse juste. Un élève tape « 2 », effleure la touche exposant, et la case
       contient « 2^{} » : elle affiche toujours « 2 », mais l'évaluateur la refuse.
       Signalé par un élève sur le 2.1 en août 2026 — « 2 » et « 4x » rouges,
       « 4 » vert, 10 cases sur 12, et la copie était juste.
       « lire » nomme le LECTEUR du niveau : c'est le seul endroit où le résidu
       peut être arrêté, et le seul endroit qu'un sabotage doit rougir. */
    residuMathlive: { lire: 'id => pmPlain(document.getElementById(id))' },

    /* {somme-fractions} : les deux niveaux le partagent, au caractère près.
       Le banc navigateur y remplit une copie JUSTE case par case et exige
       qu'aucune ne vire au rouge en chemin — une paire de multiplicateurs ne se
       juge pas à moitié écrite —, puis mesure l'alignement des termes. */
    sommeFractions: { exercice: 'somme-fractions' },
    /* {revision-fractions} (4.1), porté de la Seconde (octobre 2026) : les
       nombres de départ vont de 1 à 5 (consigne de Turquet — RVF_MAX dans la
       page, deux sources), et la note se compte par question parfaite.
       « positif » : aucune case — étape ni résultat — n'attend un nombre
       négatif (demande de Turquet, octobre 2026) ; la soustraction de
       l'entier s'écrit donc « k − n1/d1 ». La Seconde garde ses négatifs. */
    revisionFractions: { num: '4.1', max: 5, bareme: 'questions', positif: true, simplifier: true },
    /* Le thème 4 a reçu, le même mois, les 5.2, 5.3, 5.6 et 5.8 de la Seconde
       (« tous les nombres au départ entre 1 et 5 ; pas de résultat
       intermédiaire ou final négatif ; si le résultat peut être simplifié,
       proposer les simplifications comme au 4.1 »). FRAC_MAX dans la page,
       ici la borne : deux sources. */
    fractionsEtapes: { max: 5, exercices: ['croiser-denominateurs', 'somme-fractions-2', 'multiplier-fractions', 'diviser-fractions'] },
    /* Le thème 4 s'écrit d'UNE SEULE ENCRE (demande de Turquet, octobre 2026 :
       « les nombres aient la même taille et la même police, de l'énoncé
       jusqu'à la fin de l'exercice, et pour les cases à remplir aussi ») — elle
       remplace les cases réduites du 4.3 au 4.6. La police et la taille vivent
       dans la page (bloc « UNE SEULE ENCRE »), ici leur copie : deux sources.
       Le témoin partage l'écran du 4.2 et du 4.3 sans être du thème, et garde
       ses cases pleines : le banc navigateur mesure les deux bords
       (« 6 terdecies ter »). */
    encreFractions: { theme: 'Fractions', police: 'Fredoka', rem: 1.45, temoin: 'somme-fractions',
      /* …et cette encre est NOIRE (demande de Turquet, octobre 2026 : « pour
         tous les exercices dans le thème fraction, sauf le 4.2, tous les
         nombres et les barres de fractions soient écrits en noir dans les
         énoncés et les exercices, sauf dans les cases »). Tout ce que la PAGE
         écrit — nombres, signes, traits de fraction — est noir ; les cases
         gardent leur bleu, la vérification ses couleurs. Un exercice qui garde
         ses couleurs se déclare ici, raison comprise, et le contrôle vérifie
         qu'il en a encore (le même sélecteur, dans la page : deux sources). */
      noir: { sauf: { 'croiser-denominateurs': 'ses dénominateurs se colorent en violet et en orange pour dire où va chacun — « sauf le 4.2 »' } },
      /* …et les cases <input> d'un écran ont la même LARGEUR. Les maillons du
         4.1 qui ne sortent que selon le tirage — un produit à compléter, une
         simplification — sont posés à coup sûr (signalé par Turquet, octobre
         2026 : leurs cases s'étiraient sur 330 px). */
      /* {relier-fractions} (4.7) : ses quatre premières questions se RELIENT
         par des traits (des boutons, hors du relevé) — la rangée à cases est
         celle des calculs de la partie 5, posée ici avant la mesure. */
      questionCases: { 'relier-fractions': { rendu: 'renderRlf', q: { e: 5, P: 20, N: 15, n: 1, d: 5 } } },
      /* {trois-fractions-ppcm-redige} (4.12) : tout se rédige dans une feuille,
         il n'y a aucune rangée à cases à mesurer */
      sansRangee: { 'trois-fractions-ppcm-redige': 'tout le calcul se rédige dans une feuille, sans aucune case' },
      maillons: { 'revision-fractions': [
        { nom: 'produit à compléter', rendu: 'renderRvfTest', q: { type: 'diff-add', n1: 3, d1: 4, n2: 3, d2: 5 }, cases: ['rvf-a1', 'rvf-b1'] },
        { nom: 'simplification', rendu: 'renderRvfTest', q: { type: 'mult-frac', n1: 2, d1: 3, n2: 3, d2: 4, svu: true }, cases: ['rvf-s0-dn', 'rvf-s0-dd'] } ] } },
    /* {multiplier-fractions} et {diviser-fractions} (4.4, 4.5) : le moteur de
       la Seconde, nombres de 1 à 5, produit qui se SIMPLIFIE par étapes, sans
       la version rédigée. */
    multiplierFractions: { max: 5, simplifier: true, libre: false },
    /* {croiser-denominateurs} (4.2) : les flèches de la Seconde, recopiées —
       le banc navigateur mesure ce que l'élève VOIT. */
    croisement: { exercice: 'croiser-denominateurs' },
    /* {somme-produit-fractions} (4.6), le 5.12 de la Seconde (octobre 2026) :
       « les nombres entre 1 et 5 ; dans les fractions intermédiaires les
       nombres ne dépassent pas 6 et sont positifs ; si on peut simplifier la
       fraction à la fin, présenter comme au 4.1 ». La borne 6 porte sur le
       PRODUIT (précisé par Turquet : le croisement la dépasse par
       construction). FRAC_MAX et SPF_INTER dans la page, ici les bornes.
       Puis (octobre 2026) : une SOUSTRACTION une paire sur deux, au résultat
       positif ; le calcul rangé en colonnes, le « = » en tête de chaque ligne
       (mesuré dans le banc navigateur) ; et après chaque guidée, une question
       RÉDIGÉE sur la même page, comme au 4.3 (sommeProduitRedigee). */
    sommeProduit: { max: 5, inter: 6 },
    /* {trois-fractions-ppcm} (4.11, novembre 2026) : les triplets de
       dénominateurs de la demande de Turquet, tels qu'il les a écrits. */
    troisFractionsPpcm: { denos: [[2,3,4],[2,3,9],[2,4,5],[3,9,6],[2,3,6],[2,4,8],[2,5,10],[2,6,12]] },
    /* Les fractions de DÉPART d'un calcul de fractions sont irréductibles
       (décision de Turquet, octobre 2026). Le contrôle démarre chaque exercice
       de fractions et lit ses questions ; ne se déclarent ici que ceux dont le
       SUJET est une fraction réductible, raison comprise. */
    fractionsIrreductibles: { sans: {
      'fractions-decimales': 'une fraction décimale (30/100) est le sujet même : la rendre irréductible la ferait sortir des puissances de 10',
      'fraction-pourcentage': 'aucune opération entre fractions : on colorie une fraction pour lire un pourcentage',
      'ecriture-decimale-fractions': 'une somme de fractions DÉCIMALES (4/100, 32/1000) : les réduire les ferait sortir des puissances de 10, comme au 1.6'
    } },
    /* Le dépôt de cours en PDF : la table où vivent ses métadonnées, à côté
       des devoirs et des réglages. Un niveau qui n'aurait pas ce dépôt le dit
       en retirant cette ligne — le banc affiche alors « non applicable » au
       lieu de rougir. */
    coursPdf: { table: 'parametres_1ere' },

    /* Exercices sans bouton « Poser une question à l'IA », et pourquoi. Ce ne
       sont pas des oublis : ces trois-là sont CHRONOMÉTRÉS — TM_SECONDES par
       calcul —, et une question à l'IA n'a pas de sens quand la réponse est
       attendue en quatre secondes. On le déclare plutôt que d'affaiblir le
       contrôle : un exercice ajouté sans aide doit continuer à faire rougir le
       banc. Retirer un identifiant d'ici suffit à réexiger le bouton. */
    aideIA: { sans: ['tables-multiplication', 'tables-multiplication-2', 'calcul-mental'] },

    /* Les écrans qui ne sont PAS des exercices. Tout autre écran doit figurer
       dans testScreens : c'est cette liste que show() consulte pour passer en
       plein écran, et c'est elle que le contrôle de l'encadré « Énoncé »
       parcourt. Un exercice oublié là n'y était donc pas SIGNALÉ, il en était
       RETIRÉ — le banc restait vert sur un exercice qu'il ne regardait plus.
       Déclarés en négatif exprès : ajouter un exercice ne demande rien ici,
       seul un nouvel écran de menu doit être inscrit. */
    ecransHorsExercice: ['setup','login','space','bilannotes','choose','theme','soustheme','rattrapage',
                        'devoirs','mode','dmenonce','results','teacher-login','teacher','evalcopie'],
    niveau: 'Première',
    /* Les classes qui portent l'encadré « Énoncé », et les écrans qui n'en ont
       pas besoin : leur énoncé EST l'ardoise noire, où le calcul s'affiche en
       très grand. Les déclarer ici plutôt que de les deviner — un exercice
       ajouté demain sans encadré doit faire rougir le banc, pas passer. */
    enonce: { classes: ['enonce', 'mp-instr'], ardoise: ['test', 'tm'],
              navigateur: ['pourcentage', 'pourcentage-colonnes', 'addition-soustraction'] },
    /* La correction en direct du mode soutien passe par liveCheckCurrent(), qui
       doit aiguiller CHAQUE écran d'exercice. Aucune dispense ici : les
       quatorze écrans y sont. « sans » existe pour les niveaux où un exercice
       corrige autrement — le déclarer vaut mieux que d'affaiblir le contrôle. */
    /* {pourcentage-synthese-libre}, {synthese-augmentations-libre},
       {synthese-diminutions-libre} et {synthese-pourcentages-libre} : la copie
       s'écrit dans une feuille libre, et la correction est le verdict de la
       page (ou de l'IA) — il n'y a aucune case à colorer pendant la saisie.
       {associer-coefficient} : l'élève ne tape rien, il CHOISIT dans trois
       listes — colorer une ligne au moment où il la choisit lui dirait si elle
       est juste avant même qu'il vérifie, et il n'aurait plus qu'à essayer les
       six. C'est la règle de {solutions-graphique} en Seconde. */
    /* « ptv » — {python-tableau-valeurs} — recopie dans ses cases ce que la
       console affiche : la valeur cherchée est DÉJÀ à l'écran, et une couleur
       posée pendant la frappe ne dirait que si l'élève a bien recopié. Pire,
       « 4 » tapé avant « .5 » se déclarerait faux au milieu d'un nombre juste.
       Le soutien y colore à la vérification, sans jamais révéler la valeur. */
    /* « esl » : {synthese-evolutions-successives-libre} (2.5.6), une feuille
       rédigée relue à la vérification, comme « sal » ; « sgl » :
       {synthese-generale-libre} (2.5.7), qui enchaîne les deux moteurs */
    /* « pb » — {tableau-probabilites} (3.2) et {lire-probabilites} (3.1) : les lettres se CHOISISSENT
       dans des listes, comme au 2.4.2 — colorer une liste au moment du choix
       donnerait la bonne lettre par élimination. Ses cases d'effectifs se
       jugent avec elles, à la vérification. */
    soutienEnDirect: { sans: ['psl', 'sal', 'ac', 'esl', 'sgl', 'pb'] },
    /* Chacune des quatorze fins de test épingle l'identifiant sous lequel la
       note part — en toutes lettres, ou par le paramètre d'un démarreur
       partagé. Le banc peut donc exiger que les vingt-cinq exercices y soient :
       un exercice ajouté sans son identifiant enregistrerait sa note sous
       celle du voisin recopié, ou sous rien. Les deux autres niveaux
       enregistrent sous currentTestId, et le contrôle n'y mesurerait rien. */
    noteParExercice: true,
    /* Le nombre de questions des exercices du moteur sf — DEUX sources : la
       page a sa constante SF_NB, le banc compare à celle-ci. 6 en Première,
       4 en Seconde (demande de Turquet, août 2026). */
    nbQuestionsFractions: { sf: 6, mlt: 12, spf: 8 },   /* 4.4 à 4.6 : paires guidée + rédigée (octobre 2026) */
    /* 4 questions du 2.1.3 au 2.1.7 (demande de Turquet, août 2026), et
       {pourcentage-dix} (2.1.8, même tirage, troisième méthode par 10 %,
       septembre 2026) — DEUX sources : la page a PCT_NB et QD_NB, le banc
       compare à ceci. */
    nbQuestionsPourcentages: 4,
    /* 3 questions pour tous les exercices sur les ÉVOLUTIONS — hausses 2.2.1
       à 2.2.9, baisses 2.3.1 à 2.3.7, et la synthèse 2.5.1 (demande de
       Turquet, août 2026, en trois temps). DEUX sources : la page a EVOL_NB,
       le banc compare à ceci. */
    nbQuestionsEvolutions: 3,
    /* {evolutions-successives} (2.5.5) — le schéma de la fiche « évolutions
       successives », porté de la Seconde (demande de Turquet, septembre 2026 :
       « en première créer un exercice comme le pdf, avec deux évolutions
       successives … chaque pourcentage peut être un multiple de 10 % … le
       clavier doit être pour les tablettes comme celui de l'exercice
       2.3.13 »). Les pourcentages sont des MULTIPLES DE 10, et le MOT de la
       conclusion (augmentation / diminution) est ÉCRIT par l'élève dans une
       case de rédaction (mf-mots) — c'est elle qui appelle le clavier B des
       lettres sur tablette, comme au 2.3.13. En Seconde, la page écrit le mot
       elle-même (« lu »). DEUX sources : la page a EVS_PCTS, le banc compare
       à ceci. */
    evolutionsSuccessives: { multiplesDe: 10, mot: 'ecrit' },
    /* 3 questions pour {associer-coefficient} — une par pourcentage, et
       chacune porte TROIS associations. DEUX sources : la page a AC_NB, le
       banc compare à ceci. */
    nbQuestionsAssocier: 3,
    /* Le témoin du GARDE DE LA SAISIE : en soutien, une case ne se colore pas
       tant que l'élève y écrit (décision de Turquet, août 2026). Il faut une
       case qui soit un vrai « input » ET que la correction en direct JUGE à
       chaque frappe — c'est là que le défaut vivait. Le banc exige d'ailleurs
       qu'un verdict soit calculé (la couleur retenue), sans quoi il resterait
       vert sur une case que personne ne juge, en parlant d'autre chose. */
    gardeSaisie: { exercice: 'multiplication-posee', champ: '.mp-box', valeur: '9' },
    /* {synthese-pourcentages-libre} (2.5.2) — la synthèse des TROIS familles,
       rédigée. Le banc navigateur TAPE la justification dans la vraie feuille
       MathLive : la voie de la fraction simplifiée (« 180/600 = 30/100 »)
       n'existe que si la sérialisation réelle repasse par le juge, et jsdom,
       qui pose des chaînes qu'il écrit lui-même, ne mesure pas cela. Il tient
       aussi le bord du VERDICT : le double répond toujours « correct:false »,
       et le juge de la page doit primer. */
    syntheseRedigee: { exercice: 'synthese-pourcentages-libre',
                       /* {synthese-diminutions-libre-dix} (2.3.13) : la barre
                          d'espace ÉCRIT une espace (l'élève y rédige en mots),
                          et SORT toujours d'une fraction — rien de cela ne se
                          voit hors d'un vrai MathLive. Puis son jumeau sur les
                          hausses, {synthese-augmentations-libre-dix} (2.2.14) :
                          la même copie, tapée dans l'autre sens, « mot » étant
                          celui de la conclusion en mots */
                       dix: [ { exercice: 'synthese-diminutions-libre-dix',   fam: 'dim', num: '2.3.13', mot: 'diminution' },
                              { exercice: 'synthese-augmentations-libre-dix', fam: 'aug', num: '2.2.14', mot: 'augmentation' } ],
                       /* puis le 2.3.9 et le 2.2.10 ont suivi : la même feuille
                          écrit les espaces sur les quatre exercices du moteur
                          (le 2.5.2 est `exercice`, tapé avec des espaces aussi) */
                       espacesAussi: [ { exercice: 'synthese-diminutions-libre', fam: 'dim', num: '2.3.9' },
                                       { exercice: 'synthese-augmentations-libre', fam: 'aug', num: '2.2.10' } ],
                       /* {synthese-evolutions-successives-libre} (2.5.6) : le 2.5.4
                          rédigé sur la feuille du 2.2.14 — le banc tape la méthode 3 de
                          la fiche EN MOTS (« 5 % de 120 est 6 ») dans un vrai MathLive :
                          « de » et « est » doivent ressortir entiers, et le juge lire
                          « est » comme « = » */
                       evolutions: { exercice: 'synthese-evolutions-successives-libre', num: '2.5.6' },
                       /* {synthese-generale-libre} (2.5.7) : les énoncés du 2.5.2 et du
                          2.5.6 dans une même séance, sur la feuille du 2.3.13 — le banc
                          épingle une question de chaque moteur, tape les deux copies dans
                          un vrai MathLive (la justification du 2.5.2 EN MODE RÉDACTION,
                          puis la méthode 3 du 2.5.6), passe d'un écran à l'autre par
                          « Question suivante », et lit la note enregistrée sous SON
                          identifiant */
                       generale: { exercice: 'synthese-generale-libre', num: '2.5.7' } },
    /* Le pavé numérique compact de la Première sert AUSSI ses cases MathLive
       (champsMaths = PAVE_MF dans la page — deux sources) : toutes ses cases
       pm-mf n'attendent qu'un nombre. Le banc navigateur en tape une pour de
       vrai (maths), avec un contexte TACTILE, et exige que le clavier MathLive
       complet ne s'ouvre pas. Sa FORME ne change PAS avec l'orientation : une
       rangée en bas, en portrait comme en paysage — le rectangle 4 × 3 du
       paysage a été retiré à la demande de Turquet (septembre 2026), et le
       banc navigateur mesure la rangée dans les deux orientations.
       commandes : sur tablette, les commandes du bas descendent au ras de
       l'écran et le pavé avec elles (portrait), et en paysage elles sont
       resserrées avec le pavé sur la MÊME ligne (demande de Turquet,
       septembre 2026) — la Terminale ne le déclare pas et garde sa mise en
       page. */
    /* Sur TABLETTE (écran tactile d'au moins 600 px), la police de toute la
       page est réduite à ce pourcentage (décision de Turquet, septembre 2026).
       La page doit porter exactement cette règle, et le banc navigateur mesure
       la racine rendue : réduite sur tablette, intacte sur ordinateur et sur
       téléphone. */
    /* LE MODE D'AFFICHAGE DE L'APPLICATION INSTALLÉE (demande de Turquet,
       septembre 2026, sur sa tablette Samsung : « peut-on supprimer la bande
       en bas de l'écran qui permet de réduire la fenêtre »). Cette bande est
       la barre de navigation d'ANDROID, et aucune page web ne peut la cacher :
       seul le MANIFESTE le peut, en demandant « fullscreen » au lieu de
       « standalone » — Chrome lance alors l'application en plein écran, sans
       barre système ni en bas ni en haut. Le geste, lui, RESTE : un balayage
       depuis le bas fait revenir la barre, puis l'accueil — l'élève peut
       toujours sortir, ce n'est pas un verrou. Le prix est assumé : l'heure et
       la batterie disparaissent avec la barre du bas, on ne peut pas cacher
       l'une sans l'autre.
       Deux bords, et n'en tenir qu'un ne tient rien : ce niveau doit demander
       « fullscreen », et les DEUX AUTRES — hors de la demande — doivent rester
       en « standalone », sans quoi la règle fuirait sans que rien ne le dise.
       Chromium le vérifie lui-même au banc navigateur : un mode d'affichage
       qu'il refuse rend la page non installable, et il le NOMME. */
    manifeste: { display: 'fullscreen' },
    /* LA BANDE DU BAS APPARTIENT AU SYSTÈME, EN MODE APPLICATION (signalé par
       Turquet, septembre 2026, sur une tablette Samsung : « la ligne la plus
       basse du clavier virtuel ne fonctionne pas, les caractères ne
       s'affichent pas — en portrait comme en paysage »). La page demandant
       « fullscreen », elle dessine jusqu'au bord physique de l'écran, et les
       48 dp du bas sont la zone du geste d'Android : le système y prend les
       touches. Rien de ce qui se touche ne doit donc y descendre — le clavier
       mathématique ancré, les commandes du bas, le pavé numérique.
       px : la réserve, écrite ICI et dans la page (deux sources). Elle ne vaut
       QUE pour un niveau dont le manifeste demande « fullscreen » : les deux
       autres, en « standalone », gardent la barre du système et la page ne
       descend jamais jusque-là — le contrôle exige les deux bords, et un
       niveau qui passerait en fullscreen sans réserve rougirait aussitôt.
       Le banc navigateur ouvre l'exercice SIGNALÉ, déploie le clavier et
       mesure ce qui reste dans la bande, dans les deux orientations. */
    basSysteme: { px: 48, exercice: 'synthese-diminutions-libre',
                  champ: '#salSheet math-field',
                  regles: ['#testCtrls', '#paveNum', '.MLK__rows'] },
    /* le fond du clavier, lui, reste collé au bord : c'est ce qui distingue
       le rembourrage des rangées de la marge d'avant — pas de trou sous le
       clavier, et pas une touche dans la bande. Mesuré au navigateur. */
    policeTablette: 90,
    /* Combien de poses de « mp-feedback … iafb » n'ont PAS de couleur de
       verdict (ni good ni bad). Zéro partout où un verdict connu se peint
       toujours ; quatre en Terminale, où le 6.7 et le 6.8 affichent le bilan
       AVANT de savoir — « L'IA relit ton calcul… » — et quand la relecture est
       indisponible : rien n'est décidé, donc rien n'est peint. Un verdict qui
       perdrait sa couleur fait monter ce compte, et le banc le NOMME. */
    verdictSansCouleur: 0,
    /* Sur tablette, la feuille de calcul libre (.dexp2-sheet : 2.1.7, 2.2.10,
       2.3.9) écrit à cette taille en rem au lieu de 2 rem (demande de Turquet,
       septembre 2026 : « la case d'édition du calcul peut-elle avoir une police
       plus petite »). Le banc jsdom exige la règle sous la requête média de la
       tablette, avec cette valeur, plus petite que la taille normale ; le banc
       navigateur mesure la police RENDUE de la feuille du 2.2.10 sur la tablette
       (au plus pxMax) et exige qu'elle soit plus petite que sur l'ordinateur. */
    feuilleTablette: { rem: 1.4, pxMax: 21 },
    /* SUR TABLETTE, LA CHAÎNE À NOMBRES ÉCRIT PLUS PETIT (demande de Turquet,
       septembre 2026) : « pour les exercices avec des cases à remplir avec des
       nombres, sur les tablettes, après l'énoncé, les écritures avant et après
       une case à remplir ont une police légèrement plus petite, ainsi que la
       police des cases ». Un SEUL facteur, porté par les règles mêmes qui
       donnent les tailles (calc(… * var(--tab-nb,1))) et posé sur le stage —
       ce qui vient APRÈS l'énoncé — par la requête média de la tablette : case
       et écritures rétrécissent donc du même facteur, et « une case a la taille
       des nombres qui l'entourent » tient par construction.
       Le banc jsdom exige que CHAQUE règle de taille d'une case à nombres passe
       par le facteur, que les écritures nommées ici le portent aussi, et que le
       facteur ne soit déclaré qu'à UN endroit, jamais sur la racine — posé là,
       il emporterait l'énoncé et toute la page. Le banc navigateur mesure les
       polices RENDUES sur une tablette et sur un ordinateur : la chaîne réduite
       du facteur, l'énoncé réduit de la seule police de la page. */
    chaineTablette: { facteur: 0.85,
                      ecritures: ['.f-whole', '.f-dec-q', '.f-eq', '.f-times', '.f-frac', '.fr .fn',
                                  '.fr .fd', '.fpm-const', '.mf-cor', '.pcol-phrase'],
                      /* La feuille de RÉDACTION libre (2.1.7, 2.2.10, 2.3.9, 2.5.2) est hors
                         de cette demande : elle n'a pas de case à nombres, et elle a
                         déjà sa règle de tablette (feuilleTablette). Son préfixe écrit
                         les fractions de l'énoncé — il est donc nommé ici plutôt que
                         tu, sans quoi le contrôle rougirait sur un écran voulu. */
                      hors: ['.dexp2-prefix'],
                      /* Le thème FRACTIONS écrit ses nombres d'une seule taille « de
                         l'énoncé jusqu'à la fin » (demande de Turquet, octobre 2026,
                         encreFractions ci-dessous) : sur tablette, son énoncé descend
                         donc du même cran que sa rangée. Le facteur y est posé une
                         seconde fois, sur l'écran entier du thème, à la même valeur et
                         sous la même requête média — l'exception déclarée à « après
                         l'énoncé », que le banc jsdom vérifie telle quelle. */
                      ecransEntiers: ['Fractions'],
                      exercice: 'pourcentage', champ: '#p3', ecriture: '.f-whole', enonce: '#pPrompt' },
    /* Le clavier mathématique à l'écran (buildKbTerm) : sa touche « ⏎ » VALIDE
       — commit, l'événement « change » : une ligne de plus dans la feuille du
       2.2.10, la case suivante dans un exercice guidé — là où un « ✓ » ne
       faisait que CACHER le clavier (signalé par Turquet, septembre 2026 :
       « la touche valider ne fonctionne pas et ne permet pas de passer à la
       ligne »). Et sur une tablette en PAYSAGE, le clavier ancré tient sur
       DEUX rangées — les mêmes touches, moitié moins de hauteur (demande de
       Turquet, même jour). Le banc jsdom évalue les deux formes depuis la
       source et la table de routage (kbCompact/applyKbLayout) ; le banc
       navigateur ouvre l'exercice déclaré sur une tablette tactile en
       paysage, compte les rangées RENDUES, clique la vraie touche ⏎ et exige
       la ligne de plus, puis tourne l'écran en portrait où les quatre
       rangées reviennent. */
    clavierEcran: { entree: '\u23ce',
                    paysage: { rangees: 2, exercice: 'synthese-augmentations-libre',
                               champ: '#salSheet math-field', lignes: '#salSheet .dexp2-line' },
                    /* Et sur une tablette DEBOUT, le clavier ancré tient sur TROIS
                       rangées — les mêmes touches, une rangée de moins (demande de
                       Turquet, septembre 2026 : « en mode portrait, que le clavier
                       tienne sur 3 lignes au lieu de 4 »). Un TÉLÉPHONE en portrait,
                       trop étroit pour huit touches sur une rangée, garde les
                       quatre : c'est le bord opposé, et il est aussi vérifié —
                       une forme courte qui fuirait sur le téléphone rendrait ses
                       touches intouchables. */
                    portraitTablette: { rangees: 3, telephone: 4 },
                    /* Et le clavier ancré COMMENCE À SA PREMIÈRE RANGÉE, comme en
                       Seconde (octobre 2026 : « remplacer par ce clavier ») —
                       au plus ce plafond, en pixels, au-dessus des touches. */
                    ecartHautMax: 4,
                    /* LE CLAVIER B — les lettres (demande de Turquet, septembre
                       2026 : « en première pour l'exercice 2.3.13 sur les
                       tablettes il faudrait un clavier B avec l'alphabet, et la
                       touche espace sur le clavier A et B »). Le clavier de la
                       Première n'a qu'une couche : les lettres s'y AJOUTENT
                       comme « clavier B », et « clavier A » en revient — versC
                       et versA sont les noms que lit le banc navigateur, commun
                       avec le clavier C de la Terminale. La page ne tient
                       aucune liste : le clavier suit la feuille de RÉDACTION
                       (mlFeuille, mode 'redaction', classe mf-mots), et ces
                       témoins disent au banc où regarder — « hors » est le
                       bord opposé, le 2.3.9 sur le même moteur, qui garde sa
                       feuille de calcul. Quatorze unités au plus sur une
                       rangée : le clavier A compact en compte douze, plus
                       « clavier B » ; au-delà, la largeur des touches suit
                       --kb-unites et TOUTES rétrécissent. */
                    lettres: { versC: 'clavier B', versA: 'clavier A', entree: '\u23ce', effacer: '\u232b', espace: 'espace',
                               touches: [':', ' ', '\u00e9', '\u00e8', "'", '<', '>', '\u2264', '\u2265', '\u2260', ';', '[', ']', '\u00e0', '\u00e7', '\u00ea', '?'], rangees: 4,   /* 4 : la rangée des signes (novembre 2026, le 8.1 de la Première : « pas la touche < ») */ unitesMax: 14,
                               /* puis {synthese-evolutions-successives-libre} (2.5.6), la feuille du 2.2.14 sur le 2.5.4 */
                               /* et {synthese-generale-libre} (2.5.7), dont les deux écrans portent la feuille du 2.3.13 ;
                                  le 2.5.2 lui-même reste hors du clavier B : c'est le bord opposé */
                               exercices: ['synthese-diminutions-libre-dix', 'synthese-augmentations-libre-dix', 'synthese-evolutions-successives-libre', 'synthese-generale-libre'], hors: ['synthese-diminutions-libre', 'synthese-augmentations-libre', 'synthese-pourcentages-libre'],
                               /* PUIS LES LETTRES PARTOUT (novembre 2026, le 8.1.1 de la Terminale : « la
                                  lettre g n'est pas sur son clavier ») : la couche vient sur TOUT écran
                                  d'exercice qui porte un champ mathématique. « hors » ne dit plus que la
                                  feuille reste de calcul ; ce témoin-ci, un écran de CALCUL, doit offrir
                                  les lettres et leurs majuscules (banc navigateur, « 11 duodevicies »). */
                               partout: { exercice: 'synthese-augmentations-libre', champ: '#salSheet math-field' } } },
    pave: { exercice: 'multiplication-posee', champ: '.mp-box', frappe: ['5'], attendu: '5',
            /* les cases en texte qui gardaient le clavier de l'appareil (décembre 2026) :
               le geste au doigt, « 11 duotricies » du banc navigateur */
            casesTexte: [
              { exercice: 'equation-deux-offres', champ: '#eqo-l1g', frappe: ['−', '2', '@'] },
            ],
            touches: ['1','2','3','4','5','6','7','8','9','0',',','\u2212','\u232b','\u23ce','\u2190','\u2192'],
            /* LE PAVÉ A LA FORME DU CLAVIER MATHÉMATIQUE (demande de Turquet,
               octobre 2026 : « remplacer par ce clavier pour les tablettes et
               téléphones ») : ancré au bas de l'écran, le même nombre de
               rangées que le clavier ancré — trois sur une tablette debout,
               deux couchée, quatre sur un téléphone debout —, et au plus
               ecartHautMax px au-dessus de sa première rangée (l'écart entre
               deux touches). Les touches sont celles qui servent à un nombre,
               flèches comprises (« même forme, touches utiles »). Les cases
               MATHÉMATIQUES ne sont plus confiées au pavé (champsMaths vide) :
               elles reçoivent le vrai clavier — clavierMaths le vérifie. */
            champsMaths: '',
            forme: { portraitTablette: 3, paysage: 2, telephone: 4, ecartHautMax: 8 },
            clavierMaths: { exercice: 'pourcentage', champ: '#p3' } },
    /* le témoin des réglages par exercice d'un devoir (coupe du nombre de
       questions) : un exercice au tirage homogène, présent dans la table du
       rejeu. « allonge » : les exercices dont la séance DOIT s'allonger quand
       le devoir règle plus de questions que le format normal — le témoin, et
       une fabrique à taille (les hausses successives tirent par une boucle,
       pas par distinctes()). « nbQMax » : le plafond que l'éditeur DOIT
       proposer — 20 (demande de Turquet, septembre 2026 : « en Première,
       quand je crée une fiche de travail, je veux pouvoir monter à 20
       questions par exercice »). */
    reglagesDevoirs: { exercice: 'pourcentage', allonge: ['pourcentage', 'hausses-successives'], nbQMax: 20 },
    tableResultats: 'resultats_1ere',
    /* tests/pause.js — une question corrigée ne se rejuge pas à la reprise
       (« pauseReprise » : la clé « pause », plus bas, sert déjà les bancs
       principal et navigateur — une clé écrite deux fois gagne en silence).
       horsAtteinte : les exercices que le banc ne sait pas mener jusqu'à une
       question corrigée (le correctif, lui, est commun : snapshotTest et
       resumeTest). Une déclaration qui ne sert plus rougit. */
    pauseReprise: { minuterie: 'calcul-mental', parcours: 'fractions-decimales', horsAtteinte: {
      'tables-multiplication': 'une table se joue au clavier contre la montre : pas de « Vérifier », pas de question verrouillée à mettre en pause',
      'tables-multiplication-2': 'une table se joue au clavier contre la montre : pas de « Vérifier », pas de question verrouillée à mettre en pause',
      'trois-fractions-ppcm-redige': 'calcul libre que la page refuse tant qu\'il n\'est pas écrit à la suite de l\'énoncé : le banc ne sait pas l\'écrire (comme les exercices libres de la Seconde ; la rédigée du 4.11, même feuille, est reprise par sa guidée)',
      'expression-affine-fleches': 'les cases et « Vérifier » ne s\'ouvrent qu\'une fois les deux flèches tracées justes sur le dessin : le banc ne sait pas les tracer — le moteur et sa reprise sont ceux du 9.2, mené par ce banc ; le tracé a son contrôle au banc navigateur (« 11 tervicies »)',
      'expression-affine-marche': 'les cases et « Vérifier » ne s\'ouvrent qu\'une fois la marche tracée juste sur le dessin (départ choisi sur la droite, largeur, hauteur) : le banc ne sait pas la tracer — le moteur et sa reprise sont ceux du 9.2 ; le tracé a son contrôle au banc navigateur (« 11 tervicies »)',
      'expression-affine-lecture': 'l\'expression et « Vérifier » ne s\'ouvrent qu\'une fois les coordonnées de A et B justes (« Étape suivante » bloque) : une copie remplie de zéros n\'y passe pas — le moteur et sa reprise sont ceux du 9.2, mené par ce banc ; l\'étape a son contrôle au banc navigateur (« 11 quinvicies »)',
      'tracer-fonction-affine': 'chaque étape (le dénominateur, le point, les deux flèches, la droite) bloque jusqu\'à la bonne réponse, et quatre sur cinq se tracent sur le dessin : le banc ne sait pas les tracer — le moteur et sa reprise sont ceux du 9.2 ; le tracé a son contrôle au banc navigateur (« 11 quatervicies »)',
      /* les deux du sous-thème 1.2 portés de la Seconde, déclarés là-bas pour la même raison */
      'bonhomme-deplacer': 'le bonhomme se déplace sur l\'axe (glisser, graduation touchée, boutons ◀ ▶) et chaque déplacement se valide avant que la case du résultat s\'ouvre : le banc ne sait pas le déplacer — la reprise a son contrôle jsdom dédié (porté de la Seconde)',
      'bonhomme-schema': 'la case du résultat ne s\'ouvre qu\'une fois le bon schéma cliqué et validé parmi quatre : le banc ne sait pas le choisir — la reprise a son contrôle jsdom dédié (porté de la Seconde)'
    } },
    /* tests/notes.js — la note enregistrée est celle qui s'affiche. Quand
       une copie vide n'atteint pas la fin (une colonne à colorier, une table
       jouée au clavier contre la montre), le banc appelle lui-même la
       fonction de fin de l'exercice : la seule finish…() qui écrit son
       identifiant en toutes lettres, sinon celle que « finDe » lui donne —
       les familles qui partagent un moteur rangent leur identité sur
       test.qId (startAUGQ('diminuer-depart', …)), et leur fonction de fin
       n'écrit que l'identifiant de la famille. « finDirecte » : celle de
       tout le reste, finishTest. horsAtteinte : vide, et c'est voulu. */
    notes: { finDirecte: 'finishTest', horsAtteinte: {}, finDe: {
      finishQCM:  ['pourcentage-taux', 'pourcentage-synthese'],
      finishAUGQ: ['augmenter-taux', 'diminuer-depart', 'diminuer-taux'],
      finishA2Q:  ['augmenter-taux-addition', 'diminuer-depart-soustraction', 'diminuer-taux-soustraction'],
      finishAugAdd: ['diminuer-soustraction'],
      finishSyn:  ['synthese-augmentations', 'synthese-diminutions', 'synthese-augmentations-dix', 'synthese-diminutions-dix'],
      finishSal:  ['synthese-diminutions-libre', 'synthese-pourcentages-libre', 'synthese-augmentations-libre-dix', 'synthese-diminutions-libre-dix'],
      tmFinir:    ['tables-multiplication-2'] },
      /* le crédit partiel : un produit des tables est su ou ne l'est pas —
         pas de cases à compter ; tmFinir note les produits acquis */
      /* SUSPENDU (octobre 2026) : le compte de cases de ptsEcran() ne tient
         pas encore comme base d'une note — lignes vraies d'une feuille libre,
         cases vides hors entraînement, retenues facultatives, question comptée
         deux fois après une pause (CREDIT_PARTIEL_FIN, journal 09). Le banc
         vérifie l'inverse : la note est celle des questions parfaites. */
      creditPartielSuspendu: 'le compte de cases de ptsEcran() n\'est pas encore une base de note sûre',
      /* le calcul mental se clôt de lui-même : un minuteur enchaîne la
         question suivante, puis finishTest — pas de « Voir mes résultats »
         où poser la séance du banc ; sa note est relue telle quelle */
      sansSeance: { 'calcul-mental': 'la séance se clôt d\'elle-même à la dernière réponse : aucun « Voir mes résultats » où poser la séance du banc' },
      sansCreditPartiel: {
        'tables-multiplication': 'un produit est su ou ne l\'est pas : aucune case à compter',
        'tables-multiplication-2': 'un produit est su ou ne l\'est pas : aucune case à compter' } },
    tableEleves: 'eleves_1ere',
    /* « ?eleve=Prénom » dans l'adresse choisit la pastille (favori du professeur, novembre 2026) */
    prenomDuLien: true,
    navigateur: {
      exercice: 'pourcentage', ecran: 'ptest',
      /* remplit la question courante avec la bonne réponse, dans les vrais champs */
      /* m() rend false si le champ n'existe plus : sans cela, un renommage de
         champ laissait l'élève fictif ne rien saisir, et le banc restait vert. */
      repondre: "(function(){ var q=test.questions[test.idx], ok=true; function m(i,v){ var e=document.getElementById(i); if(!e){ ok=false; return; } e.value=String(v); }"
              + " m('p1n',q.P); m('p1d',100); m('p2n',q.prod); m('p2d',100); m('p3',q.result); return ok; })()",
      valider: '#pActions button.btn-primary',
      suivant: '#pNext',
    },
    temoin: {
      testId: 'pourcentage', kind: 'pct', ecran: 'ptest', rendu: 'renderPTest',
      generateur: 'genPercent()',
      /* question figée pour la correction en direct : 30 % de 40 € = 12 */
      question: "{P:30,N:40,unit:'€',prod:1200,result:12,ci:0,v:0}",
    },
    aide: {
      amorce: 'iaBoutons();',
      rangee: { selecteur: '#scr-ptest .ia-row button', attendus: 2 },
      qiaDetachee: true,
      conseil: true,
      /* {synthese-evolutions-successives} (2.5.4) n'existe qu'en Première :
         la Seconde dérive sa liste de KINDS_PREMIERE, on l'ajoute donc ICI. */
      ctx: { appel: 'conseilCtxCourant()', seuil: 80, kinds: KINDS_PREMIERE.concat([['ess','genEss()'], ['esl','genEss()'], ['sgl',"Object.assign(genEss(),{moteur:'esl'})"], ['bsd','genBaissesDix()'],
             /* {augmentation-tableau} (7.1, novembre 2026) n'existe qu'en Première, comme le 2.5.4 */
             ['sui','genSui()'], ['suil','genSui()']]),
             prepare: { pctq: 'test.questions[0].choisi=0;', augq: 'test.questions[0].choisi=0;', psl: 'test.questions[0].choisi=0;' } },
      mlStatic: true,
    },
    liveCheck: {
      amorce: "window.dexpLiveCheck && window.dexpLiveCheck('x')",
      cases: { n1:'p1n', d1:'p1d', n2:'p2n', d2:'p2d', res:'p3' },
      justes: { n1:'30', d1:'100', res:'12' }, faux: { n2:'1200', d2:'10' },
      verif: 'checkPAnswer();',
    },
    pause: { dm: true, boxes: { champ: 'p1n', valeur: '30' } },
    relance: null,          /* couvert par le contrôle des deux tables, ci-dessous */
    rappels: RAPPELS_PREMIERE,
    /* Le thème des pourcentages est le seul découpé en parties : sa page ne
       montre QUE les quatre parties, et les exercices s'ouvrent sur la page de la
       partie choisie. Le banc navigateur clique ces deux étages comme le ferait
       un élève — une carte sans onclick ou un écran qui ne change pas ne se
       voit pas autrement. */
    menu: { theme: 2, parties: 5, exercice: 'pourcentage' },
    /* Un devoir peut demander plusieurs fois le même exercice, et verrouiller un
       exercice tant que les précédents ne sont pas faits. Seule la Première a
       cet éditeur de devoirs : les deux autres niveaux construisent les leurs
       autrement, et n'ont pas ces exercices. */
    /* L'éditeur de devoirs, et deux exercices pour l'éprouver. « exercice » doit
       être un exercice SANS mode soutien (les tables sont un exercice de
       rapidité) : le contrôle du mode inexistant s'en sert aussi. */
    devoirs: { exercice: 'tables-multiplication', suivant: 'tables-multiplication-2' },
    specifique: 'premiere',
    /* La fenêtre des tables de multiplication : ouverte depuis tous les
       exercices, mais refermée dès qu'on revient au calcul sur l'exercice DES
       tables. Seul un vrai navigateur a de vrais clics — jsdom n'implémente
       même pas PointerEvent. On déclare donc les deux exercices à visiter :
       celui où elle doit se refermer, et un autre où elle doit RESTER. */
    tablesAide: { referme: 'tables-multiplication', reste: 'pourcentage' },
    /* Une opération POSÉE se juge à l'œil : les colonnes doivent s'aligner.
       Aucun banc hors navigateur ne mesure une position à l'écran. */
    operationPosee: { exercice: 'addition-soustraction', hote: 'aspHost' },
    /* Le cadre de pose inséré dans les deux exercices de multiplication de
       décimaux : il est dimensionné par son ÉNONCÉ, pas par l'opération. Sans
       borne, l'énoncé tenait sur une ligne de 700 à 830 px et le cadre suivait,
       quatre fois plus large que ce qu'il encadre. Seul un navigateur mesure
       une largeur rendue — elle dépend de la police et du repli au mot. */
    cadrePose: { exercices: [['mult-decimaux','mdHost'], ['mult-dec-un','uHost']], largeurMax: 520 },

    /* La case du produit du 1.7 : la police du groupe de référence, et la
       largeur qui suit la saisie — « 100000 » écrit en entier, jamais coupé
       (demande de Turquet, août 2026, sur une capture du 1.7). */
    /* une liste : une case qui grandirait sur un écran et pas sur l'autre ne
       se verrait nulle part ailleurs — la leçon d'aideMaintenue. Le 1.6 ouvre
       sur son niveau 1 (sans fraction) : « niveauFracp » dit au banc quel
       niveau poser avant de mesurer. */
    caseQuiGrandit: [
      { exercice: 'mult-decimaux', hote: 'mdHost', num: 'md3n', den: 'md3d', grand: '100000' },
      { exercice: 'fractions-decimales', hote: 'fHost', num: 'fNum', den: 'fDen', grand: '230230', niveauFracp: 'frac-n2' },
    ],

    /* L'étiquette de la colonne de gauche de « Fraction et pourcentage » doit
       nommer le DÉNOMINATEUR de la fraction étudiée — « pour 5 » devant 2/5 —
       et non « pour 1 » (décision de Turquet, août 2026). C'est ce qui rend la
       lecture parallèle des deux colonnes : « 2 pour 5 » à gauche, « 40 pour
       100 » à droite. Elle est posée dans une chaîne JavaScript, invisible à
       un contrôle qui lirait le HTML : le banc OUVRE l'exercice et lit ce qui
       s'affiche. L'exercice voisin étiquette déjà sa colonne de la même
       façon. */
    colonneFraction: { exercice: 'fraction-pourcentage', hote: 'fpHost', droite: 'pour 100' },

    /* {associer-coefficient} (2.4.2) répond par une LISTE, et c'est le seul
       écran de ce niveau qui le fasse. Trois bords ne se voient donc nulle
       part ailleurs, et aucun hors d'un navigateur : la feuille pose
       « select{width:100%} », donc une liste sans largeur propre s'étire sur
       toute la ligne et les trois phrases se posent l'une sous l'autre ; le
       contrôle universel de la taille des cases ne mesure que les
       « math-field », donc une liste écrite plus petit que sa phrase lui
       échappe ; et une règle perdue sur « .ac-sel.ok » laisserait la
       vérification muette pendant que jsdom, qui lit la classe, resterait
       vert. Le banc CHOISIT dans les vraies listes avant de lire l'encre
       rendue. */
    associerCoefficient: { exercice: 'associer-coefficient' },

    /* Le devoir à la maison va du professeur à l'élève par la table des
       réglages. Si la base ne la rend pas lisible à l'élève, PostgREST répond
       « aucune ligne » — ce qui n'est PAS une erreur — et l'espace élève
       annonçait « Aucun devoir à la maison » d'un ton assuré pendant que le
       professeur voyait le sien. Le banc éprouve les trois situations, parce
       que corriger une seule ne corrigerait rien : ligne illisible, ligne lue
       mais sans devoir affiché, et devoir affiché. */
    devoirsEleve: { table: 'parametres_1ere', exercice: 'pourcentage',
                    aveu: 'ne voit aucun réglage' },
    /* LES ÉVALUATIONS (demande de Turquet, novembre 2026) : la troisième
       famille, à l'aveugle — banc navigateur, « 6 sexies quater ». L'exercice
       est celui du témoin navigateur (sa réponse juste se sait écrire) ; le
       bonus, un exercice qui n'est pas fait dans le contrôle. */
    evaluations: { table: 'parametres_1ere', exercice: 'pourcentage', bonus: 'calcul-mental',
      /* la copie de la capture de Turquet (novembre 2026) : 4.1, première
         question (a/d + b/d) — la règle juste, le numérateur faux (un de
         moins), le dénominateur juste → 2 cases sur 3 */
      proportionnelle: { exercice: 'revision-fractions', valider: '#rvfActions .btn-primary', note: 2/3,
        copie: "(function(){ const q=test.questions[test.idx], r=rvfReponse(q), s=document.getElementById('rvf-regle');"
          + " s.value=RVF_REGLES[q.type].opts[0][0]; s.dispatchEvent(new Event('change'));"
          + " let n=r.num-1; while(n<1 || gcd(n,r.den)!==1) n++; if(n===r.num) n++; while(gcd(n,r.den)!==1) n++;"
          + " const a=document.getElementById('rvf-num'), b=document.getElementById('rvf-den');"
          + " a.value=String(n); a.dispatchEvent(new Event('input')); b.value=String(r.den); b.dispatchEvent(new Event('input'));"
          + " return q.type+' '+rvfTexte(q)+' = '+n+'/'+r.den+' (juste : '+r.num+'/'+r.den+')'; })()" } },
    /* LA SECONDE FAMILLE DE DEVOIRS — ce que la page doit en dire, déclaré
       ICI pour que le contrôle compare DEUX sources (le profil et la page) au
       lieu de lire la page et de la comparer à elle-même : le titre de la
       carte de l'accueil et de la page, le badge des cartes, le libellé de la
       note, et les deux différences qui ne valent pas partout — l'ordre
       imposé (ordre) et la note ramenée sur 20 (sur20). « compacte » dit si
       la liste de l'élève est la liste compacte (numéro, titre, note) ou la
       liste historique qui recopie les exercices. */
    fiches: { titre: 'Fiches de travail en classe', badge: 'Fiche', note: 'Note de la fiche',
              ordre: true, sur20: true, compacte: true },
    /* Plus de déclaration « defilants.aucun » : depuis le 9.6 (décembre 2026,
       porté du 11.2 de la Seconde), le tableau de valeurs à bulles défile dans
       son enveloppe (.faf-tabw) ; le contrôle universel du § 9 la mesure. */
    lacunes: [
      "{reduire-produit} (5.1) tire chacun de ses trente produits seul : la même écriture peut revenir dans une séance (b et o, « ±x × ±x », n'ont que quatre écritures). La Seconde (7.8) les rend tous différents depuis v806 (rpdGenItems(deja), demande de Turquet limitée à la Seconde) ; le contrôle « tous différents » de son exercice ne joue qu'en Seconde.",
    ],
  },

  /* ------------------------------------------------------------------ */
  'secondes.html': {
    /* les cartes colorées de l'accueil, sans cadre au marqueur (Turquet,
       décembre 2026) — banc navigateur, « 5 bis » */
    cartesColorees: 6,
    /* LES PARENTHÈSES À LA HAUTEUR DE LEURS CASES (novembre 2026) : les
       exercices antérieurs à la règle, NOMMÉS (voir la Terminale). */
    /* TOUTE CASE D'UN EXERCICE OUVRE LE CLAVIER DE LA PAGE (Turquet, décembre
       2026 ; tests/clavier-cases.js) — sauf celles-ci, où l'élève écrit des
       mots ou du code. « champ » est un sélecteur ; une case de nombre, de
       signe, de rang ou de calcul ne se déclare jamais : elle nomme ses
       touches (data-pave-plus) ou porte inputmode="numeric". */
    clavierAppareil: [
      { champ: '.def-text', nature: 'mots', quoi: 'la définition rédigée' },
      { champ: '.pyc-in', nature: 'code', quoi: 'la suite d’un programme' },
      { champ: '.pyp-edit', nature: 'code', quoi: 'le programme de l’élève, ou sa réponse rédigée' },
      { champ: '.pyx-in', nature: 'code', quoi: 'une ligne ou un calcul d’un programme' },
      { champ: '.pyv-in', nature: 'code', quoi: 'le nom d’une variable' },
      { champ: '.pnv-in', nature: 'code', quoi: 'le nom d’une variable' },
      { champ: '.pfo-exp', nature: 'mots', quoi: 'l’explication rédigée' },
      { champ: '.pch-in', nature: 'mots', quoi: 'un prénom, un nom, un morceau de texte dans un programme' },
      { champ: '.py-entree', nature: 'mots', quoi: 'la réponse à un input() : un prénom, un sport, n’importe quel texte' },
      { champ: '.pyi-rep', nature: 'mots', quoi: 'la réponse à un input() d’un programme que l’élève écrit ; celle qui attend un nombre porte inputmode' },
      { champ: '.pii-in', nature: 'mots', quoi: 'un prénom, une ville ; une question qui attend un nombre porte inputmode' },
      { champ: '.psf-in', nature: 'mots', quoi: 'le texte d’un input ou d’un print' },
      { champ: '.ppr-in:not(.pfx-in)', nature: 'mots', quoi: 'ce qu’affiche un print, texte compris' },
      { champ: '.pkp-in', nature: 'mots', quoi: 'la phrase affichée par un print' },
      { champ: '.vtr-in', nature: 'mots', quoi: 'le nom d’un point' },
      { champ: '.veg-in', nature: 'mots', quoi: 'le nom d’un vecteur, d’un point, ou une démonstration' },
      { champ: '.vcp-nom', nature: 'mots', quoi: 'le nom d’un quadrilatère' },
      { champ: '.grf-ens', nature: 'mots', quoi: 'les sommets d’un graphe' },
      { champ: '.snh-in', nature: 'mots', quoi: 'les réponses rédigées de SNT' },
    ],
    parenthesesCases: { anterieurs: ['image-nombre','placer-image','antecedent-nombre','synthese-evolutions','evolutions-successives',
      'schema-evolution','evolutions-successives-coef','evolutions-successives-phrases','python-input-sport','python-for-renommer',
      'python-for-depart-fin','coordonnees-vecteur-quatrieme-point','coordonnees-vecteur-quatrieme-point-choisi',
      'coordonnees-vecteur-somme','coordonnees-vecteur-somme-placer'] },
    /* des consoles Python dont les input() attendent une réponse : le banc
       navigateur exige « Appuyer sur la touche Entrée pour valider. » à côté
       de chaque case (section 9, novembre 2026). La Première et la Terminale
       n'ont aucune console Python : la clé leur est absente. */
    pythonConsoles: true,
    /* Les cases de calcul en TEXTE : celles du calcul littéral (litPave :
       x, x², +, ( )) offrent x mais pas × — le banc y mesure le x en
       italique et la touche du pavé ; aucune frappe de « * ». */
    casesCalculTexte: { fois: false },
    /* Les tirages par familles : voir le profil de la Terminale. */
    tiragesParFamilles: {
      startReconnaitreCoef: 'aug, dim, pre : trois familles différentes'
    },


    /* Le signalement : la table du niveau, et le nom de la fonction de rendu de
       l'exercice témoin. Le banc dépose un signalement comme le ferait un élève,
       puis le rejoue comme le ferait le professeur. */
    signalement: { table: 'signalements_2nde', exercice: 'pourcentage' },

    /* Les dessins des exercices (le thème Python, le bilan des ensembles)
       vivent en FICHIERS dans dessins/secondes/ — plus jamais en base64 dans
       la page (décision de Turquet, octobre 2026 : 770 Ko sur 4,9 Mo).
       Déclaré pour le bord opposé des deux bancs : un niveau qui déclare des
       dessins doit en offrir au banc ; sans la clé, les contrôles s'affichent
       « non applicable » plutôt que d'être tus. */
    dessins: { dossier: 'dessins/secondes' },

    /* Le schéma des évolutions ({synthese-evolutions}, 4.5.4) : quand
       l'inconnue est le pourcentage, la flèche « −1 » se tient au milieu du
       trait de la grande flèche, entre la case du haut et celle du bas. jsdom
       n'en voit que la présence ; c'est le banc navigateur qui la mesure
       (section « 6 quater decies »). */
    syntheseEvolutions: { exercice: 'synthese-evolutions' },
    /* {synthese-pourcentages-libre} (4.5.2, Seconde) : la phrase de conclusion
       « C'est une hausse de … % » quand l'inconnue est le pourcentage d'une
       hausse ou d'une baisse (septembre 2026). Le banc navigateur clique
       « Vérifier » dans un vrai Chromium (section « 6 quater decies bis »). */
    syntheseConclusion: { exercice: 'synthese-pourcentages-libre' },
    /* La fenêtre « Soutien » se saisit n'importe où, et pas seulement par sa
       barre de titre. Un exercice de ce niveau qui a un mode soutien suffit :
       le banc y ouvre la fenêtre, la traîne par son texte, puis vérifie que
       ses boutons n'ont pas été avalés par la poignée. */
    fenetreSoutien: { exercice: 'pourcentage' },
    /* ET LA FENÊTRE FERMÉE SE ROUVRE. Détachée, sa carte est DÉPLACÉE dans la
       fenêtre du système : la page ne l’a plus. Fermer la fenêtre, puis
       recliquer, n’ouvrait plus rien (signalé par Turquet sur le 6.14,
       septembre 2026). Le banc rejoue le GESTE sur chaque fenêtre déclarée ;
       la Seconde ne détache que la Question à l’IA, son soutien reste en page.
       « bouton » est le nom de la fonction que l’onclick appelle : c’est le
       bouton de l’écran, celui que l’élève a sous la souris — sans vrai clic,
       Chromium bloque la pop-up et le contrôle mesurerait le repli en page. */
    fenetresDetachees: { exercice: "pourcentage", fenetres: [
      { nom: 'Question à l’IA', bouton: 'ouvrirQIA', carte: '.qia-card' },
    ] },
    /* L'écran d'un exercice prend toute la largeur, et les étapes d'une même
       égalité tiennent sur une seule ligne. « chaine » dit combien de blocs
       empilés un exercice a le droit de garder : au-delà, la chaîne est
       coupée. Le pourcentage n'en a qu'un ; augmenter et diminuer en ont
       deux — le coefficient est une autre égalité — plus la pose
       facultative, qui reste cachée tant que l'élève n'a rien écrit. */
    /* {simplifier-fractions} est la chaîne la PLUS LONGUE de l'application :
       six égalités sur une seule rangée, dont deux blocs de division. C'est
       exactement là qu'un repli se produirait, et aucun banc hors navigateur
       ne sait où un contenu se replie. */
    /* {diviser-fractions} pose HUIT cases sur une ligne — la transformation en
       multiplication, puis le produit, puis le résultat. C'est la chaîne la
       plus chargée après {simplifier-fractions}, et c'est là qu'un repli se
       produirait. */
    /* {produit-difference-fractions}, {quotient-difference-fractions} et
       {quotient-double-fractions} (demande de Turquet, septembre 2026 :
       « je veux que les calculs tiennent dans une même ligne d'égalité »)
       tenaient sur DEUX blocs empilés (la parenthèse, puis l'opération
       extérieure) — voire TROIS pour {quotient-double-fractions}, ses deux
       parenthèses puis la division. Fusionnés en un seul, et la division
       de {quotient-difference-fractions}/{quotient-double-fractions} reprend
       le « diviser, c'est multiplier par l'inverse » de {diviser-fractions} :
       le terme extérieur réapparaît devant l'inverse plutôt que de laisser un
       « = » sans rien devant. {quotient-double-fractions} est la chaîne la
       plus longue de l'application depuis cette fusion — deux croisements
       complets avant même de diviser. */
    cadrePleineLargeur: true,
    /* UN « = » NE SE SÉPARE JAMAIS DE LA CASE QU'IL ANNONCE (demande de
       Turquet, septembre 2026 : « fais la même chose en seconde »). Même
       fabrique, même classe, même contrôle qu'en Première — voir le profil de
       la Première pour la doctrine. Les quatre exercices déclarés sont ceux
       que la SONDE a vus céder : 2.2.1 et 2.3.1 à 600 px, la division de
       fractions à 600, les deux barres à 390 ; {somme-fractions} n'y est plus,
       son moteur partagé ayant déjà reçu le groupe. */
    teteCollee: { fabrique: 'fEqTete', raccourci: 'fEq', classe: 'f-grp', rangee: 'pt-row',
                  minimum: 4,
                  exercices: ['augmenter-pourcentage', 'diminuer-pourcentage',
                              'diviser-fractions', 'simplifier-barres', 'somme-fractions'],
                  largeurs: [[820, 1180], [600, 900], [390, 844]] },
    pleineLargeur: { exercices: ['pourcentage', 'augmenter-pourcentage', 'somme-fractions', 'simplifier-fractions', 'diviser-fractions',
                                  'produit-difference-fractions', 'quotient-difference-fractions', 'quotient-double-fractions'],
                     chaine: [['pourcentage', 1], ['augmenter-pourcentage', 2],
                              ['diminuer-pourcentage', 2], ['somme-fractions', 1],
                              ['simplifier-fractions', 1], ['diviser-fractions', 1],
                              ['produit-difference-fractions', 1], ['quotient-difference-fractions', 1],
                              ['quotient-double-fractions', 1]] },

    /* Un résidu MathLive INVISIBLE en fin de case ne doit pas rendre fausse une
       réponse juste. Un élève tape « 2 », effleure la touche exposant, et la case
       contient « 2^{} » : elle affiche toujours « 2 », mais l'évaluateur la refuse.
       Signalé par un élève sur le 2.1 en août 2026 — « 2 » et « 4x » rouges,
       « 4 » vert, 10 cases sur 12, et la copie était juste.
       « lire » nomme le LECTEUR du niveau : c'est le seul endroit où le résidu
       peut être arrêté, et le seul endroit qu'un sabotage doit rougir. */
    residuMathlive: { lire: 'id => pmPlain(document.getElementById(id))' },

    /* {somme-fractions} : les deux niveaux le partagent, au caractère près.
       Le banc navigateur y remplit une copie JUSTE case par case et exige
       qu'aucune ne vire au rouge en chemin — une paire de multiplicateurs ne se
       juge pas à moitié écrite —, puis mesure l'alignement des termes. */
    sommeFractions: { exercice: 'somme-fractions' },
    /* {revision-fractions} (5.11) : un chiffre de 1 à 9 (RVF_MAX dans la
       page), et le barème compte les CASES — finishTest lit maxScore. */
    revisionFractions: { num: '5.11', max: 9, bareme: 'cases', simplifier: false },
    /* {multiplier-fractions} (5.6) : un chiffre de 1 à 9, un produit TOUJOURS
       irréductible (« aucune simplification », août 2026), et la version
       rédigée {multiplier-fractions-libre}. */
    multiplierFractions: { max: 9, simplifier: false, libre: true },
    /* Les fractions de DÉPART d'un calcul de fractions sont irréductibles
       (décision de Turquet, octobre 2026). Le contrôle démarre chaque exercice
       de fractions et lit ses questions ; ne se déclarent ici que ceux dont le
       SUJET est une fraction réductible, raison comprise. */
    fractionsIrreductibles: { sans: {
      'fractions-decimales': 'une fraction décimale (30/100) est le sujet même : la rendre irréductible la ferait sortir des puissances de 10',
      'fraction-pourcentage': 'aucune opération entre fractions : on colorie une fraction pour lire un pourcentage',
      'simplifier-barres': 'simplifier EST le sujet : la fraction de départ doit être réductible',
      'expression-affine-fractions': 'aucune opération entre fractions : on lit un coefficient directeur h/l sur une droite (h et l premiers entre eux par construction, EAGX_FRAC), ou 0',
      'tracer-fonction-affine-fraction': 'aucune opération entre fractions : on écrit puis on trace un coefficient directeur h/l (h et l premiers entre eux par construction, eagtfTirage), ou 0'
    } },

    /* {croiser-denominateurs} : le même moteur que {somme-fractions}, avec les
       flèches en plus. Le banc navigateur mesure ce que l'élève VOIT — les
       couleurs, les liserés et le croisement des deux flèches. */
    croisement: { exercice: 'croiser-denominateurs' },
    /* {simplifier-barres} : les deux barres doivent aller exactement aussi
       loin, partir du MÊME bord, et tenir entières dans un écran d'ordinateur
       portable avec des parts assez larges pour être cliquées. Rien de tout
       cela ne se voit hors d'un vrai navigateur. */
    barresSimplifier: { exercice: 'simplifier-barres' },
    /* Au doigt, l'élève COCHE ce qu'il pose (demande de Turquet, novembre
       2026) : chaque exercice du thème des vecteurs qui fait poser un point
       ou tracer un vecteur a sa barre « Je place » (script #pose-doigt). Le
       banc navigateur ouvre CHAQUE exercice du thème en tactile — un
       exercice ajouté demain y entre sans rien déclarer ici. */
    poseDoigt: { theme: 8 },
    construireFonction: { exercice: 'construire-fonction' },
    /* {solutions-graphique} (porté du 4.5 de la Terminale) : les cibles se
       CLIQUENT sur le dessin — ronds sur la courbe, carrés sur l'axe — et
       les couleurs du verdict se lisent à l'encre rendue. jsdom n'a pas de
       mise en page : le clic et l'encre ne se voient que dans un navigateur. */
    solutionsGraphique: { exercice: 'solutions-graphique' },
    /* {ecrire-solutions} : la réponse se TAPE en entier à côté de « S = » —
       crochets, point-virgule, U, accolades. Deux choses ne se voient pas hors
       d'un vrai navigateur : la rangée de touches AU-DESSUS du champ, cliquée
       pour de vrai (un bouton mort n'écrirait rien sans qu'une erreur ne se
       lève), et le PAVÉ des tablettes, qui doit porter les six mêmes symboles
       sur une seconde rangée — data-pave-plus. */
    ecrireSolutions: { exercice: 'ecrire-solutions', touches: ['[', ']', ';', 'U', '{', '}'] },
    /* Thème 7 (calcul littéral) : les cases de TEXTE où l'élève écrit une
       expression sont confiées au pavé des tablettes (inputmode="numeric") et
       lui demandent en plus x, x², + et les parenthèses — data-pave-plus, une
       seule liste (LIT_TOUCHES). Demande de Turquet, octobre 2026 : « le
       clavier virtuel pour les tablettes ou téléphones adapté à l'exercice ».
       Chaque exercice nommé est lancé, et TOUTES ses cases de texte doivent
       porter le même clavier : une case oubliée rendrait le clavier du
       système, sans x². */
    clavierLitteral: { touches: ['x', 'x²', '+', '(', ')'],
      exercices: ['reduire-somme', 'reduire-produit', 'developper-distributivite', 'developper-distributivite-nu',
                  'developper-double', 'developper-double-nu', 'developper-signe-moins', 'developper-signe-moins-nu',
                  'developper-reduire', 'vrai-faux-calcul'] },
    /* {placer-image} : le point se POSE au clic sur le graphe d’{image-nombre} — le
       calcul clic → nœud ne se voit que dans un vrai navigateur. */
    placerImage: { exercice: 'placer-image' },
    /* {translation-quadrillage} (8.4, thème « Vecteurs », demande de Turquet,
       octobre 2026 : la fiche 2 sur les vecteurs) : les images se POSENT au
       clic sur un nœud du quadrillage — le calcul clic → nœud ne se voit que
       dans un vrai navigateur. « nb » est la seconde source du compte (la page
       a TRL_NB), « images » celle du nombre de points à déplacer par question. */
    translationQuadrillage: { exercice: 'translation-quadrillage', numero: '8.1.4', nb: 4, images: 3 },
    /* {parallelogramme-point} (8.5, thème « Vecteurs », demande de Turquet,
       octobre 2026) : trois questions dans l'ordre — le nœud D, la phrase du
       chemin, l'égalité de vecteurs —, chacune vérifiée avant la suivante.
       « nb » est la seconde source du compte (la page tire dmNbQuestions(6)). */
    parallelogrammePoint: { exercice: 'parallelogramme-point', numero: '8.1.5', nb: 6 },
    /* {egalite-vectorielle-point} (8.6, demande de Turquet, octobre 2026 :
       « comme le 8.5 ») : le point manquant se pose au clic sur un nœud, le nom
       du parallélogramme se tape. « nb » est la seconde source du compte (la
       page a dmNbQuestions(6)) ; le barème vaut deux cases par question. */
    egaliteVectoriellePoint: { exercice: 'egalite-vectorielle-point', numero: '8.1.6', nb: 6 },
    /* {somme-vecteurs} (8.7, demande de Turquet, octobre 2026, la fiche
       « somme de vecteurs — un début va sur une fin ») : u⃗ et v⃗ glissent sur
       le quadrillage jusqu'à être bout à bout, puis l'élève trace u⃗ + v⃗ —
       deux réponses par question (v489). « nb » est la seconde source du
       compte (la page a SVC_NB) ; « bareme » celle du barème. */
    sommeVecteurs: { exercice: 'somme-vecteurs', numero: '8.2.1', nb: 8, bareme: 16 },
    /* {somme-vecteurs-libre} (8.2.10, demande de Turquet, octobre 2026) : le
       moteur du 8.2.1 sans étapes ni mots « début » / « fin » — une seule
       réponse notée par question, la flèche u⃗ + v⃗. */
    sommeVecteursLibre: { exercice: 'somme-vecteurs-libre', numero: '8.2.10', nb: 8, bareme: 8 },
    /* {somme-trois-vecteurs} (8.2.15, demande de Turquet, octobre 2026 —
       l'idée n° 7) : u⃗, v⃗, w⃗ glissent bout à bout à partir d'un point,
       puis l'élève trace u⃗ + v⃗ + w⃗ ou le déclare nul. Deux réponses par
       question. « nb » est la seconde source du compte (la page a STV_NB) ;
       « bareme » celle du barème ; « nuls » le nombre de questions dont la
       somme est le vecteur nul. */
    sommeTroisVecteurs: { exercice: 'somme-trois-vecteurs', numero: '8.2.15', nb: 6, bareme: 12, nuls: 1 },
    /* {centre-gravite-vecteurs} (8.2.19, demande de Turquet, novembre 2026 —
       la fiche « G triangle ») : G se déplace jusqu'à GA⃗ + GB⃗ + GC⃗ = 0⃗,
       rouge tant qu'il n'y est pas ; puis les trois flèches bout à bout. Deux
       réponses par question ; « long » : la longueur minimale de chaque
       flèche GA⃗, GB⃗, GC⃗, en carreaux (la demande : « au moins 6 »). */
    centreGraviteVecteurs: { exercice: 'centre-gravite-vecteurs', numero: '8.2.19', nb: 4, bareme: 8, long: 6 },
    /* {regle-parallelogramme} (8.2.17, l'idée n° 6 retenue par Turquet,
       octobre 2026) : u⃗ = AB⃗ et v⃗ = AC⃗ de même origine ; placer D tel que
       ABDC soit un parallélogramme, puis tracer u⃗ + v⃗ = AD⃗ — deux réponses
       par question. « nb » est la seconde source du compte (la page a
       SPG_NB) ; « bareme » celle du barème. */
    regleParallelogramme: { exercice: 'regle-parallelogramme', numero: '8.2.17', nb: 6, bareme: 12 },
    /* {somme-vecteurs-repere} (8.11, demande de Turquet, octobre 2026, la
       « fiche 10 sur somme de vecteur ») : placer quatre points dans un
       repère, tracer deux vecteurs, en faire glisser des copies bout à bout
       depuis un point, placer M. Huit réponses par question. « nb » est la
       seconde source du compte (la page a SVR_NB), « bareme » celle du
       barème. */
    sommeVecteursRepere: { exercice: 'somme-vecteurs-repere', numero: '8.2.5', nb: 3, bareme: 24 },
    /* {point-somme-vecteurs} (8.14, demande de Turquet, octobre 2026,
       l'exercice 2 de la « Fiche 8 sur somme de vecteur ») : tracer les deux
       vecteurs, les faire glisser bout à bout depuis le point donné, placer le
       point — quatre réponses par question. « nb » est la seconde source du
       compte (la page a CPS_NB) ; « bareme » celle du barème. */
    /* {translations-successives} (8.2.16, idée n° 3 retenue par Turquet,
       octobre 2026 : « deux translations à la suite ») : placer A′ puis A″,
       choisir la translation directe dans une liste, tracer AA″ — quatre
       réponses par question. « nb » est la seconde source du compte (la page
       a TCP_NB) ; « bareme » celle du barème. */
    translationsSuccessives: { exercice: 'translations-successives', numero: '8.2.16', nb: 4, bareme: 16 },
    pointSommeVecteurs: { exercice: 'point-somme-vecteurs', numero: '8.2.8', nb: 4, bareme: 16 },
    /* {tracer-vecteurs-egaux} (8.1.7, demande de Turquet, octobre 2026) :
       trois vecteurs u⃗, v⃗, w⃗ sur un quadrillage, l'élève trace un vecteur
       égal à chacun — un clic au départ, un à l'arrivée, une extrémité se
       reprend d'un clic. Trois réponses par question. « nb » est la seconde
       source du compte (la page a TVX_NB) ; « bareme » celle du barème. */
    tracerVecteursEgaux: { exercice: 'tracer-vecteurs-egaux', numero: '8.1.7', nb: 3, bareme: 9 },
    /* {tracer-vecteurs-opposes} (8.1.8, demande de Turquet, octobre 2026) :
       le moteur du 8.1.7, l'élève trace −u⃗, −v⃗, −w⃗. */
    tracerVecteursOpposes: { exercice: 'tracer-vecteurs-opposes', numero: '8.1.8', nb: 3, bareme: 9 },
    /* {coordonnees-vecteur-tracer} (8.4.6, demande de Turquet, novembre 2026) :
       le 8.4.3 à l'envers, au geste du 8.3.1 — u⃗, v⃗, w⃗ donnés par leurs
       coordonnées, l'élève les trace (le moteur du 8.1.7, q.co). */
    tracerCoordonnees: { exercice: 'coordonnees-vecteur-tracer', numero: '8.4.6', nb: 3, bareme: 9 },
    /* {coordonnees-vecteur-tracer-decompose} (8.4.8, demande de Turquet,
       novembre 2026) : le 8.4.6, la décomposition grise et noire de la flèche
       de l'élève montrée PENDANT le tracé (q.dv). */
    tracerCoordonneesDecompose: { exercice: 'coordonnees-vecteur-tracer-decompose', numero: '8.4.8', nb: 3, bareme: 9 },
    /* le sous-thème 8.3 « Vecteurs colinéaires » (demande de Turquet, octobre
       2026, la « Fiche 1 : vecteurs colinéaires ») : construire k u⃗ (le moteur
       du 8.1.7), reconnaître k u⃗, k v⃗, k w⃗ (entiers, puis décimaux et
       fractions — six vecteurs, deux réponses chacun), colinéaires ou non
       (cinq paires, une réponse chacune). « nb » et « bareme » sont les
       secondes sources du compte (la page a TVX_NB, KVI_NB, KCO_NB). */
    vecteursColineaires: {
      construire: { exercice: 'construire-multiple-vecteur', numero: '8.3.1', nb: 3, bareme: 9 },
      identifier: { exercice: 'identifier-multiple-vecteur', numero: '8.3.2', nb: 2, bareme: 24 },
      fractions:  { exercice: 'identifier-multiple-non-entier', numero: '8.3.3', nb: 2, bareme: 24 },
      figure:     { exercice: 'vecteurs-colineaires-figure', numero: '8.3.4', nb: 2, bareme: 10 },
    },
    /* le sous-thème 8.4 « Coordonnées de vecteurs » (demande de Turquet,
       novembre 2026, la fiche « vecteur coord 1 ») : l'exemple 1, lire les
       coordonnées de huit vecteurs (seize cases par page), puis l'exercice 2,
       écrire leur numéro sur le dessin (huit cases). « nb » et « bareme » sont
       les secondes sources du compte (la page a VCO_NB). */
    coordonneesVecteurs: {
      lire:     { exercice: 'coordonnees-vecteur-lire', numero: '8.4.1', nb: 2, bareme: 32 },
      associer: { exercice: 'coordonnees-vecteur-associer', numero: '8.4.2', nb: 2, bareme: 16 },
      /* le 8.4.1 sans les flèches grise et noire (novembre 2026) : seize cases par page */
      compter:  { exercice: 'coordonnees-vecteur-compter', numero: '8.4.3', nb: 2, bareme: 32 },
      /* la fiche « coord vect différence » : placer deux points, tracer le vecteur,
         fin − début (onze réponses par question, trois questions) */
      calculer: { exercice: 'coordonnees-vecteur-calculer', numero: '8.4.4', nb: 3, bareme: 33 },
      /* la fiche « vecteur coord parallélogramme » : quatre points, AB⃗ et CD⃗
         par fin − début, la conclusion (dix-neuf réponses, trois questions) */
      parallelogramme: { exercice: 'coordonnees-vecteur-parallelogramme', numero: '8.4.5', nb: 3, bareme: 57 },
      /* la fiche « parallélogramme 2 » : A, B, C donnés, M(x ; y) tel que ABCM soit
         un parallélogramme — BA⃗ = CM⃗, le système, ⇔ le système réécrit
         (« x + … ») quand une coordonnée de C est négative, M placé (17 ou 21
         réponses selon la question : le barème se lit sur le tirage, trois
         questions) */
      quatriemePoint: { exercice: 'coordonnees-vecteur-quatrieme-point', numero: '8.4.7', nb: 3 },
      /* la fiche « parallélogramme » : le schéma, deux vecteurs égaux tracés,
         fin − début, la conclusion (vingt-six réponses, trois questions) */
      demontrer: { exercice: 'coordonnees-vecteur-demontrer-parallelogramme', numero: '8.4.9', nb: 3, bareme: 78 },
      /* le 8.4.7 avec le schéma du 8.4.9 et les deux vecteurs au choix de
         l'élève (le second finit sur M) : 25 ou 29 réponses selon la
         question — le barème se lit sur le tirage, trois questions */
      quatriemePointChoisi: { exercice: 'coordonnees-vecteur-quatrieme-point-choisi', numero: '8.4.10', nb: 3 },
      /* la « fiche rappel sur les vecteurs » (coord vect somme) : A, B, C, D et
         deux vecteurs donnés, M tel que DM⃗ = BC⃗ + BA⃗ construit par le glisser
         du 8.2.5, puis calculé comme au 8.4.7 (36 réponses, 46 avec l'autre
         méthode M = D + BC⃗ + BA⃗ : le barème se lit sur le tirage, trois
         questions) */
      somme: { exercice: 'coordonnees-vecteur-somme', numero: '8.4.11', nb: 3 },
      /* le 8.4.11 sans rien de posé : l'élève place A, B, C, D et trace les
         deux vecteurs aux gestes du 8.4.4 — six réponses de plus (42 à chaque
         question, sur des points tirés comme le 8.4.11 ; trois questions) */
      sommePlacer: { exercice: 'coordonnees-vecteur-somme-placer', numero: '8.4.12', nb: 3 },
      /* la fiche « colinéaire et coordonnées » : ses cinq cas alternés —
         parallèles ou non, alignés ou non, parallélogramme — la figure posée
         aux gestes du 8.4.12, fin − début, le produit en croix, la
         conclusion (26, 25 ou 21 réponses selon le cas ; cinq questions) */
      colineaires: { exercice: 'coordonnees-vecteur-colineaires', numero: '8.4.13', nb: 5 },
      /* un devoir surveillé : cinq questions sur les mêmes points, chacune
         sur le moteur de son exercice (a, b, d : 8.4.13 ; c : 8.4.10 ; e-f : 8.4.11) */
      devoir: { exercice: 'coordonnees-vecteur-devoir', numero: '8.4.14', nb: 5 },
      /* le même devoir sans dessin, aux coordonnées fractionnaires : chaque
         calcul où une fraction se trouve a son étape du même dénominateur
         (23 à 48 réponses selon la question et le tirage ; cinq questions) */
      devoirFractions: { exercice: 'coordonnees-vecteur-devoir-fractions', numero: '8.4.15', nb: 5 },
    },
    /* la suite du sous-thème 8.3, sans coordonnées (demande de Turquet,
       octobre 2026 : « faire les 12, 13, 14 et 15 ») : six pages de vrai ou
       faux, une par situation (quatre réponses à deux vecteurs de même
       direction, trois sinon : 4 × 4 + 2 × 3 = 22) et rien d'autre (8.3.5 :
       « je ne veux que les questions avec 2 vecteurs »), trois points par page
       (8.3.6), cinq phrases par page (8.3.7), treize cases par démonstration
       (8.3.8). « nb » et « bareme » sont les secondes sources du compte (la page
       a KSS_NVF, KPL_NB, KPH_NB, KMI_NB). */
    vecteursColineairesSuite: {
      sens:    { exercice: 'colineaires-sens-longueur', numero: '8.3.5', nb: 6, bareme: 22 },
      placer:  { exercice: 'placer-point-colineaire', numero: '8.3.6', nb: 4, bareme: 4 },
      phrase:  { exercice: 'phrase-relation-colineaire', numero: '8.3.7', nb: 2, bareme: 11 },
      milieux: { exercice: 'milieux-parallele-vecteurs', numero: '8.3.8', nb: 4, bareme: 52 },
    },
    /* {translation-pavage} (8.1.9, demande de Turquet, octobre 2026 : « fais
       l'exercice 1 avec le pavage ») : un pavage de 30 triangles numérotés,
       trois images à trouver et un vecteur — quatre cases par pavage. « nb »
       est la seconde source du compte (la page a TPV_NB) ; « bareme » celle
       du barème. */
    translationPavage: { exercice: 'translation-pavage', numero: '8.1.9', nb: 3, bareme: 12 },
    /* {chasles-inserer-point} (8.2.11, idée n° 9 retenue par Turquet, octobre
       2026) : décomposer un vecteur en insérant un point, une page avec la
       figure du 8.2.2 et une sans figure, cinq lignes et onze cases par page.
       « nb » est la seconde source du compte (la page a CHI_NB), « bareme »
       celle du barème. */
    chaslesInsererPoint: { exercice: 'chasles-inserer-point', numero: '8.2.11', nb: 2, bareme: 22 },
    /* {vrai-faux-vecteurs} (8.1.10, idée n° 4 retenue par Turquet, octobre
       2026 : « vrai ou faux sur une figure à pièges ») : trois figures, dix
       égalités à juger par figure. « nb » est la seconde source du compte (la
       page a VFH_NB) ; « bareme » celle du barème. */
    vraiFauxVecteurs: { exercice: 'vrai-faux-vecteurs', numero: '8.1.10', nb: 3, bareme: 30 },
    /* {vecteurs-criteres} et {vecteurs-egaux-justifier} (8.1.13 et 8.1.14,
       demande de Turquet, octobre 2026) : six questions, une par situation.
       Le barème suit la situation — 4 cases si les vecteurs ont la même
       direction, 3 sinon, au 8.1.13 (4 × 4 + 2 × 3) ; 1 case pour deux
       vecteurs égaux, 2 sinon, au 8.1.14 (1 + 5 × 2). */
    vecteursCriteres: { criteres: 'vecteurs-criteres', justifier: 'vecteurs-egaux-justifier', numeros: ['8.1.13', '8.1.14'], nb: 6, baremes: [22, 11] },
    /* {milieu-vecteurs-egaux} (8.1.11, idée n° 5 retenue par Turquet, octobre
       2026) : un triangle et les milieux de ses côtés, cinq lignes et sept
       cases par figure. « nb » est la seconde source du compte (la page a
       VMI_NB) ; « bareme » celle du barème. */
    milieuVecteursEgaux: { exercice: 'milieu-vecteurs-egaux', numero: '8.1.11', nb: 3, bareme: 21 },
    /* {demontrer-parallelogramme} (8.2.12, demande de Turquet, octobre 2026,
       idée n° 11) : une égalité de vecteurs qui se simplifie par Chasles
       jusqu'à AB = DC, puis le nom du parallélogramme — ABCD, jamais ABDC.
       « nb » est la seconde source du compte (la page a DPA_NB). */
    demontrerParallelogramme: { exercice: 'demontrer-parallelogramme', numero: '8.2.12', nb: 4 },
    /* {translation-antecedent} (8.1.12, idée n° 2 retenue par Turquet,
       octobre 2026) : u⃗ et trois images A′, B′, C′ ; l'élève place A, B, C
       d'un clic. Quatre questions de trois points. */
    translationAntecedent: { exercice: 'translation-antecedent', numero: '8.1.12', nb: 4, bareme: 12 },
    /* {vecteur-egal-figure} (8.1.15, Turquet, novembre 2026) : la figure du
       8.2.2, un vecteur tracé en orange ; l'élève écrit un autre vecteur égal,
       tracé en violet. Une case par question, six questions. */
    vecteurEgalFigure: { exercice: 'vecteur-egal-figure', numero: '8.1.15', nb: 6 },
    /* {demontrer-chasles} (8.2.13, l'idée n° 10 retenue par Turquet, octobre
       2026) : une rédaction LIBRE, une étape par ligne, dans un seul champ
       (octobre 2026). « nb » est la seconde source du compte (la page a
       DCH_NB) ; une démonstration vaut un point. */
    /* Puis les insertions sont parties dans un exercice à part (8.2.18,
       Turquet, octobre 2026), même moteur : « inserer » le nomme. */
    demontrerChasles: { exercice: 'demontrer-chasles', numero: '8.2.13', nb: 4, inserer: 'demontrer-chasles-inserer', numeroInserer: '8.2.18' },
    /* {demontrer-colineaires} (8.3.9, demande de Turquet, octobre 2026 :
       « comme le 8.2.13 avec des multiplications de vecteurs ») : « nb » est
       la seconde source du compte (la page a DCO_NB) ; « cases » celles de
       l'exemple (9 vecteurs, 4 réels, 4 justifications, 2 listes de
       conclusion) — le barème d'une séance dépend des plans tirés. */
    demontrerColineaires: { exercice: 'demontrer-colineaires', numero: '8.3.9', nb: 4, cases: 17 },
    /* {demontrer-egalite-reels} (8.3.10, demande de Turquet, octobre 2026 :
       « comme le 8.2.13 avec des coefficients devant certains vecteurs, et un
       dessin des vecteurs de l'égalité ») : la rédaction LIBRE du 8.2.13
       (octobre 2026), une étape par ligne. « nb » est la seconde source du
       compte (la page a DCR_NB) ; une démonstration vaut un point. */
    demontrerEgaliteReels: { exercice: 'demontrer-egalite-reels', numero: '8.3.10', nb: 4 },
    /* {lire-somme-dessin} (8.2.14, idée n° 8 retenue par Turquet, octobre
       2026) : une chaîne de flèches entre des points nommés, u⃗, v⃗, w⃗ tracés
       à part ; « u⃗ + v⃗ = … » et « w⃗ = … + … » — trois cases par figure.
       « nb » est la seconde source du compte (la page a LSD_NB) ; « bareme »
       celle du barème. */
    lireSommeDessin: { exercice: 'lire-somme-dessin', numero: '8.2.14', nb: 4, bareme: 12 },
    /* {point-somme-difference} (8.15, demande de Turquet, octobre 2026 : « fais
       un exercice comme l'exercice 1 du pdf, en déplaçant les vecteurs comme
       dans le 8.7 ») : u⃗ et v⃗ glissent et se retournent, bout à bout à
       partir du point, puis l'élève clique A′ — deux réponses par question.
       « nb » est la seconde source du compte (la page a CVP_NB) ; « bareme »
       celle du barème. */
    pointSommeDifference: { exercice: 'point-somme-difference', numero: '8.2.9', nb: 6, bareme: 12 },
    /* {antecedents-droite} : la droite se fait GLISSER à la hauteur demandée,
       puis les points se posent au clic sur elle. Le glisser et le calcul
       geste → nœud (grille doublée, 13 graduations) ne se voient que dans un
       vrai navigateur — jsdom n'a pas de mise en page. */
    antecedentsDroite: { exercice: 'antecedents-droite' },
    /* {inequation-droite} : la même droite orange se fait glisser — le geste
       ne se voit que dans un vrai navigateur. */
    inequationDroite: { exercice: 'inequation-droite' },
    /* Le bouton des zéros de « Placer des nombres sur une droite graduée » :
       l'aide ne dure que le temps de l'appui. Seul un vrai navigateur APPUIE ;
       le banc principal, lui, ne peut qu'appeler la fonction. */
    /* DEUX exercices portent le bouton : {placer-intervalle} et
       {ordre-croissant}, qui partagent le drapeau et le branchement. Le banc
       APPUIE sur chacun — un appui qui marcherait sur l'un et pas sur l'autre
       ne se verrait nulle part ailleurs. */
    aideMaintenue: [{ exercice: 'placer-intervalle', bouton: 'plcZeroBtn',
                      nombres: '#plc-ta,#plc-tb,.plc-nb' },
                    { exercice: 'ordre-croissant', bouton: 'ordZeroBtn',
                      nombres: '.ord-nbs .plc-nb' }],
    /* Le dépôt de cours en PDF : la table où vivent ses métadonnées, à côté
       des devoirs et des réglages. Un niveau qui n'aurait pas ce dépôt le dit
       en retirant cette ligne — le banc affiche alors « non applicable » au
       lieu de rougir. */
    coursPdf: { table: 'parametres_2nde' },

    /* Les écrans qui ne sont PAS des exercices. Tout autre écran doit figurer
       dans testScreens : c'est cette liste que show() consulte pour passer en
       plein écran, et c'est elle que le contrôle de l'encadré « Énoncé »
       parcourt. Un exercice oublié là n'y était donc pas SIGNALÉ, il en était
       RETIRÉ — le banc restait vert sur un exercice qu'il ne regardait plus.
       Déclarés en négatif exprès : ajouter un exercice ne demande rien ici,
       seul un nouvel écran de menu doit être inscrit. */
    ecransHorsExercice: ['setup','login','space','bilannotes','rattrapage','choose','theme','soustheme','devoirs','mode',
                        'results','teacher-login','teacher'],
    niveau: 'Seconde',
    /* Les exercices de rapidité portés de la Première : pas d'aide IA, comme là-bas.
       Et le 4.6.7, SANS AUCUNE AIDE par demande (Turquet, octobre 2026 : « il ne
       faut aucune aide ») — AIDE_SANS dans la page. */
    aideIA: { sans: ['translation-antecedent', 'translation-antecedent', 'tables-multiplication', 'tables-multiplication-2', 'calcul-mental', 'tableau-proportions-trois-colonnes-directes'] },
    /* Les poses du calcul mental, portées de la Première avec leurs contrôles
       — voir le profil de la Première pour la doctrine. */
    operationPosee: { exercice: 'addition-soustraction', hote: 'aspHost' },
    cadrePose: { exercices: [['mult-decimaux','mdHost'], ['mult-dec-un','uHost']], largeurMax: 520 },
    caseQuiGrandit: [
      { exercice: 'mult-decimaux', hote: 'mdHost', num: 'md3n', den: 'md3d', grand: '100000' },
      { exercice: 'fractions-decimales', hote: 'fHost', num: 'fNum', den: 'fDen', grand: '230230', niveauFracp: 'frac-n2' },
    ],
    /* .lv-instr est l'énoncé de la lecture graphique : une classe à part, née
       avant les autres. Elle prend le même encadré. Aucun écran d'ardoise ici. */
    /* « test » et « tm » : le calcul mental et les tables, portés de la
       Première — leur énoncé EST l'ardoise, comme là-bas. */
    enonce: { classes: ['enonce', 'mp-instr', 'lv-instr'], ardoise: ['test', 'tm'],
              navigateur: ['pourcentage', 'lecture-variations'] },
    /* Trois écrans ne passent pas par liveCheckCurrent(), et c'est voulu :
         lv  — la lecture graphique a sa propre correction en direct, lvLive(),
               branchée sur les champs du tableau de variation ;
         def — la définition est corrigée par le modèle, pas par la page ;
         pge — le plus petit ensemble se corrige question par question, à la
               validation, comme le moteur générique.
       Les nommer les met sous surveillance : si l'un de ces écrans disparaît,
       le banc réclame le retrait de sa dispense au lieu de l'oublier ici. */
    /* « sfl » corrige AUTREMENT : la saisie est libre, et c'est l'IA qui lit le
       calcul. Il n'y a donc rien à colorer pendant la frappe — et surtout, un
       appel au modèle à chaque touche serait absurde. Le manque est DÉCLARÉ
       plutôt que le contrôle affaibli pour tout le monde. */
    /* L'exercice à saisie LIBRE : l'élève écrit son calcul dans une feuille
       ligne par ligne, et c'est l'IA qui le lit. Rien de cet écran ne se
       mesure hors d'un vrai navigateur. */
    saisieLibre: { exercice: 'somme-fractions-libre' },
    /* « mll » corrige comme « sfl » : la saisie est libre et c'est l'IA qui
       lit le calcul. Il n'y a rien à colorer pendant la frappe, et un appel
       au modèle à chaque touche serait absurde. Déclaré plutôt que le
       contrôle affaibli pour tout le monde. */
    /* « tvg » — {solutions-graphique}, porté du 4.5 de la Terminale — ne
       colore rien au fil des clics, et c'est voulu : peindre chaque cible au
       moment où on la pose dirait laquelle est juste avant même de vérifier.
       Le soutien y colore à la vérification, sans révéler ce qui manque. */
    /* « ecs » — {ecrire-solutions} — n'a qu'une case, et elle porte la
       réponse ENTIÈRE : la colorer au fil de la frappe dirait à l'élève qu'il
       a juste avant même qu'il ne vérifie. Le soutien y colore à la
       vérification, sans jamais révéler l'écriture attendue. */
    /* « pyx » — {python-completer} — n'a qu'une case, et c'est une LIGNE DE
       CODE : la juger lettre par lettre déclarerait fausse une ligne qu'on
       n'a pas fini d'écrire. Le soutien y juge à la vérification, et NOMME
       où est l'erreur, sans révéler la ligne attendue. */
    /* « pyd » — {python-deux-lignes} — pour la même raison, deux cases plus
       loin : ses deux cases portent chacune une LIGNE DE CODE. */
    /* « ppd » corrige comme « pap »/« pvm »/« ppc », et « pev »/« ppm »
       corrigent de la même famille : les cases par ligne ne se colorent
       qu'à la vérification, et pour « pev » la question OUVERTE finale part
       au modèle — un appel au modèle à chaque touche serait absurde, la
       raison même de « sfl »/« mll » juste au-dessus. « pel » — le cadre
       entier n'est qu'UNE pts-case, jamais cinq — reprend la même règle que
       « pyx »/« pyd » : un choix posé dans une case n'est pas un programme
       fini, et le juger à chaque changement de lettre serait absurde. */
    /* « psl », « sal » et « ac » : les trois dispenses de la Première, portées
       avec leurs exercices — voir le profil de la Première. */
    /* LES GESTES DE POSE DU THÈME 8 ONT QUITTÉ CETTE LISTE (novembre 2026,
       demande de Turquet : « en mode soutien, quand on place un point ou un
       vecteur, le mettre en rouge quand il est mal placé ou mal tracé, avant
       la vérification »). « vec », « vep », « tvx », « tan », « kpl »,
       « svc », « stv », « cps », « cvp », « tcp » et « spg » passent par
       liveCheckCurrent() → rougeALaPose() : seul le FAUX rougit, un point
       juste n'est ni bleui ni figé avant « Vérifier ». « svr » —
       {somme-vecteurs-repere} — reste ici : il rougit déjà le faux par son
       propre dessin (svrCoulPt, svrCoulVec), dans tous les modes.
       « vcd » — {coordonnees-vecteur-calculer}, 8.4.4 — de même : ses
       points et son vecteur rougissent faux sur le dessin (vcdCoul), et ses
       listes « Fin » / « Début » n'ont que deux noms : les colorer au choix
       les ferait deviner en deux essais.
       « kvi » — {identifier-multiple-vecteur} et
       {identifier-multiple-non-entier}, 8.3.2 et 8.3.3 — choisit le vecteur
       dans une liste de trois : le colorer au choix, ce serait le faire
       deviner en trois essais ; « kco » — {vecteurs-colineaires-figure},
       8.3.4 — répond « Oui » ou « Non » : en deux. Les deux ne jugent qu'à
       la vérification. « vco » et « vca » — le sous-thème 8.4, coordonnées
       de vecteurs — non plus : au 8.4.2, huit numéros pour huit cases, les
       colorer au fil de la frappe ferait trouver par élimination ; au 8.4.1,
       le signe se devinerait en deux essais. « kss », « kph », « kmi » non plus : des listes à
       deux ou trois choix, une rédaction dont les cases se jugent ensemble.
       « pbm » — {python-boites-memoire}, 6.2.24 — non plus : l'élève clique une
       boîte parmi trois ou quatre, et c'est « Exécuter la ligne » qui juge ;
       colorer le clic la ferait trouver par élimination. */
    soutienEnDirect: { sans: ['pjm', 'pjf', 'pjd', 'pjn', 'pjc', 'pjb','pie', 'pkt', 'pkb', 'pke', 'pkp', 'pra', 'pcm', 'pqp', 'pqm', 'pqu', 'pbm', 'pbc', 'pbe', 'psf', 'kss', 'kph', 'kmi', 'kvi', 'kco', 'psl', 'sal', 'ac', 'pwy', 'pws', 'pwe', 'pwx', 'pwa', 'pwp', 'pwd', 'pwr', 'pwv', 'pwm', 'pwc', 'pwo', 'pwn', 'pwg', 'pwf', 'pwt', 'lv', 'img', 'ant', 'def', 'pge', 'sfl', 'mll', 'pf', 'tvg', 'svr', 'ecs', 'py', 'pty', 'pyc', 'pvn', 'pyp', 'pyi', 'pyn', 'pnp', 'pyx', 'pyd', 'pyv', 'ptv', 'pcv', 'pop', 'pdc', 'pch', 'pcl', 'pfr', 'pfp', 'pii', 'pia', 'pis', 'pmy', 'ptr', 'pfo', 'pgc', 'prc', 'pcf', 'pkg', 'pcz', 'pte', 'pqe', 'pfl', 'pqc', 'ppr', 'pod', 'pqo', 'prd', 'pmo', 'pfx', 'pof', 'pfn', 'pfk', 'pxy', 'pmt', 'ptm', 'pgt', 'phm', 'pvo', 'pdu', 'pfe', 'pbl', 'pmn', 'pfv', 'ptds', 'pfd', 'pfc', 'pfq', 'pfi', 'plo', 'pce', 'psm', 'pci', 'prl', 'ptt', 'pap', 'pvm', 'ppc', 'ppd', 'pev', 'ppm', 'pel', 'pph'] },
    /* 4 questions par exercice de fractions, du 4.2 au 4.9 (demande de
       Turquet, août 2026) : les quatre du moteur sf ET les quatre du moteur
       mlt. DEUX sources — la page a ses constantes, le banc compare à
       celles-ci. spf/pqd/qdb/tsf : les quatre exercices entièrement cassés
       ajoutés en septembre 2026 (G à K de la fiche « fraction_r_vision »,
       demande de Turquet : « je veux tous les types »), 4 questions chacun,
       mêmes deux sources — pqd sert les DEUX exercices H et I, qui partagent
       le même moteur. */
    nbQuestionsFractions: { sf: 4, mlt: 4, pf: 4, spf: 4, pqd: 4, qdb: 4, tsf: 4 },
    /* Le thème des pourcentages est celui de la Première, porté tel quel
       (septembre 2026) : mêmes nombres de questions, mêmes deux sources. */
    nbQuestionsPourcentages: 4,
    nbQuestionsEvolutions: 3,
    /* {evolutions-successives} (4.5.5) : des multiples de 5 dont le produit
       est un multiple de 100, et le mot de la conclusion est LU sur le
       coefficient global — la page l'écrit elle-même. */
    evolutionsSuccessives: { multiplesDe: 5, mot: 'lu' },
    nbQuestionsAssocier: 3,
    /* Le pavé numérique compact : la SECONDE source de sa liste de touches,
       et la case réelle que le banc navigateur pilote en mode tactile. */
    /* Le témoin du GARDE DE LA SAISIE : en soutien, une case ne se colore pas
       tant que l'élève y écrit (décision de Turquet, août 2026). Il faut une
       case qui soit un vrai « input » ET que la correction en direct JUGE à
       chaque frappe — c'est là que le défaut vivait. Le banc exige d'ailleurs
       qu'un verdict soit calculé (la couleur retenue), sans quoi il resterait
       vert sur une case que personne ne juge, en parlant d'autre chose. */
    gardeSaisie: { exercice: 'image-nombre', champ: '#img-c', valeur: '9' },
    /* Le témoin de la BULLE LEVÉE PAR LA VÉRIFICATION (demande de Turquet,
       septembre 2026). Il faut un exercice SANS correction en direct — la
       partie Algorithmique et Python en est faite —, le seul endroit où la
       couleur n'arrive qu'au clic sur « Vérifier » : c'est là que la bulle ne
       paraissait jamais. « faux » pose une copie qui ne PEUT pas être juste :
       elle lit la réponse par la fonction même qui corrige pour en choisir une
       AUTRE — le banc ne mesure pas la réponse, il conduit — et rend le nombre
       de cases faussées, sans quoi un renommage de champ laisserait le banc
       vert devant un écran que personne n'a rempli. */
    bulleVerification: {
      exercice: 'python-affichage',
      valider: '#pyActions button.btn-primary',
      cases: '#pyHost select',
      /* La page pose ELLE-MÊME le curseur dans la première case rouge 40 ms
         après la vérification (soutienAgain) : la bulle doit y SURVIVRE, et
         c'est pour cela que « reprendre sa case » est devenu « la CORRIGER ».
         La Terminale ne le fait pas — elle ne déclare donc pas ce bord, et le
         contrôle s'y affiche « non applicable » plutôt que de rougir sur un
         geste que la page ne fait pas. */
      curseurPose: true,
      faux: "(function(){ var q=test.questions[test.idx], a=pyAns(q), n=0;"
          + " pyCases(q).forEach(function(c){ var e=document.getElementById(c.id); if(!e) return;"
          + "   var att=String(a[c.cle]);"
          + "   var o=[].slice.call(e.options).filter(function(x){"
          + "     return !x.disabled && x.value!=='' && x.value!==att; })[0];"
          + "   if(o){ e.value=o.value; n++; } });"
          + " return n; })()",
    },
    /* Comme en Première : le pavé sert aussi les cases MathLive (toutes les
       pm-mf n'attendent qu'un nombre), tapées au banc navigateur dans un
       contexte tactile, et une seule rangée dans les deux orientations
       (demande de Turquet, septembre 2026). commandes : comme en Première,
       les commandes du bas au ras de l'écran en portrait, resserrées sur la
       ligne du pavé en paysage. */
    /* Sur TABLETTE (écran tactile d'au moins 600 px), la police de toute la
       page est réduite à ce pourcentage (décision de Turquet, septembre 2026).
       La page doit porter exactement cette règle, et le banc navigateur mesure
       la racine rendue : réduite sur tablette, intacte sur ordinateur et sur
       téléphone. */
    /* Le mode d'affichage de l'application installée. Seule la PREMIÈRE est
       passée en plein écran (demande de Turquet, septembre 2026) ; ce niveau
       garde « standalone », donc la barre de navigation d'Android. C'est le
       bord OPPOSÉ de cette demande, et il empêche la règle de fuir sur un
       niveau qui ne l'a pas demandée. */
    manifeste: { display: 'standalone' },
    policeTablette: 90,
    /* Combien de poses de « mp-feedback … iafb » n'ont PAS de couleur de
       verdict (ni good ni bad). Zéro partout où un verdict connu se peint
       toujours ; quatre en Terminale, où le 6.7 et le 6.8 affichent le bilan
       AVANT de savoir — « L'IA relit ton calcul… » — et quand la relecture est
       indisponible : rien n'est décidé, donc rien n'est peint. Un verdict qui
       perdrait sa couleur fait monter ce compte, et le banc le NOMME. */
    verdictSansCouleur: 0,
    /* Même feuille de calcul libre qu'en Première (4.5, 4.7, 4.9 et la
       synthèse) : sur tablette elle écrit à cette taille au lieu de 2 rem
       (« même chose en Seconde », Turquet, septembre 2026). */
    feuilleTablette: { rem: 1.4, pxMax: 21 },
    /* Le même clavier mathématique qu'en Première : « ⏎ » valide (commit), et
       sur une tablette deux rangées en paysage, trois en portrait — mesuré au
       banc navigateur sur la feuille du 4.5. */
    clavierEcran: { entree: '\u23ce',
                    paysage: { rangees: 2, exercice: 'somme-fractions-libre',
                               champ: '#sflSheet math-field', lignes: '#sflSheet .dexp2-line' },
                    /* Et sur une tablette DEBOUT, TROIS rangées, comme en Première
                       (« fais pareil pour la Seconde », Turquet, septembre 2026).
                       Un TÉLÉPHONE en portrait garde les quatre : c'est le bord
                       opposé, et il est vérifié lui aussi. */
                    portraitTablette: { rangees: 3, telephone: 4 },
                    /* Et le clavier ancré COMMENCE À SA PREMIÈRE RANGÉE, en
                       portrait comme en paysage (demande de Turquet, octobre
                       2026, sur le 4.5.2) : la barre d'outils vide de MathLive
                       ne laisse plus 32 px au-dessus des touches. L'écart
                       mesuré entre le haut de la plaque et la première rangée
                       ne dépasse pas ce plafond, en pixels. */
                    ecartHautMax: 4,
                    /* LE CLAVIER B — les lettres, comme en Première (demande de
                       Turquet, octobre 2026, sur le 4.5.10 : « on ne peut pas
                       faire d'espace au clavier et le clavier virtuel ne propose
                       pas le clavier qui possède l'alphabet »). La page ne tient
                       aucune liste : le clavier suit la feuille de RÉDACTION
                       (mlFeuille, mode 'redaction', classe mf-mots). Témoins :
                       les deux problèmes rédigés, dont le juge efface les mots
                       (ppbTexte), puis le 4.5.9 (« fais pareil pour le 4.5.9 »),
                       qui lit sa copie par le même ppbTexte. Bord opposé : la
                       feuille des fractions du 4.5, qui reste de calcul. */
                    lettres: { versC: 'clavier B', versA: 'clavier A', entree: '\u23ce', effacer: '\u232b', espace: 'espace',
                               touches: [':', ' ', '\u00e9', '\u00e8', "'", '<', '>', '\u2264', '\u2265', '\u2260', ';', '[', ']', '\u00e0', '\u00e7', '\u00ea', '?'], rangees: 4,   /* 4 : la rangée des signes (novembre 2026, le 8.1 de la Première : « pas la touche < ») */ unitesMax: 14,
                               exercices: ['pourcentages-problemes', 'pourcentages-problemes-sans-aide', 'synthese-pourcentages-redigee'],
                               hors: ['somme-fractions-libre'],
                               /* les lettres partout (novembre 2026) : le témoin d'un écran de CALCUL */
                               partout: { exercice: 'somme-fractions-libre', champ: '#sflSheet math-field' } } },
    pave: { exercice: 'image-nombre', champ: '#img-c', frappe: ['5', ',', '5'], attendu: '5,5',
            /* les cases en texte qui gardaient le clavier de l'appareil (décembre 2026) :
               le geste au doigt, « 11 duotricies » du banc navigateur */
            casesTexte: [
              { exercice: 'equation-fractions-modeles', champ: '.eqm-op', frappe: ['+'] },
              { exercice: 'revision-fractions', champ: '#rvf-num', frappe: ['1', '2'] },
              { exercice: 'expression-affine-fractions', champ: '#eag-b', frappe: ['+', '2'] },
              { exercice: 'python-accumulateur', champ: '#pwa-0', frappe: ['2', '.', '5'] },
              { exercice: 'solutions-graphique', champ: '#tvgSol', frappe: ['−', '1', ';', '2'] },
              { exercice: 'python-type-resultat', champ: '#pwy-0', frappe: ['3', '.', '5'] },
              { exercice: 'python-for-renommer', champ: '#pfv-a', frappe: ['1', '2'] },
            ],
            touches: ['1','2','3','4','5','6','7','8','9','0',',','\u2212','\u232b','\u23ce','\u2190','\u2192'],
            /* LE PAVÉ A LA FORME DU CLAVIER MATHÉMATIQUE (demande de Turquet,
               octobre 2026 : « remplacer par ce clavier pour les tablettes et
               téléphones ») : ancré au bas de l'écran, le même nombre de
               rangées que le clavier ancré — trois sur une tablette debout,
               deux couchée, quatre sur un téléphone debout —, et au plus
               ecartHautMax px au-dessus de sa première rangée (l'écart entre
               deux touches). Les touches sont celles qui servent à un nombre,
               flèches comprises (« même forme, touches utiles »). Les cases
               MATHÉMATIQUES ne sont plus confiées au pavé (champsMaths vide) :
               elles reçoivent le vrai clavier — clavierMaths le vérifie. */
            champsMaths: '',
            forme: { portraitTablette: 3, paysage: 2, telephone: 4, ecartHautMax: 8 },
            clavierMaths: { exercice: 'pourcentage', champ: '#p3' } },
    /* LA SYNTHÈSE (fiche « Synthèse fonction », septembre 2026) : le banc
       navigateur ouvre l'exercice, mesure le dessin contre ses graduations
       RENDUES — la courbe s'arrête à son domaine — et joue la copie juste
       sur les quatre parties en relisant les couleurs. */
    syntheseFonction: { exercice: 'synthese-fonction' },
    /* « allonge » : les exercices dont la séance DOIT s'allonger quand le
       devoir règle plus de questions que le format normal — le 4.1.8 signalé
       par Turquet (septembre 2026), et le témoin lui-même. « nbQMax » : le
       plafond que l'éditeur DOIT proposer — 20 (demande de Turquet, octobre
       2026 : « en seconde, pour la création de devoir maison ou de fiche de
       travail, je souhaite que le professeur puisse mettre jusqu'à 20
       questions par exercice »). */
    /* Le professeur pose une note sur un exercice d'un devoir ou d'une fiche
       (demande de Turquet, octobre 2026 : « comme en terminale »). La note du
       DEVOIR ENTIER, elle, n'est pas demandée ici : pas de « devoirEntier ». */
    notesDevoir: { exercice: 'pourcentage', tableParametres: 'parametres_2nde', tableResultats: 'resultats_2nde' },
    /* LE MOT « BONUS » AVEC LE TITRE DE L'EXERCICE (demande de Turquet,
       novembre 2026 : « dans les fiches de travail ou les devoirs maison ou
       les évaluations ou la SNT… ») — le banc navigateur « 6 sexies bis ».
       Ce niveau n'a pas la version papier des devoirs (papier:false) et sa
       liste des devoirs est compacte : la page du devoir tient l'annonce. */
    bonusEcrit: { table: 'parametres_2nde', bonus: 'pourcentage', normal: 'ensembles-nombres', mot: 'Bonus', papier: false },
    /* {simplifier-barres} y est depuis octobre 2026 : son tirage écrivait
       « 6 » en dur, la séance gardait six questions quelle que soit la
       fiche — il lit dmNbQuestions() et DOIT s'allonger. */
    reglagesDevoirs: { exercice: 'pourcentage', allonge: ['pourcentage-boite', 'pourcentage', 'simplifier-barres'], nbQMax: 20,
      /* le barème est la SOMME des cases tirées, et chaque démonstration a
         les siennes : six courtes peuvent peser autant que quatre longues.
         {demontrer-chasles} (8.2.13) en est sorti en octobre 2026 : sa
         rédaction est devenue libre, une démonstration vaut un point ;
         {demontrer-egalite-reels} (8.3.10) l'a suivi le même mois. */
      baremeParCases: { 'demontrer-colineaires': 'une démonstration a 19 à 30 cases selon son plan' } },
    tableResultats: 'resultats_2nde',
    /* tests/pause.js — une question corrigée ne se rejuge pas à la reprise
       (« pauseReprise » : la clé « pause », plus bas, sert déjà les bancs
       principal et navigateur — une clé écrite deux fois gagne en silence).
       horsAtteinte : les exercices que le banc ne sait pas mener jusqu'à une
       question corrigée (le correctif, lui, est commun : snapshotTest et
       resumeTest). Une déclaration qui ne sert plus rougit. */
    pauseReprise: { minuterie: 'calcul-mental', parcours: 'fractions-decimales', horsAtteinte: {
      /* les quatre tracés du thème 9 de la Première, portés en 11.5 à 11.8 : déclarés là-bas pour la même raison */
      'expression-affine-fleches': 'les cases et « Vérifier » ne s\'ouvrent qu\'une fois les deux flèches tracées justes sur le dessin : le banc ne sait pas les tracer — le moteur et sa reprise sont ceux du 11.4, mené par ce banc ; le tracé a son contrôle au banc navigateur (banc navigateur de la Première, « 11 tervicies » — le moteur est le même)',
      'expression-affine-marche': 'les cases et « Vérifier » ne s\'ouvrent qu\'une fois la marche tracée juste sur le dessin (départ choisi sur la droite, largeur, hauteur) : le banc ne sait pas la tracer — le moteur et sa reprise sont ceux du 11.4 ; le tracé a son contrôle au banc navigateur (banc navigateur de la Première, « 11 tervicies » — le moteur est le même)',
      'expression-affine-lecture': 'l\'expression et « Vérifier » ne s\'ouvrent qu\'une fois les coordonnées de A et B justes (« Étape suivante » bloque) : une copie remplie de zéros n\'y passe pas — le moteur et sa reprise sont ceux du 11.4, mené par ce banc ; l\'étape a son contrôle au banc navigateur (banc navigateur de la Première, « 11 quinvicies »)',
      'tracer-fonction-affine': 'chaque étape (le dénominateur, le point, les deux flèches, la droite) bloque jusqu\'à la bonne réponse, et quatre sur cinq se tracent sur le dessin : le banc ne sait pas les tracer — le moteur et sa reprise sont ceux du 11.4 ; le tracé a son contrôle au banc navigateur (banc navigateur de la Première, « 11 quatervicies »)',
      'tracer-fonction-affine-fraction': 'le moteur du 11.8, la fraction en deux cases : chaque étape (la fraction, le point, les deux flèches, la droite) bloque jusqu\'à la bonne réponse, et quatre sur cinq se tracent sur le dessin : le banc ne sait pas les tracer ; le tracé a son contrôle au banc navigateur (« 11 septvicies »)',
      'droites-intersection': 'les deux droites se tracent sur le dessin comme au 11.8 (chaque étape bloque jusqu\'à la bonne réponse), puis la lecture de A bloque tant qu\'une coordonnée est fausse : le calcul et « Vérifier » ne s\'ouvrent qu\'après — le banc ne sait pas tracer ; l\'état (test.driE) est rangé avec la pause, et le tracé a son contrôle au banc navigateur (« 11 tricies »)',
      'python-if-qcm': 'programme Python mené par étapes (exécution, saisie dans la console, puis la liste) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-if-qcm-une': 'le moteur du 6.7.11 sur un QCM d\'une question (exécution, saisie dans la console, puis la liste) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-nombre-mystere': 'la question 1 se juge sur une exécution menée au bout (« ▶ Exécuter » puis des réponses tapées dans la console, que le banc de la pause ne sait pas donner) — le banc principal (pythonJeux) joue chaque écran, la console et la vérification',
      'python-pierre-feuille-ciseaux': 'la question 1 se juge sur une exécution menée au bout (« ▶ Exécuter » puis des réponses tapées dans la console, que le banc de la pause ne sait pas donner) — le banc principal (pythonJeux) joue chaque écran, la console et la vérification',
      'python-jeu-nim': 'la question 1 se juge sur une exécution menée au bout (« ▶ Exécuter » puis des réponses tapées dans la console, que le banc de la pause ne sait pas donner) — le banc principal (pythonJeux) joue chaque écran, la console et la vérification',
      'python-course-vingt': 'la question 1 se juge sur une exécution menée au bout (« ▶ Exécuter » puis des réponses tapées dans la console, que le banc de la pause ne sait pas donner) — le banc principal (pythonJeux) joue chaque écran, la console et la vérification',
      'python-annee-bissextile': 'la question 1 se juge sur une exécution menée au bout (« ▶ Exécuter » puis des réponses tapées dans la console, que le banc de la pause ne sait pas donner) — le banc principal (pythonJeux) joue chaque écran, la console et la vérification',
      'python-calcul-mental': 'la question 1 se juge sur une exécution menée au bout : chaque essai du banc relance « ▶ Exécuter », la console attend alors une réponse et retient « Vérifier » (#console-attend-entree), et le bouchon clique « 📘 Aide synthèse » ou « 💡 Indice » avant le ⏎ — le banc principal (pythonCalculMental) joue la console, chaque écran et la vérification',
      'snt-formats-metadonnees': 'une feuille qui se revalide à volonté (SNT 10.2.2, le moteur du 10.2.1) : aucune question ne se verrouille — la reprise rend les saisies (test.snfRep), il n\'y a pas de correction à ne pas rejuger',
      'snt-cloud': 'une feuille qui se revalide à volonté (SNT 10.2.3, le moteur du 10.2.2) : aucune question ne se verrouille — la reprise rend les saisies (test.sncRep), il n\'y a pas de correction à ne pas rejuger',
      'snt-historique-donnees': 'une feuille qui se revalide à volonté (SNT 10.2.1) : la note change à chaque validation, aucune question ne se verrouille — la reprise rend les saisies (test.snhRep), il n\'y a pas de correction à ne pas rejuger',
      'tables-multiplication': 'une table se joue au clavier contre la montre : pas de « Vérifier », pas de question verrouillée à mettre en pause',
      'tables-multiplication-2': 'une table se joue au clavier contre la montre : pas de « Vérifier », pas de question verrouillée à mettre en pause',
      'plus-petit-ensemble': 'les ensembles se choisissent un à un, dans l\'ordre : le banc ne sait pas construire la réponse',
      'placer-image': 'la copie se trace sur le graphique (glisser une droite, placer des points) : le banc ne sait pas la tracer',
      'antecedents-droite': 'la copie se trace sur le graphique (glisser une droite, placer des points) : le banc ne sait pas la tracer',
      'inequation-droite': 'la copie se trace sur le graphique (glisser une droite, placer des points) : le banc ne sait pas la tracer',
      'construire-max-min': 'la copie se trace sur le graphique (glisser une droite, placer des points) : le banc ne sait pas la tracer',
      'construire-fonction': 'la copie se trace sur le graphique (glisser une droite, placer des points) : le banc ne sait pas la tracer',
      'somme-fractions-libre': 'calcul libre que la page refuse tant qu\'il n\'est pas écrit à la suite de l\'énoncé : le banc ne sait pas l\'écrire',
      'multiplier-fractions-libre': 'calcul libre que la page refuse tant qu\'il n\'est pas écrit à la suite de l\'énoncé : le banc ne sait pas l\'écrire',
      'diviser-fractions-libre': 'calcul libre que la page refuse tant qu\'il n\'est pas écrit à la suite de l\'énoncé : le banc ne sait pas l\'écrire',
      'priorite-fractions': 'calcul libre que la page refuse tant qu\'il n\'est pas écrit à la suite de l\'énoncé : le banc ne sait pas l\'écrire',
      'python-tableau-valeurs': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-pas-a-pas': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-boites-memoire': 'programme Python mené par étapes : la réponse est une boîte CLIQUÉE avant « ▶ Exécuter la ligne », que le banc ne sait pas choisir — la reprise a son contrôle jsdom dédié',
      'python-boites-calcul': 'même moteur que {python-boites-memoire} : la valeur s\'écrit avant « ▶ Exécuter la ligne », que le banc ne presse pas — la reprise a son contrôle jsdom dédié',
      'python-boites-echange': 'même moteur que {python-boites-memoire} : la valeur s\'écrit avant « ▶ Exécuter la ligne », que le banc ne presse pas — la reprise a son contrôle jsdom dédié',
      'python-valeur-case': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-pas-a-pas-calcul': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-pas-a-pas-chaine': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-echange-variables': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-pas-a-pas-multiplication': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-echange-par-lettres': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-input-pas-a-pas': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-input-sport': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-input-reponse': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-input-int': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-input-concat': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-input-erreur-type': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-input-int-float': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-input-arrondi': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-input-float': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-for-renommer': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'python-trois-des': 'programme Python mené par étapes (exécution, cases ligne par ligne, saisie dans la console) : le banc ne sait pas le mener jusqu\'à la correction',
      'translation-quadrillage': 'la copie se trace sur le quadrillage : le banc ne sait pas la tracer',
      'somme-vecteurs': 'la copie se trace sur le quadrillage : le banc ne sait pas la tracer',
      'bonhomme-deplacer': 'le bonhomme se déplace sur l\'axe (glisser, graduation touchée, boutons ◀ ▶) et chaque déplacement se valide avant que la case du résultat s\'ouvre : le banc ne sait pas le déplacer — la reprise a son contrôle jsdom dédié',
      'bonhomme-schema': 'la case du résultat ne s\'ouvre qu\'une fois le bon schéma cliqué et validé parmi quatre : le banc ne sait pas le choisir — la reprise a son contrôle jsdom dédié'
    } },
    /* tests/notes.js — la note enregistrée est celle qui s'affiche. Quand
       une copie vide n'atteint pas la fin (une colonne à colorier, une table
       jouée au clavier contre la montre), le banc appelle lui-même la
       fonction de fin de l'exercice : la seule finish…() qui écrit son
       identifiant en toutes lettres, sinon celle que « finDe » lui donne —
       les familles qui partagent un moteur rangent leur identité sur
       test.qId (startAUGQ('diminuer-depart', …)), et leur fonction de fin
       n'écrit que l'identifiant de la famille. « finDirecte » : celle de
       tout le reste, finishTest — qui range la note sous currentTestId.
       horsAtteinte : vide, et c'est voulu. */
    notes: { finDirecte: 'finishTest', horsAtteinte: {}, finDe: {
      finishQCM:  ['pourcentage-taux', 'pourcentage-synthese'],
      finishAUGQ: ['augmenter-taux', 'diminuer-depart', 'diminuer-taux'],
      finishA2Q:  ['augmenter-taux-addition', 'diminuer-depart-soustraction', 'diminuer-taux-soustraction'],
      finishAugAdd: ['diminuer-soustraction'],
      finishSyn:  ['synthese-augmentations', 'synthese-diminutions'],
      finishSal:  ['synthese-diminutions-libre', 'synthese-pourcentages-libre'],
      tmFinir:    ['tables-multiplication-2'] },
      /* le crédit partiel : un produit des tables est su ou ne l'est pas —
         pas de cases à compter ; tmFinir note les produits acquis */
      /* SUSPENDU (octobre 2026) : le compte de cases de ptsEcran() ne tient
         pas encore comme base d'une note — lignes vraies d'une feuille libre,
         cases vides hors entraînement, retenues facultatives, question comptée
         deux fois après une pause (CREDIT_PARTIEL_FIN, journal 09). Le banc
         vérifie l'inverse : la note est celle des questions parfaites. */
      creditPartielSuspendu: 'le compte de cases de ptsEcran() n\'est pas encore une base de note sûre',
      /* le calcul mental se clôt de lui-même : un minuteur enchaîne la
         question suivante, puis finishTest — pas de « Voir mes résultats »
         où poser la séance du banc ; sa note est relue telle quelle */
      sansSeance: { 'calcul-mental': 'la séance se clôt d\'elle-même à la dernière réponse : aucun « Voir mes résultats » où poser la séance du banc' },
      sansCreditPartiel: {
        'tables-multiplication': 'un produit est su ou ne l\'est pas : aucune case à compter',
        'tables-multiplication-2': 'un produit est su ou ne l\'est pas : aucune case à compter' } },
    tableEleves: 'eleves_2nde',
    /* « ?eleve=Prénom » dans l'adresse choisit la pastille (favori du professeur, novembre 2026) */
    prenomDuLien: true,
    navigateur: {
      exercice: 'pourcentage', ecran: 'ptest',
      /* m() rend false si le champ n'existe plus : sans cela, un renommage de
         champ laissait l'élève fictif ne rien saisir, et le banc restait vert. */
      repondre: "(function(){ var q=test.questions[test.idx], ok=true; function m(i,v){ var e=document.getElementById(i); if(!e){ ok=false; return; } e.value=String(v); }"
              + " m('p1n',q.P); m('p1d',100); m('p2n',q.prod); m('p2d',100); m('p3',q.result); return ok; })()",
      valider: '#pActions button.btn-primary',
      suivant: '#pNext',
    },
    temoin: {
      testId: 'pourcentage', kind: 'pct', ecran: 'ptest', rendu: 'renderPTest',
      generateur: 'genPercent()',
      /* le moteur est celui de la Première (thème des pourcentages porté en
         septembre 2026) : la question range son contexte et sa variante */
      question: "{P:30,N:40,unit:'€',prod:1200,result:12,ci:0,v:0}",
    },
    aide: {
      /* les écrans de pourcentages portés de la Première posent leur rangée
         d'aide APRÈS le rendu (iaBoutons), à côté de « Vérifier » */
      amorce: 'iaBoutons();',
      rangee: { selecteur: '#scr-ptest .ia-row button, #pActions button', attendus: 3 },
      qiaDetachee: true,
      conseil: true,
      /* le contexte des pourcentages est celui de la Première, porté avec eux */
      ctx: { appel: 'conseilCtxCourant()', seuil: 80, kinds: KINDS_SECONDE_PCT,
             prepare: { pctq: 'test.questions[0].choisi=0;', augq: 'test.questions[0].choisi=0;', psl: 'test.questions[0].choisi=0;' } },
      mlStatic: true,
    },
    liveCheck: {
      amorce: "window.dexpLiveCheck && window.dexpLiveCheck('x')",
      cases: { n1:'p1n', d1:'p1d', n2:'p2n', d2:'p2d', res:'p3' },
      justes: { n1:'30', d1:'100', res:'12' }, faux: { n2:'1200', d2:'10' },
      verif: 'checkPAnswer();',
    },
    pause: { dm: true, boxes: { champ: 'p1n', valeur: '30' } },
    relance: { testId: 'pourcentage', kind: 'pct', fonction: 'startPercent' },
    rappels: RAPPELS_SECONDE,
    /* la fenetre d'aide de la Seconde lance l'IA des son ouverture : le rappel a
       donc son propre chemin, et ce chemin ne doit RIEN appeler */
    rappelSansIA: { fonction: 'ouvrirRappelSeul', appelIA: 'lancerConseil' },
    /* La mission envoyée au modèle emporte le CONTEXTE de l'exercice, comme en
       Terminale (décision de Turquet, août 2026). Elle ne l'emportait pas
       jusque-là, et c'était volontaire : le bouton IA est offert dès
       l'entraînement, alors que le conseil est réservé au soutien, noté moins
       cher — un contexte qui contient les réponses attendues ouvrait par une
       autre porte l'aide que le barème réserve au soutien.
       Le contrôle n'est donc pas RETIRÉ, il est RETOURNÉ : il exigeait
       l'absence du contexte, il exige maintenant sa présence ET la clause qui
       le rend sans danger. Les deux ensemble, parce que le contexte seul est
       pire que pas de contexte du tout. */
    missionAvecContexte: { fonction: 'qiaEnvoyer', appel: 'qiaCtxExercice' },
    specifique: 'seconde',
    /* La fenêtre des tables de multiplication, portée depuis la Première.
       Depuis que le calcul mental y est porté (septembre 2026), la Seconde a
       ses exercices de rapidité : la fenêtre s'y referme sur l'exercice DES
       tables, comme en Première. */
    /* OÙ LES TABLES SERVENT, ET OÙ ELLES NE SERVENT PAS (demande de Turquet,
       août 2026). « sans » nomme les exercices qui ne demandent AUCUN calcul
       mental : écrire une définition, choisir un crochet, lire une courbe,
       comparer 1,07 et 1,1. Les trois exercices sur les ensembles n'y sont
       PAS — ils présentent des fractions comme 24/4, et décider que c'est un
       entier est un calcul de table ; {appartient-intervalle-2} non plus, il
       demande si √15 tombe entre 3 et 4.
       Cette liste est la SECONDE source : la page a la sienne, le banc compare
       ce qui est réellement affiché à celle-ci. Les lire toutes deux au même
       endroit n'aurait rien prouvé. */
    /* L'inconnue « x » s'écrit en italique (décision de Turquet, septembre
       2026). Ces exercices sont ANTÉRIEURS à la règle : leur « x » droit est
       une dette nommée, à rembourser un par un — la liste ne grandit jamais. */
    /* python-noms-variables : « 3x » y est un NOM de variable Python (invalide),
       du code proposé au choix de l'élève — pas l'inconnue d'une équation. */
    /* arrondi : le x s'écrit dans la fonte de MathLive (KaTeX_Math, ou « ApfX »
       dans une case), en tête de pile — un Times New Roman penché ne passe plus
       (Turquet, octobre 2026 : « de forme arrondie comme dans le 7.8 »). */
    xItalique: { dispenses: [], arrondi: true },
    tablesAide: { referme: 'tables-multiplication', reste: 'pourcentage',
                  /* {vecteurs-egaux} (8.3) : on lit une figure, on ne multiplie rien */
                  sans: ['python-nombre-mystere', 'python-pierre-feuille-ciseaux', 'python-de-frequence', 'python-jeu-nim', 'python-course-vingt', 'python-annee-bissextile','python-if-elif', 'python-calcul-trous', 'python-calcul-boucle', 'python-calcul-erreur', 'python-calcul-predire', 'python-randint', 'python-calcul-mental', 'python-if-qcm', 'python-if-qcm-une', 'python-qcm-erreur', 'snt-historique-donnees', 'snt-formats-metadonnees', 'snt-cloud', 'python-if-qcm-ordre', 'graphe-topologie', 'graphe-distances', 'graphe-excentricite', 'graphe-amis', 'equation-resoudre-etapes', 'equation-resoudre-glisser', 'equation-deplacer-terme', 'centre-gravite-vecteurs', 'coordonnees-vecteur-somme-placer', 'coordonnees-vecteur-somme', 'python-boites-memoire', 'python-boites-calcul', 'python-boites-echange', 'python-input-sport', 'coordonnees-vecteur-quatrieme-point-choisi', 'coordonnees-vecteur-demontrer-parallelogramme', 'coordonnees-vecteur-tracer-decompose', 'coordonnees-vecteur-quatrieme-point', 'coordonnees-vecteur-tracer', 'coordonnees-vecteur-lire', 'coordonnees-vecteur-associer', 'coordonnees-vecteur-compter', 'coordonnees-vecteur-calculer', 'coordonnees-vecteur-parallelogramme', 'vecteur-egal-figure', 'demontrer-chasles-inserer', 'demontrer-egalite-reels', 'demontrer-colineaires', 'colineaires-sens-longueur', 'placer-point-colineaire', 'phrase-relation-colineaire', 'milieux-parallele-vecteurs', 'vecteurs-criteres', 'vecteurs-egaux-justifier', 'construire-multiple-vecteur', 'identifier-multiple-vecteur', 'identifier-multiple-non-entier', 'vecteurs-colineaires-figure', 'regle-parallelogramme', 'translations-successives', 'somme-trois-vecteurs', 'python-input-image', 'python-texte-nombre', 'python-egal-affectation', 'python-division-entiere', 'python-arrondir', 'python-choisir-programme', 'python-ordre-lignes', 'python-variable-inconnue', 'python-debogage', 'python-formule', 'python-traduire-algo', 'python-input-concat', 'python-input-erreur-type', 'python-input-int-float', 'python-input-conversion', 'python-input-predire', 'python-input-ordre', 'python-input-arrondi', 'python-input-monnaie', 'demontrer-chasles', 'milieu-vecteurs-egaux', 'demontrer-parallelogramme', 'chasles-inserer-point', 'vrai-faux-vecteurs', 'lire-somme-dessin', 'translation-pavage', 'somme-vecteurs-libre', 'tracer-vecteurs-egaux', 'tracer-vecteurs-opposes', 'point-somme-difference', 'point-somme-vecteurs', 'somme-vecteurs-repere', 'somme-vecteurs', 'relation-chasles', 'chasles-trois-vecteurs', 'chasles-simplifier', 'chasles-alignes', 'chasles-sans-figure', 'translation-quadrillage', 'egalite-vectorielle-point', 'vecteurs-egaux', 'python-pile-face', 'python-if-frais-port', 'python-if-location', 'python-qcm', 'python-if-plus-grand-trois', 'python-if-plus-grand', 'python-if-else', 'python-samoussa', 'python-for-range', 'python-for-pas-a-pas', 'python-for-couples', 'python-tables-multiplication', 'python-trois-des', 'python-for-multiples', 'python-for-moyenne-notes', 'python-for-table', 'definitions-ensembles', 'intervalles', 'intervalles-inegalite',
                         'appartient-intervalle', 'placer-intervalle', 'ordre-croissant', 'additionner-relatifs', 'nombres-relatifs', 'bonhomme-relatifs', 'bonhomme-deplacer', 'bonhomme-schema', 'relatifs-regle-cent', 'reduire-somme', 'associer-expressions', 'vecteurs-egaux-tableau', 'soustraire-relatifs', 'translation-grille', 'tableau-proportions', 'tableau-proportions-lettres', 'tableau-proportions-lettres-tirees', 'tableau-proportions-directes', 'tableau-proportions-parmi', 'tableau-proportions-trois-colonnes', 'tableau-proportions-trois-colonnes-directes', 'lecture-variations',
                         'tableau-variation', 'lecture-signes', 'image-nombre', 'placer-image', 'antecedent-nombre', 'antecedents-droite', 'inequation-droite', 'inequation-graphique',
                         'equation-graphique', 'lecture-deux-courbes', 'resolutions-graphiques',
                         'tableau-signes-graphique', 'signes-variations', 'signes-variations-grand', 'choisir-tableau-variation', 'maximum-minimum', 'maximum-minimum-tableau', 'tableau-equations', 'tableau-vrai-faux', 'solutions-graphique', 'ecrire-solutions', 'construire-fonction', 'construire-max-min', 'synthese-fonction', 'parallelogramme-point', 'python-for-oui-non', 'python-affichage', 'python-types', 'python-afficher-variable', 'python-noms-variables', 'python-nom-variable', 'python-print', 'python-input', 'python-completer', 'python-deux-lignes', 'python-placer-variables', 'python-operations', 'python-tableau-valeurs', 'python-double-triple-carre', 'python-chaines', 'python-input-int', 'python-input-calcul', 'python-input-float', 'python-input-somme', 'python-input-moyenne', 'python-input-rectangle', 'python-input-duree', 'python-input-prix', 'python-for-erreur', 'python-for-nom', 'python-for-images', 'python-if-cinema', 'python-input-evolution', 'python-input-duree-secondes', 'python-inverser-lettres', 'python-for-renommer', 'python-for-images-entiers', 'python-for-depart-fin', 'python-moyenne-notes', 'python-remplacer-lettre', 'python-triangle-etoiles', 'python-programme-calcul', 'python-pas-a-pas', 'python-valeur-case', 'python-pas-a-pas-calcul', 'python-pas-a-pas-chaine', 'python-echange-variables', 'python-echange-par-lettres', 'python-phrases-memoire', 'python-input-pas-a-pas', 'python-input-reponse', 'python-chaine-len', 'python-chaine-tirets'] },
    /* {tableau-signes-graphique} : 5 questions — la seconde source du compte,
       la page a la sienne (TSG_NB). */
    nbQuestionsTableauSignes: 5,
    /* {signes-variations-grand} : trois graphiques, un par forme du tableau de
       variation (2, 3 et 4 segments — demande de Turquet, septembre 2026), et
       le tableau à quatre segments (617 px) doit TENIR dans sa carte : dans
       celle de 600 px il se cachait derrière le défilement du .lv-tblwrap, la
       borne et la dernière case coupées. Seul un navigateur mesure un tableau
       rendu contre son cadre. */
    grandsTableaux: { exercice: 'signes-variations-grand', corps: 'gsvBody', rendu: 'renderGSV', formes: [2, 3, 4] },
    /* le QCM des tableaux de variation : cinq cartes depuis que le tableau aux IMAGES fausses
       existe (demande de Turquet, septembre 2026) */
    qcmTableauVariation: { exercice: 'choisir-tableau-variation', cartes: 5 },
    /* {maximum-minimum} : le grand dessin doit rester LISIBLE et
       « … ≤ f (x) ≤ … » tenir d'un seul tenant — un repli entre les deux
       cases se lirait comme deux morceaux de phrase. Seul un navigateur
       mesure une largeur rendue et un repli. */
    /* L'ÉTIQUETTE DE COURBE SE POSE À CÔTÉ DE SA COURBE, jamais dessus
       (« même chose en seconde », Turquet, septembre 2026 — après le dessin des
       dérivées de la Terminale). Le banc navigateur mesure la boîte RENDUE
       (getBBox, Nunito 800 italique 15 px pour « Cf », Fredoka 700 pour
       « Cg ») contre les chemins RENDUS (getPointAtLength) : jsdom n'a ni
       police ni mise en page, et la boîte supposée était justement le défaut.
       Les trois exercices couvrent les trois dessins — le petit (lvGraphSVG),
       le grand (adrSVG), et celui à DEUX courbes, le plus encombré, où « Cg »
       doit éviter la courbe de f et « Cf » à la fois. */
    etiquetteCourbe: { moteur: 'lv', exercices: ['lecture-variations', 'lecture-deux-courbes', 'signes-variations-grand'] },
    maxMin: { exercice: 'maximum-minimum' },
    /* {maximum-minimum-tableau} : le tableau se lit — il doit tenir dans sa
       carte, et ses valeurs RENDUES monter avec leurs flèches. jsdom lit un
       « top » écrit ; seul un navigateur voit où la valeur tombe. */
    maxMinTableau: { exercice: 'maximum-minimum-tableau' },
    /* {tableau-equations} : l'union « S = [ ; ] ∪ [ ; ] » à huit cases doit
       se lire d'un seul tenant — coupée en deux, elle se lit comme deux
       solutions — et sans défilement à la largeur d'un écran d'ordinateur.
       Seul un navigateur sait où une rangée se replie. */
    tableauEquations: { exercice: 'tableau-equations' },
    /* {tableau-vrai-faux} : chaque affirmation — texte, Vrai/Faux, sens,
       intervalle — se lit d'un seul tenant sur SA rangée ; coupée en deux,
       la justification se lirait sans son affirmation. Seul un navigateur
       sait où une rangée se replie. */
    tableauVraiFaux: { exercice: 'tableau-vrai-faux' },
    /* {python-affichage} : un programme Python à PRÉDIRE avant de l'exécuter
       (décision de Turquet, septembre 2026). « nb » est la SECONDE source du
       nombre de questions (la page a PY_NB). Le banc jsdom compare
       l'interpréteur de la page à un vrai python3 ; le navigateur choisit dans
       les listes, clique Vérifier puis Exécuter, et relit la console rendue. */
    /* LES DÉFINITIONS AVANT L'ÉNONCÉ (thème Python, octobre 2026) : le banc
       navigateur l'exige de tout exercice du thème. Les exceptions sont
       NOMMÉES, raison comprise — un exercice de DÉCOUVERTE n'a pas de
       définition à donner d'avance : l'écrire serait donner la réponse. */
    pythonAvant: { sans: {
      'python-nombre-mystere': '6.9.1 : un jeu à EXÉCUTER d\u2019abord, puis « que fait for, elif, else ? » : une définition au-dessus donnerait les réponses ; le rappel (📘) et l\u2019indice (💡) sont là pour qui les demande',
      'python-pierre-feuille-ciseaux': '6.9.2 : le jeu s\u2019exécute d\u2019abord, puis « que fait randint(1, 3), que veut dire and ? » : la définition au-dessus serait la réponse ; rappel (📘) et indice (💡) à la demande',
      'python-de-frequence': '6.9.3 : le programme s\u2019exécute trois fois, puis « combien de fois la ligne s\u2019exécute, vers quoi tend la fréquence ? » : l\u2019écrire avant serait donner la réponse ; rappel (📘) et indice (💡) à la demande',
      'python-jeu-nim': '6.9.4 : une partie à JOUER d\u2019abord, puis « que fait while ? » et la stratégie gagnante à découvrir : une définition au-dessus les donnerait ; rappel (📘) et indice (💡) à la demande',
      'python-course-vingt': '6.9.5 : une partie à deux à JOUER d\u2019abord, puis le changement de joueur et la stratégie à découvrir : une définition au-dessus les donnerait ; rappel (📘) et indice (💡) à la demande',
      'python-annee-bissextile': '6.9.6 : « que calcule annee % 4 ? » est la question même : la définition du reste au-dessus serait la réponse ; rappel (📘) et indice (💡) à la demande',
      'python-calcul-trous': 'le programme est à compléter en choisissant dans des listes (int, ==, le calcul sans guillemets) : une définition au-dessus donnerait les réponses ; le rappel (📘) et l\u2019indice (💡) sont là pour qui les demande',
      'python-calcul-boucle': 'l\u2019exercice part d\u2019un programme à EXÉCUTER, puis demande ce que fait la ligne for et pourquoi point = 0 est avant la boucle : une définition au-dessus donnerait les réponses ; le rappel (📘) et l\u2019indice (💡) sont là pour qui les demande',
      'python-calcul-erreur': 'il s\u2019agit de TROUVER l\u2019erreur d\u2019un programme (= au lieu de ==, int oublié…) : une définition au-dessus la désignerait ; le rappel (📘) et l\u2019indice (💡) sont là pour qui les demande',
      'python-calcul-predire': 'l\u2019élève prédit ce qu\u2019affiche print et quelle branche du if s\u2019exécute : une définition au-dessus le dirait ; le rappel (📘) et l\u2019indice (💡) sont là pour qui les demande',
      'python-randint': 'l\u2019exercice part d\u2019un programme à EXÉCUTER cinq fois, puis demande ce que fait randint(1, 9) : une définition au-dessus donnerait la réponse ; le rappel (📘) et l\u2019indice (💡) sont là pour qui les demande',
      'python-if-elif': 'l\u2019exercice part d\u2019un programme à EXÉCUTER, puis demande ce que font les lignes elif et else, et dans quel ordre Python teste les conditions : une définition au-dessus donnerait les réponses ; le rappel (📘) et l\u2019indice (💡) sont là pour qui les demande',
      'python-calcul-mental': 'l\u2019exercice part d\u2019un programme à EXÉCUTER, puis demande ce que fait chaque ligne (randint, input, if, else) : une définition au-dessus donnerait les réponses ; la fiche de synthèse (📘) et l\u2019indice (💡) sont là pour qui les demande',
      'python-if-qcm': 'la fiche (un QCM en Python) n\u2019a pas de définition, et la question « que font les lignes note = note + 1 ? » est la définition même : l\u2019écrire avant serait donner la réponse',
      'python-if-qcm-une': 'le 6.7.11 sur un QCM d\u2019une seule question : la question « que font les lignes note = note + 1 ? » est la définition même, l\u2019écrire avant serait donner la réponse',
      'python-boites-memoire': '6.2.24 : comme le 6.2.1, son rappel (une variable est une boîte, son nom à gauche du signe égal) dirait quelle boîte choisir ; il reste derrière le bouton 📘',
      'python-boites-calcul': '6.2.25 : le rappel calcule n + 6 avec la valeur de la boîte — la démarche même que l\'élève doit faire ; il reste derrière le bouton 📘',
      'python-boites-echange': '6.2.26 : même raison que le 6.2.24 — le rappel déroule l’échange par une troisième boîte ; il reste derrière le bouton 📘',
      'python-for-oui-non': 'la fiche n\u2019a ni définition ni coup de pouce (demande de Turquet, octobre 2026 : « dans la définition ne rien rajouter de plus ») : son rappel ne porte que le programme de la fiche',
      'python-chaine-len': 'l\u2019élève découvre en exécutant ce que représentent len(chaine) et chaine[i] : leur définition est la réponse attendue',
      'python-samoussa': 'la fiche n\u2019a pas de définition : l\u2019énoncé du haut est son dessin, et son rappel n\u2019est que les trois coups de pouce (l\u2019input, le if / else, les deux formules) — demande de Turquet, octobre 2026 : « dans la définition ne rien rajouter de plus ».',
      'python-if-location': 'la fiche n\u2019a pas de définition : l\u2019énoncé du haut est son dessin, et son rappel n\u2019est que les quatre coups de pouce (l\u2019input, le if et le else, les deux formules), qui restent REPLIÉS sous l\u2019énoncé — les écrire avant lui donnerait le programme à écrire',
      'python-if-cinema': 'la fiche n\u2019a pas de définition : l\u2019énoncé du haut est son dessin, et son rappel redit la consigne puis les deux coups de pouce (l\u2019input, le squelette du if / else) — depuis novembre 2026, ce squelette est le programme écrit à l\u2019écran, et l\u2019élève en complète les pointillés, la condition du if comprise',
      'python-for-images': 'la fiche n\u2019a pas de définition : l\u2019énoncé du haut est son dessin, et son rappel n\u2019est que les deux coups de pouce (range(11) puis x=x/10), qui restent REPLIÉS sous l\u2019énoncé — les écrire avant lui donnerait la boucle à écrire',
      'python-qcm': 'l\u2019exercice part d\u2019un programme à EXÉCUTER (le QCM du PDF de Turquet, novembre 2026) : ce programme est lui-même le modèle de l\u2019exercice, il n\u2019a pas de définition à poser avant lui ; son rappel donne la forme d\u2019une question',
      'python-if-plus-grand-trois': 'la fiche (l\u2019exercice 8 du carnet) n\u2019a ni définition ni coup de pouce (demande de Turquet, octobre 2026 : « dans la définition ne rien rajouter de plus ») : l\u2019énoncé du haut est son dessin, et son rappel ne redit que la consigne',
      'python-if-plus-grand': 'la fiche n\u2019a pas de définition : l\u2019énoncé du haut est son dessin, et chaque temps de la question (la propriété, le programme à compléter et son « Rappel », puis float( et if … else) porte sa propre consigne dans son cadre',
      'python-for-couples': 'la fiche n\u2019a ni dessin ni définition : son rappel n\u2019est que le coup de pouce (la double boucle), qui reste REPLIÉ sous l\u2019énoncé — l\u2019écrire avant lui donnerait le squelette du programme',
      'python-for-nom': 'la fiche n\u2019a pas de définition : l\u2019énoncé du haut est son dessin, et son rappel n\u2019est que le coup de pouce (le for k in range), qui reste REPLIÉ sous l\u2019énoncé — l\u2019écrire avant lui donnerait la boucle à écrire',
      'python-for-images-entiers': 'la fiche n\u2019a pas de définition : l\u2019énoncé du haut est son dessin, et son rappel n\u2019est que les trois coups de pouce (la boucle, le print, le calcul de f), qui restent REPLIÉS sous l\u2019énoncé — les écrire avant lui donnerait le programme',
      'python-input-prix': 'la fiche n\u2019a pas de définition : son étiquette (le dessin, les deux prix au kilo) est l\u2019énoncé, et son rappel ne reprend que la formule du coup de pouce — l\u2019écrire avant l\u2019énoncé donnerait le calcul à écrire',
      'python-tables-multiplication': 'la fiche n\u2019a pas de définition : son rappel n\u2019est que le coup de pouce (la double boucle), qui reste REPLIÉ sous l\u2019énoncé — l\u2019écrire avant lui donnerait le programme (demande de Turquet, octobre 2026 : « dans la définition ne rien rajouter de plus »)',
      'python-qcm-erreur': 'l\u2019erreur à trouver est la réponse attendue : une définition de ==, des deux-points ou des parenthèses la donnerait ; son rappel ne redit que la consigne',
      'python-for-erreur': 'la fiche n\u2019a ni définition ni coup de pouce : son rappel ne redit que la consigne, et l\u2019erreur à expliquer est la réponse attendue',
      'python-for-table': 'la fiche n\u2019a pas de définition : son rappel n\u2019est que les deux coups de pouce (la boucle de 1 à 9, le print), qui restent REPLIÉS sous l\u2019énoncé — les écrire avant lui donnerait le programme à écrire',
      'python-for-multiples': 'la fiche n\u2019a ni définition ni coup de pouce (demande de Turquet, octobre 2026 : « dans la définition ne rien rajouter de plus ») : l\u2019énoncé du haut est son dessin, et son rappel ne porte que le programme de la fiche',
      'python-trois-des': 'la fiche (l\u2019exercice 13 du carnet) n\u2019a ni définition ni coup de pouce : l\u2019énoncé du haut est son dessin, et son rappel ne redit que les consignes a), b) et c)',
      'python-input-duree': 'la fiche n\u2019a pas de définition : son rappel n\u2019est que le coup de pouce (les trois calculs à essayer), qui reste REPLIÉ sous l\u2019énoncé — l\u2019écrire avant lui donnerait les calculs à écrire',
      'python-input-evolution': 'la fiche n\u2019a pas de définition : son rappel n\u2019est que le coup de pouce (le bloc if evolution==0), déjà proposé sous l\u2019énoncé — l\u2019écrire avant lui donnerait le premier tiers du programme',
      'python-inverser-lettres': 'comme le 6.4.2 : son rappel ne reprend que les trois coups de pouce, déjà proposés sous l\u2019énoncé — les écrire avant lui donnerait le programme',
      'python-for-moyenne-notes': 'comme le 6.5.4, la même fiche : son rappel ne reprend que les deux coups de pouce, déjà proposés sous l\u2019énoncé — les écrire avant lui donnerait le programme',
      'python-moyenne-notes': 'la fiche n\u2019a pas de définition : son rappel ne reprend que les deux coups de pouce, déjà proposés sous l\u2019énoncé — les écrire avant lui donnerait le programme',
      'python-chaine-tirets': 'la fiche n\u2019a pas de définition : son rappel ne reprend que les trois coups de pouce, déjà proposés sous l\u2019énoncé — les écrire avant lui donnerait le programme',
      'python-if-frais-port': 'la fiche n\u2019a pas de définition : son « Rappel » (float(input(…))) est dans l\u2019énoncé, et son rappel ne reprend que les trois coups de pouce (la ligne de float, le if / else, montant = montant + 10), déjà proposés sous l\u2019énoncé — les écrire avant lui donnerait le programme',
      'python-input-rectangle': 'la fiche n\u2019a pas de définition : son rappel ne reprend que les trois coups de pouce (la ligne de float, les formules, les print), déjà proposés sous l\u2019énoncé — les écrire avant lui donnerait le programme',
      'python-programme-calcul': 'la fiche n\u2019a pas de définition : son rappel n\u2019est que le coup de pouce (les deux premières étapes traduites, les autres en pointillés), qui reste REPLIÉ sous l\u2019énoncé — l\u2019écrire avant lui donnerait le programme',
      'python-triangle-etoiles': 'la fiche n\u2019a pas de définition : son rappel n\u2019est que le coup de pouce, qui reste REPLIÉ sous l\u2019énoncé (demande de Turquet, octobre 2026 : « garde le coup de pouce seulement replié »)',
      'python-phrases-memoire': 'son rappel écrit, au mot près et avec les nombres de la fiche, les phrases que l\u2019élève doit compléter (« c = b signifie que le nombre dans la case b, qui est 2, va dans la case mémoire appelée c ») — l\u2019écrire avant l\u2019énoncé donnerait les réponses ; il reste derrière le bouton 📘 (demande de Turquet, octobre 2026 : « enlever l\u2019encadré bleu ainsi que son contenu avant l\u2019énoncé »)',
      'python-pas-a-pas': '6.2.1 : son rappel déroule, avec les nombres mêmes de la fiche (a = 10, b = 2, c = b), le tableau de mémoire que l\u2019élève doit remplir — l\u2019écrire avant l\u2019énoncé donnerait les cases ; il reste derrière le bouton 📘 (demande de Turquet, octobre 2026 : « fais pareil pour les exercices 6.2.1 à 6.2.7 », après le 6.2.8)',
      'python-valeur-case': '6.2.2 : son rappel dit, avec les nombres de la fiche, ce que contient chaque case après chaque ligne — la réponse attendue ; il reste derrière le bouton 📘 (même demande que le 6.2.1)',
      'python-pas-a-pas-calcul': '6.2.3 : son rappel fait le calcul c = a + b avec les valeurs de la fiche — la rangée que l\u2019élève doit produire ; il reste derrière le bouton 📘 (même demande que le 6.2.1)',
      'python-pas-a-pas-chaine': '6.2.4 : son rappel enchaîne c = a + b puis d = c + a avec les valeurs de la fiche — les rangées que l\u2019élève doit produire ; il reste derrière le bouton 📘 (même demande que le 6.2.1)',
      'python-echange-variables': '6.2.5 : son rappel écrit les trois lignes de l\u2019échange (c = a, a = b, b = c) — le programme que l\u2019élève doit trouver ; il reste derrière le bouton 📘 (même demande que le 6.2.1)',
      'python-pas-a-pas-multiplication': '6.2.6 : son rappel déroule la réécriture d\u2019une case et le calcul m = l*2 avec les valeurs de la fiche — la valeur finale que l\u2019élève doit deviner ; il reste derrière le bouton 📘 (même demande que le 6.2.1)',
      'python-echange-par-lettres': '6.2.7 : son rappel décrit l\u2019intermédiaire et l\u2019ordre des trois lignes — le programme que l\u2019élève doit composer avec les lettres ; il reste derrière le bouton 📘 (même demande que le 6.2.1)',
    } },
    pythonAffichage: { exercice: 'python-affichage', nb: 4 },
    /* {python-types} : les trois types de variables — int, float, str —
       expliqués par les trois cadres du cours SUR l'écran, puis testés
       (demande de Turquet, septembre 2026). « nb » est la SECONDE source du
       nombre de questions (la page a PTY_NB). Le banc jsdom compare type() à
       un vrai python3 ; le navigateur mesure les cadres RENDUS, choisit dans
       les listes, clique Vérifier puis Exécuter, et relit la console. */
    pythonTypes: { exercice: 'python-types', nb: 4 },
    /* {python-afficher-variable} : le cours (comment on affiche une variable)
       sur l'écran, puis un programme qui commence par « note = 12 » à
       COMPLÉTER pour qu'il affiche la valeur de la variable — l'élève écrit la
       suite, peut l'exécuter, la page vérifie et le soutien dit OÙ est
       l'erreur (demande de Turquet, septembre 2026). « nb » est la SECONDE
       source du nombre de questions (la page a PYC_NB). Le banc jsdom éprouve
       le juge copie par copie et le compare à un vrai python3 ; le navigateur
       TAPE dans la vraie zone, exécute, vérifie et relit l'encre rendue. */
    pythonAfficherVariable: { exercice: 'python-afficher-variable', nb: 4 },
    /* {python-noms-variables} : pour chaque nom proposé, correct ou incorrect,
       et la RAISON s'il est incorrect (demande de Turquet, septembre 2026).
       « nb » et « par » sont la SECONDE source du nombre de questions et de
       noms par question (la page a PVN_NB et PVN_PAR). Le banc jsdom refait la
       correction par une seconde méthode et tient la porte de la
       justification ; le navigateur choisit dans les vraies listes et mesure
       les rangées rendues. */
    pythonNoms: { exercice: 'python-noms-variables', nb: 3, par: 6 },
    /* {python-nom-variable} : la fiche « Exercice 5 » — un nom de variable à
       proposer pour chaque grandeur, sans espace (demande de Turquet,
       septembre 2026). « nb » est la SECONDE source du nombre de questions
       (la page a PNV_NB), « parQ » celle des grandeurs par question
       (PNV_PAR_Q), « fiche » les quatre grandeurs du carnet, toujours dans la
       séance. Le banc jsdom compare le juge de la forme à un vrai python3 ;
       le navigateur TAPE les noms dans les vraies cases, clique Vérifier puis
       Exécuter, et relit la console. */
    pythonNomVariable: { exercice: 'python-nom-variable', nb: 3, parQ: 4,
                         fiche: ['le nombre de filles de Seconde', 'le tarif d’un repas', 'l’aire d’une figure', 'la note à un devoir'] },
    /* {python-print} : le cours de print en trois cadres, puis l'élève ÉCRIT un
       programme qui affiche la phrase demandée — « je suis en seconde » en
       première question, toujours (demande de Turquet, septembre 2026).
       « Exécuter » est LIBRE (la sortie est l'outil, pas la réponse), le juge
       est la SORTIE de pyRun, et en soutien le diagnostic nomme ce qui ne va
       pas. « nb » est la SECONDE source du nombre de questions (la page a
       PYP_NB), « premier » celle de la phrase de la demande. Le banc jsdom
       éprouve le diagnostic cas par cas ; le navigateur TAPE dans la vraie zone
       de texte, exécute, vérifie, et relit la console et l'encre rendues. */
    pythonPrint: { exercice: 'python-print', nb: 3, premier: 'je suis en seconde' },
    /* {python-input} : l'exercice 3 du carnet — deux input, deux variables
       nommées, puis un print. La fiche épinglée ouvre la séance (seconde
       source du compte : la page a PYI_NB). */
    pythonInput: { exercice: 'python-input', nb: 3 },
    /* {python-input-reponse} (6.3.1, demande de Turquet, octobre 2026) :
       l'exercice 2 du carnet — la définition d'input, a) exécuter et
       répondre avec Entrée, b) donner le type de la réponse, c) l'afficher
       dans une phrase. Il passe DEVANT {python-input} (l'exercice 3), qui
       devient 6.3.2. Le banc jsdom tient la place, l'interpréteur (comparé
       à CPython), le tirage et le trajet ; le NAVIGATEUR (« 6 tricies
       vicies semel ») tape au VRAI clavier dans la console. */
    /* {python-input-calcul} (6.3.4, demande de Turquet, octobre 2026) :
       l'exercice 5 du carnet — demander une année de naissance avec
       int(input(…)), calculer l'âge en 2025, l'afficher dans une phrase. Le
       juge du 6.3.2, un cran plus loin : deux réponses inconnues de l'élève,
       un résultat rangé dans sa variable. « nb » est la seconde source du
       compte (la page a PIA_NB). */
    pythonInputCalcul: { exercice: 'python-input-calcul', nb: 3, numero: '6.3.6' },
    /* {python-input-somme} (6.3.6, demande de Turquet, octobre 2026) :
       l'exercice 7 du carnet — deux nombres décimaux avec float(input(…)),
       leur somme rangée dans somme, puis affichée. Le juge du 6.3.4 avec
       deux questions. « nb » est la seconde source du compte (PIS_NB). */
    pythonInputSomme: { exercice: 'python-input-somme', nb: 3, numero: '6.3.8' },
    /* {python-input-moyenne} (6.3.7 — 6.3.6 à sa fusion, avant que l'exercice 7 du carnet ne passe devant, demande de Turquet, octobre 2026) :
       l'exercice 8 du carnet — deux notes demandées avec float(input(…)),
       leur moyenne (note_1 + note_2) / 2, puis print("la moyenne est de :",
       moyenne). Le juge du 6.3.4 avec deux PAIRES de réponses décimales. */
    pythonInputMoyenne: { exercice: 'python-input-moyenne', nb: 3, numero: '6.3.9' },
    /* {python-triangle-etoiles} (6.4.5 — fusionnés avant lui : {python-chaine-len}, {python-chaine-tirets}, {python-remplacer-lettre} et {python-inverser-lettres}, demande de Turquet, octobre 2026) :
       l'exercice 23 du carnet — le programme le plus court possible qui
       affiche un triangle d'étoiles de taille 10 ou plus. Il suit
       {python-inverser-lettres} dans le sous-thème 6.4 « Bonus ». « nb » est la seconde source du compte (la
       page a PTR_NB). */
    pythonTriangle: { exercice: 'python-triangle-etoiles', nb: 2, numero: '6.4.5' },
    /* {python-for-oui-non} (6.6.3, derrière {python-for-range} et {python-for-nom}, sous-thème « Boucle for in range », demande de Turquet, octobre 2026) :
       la fiche « Exercice 4 » — exécuter une boucle for, puis expliquer pourquoi
       « oui » est répété et « non » une seule fois. « nb » est la seconde source
       du compte (la page a PFO_NB). */
    pythonForOuiNon: { exercice: 'python-for-oui-non', nb: 2, numero: '6.6.5' },
    /* {python-programme-calcul} (6.2.9, demande de Turquet, octobre 2026) :
       l'exercice 19 du carnet — un programme de calcul en étapes (A prend la
       valeur 5, multiplier A par 3, soustraire 4, élever au carré, afficher)
       à coder en Python. Il ferme le sous-thème 6.2 « Variable et calcul ».
       « nb » est la seconde source du compte (la page a PGC_NB). */
    pythonProgrammeCalcul: { exercice: 'python-programme-calcul', nb: 3, numero: '6.2.9' },
    /* {python-input-rectangle} (6.3.8, demande de Turquet, octobre 2026) :
       l'exercice 9 du carnet — la longueur et la largeur d'un rectangle
       demandées avec float(input(…)), son aire et son périmètre rangés dans
       aire et perimetre, puis deux lignes affichées. Le juge du 6.3.7 avec
       deux résultats. « nb » est la seconde source du compte (PRC_NB). */
    pythonInputRectangle: { exercice: 'python-input-rectangle', nb: 3, numero: '6.3.10' },
    /* {python-if-frais-port} (6.7.6, demande de Turquet, octobre 2026) :
       l'« Exercice 4 » du carnet — demander le montant d'une commande
       (float) dans montant, puis un if / else : 10 € de frais de port sous
       100 €, offerts au-dessus. Il suit {python-if-location} (6.7.5) dans
       le sous-thème 6.7 « Condition if else ». Le juge lit ce que le programme AFFICHE. « nb » est la
       seconde source du compte (la page a PCF_NB). */
    pythonIfFraisPort: { exercice: 'python-if-frais-port', nb: 3, numero: '6.7.6' },
    /* {python-input-prix} (6.3.9, demande de Turquet, octobre 2026) :
       l'exercice 10 du carnet — le serpent au panier : demander le poids des
       pommes puis des tomates (float), calculer le prix total, l'afficher
       avec une phrase. La fiche ne nomme aucune variable : le juge lit ce
       que le programme AFFICHE. « nb » est la seconde source du compte
       (la page a PKG_NB). */
    pythonInputPrix: { exercice: 'python-input-prix', nb: 3, numero: '6.3.11' },
    /* Les huit exercices qui complètent le sous-thème 6.3 « Input » (6.3.10 à
       6.3.17, demande de Turquet, octobre 2026 : « crée le 1 et 2 et 3 et 5 »).
       « nb » est la seconde source du compte de questions (la page a PZR_NB,
       PQC_NB, PPR_NB, POD_NB et PMO_NB). */
    /* Les seize exercices qui complètent les sous-thèmes 6.1 « Print et
       variable » (6.1.15, 6.1.16) et 6.2 « Variable et calcul » (6.2.10 à
       6.2.23), demande de Turquet, octobre 2026 : « fais les tous ». Chaque
       kind porte [identifiant, sous-thème], dans l'ordre du menu. « nb » est
       la seconde source du compte de questions (la page a PW_NB). Aucune
       correction au fil de la frappe (soutienEnDirect.sans) ; le bouton des
       tables n'est retiré que là où l'élève écrit du code que la machine
       calcule (tablesAide.sans). */
    pythonVariablesComplements: { nb: 3, kinds: {
      pwy: ['python-type-resultat', 1],
      pws: ['python-texte-nombre', 1],
      pwe: ['python-egal-affectation', 2],
      pwx: ['python-x-plus-pas-a-pas', 2],
      pwa: ['python-accumulateur', 2],
      pwp: ['python-priorites', 2],
      pwd: ['python-division-entiere', 2],
      pwr: ['python-arrondir', 2],
      pwv: ['python-valeur-depart', 2],
      pwm: ['python-meme-resultat', 2],
      pwc: ['python-choisir-programme', 2],
      pwo: ['python-ordre-lignes', 2],
      pwn: ['python-variable-inconnue', 2],
      pwg: ['python-debogage', 2],
      pwf: ['python-formule', 2],
      pwt: ['python-traduire-algo', 2] },
      /* ajoutés APRÈS le bloc, au bout du 6.2, sans rien renuméroter :
         {python-boites-memoire} (6.2.24, novembre 2026) */
      apres2: ['python-boites-memoire', 'python-boites-calcul', 'python-boites-echange'] },
    /* {python-input-image} (6.3.18, demande de Turquet, octobre 2026 : « crée
       aussi le 4 dans le sous-thème input avec une fonction ») : demander x,
       calculer f(x), l'afficher, puis lire une image. « nb » est la seconde
       source du compte (la page a PFX_NB). */
    pythonInputImage: { exercice: 'python-input-image', nb: 3, numero: '6.3.20' },
    pythonInputComplements: { premier: 'python-input-concat', numero: '6.3.12', nb: 3,
      ids: ['python-input-concat', 'python-input-erreur-type', 'python-input-int-float', 'python-input-conversion', 'python-input-predire', 'python-input-ordre', 'python-input-arrondi', 'python-input-monnaie'] },
    /* {python-pile-face} (6.7.7, derrière les six autres du sous-thème, sous-thème « Condition if else », demande de
       Turquet, octobre 2026) : l'exercice 7 du carnet — jouons à pile ou face,
       six questions qui montent un jeu (a à f). Le juge EXÉCUTE, en imposant
       les réponses et les tirages de la pièce. « nb » est la seconde source du
       compte (la page a POF_NB). */
    pythonPileFace: { exercice: 'python-pile-face', nb: 6, numero: '6.7.7' },
    /* {python-if-plus-grand-trois} (6.7.8, derrière {python-pile-face} dans
       le sous-thème « Condition if else », demande de Turquet, octobre
       2026) : l'exercice 8 du carnet, BONUS — demander 3 nombres décimaux,
       afficher le plus grand. Le juge exécute la copie sous six triplets.
       Une seule question (la fiche), une case. */
    pythonIfPlusGrandTrois: { exercice: 'python-if-plus-grand-trois', numero: '6.7.8' },
    /* {python-if-qcm} (6.7.11, derrière {python-if-qcm-ordre}) : le QCM
       du PDF de Turquet (novembre 2026), exécuté, puis « que font les lignes
       note = note + 1 ? ». « nb » est la SECONDE source (la page a PQM_NB). */
    pythonIfQcm: { exercice: 'python-if-qcm', nb: 2, numero: '6.7.11',
      /* {python-if-qcm-une} (6.7.13, demande de Turquet, 30 novembre 2026) :
         le même exercice sur un QCM d'UNE question — un programme de 10
         lignes. « nbUne » est la seconde source (la page a PQU_NB). */
      une: { exercice: 'python-if-qcm-une', nb: 3, numero: '6.7.13' } },
    /* {python-qcm-erreur} (6.7.9, derrière le bonus {python-if-plus-grand-trois},
       demande de Turquet, novembre 2026 : « faire un exercice avec un qcm avec
       une seule question en prenant exemple sur le pdf, et demander à l'élève
       de trouver l'erreur dans le programme ») : un QCM d'une question, UNE
       faute par programme, sur le moteur PZR des 6.3.10 à 6.3.16. « nb » est
       la seconde source du compte (la page a PZR_NB). */
    pythonQcmErreur: { exercice: 'python-qcm-erreur', kind: 'pqe', nb: 3, numero: '6.7.9' },
    /* {python-if-qcm-ordre} (6.7.10, derrière le 6.7.9 {python-qcm-erreur}, demande de Turquet,
       novembre 2026) : un QCM d'une question, ses lignes à remettre dans l'ordre. */
    pythonIfQcmOrdre: { exercice: 'python-if-qcm-ordre', numero: '6.7.10' },
    /* {python-qcm} (6.7.12, après le bonus {python-if-plus-grand-trois}, demande de
       Turquet, novembre 2026) : exécuter le QCM du PDF, le modifier pour en
       faire son propre QCM, le faire tester par un ami. Trois questions, une
       case chacune. */
    pythonQcm: { exercice: 'python-qcm', numero: '6.7.12' },
    /* {python-calcul-mental} (6.7.14, derrière {python-if-qcm-une}, demande de
       Turquet, décembre 2026) : une question de calcul mental (randint,
       int(input()), if … else) exécutée, ses lignes expliquées, changée en
       addition ; puis les points comptés, puis cinq questions. Dix questions. */
    pythonCalculMental: { exercice: 'python-calcul-mental', numero: '6.7.14' },
    /* {python-randint} (6.7.15, derrière {python-calcul-mental}, demande de
       Turquet, décembre 2026) : un programme qui tire nombre1 entre 1 et 9,
       exécuté 5 fois ; ce que fait randint(1, 9) ; le modifier pour 50 à 59
       (5 exécutions) ; lui ajouter nombre2, entre 10 et 20 (1 exécution). Ce
       qui est faux dans un programme modifié, et lui seul, en rouge, un indice
       dessous. Quatre questions. */
    pythonRandint: { exercice: 'python-randint', numero: '6.7.15' },
    /* {python-jeux} (sous-thème 6.9 « Jeux », demande de Turquet, décembre
       2026 : « fais le 3 avec les jeux ») : six jeux en Python sur un seul
       moteur — le kind de chaque exercice, dans l'ordre du sous-thème. */
    pythonJeux: { sousTheme: 9, exercices: { pjm: 'python-nombre-mystere', pjf: 'python-pierre-feuille-ciseaux', pjd: 'python-de-frequence', pjn: 'python-jeu-nim', pjc: 'python-course-vingt', pjb: 'python-annee-bissextile' } },
    /* La suite du calcul mental (6.7.16 à 6.7.19, derrière {python-randint},
       demande de Turquet, décembre 2026 : « fais le 1 avec a ; b ; c et d ») :
       le programme à compléter par des listes, la boucle for et la note, trouver
       l'erreur, prédire l'affichage. */
    pythonCalculSuite: { exercices: { 'python-calcul-trous': '6.7.16', 'python-calcul-boucle': '6.7.17', 'python-calcul-erreur': '6.7.18', 'python-calcul-predire': '6.7.19' } },
    /* {python-if-elif} (6.8.1, le sous-thème « Condition if elif else »,
       demande de Turquet, décembre 2026 : « fais le 2 avec elif ») : le signe
       d'un nombre (exécuté trois fois, elif et else expliqués, les lignes
       remises dans l'ordre), la mention au bac (lue, le programme à l'ordre
       faux expliqué puis corrigé), le tarif selon l'âge et le point par
       rapport à la droite y = 2x + 1, complétés avec elif et else. Dix
       questions. */
    pythonIfElif: { exercice: 'python-if-elif', numero: '6.8.1' },
    /* {python-for-nom} (6.6.2 — 6.6.1 à sa création, avant que {python-for-range}, la fiche de la définition, ne passe devant ; sous-thème « Boucle for in range », demande
       de Turquet, octobre 2026) : l'exercice 5 du carnet — afficher 8 fois
       son nom et son prénom avec une boucle for. Le juge lit ce que le
       programme AFFICHE. « nb » est la seconde source du compte (la page a
       PFN_NB). */
    pythonForNom: { exercice: 'python-for-nom', nb: 3, numero: '6.6.4' },
    /* {python-for-couples} (6.6.13, dans le sous-thème « Boucle for in
       range », derrière {python-tables-multiplication} ; demande de Turquet, octobre
       2026) : l'exercice 12 du carnet, BONUS — afficher tous les couples
       d'entiers (a ; b) avec a et b entre 0 et 2. Le juge lit ce que le
       programme AFFICHE. « nb » est la seconde source du compte (la page a
       PFC_NB). */
    pythonForCouples: { exercice: 'python-for-couples', nb: 3, numero: '6.6.14' },
    /* {python-for-images-entiers} (6.6.14, derrière {python-for-couples}, sous-thème « Boucle for in range », demande
       de Turquet, octobre 2026) : l'exercice 9 du carnet — afficher les
       images de x par f(x) = x² − 6x + 3 pour x allant de 0 à 10. Le juge lit
       ce que le programme AFFICHE. « nb » est la seconde source du compte (la
       page a PFK_NB). */
    pythonForImagesEntiers: { exercice: 'python-for-images-entiers', nb: 3, numero: '6.6.15' },
    /* {python-input-duree} (6.5.1, sous-thème « Bonus : input », demande de
       Turquet, octobre 2026) : l'exercice 11 du carnet — demander une durée
       en minutes et l'afficher en heures et minutes (// et %). La fiche ne
       nomme aucune variable : le juge lit ce que le programme AFFICHE. « nb »
       est la seconde source du compte (la page a PDU_NB). */
    pythonInputDuree: { exercice: 'python-input-duree', nb: 3, numero: '6.5.1' },
    /* {python-input-duree-secondes} (6.5.3, sous-thème « Bonus : input »,
       demande de Turquet, octobre 2026) : l'exercice 12 du carnet — demander
       une durée en secondes, l'afficher en heures, minutes et secondes. Le
       juge lit ce que le programme AFFICHE. « nb » est la seconde source du
       compte (la page a PHM_NB). */
    pythonInputDureeSecondes: { exercice: 'python-input-duree-secondes', nb: 3, numero: '6.5.3' },
    /* {python-for-erreur} (6.6.4, dernier du sous-thème, sous-thème « Boucle for in range », demande
       de Turquet, octobre 2026) : l'exercice 3 du carnet — exécuter un
       programme faux, puis expliquer l'erreur (juge : le modèle). Trois
       questions fixes, une faute chacune (deux-points, décalage, i au lieu
       de k) : rien à tirer. */
    pythonForErreur: { exercice: 'python-for-erreur', numero: '6.6.6' },
    /* {python-for-table} (6.6.11, dernier du sous-thème « Boucle for in range »,
       demande de Turquet, octobre 2026) : l'exercice 8 du carnet — a) la
       table de 3, b) la table de 7, avec une boucle for. Le juge lit ce que
       le programme AFFICHE. Une seule question (la fiche), deux cases. */
    pythonForTable: { exercice: 'python-for-table', numero: '6.6.12' },
    /* {python-tables-multiplication} (6.6.13, « Bonus » retiré du titre en novembre 2026, derrière {python-for-table}, dans le sous-thème
       « Boucle for in range », demande de Turquet, octobre 2026) :
       l'exercice 12 du carnet — afficher les tables de 2 à 9 avec une double
       boucle for. Le juge lit ce que le programme AFFICHE. Une seule
       question, la fiche : rien à tirer. */
    pythonForTables: { exercice: 'python-tables-multiplication', numero: '6.6.13' },
    /* {python-inverser-lettres} (6.4.4, sous-thème « Bonus », derrière
       {python-chaine-len}, {python-chaine-tirets} et {python-remplacer-lettre} ;
       demande de Turquet, octobre 2026) : l'exercice 29 du carnet — inverser
       l'ordre des lettres d'un mot avec une boucle for. « nb » est la seconde
       source du compte (la page a PBL_NB). */
    pythonInverserLettres: { exercice: 'python-inverser-lettres', nb: 3, numero: '6.4.4' },
    /* {python-input-evolution} (6.5.2, sous-thème « Bonus : input », derrière
       {python-input-duree} ; demande de Turquet, octobre 2026) : l'exercice 13 du carnet —
       prix de départ, prix d'arrivée, pourcentage d'évolution, 0 pour la
       donnée qui manque, et des if. La séance monte le programme en trois
       étapes. « nb » est la seconde source du compte (la page a PVO_NB). */
    pythonInputEvolution: { exercice: 'python-input-evolution', nb: 3, numero: '6.5.2' },
    /* {python-moyenne-notes} (6.5.4, sous-thème « Bonus : input »,
       demande de Turquet, octobre 2026) : l'exercice 14 du carnet — demander
       le nombre de notes, puis chaque note dans une boucle, et afficher leur
       moyenne. « nb » est la seconde source du compte (la page a PMN_NB). */
    pythonMoyenneNotes: { exercice: 'python-moyenne-notes', nb: 3, numero: '6.5.4' },
    /* {python-for-renommer} (6.6.2, sous-thème « Boucle for in range », demande
       de Turquet, octobre 2026) : l'exercice 2 du carnet sur la boucle —
       a) compléter range, b) renommer la variable, c) le résultat change-t-il ?
       « nb » est la seconde source du compte (la page a PFV_NB). */
    pythonForRenommer: { exercice: 'python-for-renommer', nb: 3, numero: '6.6.3' },
    /* {python-for-multiples} (6.6.7, sous-thème « Boucle for in range », derrière
       {python-for-depart-fin}, devant les deux bonus ; demande de Turquet,
       octobre 2026) : l'exercice 7 du carnet sur la boucle — a) exécuter
       for k in range ( 11 ): print (2*k), b) expliquer ce qu'il fait (juge :
       le modèle), c) afficher les multiples de 5 de 0 à 50. « nb » est la
       seconde source du compte (la page a PFQ_NB). */
    pythonForMultiples: { exercice: 'python-for-multiples', nb: 3, numero: '6.6.8' },
    /* {python-trois-des} (6.6.8 — 6.6.7 à sa création —, BONUS, sous-thème « Boucle for in range », demande
       de Turquet, octobre 2026) : l'exercice 13 du carnet — a) les résultats
       de trois dés, b) compter les totaux de 9, c) ceux au-dessus de 12. Une
       seule question, la fiche : rien à tirer. */
    pythonTroisDes: { exercice: 'python-trois-des', numero: '6.6.9' },
    /* {python-for-depart-fin} (6.6.6, sous-thème « Boucle for in range »,
       demande de Turquet, octobre 2026) : l'exercice 6 du carnet —
       for k in range ( départ , fin ), a) de 5 à 15, b) de 1 à 9.
       « nb » est la seconde source du compte (la page a PFD_NB). */
    pythonForDepartFin: { exercice: 'python-for-depart-fin', nb: 3, numero: '6.6.7' },
    /* {python-for-moyenne-notes} (6.6.9 — 6.6.8 à sa création —, sous-thème « Boucle for in range »,
       derrière {python-trois-des} ; demande de Turquet, octobre 2026) :
       l'exercice 11 du carnet — la fiche du 6.5.4, son moteur et son juge,
       présentée comme le sous-thème Input, coups de pouce mot pour mot. */
    pythonForMoyenneNotes: { exercice: 'python-for-moyenne-notes', nb: 3, numero: '6.6.10' },
    /* {python-for-images} (6.6.10, derrière {python-for-moyenne-notes}, sous-thème « Boucle for in range », demande
       de Turquet, octobre 2026 ; « Bonus » retiré du titre en novembre 2026) :
       l'exercice 10 du carnet — afficher
       les images de f(x) = x² − 6x + 3 pour x de 0 à 1, de dixième en
       dixième. Le juge lit ce que le programme AFFICHE. « nb » est la seconde
       source du compte (la page a PFI_NB). */
    pythonForImages: { exercice: 'python-for-images', nb: 3, numero: '6.6.11' },
    /* {python-samoussa} (6.7.2 — 6.7.1 à sa création, puis {python-if-else} est passé devant —, sous-thème « Condition if else »,
       demande de Turquet, octobre 2026) : l'exercice 3 du carnet — le prix
       des samoussas, 1.20 € sous 10, 0.80 € à partir de 10. Le juge lit le
       prix AFFICHÉ sous quatre réponses. « nb » est la seconde source du
       compte (la page a PSM_NB). */
    pythonSamoussa: { exercice: 'python-samoussa', nb: 3, numero: '6.7.2' },
    /* {python-if-cinema} (6.7.4, derrière {python-if-plus-grand}, sous-thème
       « Condition if else », demande de Turquet, octobre 2026 ; « Bonus » retiré
       du titre et deux coups de pouce ajoutés le même mois) :
       l'exercice 2 du carnet — le prix d'une place de cinéma, 6 € pour les
       mineurs, 9 € pour les majeurs. Le juge exécute la copie sous quatre
       âges, 18 compris. « nb » est la seconde source du compte (la page a
       PCI_NB). */
    pythonIfCinema: { exercice: 'python-if-cinema', nb: 3, numero: '6.7.4' },
    /* {python-if-location} (6.7.5, sous-thème « Condition if else », derrière
       {python-if-cinema} ; demande de Turquet, octobre 2026) : l'exercice
       6 du carnet — le prix d'une location de voiture, un if et un else.
       Le juge lit la variable prix et ce que la console affiche. « nb » est
       la seconde source du compte (la page a PLO_NB). */
    pythonIfLocation: { exercice: 'python-if-location', nb: 3, numero: '6.7.5' },
    /* {python-if-else} (6.7.1, devant {python-samoussa} : la fiche « 1/
       Définition d'une condition if age < 18 : … else … » ouvre le sous-thème)
       — demander l'âge, afficher mineur ou majeur. Le juge EXÉCUTE la copie
       sous quatre réponses. « nb » est la seconde source du compte (PCE_NB). */
    pythonIfElse: { exercice: 'python-if-else', nb: 3, numero: '6.7.1' },
    /* {python-if-plus-grand} (6.7.3, derrière {python-if-else} et {python-samoussa}, sous-thème « Condition if else », demande
       de Turquet, octobre 2026) : l'exercice 5 du carnet — demander deux
       nombres décimaux, afficher le plus grand avec if … else. Le juge lit
       ce que le programme AFFICHE. « nb » est la seconde source du compte (la
       page a PXY_NB). */
    pythonIfPlusGrand: { exercice: 'python-if-plus-grand', nb: 3, numero: '6.7.3' },
    /* {python-chaines} (6.1.14, demande de Turquet, octobre 2026) : les
       exercices 21 et 22 du carnet — a) exécuter un programme qui concatène
       et répète, b) compléter un programme pour qu'il affiche 10 fois le nom
       et le prénom. `nb` questions (la fiche, puis des tirées), `cases`
       notées par question (les deux trous de chaine1, celui de chaine2). */
    pythonChaines: { exercice: 'python-chaines', nb: 3, cases: 3, numero: '6.1.14' },
    /* {python-input-pas-a-pas} (6.3.1, demande de Turquet, novembre 2026) :
       le programme de la fiche « input_new » exécuté ligne par ligne, un cadre
       à compléter à côté de chaque ligne (3 cases chacun). */
    pythonInputPasAPas: { exercice: 'python-input-pas-a-pas', nb: 3, cases: 6, numero: '6.3.1' },
    pythonInputReponse: { exercice: 'python-input-reponse', nb: 3, numero: '6.3.3' },
    /* {python-input-sport} (6.3.20, demande de Turquet, novembre 2026) :
       compléter input et print, exécuter, puis le nom et le type de la variable. */
    pythonInputSport: { exercice: 'python-input-sport', numero: '6.3.2' },
    /* Les SERPENTS D'HALLOWEEN du sous-thème « Input » (demande de Turquet,
       octobre 2026) : chaque exercice du sous-thème 6.3 pose, à côté du
       dessin de sa fiche, un serpent déguisé dessiné en SVG (HW_SERPENTS),
       visible sous body.halloween seulement. `theme`/`sous` désignent le
       sous-thème lu dans THEMES : un exercice qui y entre demain doit gagner
       son serpent, et le banc le dit. */
    /* Puis les sous-thèmes 6.1 et 6.2 « variables » (octobre 2026 : « fais des
       dessins de serpent en rapport avec chaque exercice, et un autre pour
       Halloween ») : un dessin par exercice (celui de la fiche, ou
       DESSINS_VAR) et un serpent d'Halloween à côté. `dessin` : les
       sous-thèmes dont chaque exercice doit montrer un dessin. */
    serpentsHalloween: { theme: 6, sous: [1, 2, 3], dessin: [1, 2] },
    /* {python-chaine-tirets} (6.4.2, demande de Turquet, octobre 2026) :
       l'exercice 28 du carnet — ajouter « - » entre chaque caractère d'une
       chaîne avec une boucle for. Il suit {python-chaine-len} dans le
       sous-thème 6.4 « Bonus ». « nb »
       est la seconde source du compte (la page a PTT_NB). */
    pythonChaineTirets: { exercice: 'python-chaine-tirets', nb: 3, numero: '6.4.2' },
    /* {python-remplacer-lettre} (6.4.3, sous-thème « Bonus », demande de
       Turquet, octobre 2026) : l'exercice 27 du carnet — remplacer la
       première lettre d'une chaîne par "*". « nb » est la seconde source du
       compte (la page a PRL_NB). */
    pythonRemplacerLettre: { exercice: 'python-remplacer-lettre', nb: 3, numero: '6.4.3' },
    /* {python-completer} : le cours sur l'écran, puis un programme à
       COMPLÉTER — la ligne 1 donnée (note = 12), la ligne 2 à écrire — que
       l'élève EXÉCUTE avant de vérifier ; en soutien la page dit OÙ est
       l'erreur (demande de Turquet, septembre 2026). « nb » est la SECONDE
       source du nombre de questions (la page a PYX_NB). Le banc jsdom tient
       la fiche épinglée, le juge sur des lignes justes et fausses — chacune
       avec le diagnostic qu'elle doit recevoir —, les portes et le soutien ;
       le navigateur TAPE la ligne dans la vraie case, clique Exécuter puis
       Vérifier, et relit la console et le verdict RENDUS.
       LE COURS OUVRE LA SÉANCE, sur son propre écran, avec un exemple qui
       S'EXÉCUTE (demande de Turquet, septembre 2026) : « J'ai compris » ne
       s'ouvre qu'une fois l'exemple lancé, puis les quatre questions
       s'enchaînent sans lui. « exemple » est la SECONDE source de ce que cet
       exemple affiche : la page a PYX_EXEMPLE, et lire sa sortie pour la
       comparer à elle-même ne prouverait rien. */
    pythonCompleter: { exercice: 'python-completer', nb: 4, exemple: 'nous sommes en 2026' },
    /* {python-deux-lignes} : l'exercice 9 (suite et fin) du carnet — un
       programme à TROIS variables dont une est déjà affichée, et DEUX lignes
       à écrire, chacune avec LA bonne variable (demande de Turquet, septembre
       2026). « nb » est la SECONDE source du nombre de questions : le compte
       n'est pas un réglage de la page, c'est la structure de la séance — la
       fiche du carnet, puis un modèle par visage restant. « fiche » est celle
       du carnet, épinglée en première question. Le banc jsdom tient le
       tirage, le juge — dont les deux erreurs propres à l'exercice, le modèle
       recopié et la mauvaise variable —, la règle des paires, les portes et
       le soutien ; le navigateur TAPE les deux lignes, exécute, vérifie et
       relit la console et l'encre RENDUES. */
    pythonDeuxLignes: { exercice: 'python-deux-lignes', nb: 3,
                        fiche: { aff: ['note1 = 15', 'note2 = 15.5', 'prenom = "Louane"'],
                                 modele: 'print("la 1ère note vaut:", note1)',
                                 lignes: ['print("la 2ème note vaut", note2)', 'print("le prénom est", prenom)'] } },
    /* {python-placer-variables} : l'exercice 10 du carnet — le programme est
       ÉCRIT en entier, print compris, et seuls les NOMS des variables
       manquent : « compléter LOGIQUEMENT avec les noms des variables »
       (demande de Turquet, septembre 2026). « nb » est la SECONDE source du
       nombre de questions : le compte n'est pas un réglage de la page, c'est
       la structure de la séance — la fiche du carnet, puis un jeu de
       variables par question. « fiche » est celle du carnet, épinglée en
       première question, avec ses textes au caractère près (leurs espaces de
       frappe comprises, d'où les DEUX espaces que Python affiche), la phrase
       obtenue quand les variables sont bien placées, et celle que donne leur
       INTERVERSION — parfaitement valide pour Python, et c'est tout le sujet.
       Le banc jsdom tient le tirage, le juge, le diagnostic, les portes, la
       case vide et le soutien, et compare l'interpréteur à un vrai python3 ;
       le navigateur TAPE les noms dans les vraies cases, exécute, vérifie et
       relit l'encre RENDUE. */
    pythonPlacerVariables: { exercice: 'python-placer-variables', nb: 4,
                             fiche: { aff: ['note = 14', 'prenom = "Mathéo"'],
                                      ligne: 'print("la note de ", prenom, " est de ", note, "sur 20")',
                                      noms: ['prenom', 'note'],
                                      sortie: 'la note de  Mathéo  est de  14 sur 20',
                                      interversion: 'la note de  14  est de  Mathéo sur 20' } },
    /* {python-tableau-valeurs} : l'exercice 11 du carnet — a) exécuter le
       programme — prolongé par le TABLEAU DE VALEURS qu'on remplit en
       modifiant x dans ce programme et en l'exécutant (demande de Turquet,
       septembre 2026). « nb » et « cols » sont la SECONDE source du nombre de
       questions et de colonnes (la page a PTV_NB et PTV_COLS) ; « ecart » celle
       de l'écart minimal entre deux abscisses, en dixièmes — le contrôle lisait
       d'abord PTV_ECART dans la page et le comparait à lui-même : le sabotage
       qui collait les colonnes restait vert, à bon droit ; « fiche » est
       le programme de la demande, épinglé en première question, avec ce que
       CPython en affiche — un ENTIER, là où une abscisse décimale donne un
       flottant. Le banc jsdom refait le GARDE du tirage par sa propre
       arithmétique en dixièmes entiers — un affichage sur trois serait sale
       sans lui —, tient les portes des colonnes, le juge et le soutien, et
       compare l'interpréteur à un vrai python3 ; le navigateur TAPE la valeur
       de x dans la vraie case, clique Exécuter, remplit le tableau rendu et
       relit l'encre RENDUE des verdicts. */
    pythonTableauValeurs: { exercice: 'python-tableau-valeurs', nb: 3, cols: 5, ecart: 5,
                            fiche: { lignes: ['x = 2', 'fonction = 2*x+3', 'print(fonction)'],
                                     sortie: '7', calcul: '2x + 3' } },
    /* {python-changer-valeurs} : l'exercice 12 du carnet — un programme qui
       range deux CALCULS (somme = a + b, produit = a * b), qu'on exécute,
       puis dont on CHANGE les valeurs pour l'exécuter à nouveau (demande de
       Turquet, septembre 2026). L'ordre du carnet est renversé, comme au
       5.1 : l'élève PRÉDIT avant d'exécuter. « nb » est la SECONDE source du
       nombre de questions : ce n'est pas un réglage, c'est la structure de la
       séance — la fiche du carnet (valeurs DONNÉES, le a) en tête, puis les
       suivantes en valeurs À CHANGER (le b). « fiche » est celle du carnet,
       épinglée ; « sortie » ce qu'elle affiche, l'espace de « est égal à »
       comprise, que print double en séparant ses arguments — lire la page
       pour la comparer à elle-même ne prouverait rien. Le banc jsdom tient la
       fiche, le tirage, le juge, les trois portes et la phrase de prédiction
       qui SUIT les valeurs ; le navigateur TAPE les valeurs et les
       prédictions dans les vraies cases, clique Vérifier puis Exécuter, et
       relit la console et l'encre RENDUES.
       IL N'EST PAS DANS « tablesAide.sans », et c'est le seul exercice Python
       qui n'y soit pas : « produit = a * b » est un calcul de table, et le
       bouton n'est proposé que là où il SERT. */
    pythonChangerValeurs: { exercice: 'python-changer-valeurs', nb: 3,
                            fiche: { prog: ['a = 6', 'b = 5', 'somme = a + b', 'produit = a * b',
                                            'print("La somme de",a,"et",b,"est \u00e9gal \u00e0 ",somme)',
                                            'print("Le produit de",a,"et",b,"est \u00e9gal \u00e0 ",produit)'],
                                     somme: '11', produit: '30',
                                     sortie: 'La somme de 6 et 5 est \u00e9gal \u00e0  11\nLe produit de 6 et 5 est \u00e9gal \u00e0  30\n' } },
    /* {python-operations} : l'exercice 12 du carnet et sa suite — a) exécuter
       un programme qui calcule la SOMME et le PRODUIT de a et b, b) CHANGER
       les valeurs de a et de b et exécuter à nouveau, c) le compléter pour
       qu'il calcule et affiche EN PLUS la différence et le quotient, d) le
       tester en changeant les valeurs (demande de Turquet, septembre 2026).
       « nb » est la SECONDE source du nombre de questions (la page a POP_NB),
       « cases » celle du nombre de réponses par question — deux EXPRESSIONS
       et deux LIGNES d'affichage —, « fiche » et « cours » les deux
       programmes épinglés des deux images. Le banc jsdom tient le tirage (a
       multiple de b, les quatre opérations écrites au moins une fois), le
       juge — dont la SECONDE MÉTHODE, qui rejoue le calcul sous d'autres
       valeurs et qui EST le d) de la fiche —, la règle des paires sur les
       deux affichages, les portes et le soutien ; le navigateur TAPE les
       quatre lignes, change a et b dans le cours, exécute, vérifie, et relit
       la console et l'encre RENDUES. */
    pythonOperations: { exercice: 'python-operations', nb: 3, cases: 4,
                        fiche: { a: 10, b: 2, ecrire: ['difference', 'quotient'],
                                 donnees: ['somme = a + b', 'produit = a * b'],
                                 calculs: ['difference = a - b', 'quotient = a / b'],
                                 lignes: ['print("La différence de",a,"et",b,"est égal à ",difference)',
                                          'print("Le quotient de",a,"et",b,"est égal à ",quotient)'],
                                 sorties: ['La différence de 10 et 2 est égal à  8', 'Le quotient de 10 et 2 est égal à  5.0'],
                                 programme: ['a = 10', 'b = 2', 'somme = a + b', '…', 'produit = a * b', '…',
                                             'print("La somme de",a,"et",b,"est égal à ",somme)',
                                             'print("Le produit de",a,"et",b,"est égal à ",produit)', '…', '…'] },
                        cours: { a: 6, b: 5, sortie: 'La somme de 6 et 5 est égal à  11\nLe produit de 6 et 5 est égal à  30' } },
    /* {python-double-triple-carre} — Seconde 5.13, demande de Turquet
       (septembre 2026), l'exercice 13 du carnet : « Compléter le programme
       ci-dessous pour qu'il affiche le double, le triple et le carré de a.
       Tester votre programme plusieurs fois en changeant la valeur de la
       variable a. » `nb` questions par séance, `essais` valeurs AUTRES que
       celle de l'énoncé à exécuter dans le b) avant que « Question suivante »
       ne s'ouvre, `min`/`max` les bornes du tirage de a — dont le garde
           VIVANT exige les trois valeurs deux à deux distinctes. CE QU'IL
           PROTEGE EST LE DIAGNOSTIC, ET NON LE VERDICT, et c'est mesuré : à
           a = 2 le double et le carré valent tous deux 4, à a = 3 le triple et
           le carré valent 9, mais un « carre = 2 * a » y est quand même REFUSÉ
           — la seconde méthode le rejoue sous un autre a. Ce qui casse est la
           PHRASE : à a = 3, « double = a * a » se voit répondre « ton calcul
           donne le TRIPLE » alors que l'élève a écrit le carré, et un
           diagnostic qui dit autre chose que l'erreur est pire que « faux ». `fiche` est la première
       question, ÉPINGLÉE : le a = 8 du carnet, ses trois calculs, ses trois
       lignes d'affichage et les sorties que Python en donne ; `autre` est la
       valeur que la SECONDE MÉTHODE du juge rejoue — le b) de la fiche, fait
       par la page. Le banc jsdom tient le tirage et son garde, le juge cas par
       cas, la règle des paires sur les trois lignes d'affichage, les portes et
       le soutien ; le navigateur TAPE les six lignes, exécute, vérifie, change
       a dans le b) et relit la console et l'encre RENDUES. */
    pythonDoubleTripleCarre: { exercice: 'python-double-triple-carre', nb: 3, essais: 2,
                               min: 2, max: 12, casesFiche: 6, casesAutres: 4,
                               fiche: { a: 8,
                                        ecrire: ['double', 'triple', 'carre'],
                                        calculs: ['double = 2 * a', 'triple = 3 * a', 'carre = a * a'],
                                        lignes: ['print("Le double de",a,"est égal à ",double)',
                                                 'print("Le triple de",a,"est égal à ",triple)',
                                                 'print("Le carré de",a,"est égal à ",carre)'],
                                        valeurs: ['16', '24', '64'],
                                        sorties: ['Le double de 8 est égal à  16',
                                                  'Le triple de 8 est égal à  24',
                                                  'Le carré de 8 est égal à  64'],
                                        programme: ['a = 8', '…', '…', '…', '…', '…', '…'] },
                               autre: { a: 9, valeurs: ['18', '27', '81'] } },
    /* {python-input-int} — Seconde 6.3.3 (6.3.2 à l'origine), demande de Turquet (octobre 2026), la
       fiche « Exercice 4 » du carnet : a) exécuter age = int(input(…)) et
       répondre avec Entrée, b) donner le type de age, c) compléter le
       programme pour qu'il affiche "j'ai", age, "ans". `nb` questions (la
       fiche, puis trois visages : un autre entier, un nombre SANS int, un
       texte), `cases` notées par
       question (le type et la ligne), `fiche` la première question épinglée,
       la réponse que le banc y tape et ce que Python en affiche. Le banc
       jsdom tient la fiche, le tirage, le juge cas par cas (dont la ligne
       écrite à la main que la SECONDE réponse trahit), les portes a) → b) →
       c), la case vide, le soutien et CPython ; le navigateur TAPE la réponse
       dans la console, choisit le type, écrit la ligne et relit l'encre. */
    pythonInputInt: { exercice: 'python-input-int', nb: 4, cases: 2, numero: '6.3.5',
                   fiche: { ligneA: 'age = int(input("Quel est ton âge ? "))',
                            lignesB: ['print(age)', 'print(type(age))'],
                            ligneC: 'print("j\'ai", age, "ans")',
                            invite: 'Quel est ton âge ? ',
                            reponse: '15', sortieB: "15\n<class 'int'>", sortieC: "j'ai 15 ans" } },
    /* {python-input-float} — Seconde 6.3.5, demande de Turquet (octobre 2026), la
       fiche « Exercice 6 » du carnet : a) exécuter taille = float(input(…)) et
       répondre avec Entrée, b) donner le type de taille, c) compléter le
       programme pour qu'il affiche "je mesure", taille, "mètres". Le MOTEUR du
       6.3.3 (kind pii), son identité propre (questions marquées f:1). `nb`
       questions (la fiche, puis un autre décimal, un entier avec int, un
       nombre SANS rien), `cases` notées par question, `fiche` la première
       question épinglée, la réponse que le banc y tape, ce que Python en
       affiche, et un entier tapé qui devient 2.0. */
    pythonInputFloat: { exercice: 'python-input-float', nb: 4, cases: 2, numero: '6.3.7',
                   fiche: { ligneA: 'taille = float(input("Quelle est ta taille en mètres ? (ici : 1 m 65 = 1.65) "))',
                            lignesB: ['print(taille)', 'print(type(taille))'],
                            ligneC: 'print("je mesure", taille, "mètres")',
                            invite: 'Quelle est ta taille en mètres ? (ici : 1 m 65 = 1.65) ',
                            reponse: '1.65', sortieB: "1.65\n<class 'float'>", sortieC: 'je mesure 1.65 mètres',
                            entier: '2', sortieEntier: 'je mesure 2.0 mètres' } },
    /* {python-pas-a-pas} : la fiche « variable pas à pas » — « Exécuter le
       programme ci-dessous en mode pas à pas », le programme « a = 10 ; b = 2 ;
       c = b », et à chaque ligne le tableau des cases MÉMOIRE de l'ordinateur
       (demande de Turquet, septembre 2026). Sur le papier les trois tableaux
       sont DONNÉS ; ici c'est l'élève qui les produit, ligne par ligne.
       « nb » est la SECONDE source du nombre de questions (la page a PAP_NB),
       « fiche » le programme épinglé, les trois rangées de sa mémoire, son
       état final, son barème et son numéro au menu. Le banc jsdom tient la
       fiche, le tirage et ses TROIS visages, l'état de la mémoire refait par
       une SECONDE arithmétique, le juge cas par cas, la vérification PAR LIGNE
       et sa porte, la rangée à moitié remplie jamais peinte, le soutien qui ne
       révèle rien, la reprise après une pause et les branchements ; le
       navigateur mesure les deux colonnes RENDUES, le repère de la ligne
       courante, et CHOISIT puis TAPE les rangées pour de vrai.
       IL EST DANS « tablesAide.sans » : on ne multiplie rien, on lit une
       valeur et on la recopie. */
    pythonPasAPas: { exercice: 'python-pas-a-pas', nb: 3,
                     fiche: { prog: ['a = 10', 'b = 2', 'c = b'],
                              memoire: [['a', '10'], ['b', '2'], ['c', '2']],
                              fin: { a: '10', b: '2', c: '2' },
                              bareme: 22, numero: '6.2.1' } },
    /* {python-valeur-case} : le MÊME pas à pas que le 5.14, moins une question
       (demande de Turquet, septembre 2026 : « il doit exécuter le programme pas
       à pas, dans le tableau à côté le nom de la case mémoire apparaît et
       l'élève doit donner la valeur de cette case mémoire. Quand c'est fait, on
       passe à la ligne suivante. ainsi de suite. à la fin il faut vérifier que
       les cases mémoire ont les bonnes valeurs. »). La case est DONNÉE, l'élève
       n'écrit que la VALEUR, et la fin vérifie la mémoire entière.
       Il FERME le thème 5, en 5.15 — ajouté en dernier, il ne renumérote rien.
       Le MOTEUR est celui du 5.14 (PAP_FICHE, PAP_JEUX, papGen, papValeurs,
       papProg, papEtat, papAns, papNet, papCopie, papProgHTML) ; l'IDENTITÉ ne
       l'est pas. « nb » est la SECONDE source du nombre de questions (la page a
       PVM_NB), « fiche » le programme épinglé, les trois rangées de sa mémoire,
       son état final, son barème — UNE réponse par ligne, donc la moitié de
       celui du 5.14 — et son numéro au menu. Le banc jsdom tient le tirage, le
       barème, la vérification PAR LIGNE et sa porte, le bilan de la fin, la case
       vide jamais peinte, le soutien qui ne révèle rien, la rangée quittée qui
       porte la mémoire vraie, la reprise après une pause et les branchements ;
       le navigateur mesure les deux colonnes RENDUES, le nom ÉCRIT au lieu
       d'une liste, la valeur TAPÉE pour de vrai et l'encre rendue.
       IL EST DANS « tablesAide.sans » : on ne multiplie rien. */
    /* {python-boites-memoire} (6.2.24) : le programme du 6.2.1 et des boîtes ;
       « nb » est la seconde source du compte de questions (la page a PBM_NB). */
    pythonBoitesMemoire: { exercice: 'python-boites-memoire', nb: 3,
      /* le même moteur, deux exercices de plus (6.2.25 et 6.2.26) : kind, numéro, programme de la fiche, mémoire finale de la fiche */
      suite: [ { exercice: 'python-boites-calcul', kind: 'pbc', num: '6.2.25', fiche: 'a = 5 ; b = 2 ; a = a + 3 ; b = a + b', fin: 'a=8,b=10' },
               { exercice: 'python-boites-echange', kind: 'pbe', num: '6.2.26', fiche: 'a = 3 ; b = 7 ; c = a ; a = b ; b = c', fin: 'a=7,b=3,c=3' } ] },
    pythonValeurCase: { exercice: 'python-valeur-case', nb: 3,
                        fiche: { prog: ['a = 10', 'b = 2', 'c = b'],
                                 memoire: [['a', '10'], ['b', '2'], ['c', '2']],
                                 fin: { a: '10', b: '2', c: '2' },
                                 bareme: 11, numero: '6.2.2' } },
    /* {python-pas-a-pas-calcul} : la marche suivante — certaines lignes
       recopient (comme au 5.15), et au moins une CALCULE (addition ou
       soustraction) à partir de ce que d'autres cases contiennent. Il ne
       ferme PLUS le thème 5 — {python-pas-a-pas-chaine} (5.17) puis
       {python-echange-variables} (5.18) l'ont repris ; le bord « il ferme le
       thème 5, en 5.15 » de {python-valeur-case} avait déjà été RETOURNÉ
       dans le journal, comme la convention établie à chaque ajout dans ce
       thème.
       CETTE DÉCLARATION EST RÉDUITE, et volontairement — ni « nb » ni
       « bareme » n'y sont : ces deux champs ne servent qu'aux fonctions
       jsdom dédiées de {python-pas-a-pas} et {python-valeur-case}
       (`pythonPasAPas`, `pythonValeurCase` dans verifier.js), qui rejouent
       le tirage par une SECONDE arithmétique indépendante — un champ que
       personne ne lit est une liste morte qu'on croit vivante, pire qu'aucune
       liste. Cette seconde méthode pour la ligne de CALCUL est un chantier à
       part (demande de Turquet : « c'est un autre sujet »), remis à plus
       tard : AUCUNE fonction jsdom dédiée ne lit ce bloc aujourd'hui, et le
       dire vaut mieux que de le taire — voir « lacunes ». Seuls « exercice »
       et « fiche.prog »/« fiche.memoire » sont lus, par le banc NAVIGATEUR
       (« 6 tricies sedecies ») : il ouvre la fiche ÉPINGLÉE pour de vrai,
       tape les trois valeurs au clavier — dont le calcul 12 = 10 + 2 —, et
       relit le message qui NOMME un calcul plutôt qu'une recopie sur une
       réponse fausse, puis le bilan de fin qui porte la valeur VRAIE (12)
       même quand l'élève s'est trompé. */
    pythonPasAPasCalcul: { exercice: 'python-pas-a-pas-calcul',
                           fiche: { prog: ['a = 10', 'b = 2', 'c = a+b'],
                                    memoire: [['a', '10'], ['b', '2'], ['c', '12']] } },
    /* {python-pas-a-pas-chaine} : la marche encore suivante — le 4e PDF fourni
       par Turquet, septembre 2026 (« a = 10 ; b = 2 ; c = a+b ; d = c+a »).
       Une case déjà CALCULÉE (c) nourrit à son tour un calcul (d) : la
       nouveauté n'est plus la NATURE d'une ligne (déjà les trois du 5.16),
       mais la PROVENANCE de la valeur lue — une case citée peut être elle-même
       le résultat d'un calcul, pas seulement un littéral ou une recopie.
       Contrairement au 5.16, il a une fonction jsdom dédiée
       (`pythonPasAPasChaine` dans verifier.js) : elle ne reconstruit PAS
       l'arithmétique par une seconde méthode indépendante (le chantier resté
       ouvert par le 5.16), mais tient les invariants du tirage — aucune
       valeur négative, chaque littéral distinct, les lignes 3 et 4 classées
       « calcul » par ppcNature (réutilisée sans y toucher), et la ligne 4
       qui cite bien le NOM de la case posée par la ligne 3 — sur 300 séances,
       plus la copie juste ligne par ligne, la porte, le bilan, la case vide,
       le soutien, la rangée quittée, la reprise et les branchements sur la
       fiche ÉPINGLÉE, à valeurs connues. « nb » est la SECONDE source du
       nombre de questions (la page a PPD_NB), « fiche » le programme épinglé,
       les quatre rangées de sa mémoire, son barème — UNE réponse par ligne,
       quatre lignes — et son numéro au menu. */
    pythonPasAPasChaine: { exercice: 'python-pas-a-pas-chaine', nb: 3,
                          /* a = 8 (et non plus 10, d valait alors 22) : aucune case
                             du sous-thème 6.2 ne passe 20 (octobre 2026) */
                          fiche: { prog: ['a = 8', 'b = 2', 'c = a+b', 'd = c+a'],
                                   memoire: [['a', '8'], ['b', '2'], ['c', '10'], ['d', '18']],
                                   fin: { a: '8', b: '2', c: '10', d: '18' },
                                   bareme: 12, numero: '6.2.4' } },
    /* {python-echange-variables} : la fiche du PDF « variable pas à pas 5 »,
       calquée sur {python-valeur-case} — a = 10, b = 2, c = a, a = b, b = c,
       l'échange classique de deux variables par une case tierce. Comme
       {python-pas-a-pas-calcul}, CETTE DÉCLARATION EST RÉDUITE : ni « nb » ni
       « bareme », qui ne serviraient qu'à une fonction jsdom dédiée rejouant
       le tirage par une SECONDE méthode indépendante — un champ que personne
       ne lit est une liste morte qu'on croit vivante. Cette seconde méthode
       n'existe pas ici pour une raison DIFFÉRENTE de celle du 5.16 : les
       cinq lignes elles-mêmes (littéraux et recopies) sont déjà la marche du
       5.15, dont le double jsdom existe ; ce qui est NEUF ici — la question
       OUVERTE finale — n'est PAS un verdict arithmétique qu'une seconde
       méthode pourrait rejouer (voir docs/journal/08-verdicts-et-juges.md,
       « un verdict arithmétique ne se confie pas à un modèle ») : c'est une
       idée en langage naturel, et le modèle EST le bon juge. Seuls
       « exercice » et « fiche.prog »/« fiche.memoire » sont lus, par le banc
       NAVIGATEUR (« 6 tricies duodevicies ») : il ouvre la fiche ÉPINGLÉE,
       tape les cinq valeurs au clavier, PUIS stubbe l'appel réseau de la
       question ouverte — une fois avec un verdict correct, une fois avec un
       verdict faux — pour éprouver la couleur du verdict, le score et la
       porte vers « Question suivante », sans jamais approcher le vrai
       modèle. Une collision de numéro avec {python-pas-a-pas-chaine} (fusion
       de main, septembre 2026) a fait passer cet exercice de 5.17 à 5.18. */
    pythonEchangeVariables: { exercice: 'python-echange-variables',
                              fiche: { prog: ['a = 10', 'b = 2', 'c = a', 'a = b', 'b = c'],
                                       memoire: [['a', '10'], ['b', '2'], ['c', '10'], ['a', '2'], ['b', '10']] } },
    /* {python-pas-a-pas-multiplication} : REFONDU (septembre 2026, correction
       de Turquet) pour correspondre au PDF « variable_pas_a_pas_7 » au mot
       près, y compris ce que sa première version évitait : « Deviner la
       valeur de la variable l à la fin de l'exécution », PUIS exécuter le
       programme pas à pas COMME LA VERSION N°1 pour vérifier, et si la
       prédiction ne correspond pas, recommencer avec d'autres k et l mais
       le MÊME programme. Le programme du PDF est gardé au caractère près :
       k = 10, l = 2, m = l*2 (case en premier, comme ppcNature l'exige déjà),
       l = m-k — cette dernière ligne RÉÉCRIT l, et m-k = 4-10 = -6 est
       négatif : le piège même qui rend la prédiction non triviale. La
       version précédente évitait la réaffectation ET le signe négatif ; ni
       l'un ni l'autre n'était un impératif technique — {python-echange-
       variables} (5.18) réaffecte déjà des cases dans ce thème, et papNet ne
       normalisait le signe moins que parce qu'aucun exercice n'en avait
       jamais eu besoin.
       Il FERME le thème 5, en 5.19 : une collision de numéro sur 5.18 avec
       {python-echange-variables}, qui a réclamé ce numéro EN PREMIER (fusionné
       plus tôt dans `main`, pendant que cette branche était en cours), a fait
       passer cet exercice de 5.18 à 5.19 — la même règle qui avait déjà
       décalé {python-pas-a-pas-chaine} vers 5.17. Le bord « il ferme le
       thème 5 » de {python-echange-variables} est retourné à son tour, comme
       celui de {python-pas-a-pas-calcul} avant lui.
       CETTE DÉCLARATION EST RÉDUITE, comme celle de {python-pas-a-pas-calcul}
       — même raison : ni « nb » ni « bareme » n'y sont, ces deux champs ne
       servant qu'à une fonction jsdom dédiée qui rejouerait le tirage par une
       SECONDE arithmétique indépendante, un chantier remis à plus tard (voir
       « lacunes »). Seuls « exercice » et « fiche.prog »/« fiche.memoire »
       sont lus, par le banc NAVIGATEUR (« 6 tricies undevicies » — le numéral
       « 6 tricies duodevicies » a été pris sur `main` par
       {python-echange-variables} pendant que cette branche était en cours,
       la même collision que CLAUDE.md documente pour la famille des « 6 … » :
       le premier arrivé garde, le second prend le suivant) : il devine
       d'abord une prédiction FAUSSE pour la case l, vérifie qu'elle se peint
       en rouge avec la vraie valeur (-6) révélée en vert, tape les quatre
       valeurs au clavier — dont la multiplication 4 = 2*2 et la
       réaffectation -6 = 4-10 —, relit le message qui NOMME un calcul sur
       une réponse fausse et le bilan qui porte la valeur VRAIE même quand
       l'élève s'est trompé, clique « Recommencer avec d'autres valeurs »,
       PUIS rejoue une prédiction JUSTE sur le nouveau tirage et vérifie
       qu'elle mène à « Question suivante » plutôt qu'à un nouveau
       recommencement.
       LE BOUTON DES TABLES N'EST PAS DANS « tablesAide.sans » CETTE FOIS,
       contrairement au 5.14/5.15/5.16/5.17 : cet exercice MULTIPLIE pour de
       vrai (le double d'une case), et le bouton des tables sert — c'est le
       bord OPPOSÉ de « le bouton des tables n'est proposé que là où il
       sert ». */
    pythonPasAPasMultiplication: { exercice: 'python-pas-a-pas-multiplication',
                                   /* l = 7 (et non plus 2, la dernière ligne donnait -6) :
                                      aucune case du sous-thème 6.2 ne sort de [0 ; 20] (octobre 2026) */
                                   fiche: { prog: ['k = 10', 'l = 7', 'm = l*2', 'l = m-k'],
                                            memoire: [['k', '10'], ['l', '7'], ['m', '14'], ['l', '4']] } },
    /* {python-echange-par-lettres} (5.20, demande de Turquet, septembre 2026,
       sur un PDF transcrit : « Compléter le programme uniquement avec les
       lettres k, l ou m pour que la valeur de k=10 et l=2 soient échangées »
       — k = 10, l = 2, m = ....., ..... = ....., ..... = ...... ). Il suit
       {python-pas-a-pas-multiplication} et ferme le thème 5 — ajouté en
       dernier, il ne renumérote rien. CE N'EST PAS {python-echange-variables}
       (5.18) redit : là-bas l'élève ÉCRIT la valeur d'une case déjà nommée,
       ligne par ligne (le moteur du pas à pas) ; ici il CHOISIT la LETTRE
       elle-même parmi un petit alphabet imposé (k, l, m), dans l'esprit du
       5.14 (une liste, jamais une saisie libre), et jugé par SIMULATION du
       programme entier plutôt que ligne par ligne : il existe deux façons
       justes de permuter (via m = k, ou via m = l), et un juge ligne par
       ligne aurait dû choisir laquelle il attend. « fiche » est la question
       ÉPINGLÉE, au caractère près du PDF ; « solutions » les DEUX programmes
       acceptés (chacun un tableau des 5 lettres choisies, dans l'ordre des
       cases) ; « fauxClassique » l'erreur visée par l'énoncé — échanger SANS
       intermédiaire, qui écrase la première valeur. Le banc jsdom tient le
       tirage (d'autres lettres et d'autres valeurs, jamais k/l/m hors de la
       fiche), le juge par une SECONDE simulation indépendante de pyRun (un
       dictionnaire tenu à la main), la case vide jamais peinte, le soutien
       qui corrige jusqu'à réussite sans rien révéler, l'entraînement qui
       verrouille et montre un programme qui convient en vert, la reprise
       après une pause et les branchements ; le NAVIGATEUR (« 6 tricies
       vicies ») mesure les cases à choix RENDUES côte à côte avec les deux
       lignes écrites, un VRAI choix dans chaque liste, l'encre RENDUE du
       cadre entier (une seule pts-case pour tout le programme, jamais case
       par case), et le trajet complet d'un élève qui échoue une fois avant
       de réussir. */
    /* {python-phrases-memoire} (6.2.8, demande de Turquet, octobre 2026) : la
       fiche « variable pas à pas », sa moitié PHRASES. La SECONDE source de
       la séance (la page a PPH_NB) et de la fiche : le programme du papier,
       la mémoire qu'il laisse, et ses quatre cases (un blanc par ligne qui
       range un nombre, deux pour la copie). */
    /* {python-chaine-len} (6.4.1, sous-thème « Bonus », demande de Turquet,
       octobre 2026) : la SECONDE source de la séance (la page a PCL_NB) et
       de la fiche du carnet — la chaîne, ce que la console affiche, et les
       réponses du b) et du c). */
    pythonChaineLen: { exercice: 'python-chaine-len', nb: 3, numero: '6.4.1',
      fiche: { chaine: 'abcdefghijklmnopq', sortie: '17\na\nb\nq', b: 'nombre', c: ['c1', 'c2', 'dernier'] } },
    /* {python-for-range} (6.6.1, sous-thème « Boucle for in range », demande
       de Turquet, octobre 2026) : la SECONDE source de la séance (la page a
       PFR_NB) et de la fiche — la définition mot pour mot, ce que la console
       affiche, et les deux bornes. Puis la séance est passée à QUATRE
       questions : les deux premières dans l'ordre de la fiche, les deux
       dernières inversées (compléter les cases AVANT d'exécuter) —
       `inversees`. */
    /* {python-for-pas-a-pas} (6.6.1, devant {python-for-range}, demande de
       Turquet, novembre 2026) : la SECONDE source de la séance (la page a
       PFP_NB) et de la fiche — la première question (nombre, valeur=,
       range(4)), ce que la console affiche tour après tour, et les bornes. */
    pythonForPasAPas: { exercice: 'python-for-pas-a-pas', nb: 2, numero: '6.6.1',
      fiche: { variable: 'nombre', texte: 'la variable nombre vaut :', n: 4, sortie: ['la variable nombre vaut : 0', 'la variable nombre vaut : 1', 'la variable nombre vaut : 2', 'la variable nombre vaut : 3'], de: '0', a: '3' } },
    pythonForRange: { exercice: 'python-for-range', nb: 4, inversees: [false, false, true, true], numero: '6.6.2',
      fiche: { definition: '⚠ Définition d’une boucle for … in range (…) for nombre in range ( 5 ): se traduit par Pour nombre allant jusqu’à ( 5 ).',
               sortie: 'valeur= 0\nvaleur= 1\nvaleur= 2\nvaleur= 3\nvaleur= 4', de: '0', a: '4' } },
    pythonPhrasesMemoire: { exercice: 'python-phrases-memoire', nb: 3,
      fiche: { prog: ['a = 10', 'b = 2', 'c = b'], memoire: [['a', '10'], ['b', '2'], ['c', '2']], cases: 4 } },
    echangerParLettres: { exercice: 'python-echange-par-lettres', nb: 3,
                          fiche: { v1: 'k', v2: 'l', t: 'm', a: 10, b: 2, numero: '6.2.7' },
                          solutions: [['k', 'k', 'l', 'l', 'm'], ['l', 'l', 'k', 'k', 'm']],
                          fauxClassique: ['k', 'k', 'l', 'l', 'k'] },
    /* LA TOLÉRANCE DES TEXTES AFFICHÉS — décision de Turquet (septembre
       2026) : « pour les algorithmes qui affichent un texte, accepter les
       textes qui sont presque bons : des espaces en trop ou en moins ne sont
       pas pénalisés, un ou deux caractères faux ou en trop ne sont pas
       pénalisés. » Elle vit à un seul endroit dans la page (pyTexteProche) et
       sert {python-print}, {python-completer} et {python-deux-lignes} — dont le
       juge passe par pyxAffiche ; {python-afficher-variable} reste dehors, sa
       sortie étant une VALEUR. « plusCourt » est la SECONDE source du plus
       court texte que ces exercices font afficher — « age : 16 », six
       caractères une fois les espaces retirées : en dessous, deux fautes ne
       seraient plus une faute de frappe mais un autre texte, et le banc MESURE
       les trois tirages plutôt que de le supposer.
       Puis (octobre 2026) la tolérance est allée PARTOUT, même sur les textes
       que l'exercice impose : les quatre juges qui la contournaient encore
       (6.3.3/6.3.5, 6.5.3, les guillemets typographiques du 6.3.9/6.5.3/6.4.2,
       l'apostrophe du 6.3.1) sont tenus par pythonFautesOrthographe. */
    toleranceTexte: { plusCourt: 6 },
    /* la seconde famille de devoirs : voir la Première */
    fiches: { titre: 'Fiches de travail en classe', badge: 'Fiche', note: 'Note de la fiche',
              ordre: true, sur20: true, compacte: true },
    /* La TROISIÈME famille, propre à la Seconde (demande de Turquet, octobre
       2026) : les fiches SNT, sous valeurs.snt — gérées comme les fiches. */
    snt: { titre: 'SNT \u2014 Sciences Num\u00E9riques et Technologie', badge: 'Fiche SNT', note: 'Note de la fiche' },

  /* L'ORDRE DES EXERCICES D'UN DEVOIR SE RÈGLE dans l'éditeur de ce niveau
     (ruban ▲▼) : la relecture du formulaire PRÉSERVE l'ordre rangé au lieu de
     le rabattre sur celui du menu, et l'écran de l'élève le suit — sans
     verrouiller quoi que ce soit, un devoir reste tout ouvert. Le niveau qui
     ne le déclare pas doit faire l'inverse : aucun ruban sur un devoir, et
     l'ordre du menu. Deux sources : lire la page et la comparer à elle-même ne
     prouverait rien. */
    ordreDevoirs: true,

    lacunes: [
      "une note que la base REFUSE à la fin d'un exercice (session remplacée par un autre compte du navigateur, jeton expiré, élève dé-relié) n'est ni gardée ni réessayée : un message de 2,6 secondes, puis l'écran de fin. La Première la garde sur l'appareil et la renvoie (envoiRate, envoyerNotesEnAttente — banc navigateur « 6 quindecies bis ») ; ce niveau ne l'a pas encore",
      "la fenêtre « Question à l'IA » est portée dans sa version réduite : pas d'illustrations, pas de courbes SVG, pas de corrigés types — ils sont indexés sur des exercices que la Seconde n'a pas. La réponse du modèle est rendue en texte simple, comme le conseil.",
      "{python-pas-a-pas-calcul} (5.16) n'a pas de fonction jsdom dédiée (contrairement à {python-pas-a-pas} et {python-valeur-case}) : elle rejouerait la ligne de CALCUL par une SECONDE arithmétique indépendante, un chantier remis à plus tard (« c'est un autre sujet »). Le banc navigateur (« 6 tricies sedecies ») couvre l'exercice en exécution réelle sur la fiche ÉPINGLÉE, à valeurs connues (10, 2, 12) ; les contrôles universels des deux bancs (section 9 / 9 bis) couvrent le reste sans rien déclarer.",
      "{python-echange-variables} (5.18, 5.17 à l'origine — une collision de numéro avec {python-pas-a-pas-chaine} résolue à la fusion de main, septembre 2026) n'a pas de fonction jsdom dédiée non plus, pour une raison différente du 5.16 : sa question OUVERTE finale (l'explication de l'échange) n'est PAS un verdict arithmétique qu'une seconde méthode locale pourrait rejouer, c'est une idée en langage naturel jugée par le modèle (docs/journal/08-verdicts-et-juges.md). Le banc navigateur (« 6 tricies duodevicies ») couvre l'exercice en exécution réelle sur la fiche ÉPINGLÉE (10, 2), PUIS stubbe l'appel réseau de la question ouverte pour éprouver le verdict correct et le verdict faux, sans jamais approcher le vrai modèle ; les contrôles universels des deux bancs couvrent le reste sans rien déclarer.",
      "{python-pas-a-pas-multiplication} (5.19, 5.18 à l'origine — une SECONDE collision sur ce même numéro, cette fois avec {python-echange-variables}, résolue à la fusion de main, septembre 2026) n'a pas de fonction jsdom dédiée, pour la même raison que le 5.16 : la ligne de MULTIPLICATION et la RÉAFFECTATION finale se rejoueraient par une seconde arithmétique indépendante, le même chantier remis à plus tard. Le banc navigateur (« 6 tricies undevicies », le numéral « 6 tricies duodevicies » ayant été pris entre-temps sur `main` par {python-echange-variables}) couvre l'exercice en exécution réelle sur la fiche ÉPINGLÉE (10, 7, 14, 4) : une prédiction FAUSSE, révélée en rouge avec la vraie valeur en vert, suivie du pas à pas complet et d'un « Recommencer avec d'autres valeurs », PUIS une prédiction JUSTE sur le nouveau tirage menant à « Question suivante » ; les contrôles universels des deux bancs (section 9 / 9 bis) couvrent le reste sans rien déclarer.",
    ],
  },

  /* ------------------------------------------------------------------ */
  'terminale.html': {
    /* les cartes colorées de l'accueil, sans cadre au marqueur (Turquet,
       décembre 2026) — banc navigateur, « 5 bis » */
    cartesColorees: 7,
    /* LES REMARQUES DE JUGE (#remarque-se-tait, décembre 2026) : ce niveau en
       pose sous ses cases et ses feuilles (loi binomiale, logarithme rédigé…) ;
       le contrôle de la section 9 doit donc en mesurer au moins une. */
    remarquesJuge: true,
    /* LES PARENTHÈSES À LA HAUTEUR DE LEURS CASES (Turquet, novembre 2026 :
       « appliquer cette consigne pour tous les nouveaux exercices du site »).
       Ces exercices existaient avant la règle et gardent la parenthèse du
       texte : ils sont NOMMÉS, pas dispensés en silence — un exercice ajouté
       demain est mesuré sans rien déclarer, et un exercice d'ici corrigé fait
       rougir sa déclaration, pour qu'on l'en retire (banc navigateur, section 9). */
    /* LES « = » ALIGNÉS ET LA RÉCURRENCE EN GRILLE (Turquet, décembre 2026,
       au 10.1) : les exercices écrits avant la règle, relevés par deux visites
       du banc navigateur (énoncés tirés : l'union des deux). Un exercice ajouté
       demain est mesuré sans rien déclarer. */
    egalitesAlignees: { anterieurs: ['tvi-alpha-signe','derivee-exp','derivee-exp-3','equation-tangente','tangente-exp','etude-convexite','etude-algo-convexite','etude-exponentielle','etude-fonction-bac','suite-variation-difference','arbre-probabilites-fiche','proba-suite','probabilites-variable-aleatoire-bac','ln-etude-fonction','ln-etude-carre','ln-etude-produit','ln-etude-fonction-carre-redigee','ln-etude-quotient-redigee','ln-etude-carre-redigee','ln-bac-ln-x-sur-x','ln-equation-produit','vacances-exp-suite','vacances-vaccin','vacances-ln-produit'] },
    recurrenceGrille: { anterieurs: ['recurrence-encadrement','recurrence-complete','recurrence-redaction','recurrence-formule','recurrence-fractions','suite-synthese-variations','suite-croissante-non-majoree','suite-somme-majoree','recurrence-limite','proba-suite'] },
    /* TOUTE CASE D'UN EXERCICE OUVRE LE CLAVIER DE LA PAGE (Turquet, décembre
       2026 ; tests/clavier-cases.js) — sauf celles-ci, où l'élève écrit des
       mots ou du code. « champ » est un sélecteur ; une case de nombre, de
       signe, de rang ou de calcul ne se déclare jamais : elle nomme ses
       touches (data-pave-plus) ou porte inputmode="numeric". */
    clavierAppareil: [
      { champ: '.lbi-mot', nature: 'mots', quoi: 'la phrase à trous qui justifie la loi binomiale' },
      { champ: '.lbi-phrase', nature: 'mots', quoi: 'l’interprétation rédigée, l’événement contraire en phrase' },
      { champ: '.lbt-let', nature: 'mots', quoi: 'les lettres des événements' },
    ],
    parenthesesCases: { anterieurs: ['equation-droite-h-v','tvi-alpha-signe','derivee-exp','derivee-exp-3','derivee-exp-quotient',
      'equation-tangente','tangente-exp','etude-convexite','etude-algo-convexite','etude-exponentielle','etude-fonction-bac',
      'suite-auxiliaire-2','recurrence-encadrement','suite-variation-difference','recurrence-formule','suite-algo-approx',
      'recurrence-limite','proba-suite','variable-aleatoire','probabilites-variable-aleatoire-bac','espace-coordonnees',
      'espace-milieu-longueurs','espace-droites-secantes','espace-cube','espace-cube-droites','espace-bac-cube','ln-etude-carre',
      'suite-tcm-limite','equadiff-verifier-solution'] },
    /* Le 7.1.3 (équation paramétrique d'une droite) : le coefficient de t
       (edp-s0u…) et le −xA qui change de membre (edp-0-f0b…) s'écrivent AVEC
       leur signe — « +3 ». Sur téléphone et tablette, le pavé ancré n'a que
       « − » : ces cases, et elles seules, lui demandent « + » en plus
       (data-pave-plus). Signalé par Turquet, novembre 2026. */
    clavierSigne: { exercice: 'espace-droite-parametrique', touche: '+', cases: '^(edp-s\\du|edp-\\d-f\\db)$',
                    kind: 'edp', tirage: 'edpGenSession', rendu: 'renderEDP' },
    /* LES TIRAGES PAR FAMILLES (octobre 2026). Un démarreur qui écrit
       « test.questions = ….map(…) » sans distincte() ne regarde pas les
       questions déjà tirées : il n'est sûr que si CHAQUE place du plan est
       une famille différente — deux familles ne font jamais la même
       question. Le contrôle des séances rougit tout autre « .map( » ; ceux-ci
       sont déclarés, chacun avec la raison qui le rend sûr. */
    tiragesParFamilles: {
      startLR:  'invD, invG, expP, expM, puis cube OU carré : cinq familles différentes',
      startTVG: 'droite, une parabole, par0, cub3, cub2 : cinq familles différentes',
      startLG:  'cinq familles prises SANS REMISE parmi six',
      startLG2: 'cinq familles prises SANS REMISE parmi six',
      startLG3: 'cinq familles prises SANS REMISE parmi six',
      startSU:  'six couples (nature, niveau) tous différents'
    },

    /* Une fonction déclarée DEUX fois au niveau global : la seconde écrase la
       première en silence (octobre 2026, ctxPyn écrit ctxPyi a remplacé le
       contexte de {python-input} sans une erreur). Ceux qui préexistaient au
       contrôle sont une dette nommée — la liste ne grandit jamais. */
    fonctionsEnDouble: ['fmtNote'],

    /* UN « = » NE SE SÉPARE JAMAIS DE CE QU'IL ANNONCE (demande de Turquet,
       septembre 2026 : « fais la même chose en terminale »). Ce niveau n'a NI
       la fabrique NI la classe des deux autres — il écrit ses égalités avec
       six classes différentes (eq, sa2-eq, tg-eq, su-eq, rf-eq…) et parfois en
       texte nu au milieu d'une phrase, et il a déjà son propre idiome pour
       les tenir ensemble (« .dhv-eqgrp{white-space:nowrap} »). Il ne déclare
       donc pas de fabrique : le contrôle jsdom s'y affiche « non applicable »,
       et c'est le banc NAVIGATEUR qui tient la règle — sa mesure ne connaît
       aucune fabrique, elle part de chaque case et lit ce qui la précède.
       Les exercices déclarés sont ceux que la SONDE a vus céder. */
    teteCollee: { minimum: 8,
                  exercices: ['etude-fonction', 'tvi-alpha-signe', 'recurrence-fractions',
                              'tvi', 'suite-auxiliaire', 'recurrence-complete'],
                  largeurs: [[820, 1180], [600, 900], [390, 844]] },

    /* UNE CASE VIDE QUI ROUGIT — six exercices de ce niveau le font encore, et
       ce n'est PAS un oubli qu'on peut corriger d'office. La Terminale a une
       convention à elle, écrite dans checkDexp() : elle ne remplace jamais les
       réponses de l'élève ; les cases fausses gardent ce qu'il a écrit et la
       bonne démarche s'affiche en dessous. Y appliquer la règle de la Seconde
       — la réponse en bleu dans la case vide — changerait cette convention, et
       surtout le CALCUL DE LA NOTE : une case vide qui cesse d'être comptée
       fait passer « 3 justes sur 5 » à « 3 sur 3 ». C'est une décision de
       Turquet, pas une correction technique.
       Les six sont donc NOMMÉS ici et s'affichent à chaque exécution : un
       manque tu finit par se croire normal. */
    /* Le professeur pose une note sur un exercice d'un devoir : le banc
       principal éprouve le calcul, celui-ci éprouve le GESTE — taper la note,
       la voir tenir, et le total du devoir la suivre. */
    /* « devoirEntier » : ce niveau sait aussi poser la note du DEVOIR ENTIER,
       sans passer par les notes de chaque exercice (demande de Turquet,
       septembre 2026). Le banc navigateur tape alors dans les DEUX champs. */
    notesDevoir: { exercice: 'derivee-exp', tableParametres: 'parametres', tableResultats: 'resultats',
                   devoirEntier: true },
    /* LE MOT « BONUS » EST ÉCRIT, ET IL SE VOIT (demande de Turquet, septembre
       2026 : « je veux que l'on écrive bonus pour les exercices qui sont en
       bonus quand on annonce le dm avec la liste de tous les exercices et
       quand on fait cet exercice aussi »). Le banc jsdom lit le DOM ; celui-ci
       mesure le badge RENDU — un CSS perdu le rendrait invisible sans qu'une
       erreur ne se lève — et fait le trajet entier, l'énoncé du circuit papier
       compris, dont le titre ne s'écrit qu'APRÈS le tirage.
       « bonus » et « normal » sont deux exercices du niveau : le premier est
       coché bonus dans le devoir du banc, le second sert le bord OPPOSÉ. */
    bonusEcrit: { table: 'parametres', bonus: 'tangente-exp',
                  normal: 'equation-tangente', mot: 'Bonus' },
    /* Le DM sur papier se TÉLÉCHARGE en PDF, sans aucune aide (demande de
       Turquet, octobre 2026). « aide » est un texte que l'écran de l'exercice
       montre et que le papier doit taire : le « Rappel » de la formule de la
       tangente, écrit au milieu de l'énoncé du 4.2.2. */
    /* le témoin du banc jsdom (tests/verifier.js, « le devoir sur papier ») :
       ecranNiveau — le 1.2 et son écran de niveau, propres à ce niveau */
    devoirPapier: { exercice: 'tangente-exp', questions: 3, texte: 'Démontre que', aide: 'Rappel', ecranNiveau: true },
    /* La copie d'un DM sur papier, déposée et relue par l'IA, ses erreurs
       marquées en rouge (décembre 2026) : la Terminale seule. */
    copiePapier: { exercice: 'tangente-exp', question: 'Démontre que' },
    /* LE DEVOIR ENTIER SUR PAPIER (Turquet, décembre 2026) : deux exercices
       qui s'énoncent, et un troisième qui ne tire qu'après un choix (le 6.1.5) */
    devoirEntierPapier: { exercices: ['tangente-exp', 'suite-limite-puissance', 'arbre-probabilites-bac-types'],
                          papier: ['tangente-exp', 'suite-limite-puissance'], horsPapier: 'arbre-probabilites-bac-types',
                          question: 'Démontre que', aide: 'Rappel' },
    dmPdf: { exercice: 'tangente-exp', aide: 'Rappel', question: 'Démontre que',
             onglet: true,      /* le PDF s'ouvre dans un seul onglet (Turquet, novembre 2026) */
             /* et le GUIDAGE de la résolution (Turquet, octobre 2026, devant le
                PDF du 5.6.1 : « il y a encore l'aide à la résolution, je ne veux
                que les énoncés ») : la chaîne « lim Uₙ = … car … » et sa piste */
             guide: [{ exercice: 'suite-limite-puissance', question: 'Détermine sa limite', absents: ['car', 'lim'] },
                     /* et le 7.1.1 (Turquet, novembre 2026, DM n°10) : ses groupes
                        écrits inline-flex dans une rangée flex sont blockifiés,
                        et le papier gardait les restes de la chaîne (« = »,
                        « ; », la colonne « B − A ») — pas « et » : la question
                        elle-même dit « les points A et B » */
                     { exercice: 'espace-coordonnees', question: 'La longueur', absents: ['=', ';', '−'] },
                     /* et le DM n°15 (Turquet, décembre 2026) : deux exercices d'un
                        seul écran, une feuille de rédaction après chaque question,
                        directement dans le formulaire — la photo retirait le
                        formulaire ENTIER, et gardait les consignes de l'écran.
                        Chaque question, chaque donnée doit y être. */
                     { exercice: 'ln-bac-ln-x-sur-x', question: 'Exercice de bac',
                       questions: ['Partie A', 'Détermine graphiquement', 'On admet que', 'Partie B', 'Dans toute la suite',
                                   'Conjecture la limite', 'Étudie les variations', 'unique solution', 'est une primitive', 'Étudie la convexité'],
                       absents: ['📱', 'Entrée', 'bouton', 'Construis ton tableau', 'Rédige ton calcul'] },
                     { exercice: 'loi-binomiale-devoir-redaction', question: 'Représenter les données',
                       questions: ['Partie A', 'l’événement', 'Partie B', 'On note X', 'Justifier que X suit une loi binomiale',
                                   'Partie C', 'Exprimer en fonction de n', 'def seuil', 'Déterminer à l’aide d’une inéquation'],
                       absents: ['📱', 'Entrée', 'bouton', '➕', 'Indice'] },
                     /* et le DM n°16 (décembre 2026) : les questions numérotées
                        « 1) », « 2) a. » et les données sans numéro partaient */
                     { exercice: 'vacances-suite', question: '1) a. Calculer',
                       questions: ['2) a. Démontrer par récurrence', '3) a. On pose', '4) a. Pour tout', 'c. On pose'], absents: ['Indice', 'Hérédité'] },
                     { exercice: 'vacances-vaccin', question: '1) Représenter la situation',
                       questions: ['de la population est vaccinée', 'On choisit une personne au hasard', '3) La personne choisie', 'On admet qu’une personne',
                                   '1) Déterminer la loi', '5) À l’aide de la calculatrice'], absents: ['Indice', 'nombre décimal'] }] },
    /* La Terminale a la touche « / » de plus : ses tangentes acceptent p/q. */
    /* Le témoin du GARDE DE LA SAISIE : en soutien, une case ne se colore pas
       tant que l'élève y écrit (décision de Turquet, août 2026). Il faut une
       case qui soit un vrai « input » ET que la correction en direct JUGE à
       chaque frappe — c'est là que le défaut vivait. Le banc exige d'ailleurs
       qu'un verdict soit calculé (la couleur retenue), sans quoi il resterait
       vert sur une case que personne ne juge, en parlant d'autre chose. */
    gardeSaisie: { exercice: 'equation-tangente', champ: '#tg-fa', valeur: '9' },
    /* Le témoin de la BULLE LEVÉE PAR LA VÉRIFICATION. Ce niveau n'avait AUCUN
       contrôle de la bulle au banc navigateur — le profil ne la déclarait pas,
       et la section s'affichait « non applicable » : c'est dans cet angle mort
       qu'a vécu le signalement de Turquet (septembre 2026, « pourquoi dans
       l'exercice 3.2 n'y a-t-il pas de bulle quand la case donnant la limite
       est fausse ? »). Le 3.2 est l'exercice du signalement, et il est le bon
       témoin pour une autre raison : ses cases de limite sont des champs
       MATHÉMATIQUES, la famille que la Seconde ne pose pas — une question y
       porte jusqu'à douze cases sur quatre cas, et c'est ce qui rendait la
       bulle unique si rare à côté de la limite qu'on regarde.
       « faux » ne fausse QUE les limites : la première case rouge est alors la
       case de la limite, exactement le cas signalé. Il rend le nombre de cases
       faussées, sans quoi un renommage de champ laisserait le banc vert devant
       un écran que personne n'a rempli. */
    bulleVerification: {
      exercice: 'limites-graphiques',
      valider: '#lgActions button.btn-primary',
      cases: '#lgSubs math-field.lim-mf',
      faux: "(function(){ var c=test.questions[test.idx], n=0;"
          + " c.subs.forEach(function(s,i){"
          + "   var li=document.getElementById('lg-lim'+i), ty=document.getElementById('lg-typ'+i),"
          + "       eq=document.getElementById('lg-eq'+i);"
          + "   if(li){ li.setValue(String(s.lim)==='0'?'7':'0');"
          + "     li.dispatchEvent(new Event('input',{bubbles:true})); n++; }"
          + "   if(ty){ ty.value=s.typ; ty.dispatchEvent(new Event('change',{bubbles:true})); }"
          + "   if(eq && s.typ!=='rien' && s.eq!=null){ eq.value=String(s.eq).replace('.',',');"
          + "     eq.dispatchEvent(new Event('input',{bubbles:true})); } });"
          + " return n; })()",
    },
    /* Sur TABLETTE (écran tactile d'au moins 600 px), la police de toute la
       page est réduite à ce pourcentage (décision de Turquet, septembre 2026).
       La page doit porter exactement cette règle, et le banc navigateur mesure
       la racine rendue : réduite sur tablette, intacte sur ordinateur et sur
       téléphone. */
    /* Le mode d'affichage de l'application installée. Seule la PREMIÈRE est
       passée en plein écran (demande de Turquet, septembre 2026) ; ce niveau
       garde « standalone », donc la barre de navigation d'Android. C'est le
       bord OPPOSÉ de cette demande, et il empêche la règle de fuir sur un
       niveau qui ne l'a pas demandée. */
    manifeste: { display: 'standalone' },
    policeTablette: 90,
    /* Combien de poses de « mp-feedback … iafb » n'ont PAS de couleur de
       verdict (ni good ni bad). Zéro partout où un verdict connu se peint
       toujours ; quatre en Terminale, où le 6.7 et le 6.8 affichent le bilan
       AVANT de savoir — « L'IA relit ton calcul… » — et quand la relecture est
       indisponible : rien n'est décidé, donc rien n'est peint. Un verdict qui
       perdrait sa couleur fait monter ce compte, et le banc le NOMME. */
    verdictSansCouleur: 4,
    pave: { exercice: 'equation-tangente', champ: '#tg-fa', frappe: ['5', ',', '5'], attendu: '5,5',
            /* les cases en texte qui gardaient le clavier de l'appareil (décembre 2026) :
               le geste au doigt, « 11 duotricies » du banc navigateur */
            casesTexte: [
              { exercice: 'suite-auxiliaire-2', champ: '#sa2-i1', frappe: ['n', '+', '1'] },
              { exercice: 'suite-variation-recurrence', champ: '#svr-i1', frappe: ['0'] },
              { exercice: 'suite-bac-evolution', champ: '#sbe-i1', frappe: ['0'] },
              { exercice: 'recurrence-fractions', champ: '#rfr-m1', frappe: ['n', '+', '1'] },
              { exercice: 'suite-algo-seuil', champ: '#sag-cond', frappe: ['u', '<', '5', '.', '5'] },
              { exercice: 'signe-produit', champ: '#sp-n0', frappe: ['−', '3'] },
              { exercice: 'equation-droite-h-v', champ: '#dhv-v1', frappe: ['y'] },
              { exercice: 'tvi-lecture-graphique', champ: '#tvgSol', frappe: ['−', '1', ';', '2'] },
            ],
            /* UN SEUL CLAVIER (Turquet, décembre 2026) : à ce niveau, une case en
               texte ouvre le clavier mathématique (#clavier-unique). Les cases
               ci-dessus y sont remplies au doigt, et ces écrans mêlent les deux
               sortes de cases : toutes ouvrent le même. */
            clavierUnique: { ecrans: ['vacances-suite', 'vacances-exp-croissante', 'vacances-exp-suite', 'arbre-probabilites-fiche'] },
            touches: ['1','2','3','4','5','6','7','8','9','0',',','\u2212','/','\u232b','\u23ce'],
            /* LE PAVÉ EST AUSSI LARGE QUE L'ÉCRAN LE PERMET en paysage
               (demande de Turquet, septembre 2026) : ses touches grandissent
               pour occuper la largeur libre — jusqu'au plafond, au-delà
               duquel la rangée se centre plutôt que de devenir des barres.
               Le plafond vit ICI et la page doit porter le même (deux
               sources) ; le plancher est ce que le banc navigateur exige
               d'une touche RENDUE sur une tablette de 1180 px, où le pavé
               faisait 634 px et ses touches 40. */
            largeurPaysage: { toucheMax: 80, plancher: 52 },
            /* LA TOUCHE « + » À LA PLACE DU « / » (Turquet, novembre 2026) :
               dans une case dont le pavé n'ajoute que « + » — les cases
               signées du 7.1.3 —, « + » vient à droite du « − » et « / »
               part au bout (mesuré sur un téléphone debout et couché). */
            plusSeul: { exercice: 'espace-droite-parametrique', champ: '#edp-s0u' } },
    /* LE CLAVIER MATHÉMATIQUE À L'ÉCRAN (demande de Turquet, septembre 2026) :
       ses deux couches se nomment « clavier A » (chiffres, opérations) et
       « clavier B » (sin, cos, π…) — « fn » et « 123 » ne disaient rien à un
       élève. Les mots vivent ICI, et la page doit les porter (deux sources).
       Et sur un TÉLÉPHONE en portrait, ses touches sont RÉDUITES : le banc
       navigateur ouvre l'exercice déclaré à la taille d'un téléphone, déploie
       le clavier par son vrai bouton ⌨️ et mesure la touche RENDUE — hauteur
       et police au plus égales aux plafonds déclarés ici, le plancher du
       réglage général étant 40 px et 20 px — puis clique « clavier B » et
       « clavier A », et regrandit la fenêtre à la taille d'une tablette, où
       les touches doivent reprendre leur taille. */
    clavierEcran: { versB: 'clavier B', versA: 'clavier A', entree: '\u23ce',   /* ⏎ valide (commit) sur ses deux couches */
                    portrait: { exercice: 'suite-auxiliaire', champ: '#scr-sa math-field.sa-mf',
                                bouton: '#scr-sa button[aria-label^="Afficher ou masquer le clavier"]',
                                hauteurMax: 36, policeMax: 18 },
                    /* LE PARTAGE DES DEUX COUCHES (demande de Turquet, septembre
                       2026, sur le clavier du 6.9) : « faire passer les touches
                       U.., n, inf, --> et l'intégrale sur le clavier B ; une
                       ligne en moins dans le clavier A ». Le clavier A garde les
                       nombres et les opérations — QUATRE rangées — et le clavier
                       B porte les variables de l'exercice et les symboles. Les
                       touches nommées ici doivent vivre sur B et NULLE PART sur
                       A : la page et le profil sont deux sources. */
                    couches: { rangeesA: 4, rangeesB: 4, unitesMax: 8, effacer: '\u232b',
                               /* Et sur une TABLETTE, les deux couches tiennent sur
                                  TROIS rangées — DEBOUT (« fais pareil pour la
                                  terminale », Turquet, septembre 2026) comme COUCHÉE
                                  (« en mode paysage, les touches doivent être plus
                                  petites de façon à tenir sur 3 lignes »). D'où le nom :
                                  la forme COURTE, et non « celle du portrait ». Le
                                  partage des couches, lui, ne bouge pas : surA et surB
                                  valent pour toutes les formes. */
                               /* PUIS LE CLAVIER A DE LA TABLETTE A ÉTÉ REMPLI (Turquet,
                                  décembre 2026 : « mettre la touche n dans le clavier A, il
                                  faudrait le remplir avec les touches les plus utiles, x,
                                  infini et indice ») : « utilesA » y sont, une fois chacune,
                                  et ∞ n'est donc plus réservé au B sur cette forme. Douze
                                  unités : la largeur que « clavier C » donnait déjà à la
                                  2e rangée — aucune touche n'a rétréci. */
                               courte: { rangeesA: 3, rangeesB: 3, unitesMax: 12,
                                         utilesA: ['n', 'x', '\\infty', 'IDX'],
                                         surB: ['\\longrightarrow', '\\smallint'] },
                               surB: ['\\infty', '\\longrightarrow', '\\smallint'],
                               surA: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '=', ','],
                               /* UN EXERCICE SUR LES LIMITES rend la rangée des variables
                                  au clavier A (demande de Turquet, septembre 2026 : « quand
                                  c'est un exercice sur les limites, mettre les touches
                                  inf, -->, x, f sur le clavier A ») : c'est là qu'on écrit
                                  « x ⟶ +∞ ». Le clavier B perd alors sa première rangée.
                                  La page ne tient aucune liste — elle lit le THÈME — et
                                  ces témoins sont là pour que le banc l'éprouve : un thème
                                  renommé ferait repartir ∞ sur le clavier B en silence.
                                  « hors » est le bord opposé : un exercice qui n'est PAS
                                  sur les limites garde le clavier d'avant. */
                               limites: { /* « equation-droite-h-v » n'a PAS « limite » dans son
                                              identifiant : c'est le témoin du THÈME, le seul
                                              qui éprouve cette moitié de kbLimites — sans lui
                                              le thème pouvait être renommé sans que rien ne
                                              rougisse, et le sabotage l'a montré en restant
                                              vert. « suite-tcm-limite », lui, éprouve l'autre
                                              moitié : il vit dans le thème des Suites. */
                                           exercices: ['limites-redaction', 'limites-graphiques',
                                                      'limites-graphiques-3', 'equation-droite-h-v',
                                                      'suite-tcm-limite'],
                                          hors: ['derivee-exp-2', 'suite-auxiliaire', 'tvi'],
                                          rangeesA: 4, rangeesB: 3, unitesMax: 9,
                                          courte: { rangeesA: 3, rangeesB: 2, unitesMax: 13 },   /* 13 : la 2e rangée avec « clavier C » */
                                          surA: ['\\infty', '\\longrightarrow'],
                                          surB: ['\\smallint'] } },
                    /* LE CLAVIER C — les lettres, l'espace et « : » (demande de
                       Turquet, septembre 2026, sur le 3.5 : « l'élève a besoin
                       d'écrire des mots »). La page ne tient aucune liste : il
                       suit la feuille de RÉDACTION (mlFeuille, mode 'redaction'),
                       et ces témoins disent au banc où regarder. Puis é, è et
                       l'apostrophe (« ajoute aussi é, è et l'apostrophe »). Douze
                       unités par rangée au plus — plus, et toutes les touches du
                       téléphone rétréciraient encore. */
                    lettres: { versC: 'clavier C', versA: 'clavier A', entree: '\u23ce', effacer: '\u232b',
                               touches: [':', ' ', '\u00e9', '\u00e8', "'", '<', '>', '\u2264', '\u2265', '\u2260', ';', '[', ']', '\u00e0', '\u00e7', '\u00ea', '?'], rangees: 4,   /* 4 : la rangée des signes (novembre 2026, le 8.1 de la Première : « pas la touche < ») */ unitesMax: 13,   /* 13 : la touche ⇧ des majuscules (novembre 2026) */
                               exercices: ['limites-redaction', 'tvi-redaction', 'tvi-contre-exemples'],
                               /* Les zones de rédaction du TVI (3.3, 3.4) sont devenues des
                                  feuilles de rédaction pour recevoir le clavier C (« mets aussi
                                  le clavier C dans les zones de texte du TVI »). Leurs boutons
                                  ∞ α ∈ écrivent dans la ligne en cours : le banc les CLIQUE et
                                  relit la ligne par le chemin du juge. */
                               symboles: { 'tvi-redaction': ['#tvi2InfBtn', '#tvi2AlphaBtn', '#tvi2AppBtn'],
                                           'tvi-contre-exemples': ['#tvi3InfBtn', '#tvi3AlphaBtn', '#tvi3AppBtn'],
                                           relu: '\u221e\u03b1\u2208' },
                               /* PUIS LES LETTRES PARTOUT (Turquet, novembre 2026, sur le 8.1.1 :
                                  « la lettre g n'est pas sur son clavier ») : le clavier C vient sur
                                  TOUT écran d'exercice qui porte un champ mathématique. Témoin : la
                                  case du NOM de la fonction au 8.1.1 — f, g, x et y sur le clavier B
                                  (kbVarsFor), puis « g » et ⇧ « A » tapés au clavier C (banc
                                  navigateur, « 11 duodevicies »). */
                               partout: { exercice: 'equadiff-verifier-solution', champ: '#scr-edv math-field.edv-let', variables: ['f', 'g', 'x', 'y'] } },
                    /* Et sur une TABLETTE, les touches sont légèrement réduites :
                       le banc navigateur ouvre l'exercice déclaré à la taille
                       d'une tablette et mesure la touche RENDUE contre ces
                       plafonds (58 px et 30 px avant la règle). */
                    tablette: { exercice: 'suite-auxiliaire-redaction',
                                champ: '#sarSheetA math-field',
                                bouton: '#sarOutils button[aria-label^="Afficher ou masquer le clavier"]',
                                hauteurMax: 48, policeMax: 24,
                                /* ET COUCHÉE, plus petites encore (demande de Turquet,
                                   septembre 2026) : en paysage l'écran est COURT, et la
                                   plaque de quatre rangées prenait 208 px sur 768 — un
                                   quart de ce que l'élève a devant lui. La rangée de
                                   moins et ces touches réduites la ramènent à 132 px,
                                   mesurés. Le banc navigateur tourne la tablette et
                                   exige les deux : la forme courte, et ces plafonds. */
                                paysage: { hauteurMax: 40, policeMax: 20, plaqueMax: 140 },
                                /* L'exercice SUR LES LIMITES, celui où ∞ et ⟶ passent sur
                                   le clavier A : le banc l'ouvre pour de vrai et cherche
                                   les quatre touches sur la couche RENDUE. */
                                limites: { exercice: 'limites-redaction',
                                           champ: '#lrSheet math-field',
                                           bouton: '#lrActions button[aria-label^="Afficher ou masquer le clavier"]' } } },
    /* Le signe du premier degré : 5 questions par séance (demande de Turquet,
       août 2026), et non plus 15 — les trois niveaux tous représentés. */
    nbQuestionsSignePremier: 5,

    /* Les trois dérivées du 4.1 (4.1.1, 4.1.3, 4.1.4) sont SORTIES de la
       dispense en octobre 2026 (décision de Turquet, point M75 de l'audit,
       option b) : une case vide y reçoit sa correction en vert, et le contrôle
       universel les couvre. Puis, en décembre 2026, les trois derniers
       (4.4.1, 4.1.9, 5.2.2) : une copie VIDE y était peinte en rouge et
       VERROUILLÉE avant d'être refusée — l'élève restait devant « Complète au
       moins une case » sans plus aucune case où écrire. Elle est maintenant
       refusée avant tout verdict, et le contrôle les couvre. */
    casesVides: { sans: [] },
    /* L'inconnue « x » s'écrit en italique (décision de Turquet, septembre
       2026). Ces exercices sont ANTÉRIEURS à la règle : leur « x » droit est
       une dette nommée, à rembourser un par un — la liste ne grandit jamais. */
    xItalique: { dispenses: [] },


    /* Le signalement : la table du niveau, et le nom de la fonction de rendu de
       l'exercice témoin. Le banc dépose un signalement comme le ferait un élève,
       puis le rejoue comme le ferait le professeur. */
    signalement: { table: 'signalements', exercice: 'derivee-exp' },
    /* La fenêtre « Soutien » se saisit n'importe où, et pas seulement par sa
       barre de titre. Un exercice de ce niveau qui a un mode soutien suffit :
       le banc y ouvre la fenêtre, la traîne par son texte, puis vérifie que
       ses boutons n'ont pas été avalés par la poignée. */
    fenetreSoutien: { exercice: 'derivee-exp' },
    /* ET LA FENÊTRE FERMÉE SE ROUVRE. Détachée, sa carte est DÉPLACÉE dans la
       fenêtre du système : la page ne l’a plus. Fermer la fenêtre, puis
       recliquer, n’ouvrait plus rien (signalé par Turquet sur le 6.14,
       septembre 2026). Le banc rejoue le GESTE sur chaque fenêtre déclarée ;
       la Seconde ne détache que la Question à l’IA, son soutien reste en page.
       « bouton » est le nom de la fonction que l’onclick appelle : c’est le
       bouton de l’écran, celui que l’élève a sous la souris — sans vrai clic,
       Chromium bloque la pop-up et le contrôle mesurerait le repli en page. */
    fenetresDetachees: { exercice: "suite-vocabulaire", fenetres: [
      { nom: 'Soutien', bouton: 'conseilCourant', carte: '.conseil-card' },
      { nom: 'Question à l’IA', bouton: 'ouvrirQIA', carte: '.qia-card' },
    ] },

    /* LES CASES OÙ L'ÉLÈVE ÉCRIT UNE LIMITE sont des champs MathLive, et le
       clavier à l'écran s'y ouvre — celui du 3.5, ∞ et ⟶ sur son clavier A
       (demande de Turquet, septembre 2026 : « pour les cases où on doit
       déterminer des limites, je veux le même clavier que dans l'exercice
       3.5 »). Avant, c'étaient des <input> de TEXTE, où aucun clavier
       mathématique ne sait écrire : sur tablette s'ouvrait le clavier du
       SYSTÈME, et ∞ ne s'atteignait que par le petit bouton d'à côté.
       La page ne tient AUCUNE liste : une case de limite est une case jugée
       par lgLimOK, et toutes passent par limHTML — le contrôle tient ce bord
       sur la SOURCE. Ces témoins-ci sont la SECONDE source : ils disent où
       aller REGARDER, et le banc démarre chaque écran pour de vrai. « pose »
       monte une question par le vrai générateur : les démarreurs sont
       asynchrones (ils attendent loadConfig), et un contrôle synchrone
       mesurerait l'écran d'avant. */
    casesLimite: {
      exercices: [
        { exercice: 'limites-graphiques',   ecran: 'lg',  kind: 'lg',
          pose: "test.questions=[genLG('homo')]; test.idx=0; renderLG();", cases: 2 },
        { exercice: 'limites-graphiques-2', ecran: 'lg2', kind: 'lg2',
          pose: "var q=genLG('homo'); q.tv=lg2Table(q); test.questions=[q]; test.idx=0; renderLG2();", cases: 3 },
        { exercice: 'limites-graphiques-3', ecran: 'lg3', kind: 'lg3',
          pose: "var q=genLG('homo'); q.tv=lg2Table(q); test.questions=[q]; test.idx=0; renderLG3();", cases: 2 },
        { exercice: 'tvi-alpha-signe',      ecran: 'asg', kind: 'asg',
          pose: "test.questions=[{a:1,b:2}]; test.idx=0; renderASG();", cases: 3 },
        /* le 5.6 (la fiche 5) pose ses limites au b) et au e), comme le 4.6 */
        { exercice: 'etude-convexite',      ecran: 'ecv', kind: 'ecv',
          pose: "test.questions=[{a:2,b:-1}]; test.idx=0; renderECV();", cases: 3 },
        { exercice: 'suite-vocabulaire',    ecran: 'svq', kind: 'svq',
          pose: "test.questions=[{fam:'decconv',L:1,A:3,q:0.8,rep:{}}]; test.idx=0; renderSVQ();", cases: 1 },
        /* le 5.6.1 (fiche « limite qⁿ ») : la limite, et les deux limites du « car … et … » (chacune suivie de son menu « car ») */
        { exercice: 'suite-limite-puissance', ecran: 'lqn', kind: 'lqn',
          pose: "test.questions=[{fam:'prod',q:3,r:0.25,a:1}]; test.idx=0; renderLQN();", cases: 3 },
      ],
      /* et le banc NAVIGATEUR tape « inf » dans la case de cet exercice-là,
         puis clique le bouton ∞ : jsdom pose une chaîne, seul un vrai MathLive
         montre qu'un raccourci et une touche écrivent. */
      navigateur: { exercice: 'limites-graphiques', mode: 'train', case: 'lg-lim0',
                    bouton: '#lg-lim0 + button.lg-inf' },
      /* et le jeton « , » de la rangée générique, l'élève posé dans une case de
         TEXTE voisine d'un champ mathématique : la virgule doit y tomber, pas
         dans le champ d'à côté (octobre 2026). Le témoin était le « avec » du
         5.6.1, devenu un menu en v382 ; c'est désormais le « Majorée par » de
         {suite-vocabulaire}, à côté de sa case de limite. On tape « avant »,
         on clique « , », on tape « apres » : la case doit lire « attendu », et
         le juge de l'exercice l'accepter. */
      jetonTexte: { exercice: 'suite-vocabulaire', case: 'svq-maj',
                    pose: "test.questions=[{fam:'decconv',L:1,A:3,q:0.8,rep:{maj:true}}]; test.idx=0; renderSVQ();",
                    avant: '3', apres: '5', attendu: '3,5', juge: 'v => svqLireNb(v) === 3.5' },
    },

    /* Un résidu MathLive INVISIBLE en fin de case ne doit pas rendre fausse une
       réponse juste. Un élève tape « 2 », effleure la touche exposant, et la case
       contient « 2^{} » : elle affiche toujours « 2 », mais l'évaluateur la refuse.
       Signalé par un élève sur le 2.1 en août 2026 — « 2 » et « 4x » rouges,
       « 4 » vert, 10 cases sur 12, et la copie était juste.
       « lire » nomme le LECTEUR du niveau : c'est le seul endroit où le résidu
       peut être arrêté, et le seul endroit qu'un sabotage doit rougir. */
    residuMathlive: {
      lire: 'id => dexpCellValue(id)',
      /* et la copie de l'élève, à l'identique, jouée de bout en bout : le contrôle
         la joue D'ABORD sans résidu — si elle ne passe pas au vert ainsi, c'est le
         contrôle qui a tort, pas la page — puis avec, et exige le même verdict. */
      copie: {
        exercice: 'derivee-exp',
        question: "test.questions[test.idx]={type:'dexp',a:2,b:2,k:2,uStr:polyToStr([2,2]),"
                + "vTxt:expMenu(2),duTxt:numFmt(2),dvTxt:vprimeMenu(2),dcoef:[6,4],"
                + "facAns:polyFr([6,4]),expHtml:expCore(2)}; renderDexp();",
        cases: { 'dexp-u':'2x+2', 'dexp-v':'e^{2x}', 'dexp-du':'2', 'dexp-dv':'2e^{2x}',
                 'dexp-s2a':'2', 'dexp-s2b':'e^{2x}', 'dexp-s2c':'2e^{2x}', 'dexp-s2d':'2x+2',
                 'dexp-s3a':'2', 'dexp-s3b':'4x', 'dexp-s3c':'4', 'dexp-fac':'4x+6' },
        residus: ['dexp-s3a', 'dexp-s3b'],
        valider: '#dexpActions button.btn-primary'
      }
    },
    /* Le dépôt de cours en PDF : la table où vivent ses métadonnées, à côté
       des devoirs et des réglages. Un niveau qui n'aurait pas ce dépôt le dit
       en retirant cette ligne — le banc affiche alors « non applicable » au
       lieu de rougir. */
    /* La RÉCURRENCE RÉDIGÉE : l'exercice que le banc navigateur pilote en
       TAPANT une démonstration entière. Rien de cet écran ne se mesure hors
       d'un vrai MathLive — la prose française et ses accents, la barre
       d'espace qui doit SORTIR d'un indice, et l'encre RÉSOLUE du bilan. */
    recurrenceRedigee: { exercice: 'recurrence-redaction' },
    suiteAuxRedigee: { exercice: 'suite-auxiliaire-redaction' },
    /* La touche morte « ^ » d'AZERTY (signalée par Turquet sur le 6.6) : le
       gestionnaire chapeauMorte vit en Terminale — seul niveau où l'élève
       TAPE des exposants — et seul un vrai MathLive voit le texte composé. */
    chapeauMorte: { exercice: 'recurrence-formule',
      /* … et le 2.5, où la case « u = e^x » rougissait (Turquet, septembre
         2026) : DEUX gestionnaires se partageaient la touche morte, et le
         second empilait un exposant dans le premier. Le banc joue le geste
         ENTIER — keydown « Dead », puis le texte composé — sur les deux. */
      quotient: 'derivee-exp-quotient-2' },
    /* La RÉCURRENCE EN FRACTIONS (6.10) : des fractions IMBRIQUÉES à cases,
       que seul un navigateur sait dessiner — la barre extérieure doit
       envelopper les barres intérieures, aucune rangée ne doit défiler, et
       les cases doivent grandir sous « 3n+9 ». Le banc TAPE la copie de la
       fiche pour de vrai avant de relire la note. */
    recurrenceFractions: { exercice: 'recurrence-fractions' },
    /* LA CONVERGENCE MONOTONE ET LA LIMITE (6.12) : le banc jsdom tient le
       tirage honnête, la fiche épinglée et les deux juges ; le NAVIGATEUR
       choisit dans les vraies listes, tape les nombres, clique « Vérifier » et
       lit la note et l'encre RENDUE — et mesure le « lim » empilé et les
       rangées qui ne défilent pas. */
    suiteTcmLimite: { exercice: 'suite-tcm-limite' },
    /* LA SUITE MONOTONE (6.11) : le tracé en escalier se pose au CLIC, et c'est
       le NAVIGATEUR qui dit sur quel rail — chaque courbe est doublée d'un
       chemin transparent épais. jsdom n'a ni mise en page ni getScreenCTM :
       le banc principal éprouve svrPoser(), seul celui-ci clique. */
    suiteVariation: { exercice: 'suite-variation-recurrence' },
    /* LA SYNTHÈSE SUR LES VARIATIONS (6.14) : la fiche 3 entière. Le banc
       jsdom tient le tirage honnête, la fiche épinglée et les deux juges ;
       celui-ci CLIQUE l'escalier pour de vrai — c'est le navigateur qui
       départage les deux rails —, TAPE la dérivée dans un vrai MathLive,
       mesure les « ≤ » de la récurrence alignés en colonnes et exige que les
       chaînes de f) et de i) tiennent sur UNE ligne. */
    suiteSynthese: { exercice: 'suite-synthese-variations' },
    /* LE VOCABULAIRE SUR LES SUITES (6.12) : la fiche se COCHE. Le banc
       principal tient le tirage et le juge ; celui-ci clique les cases pour de
       vrai, lit l'encre RÉSOLUE des verdicts et mesure le quadrillage rendu. */
    suiteVocabulaire: { exercice: 'suite-vocabulaire' },
    /* LA SUITE PAR LA DIFFÉRENCE (6.12) : le repère du 6.11 servi dans un autre
       hôte — seul un clic réel dit qu'il pose dans le bon —, la fraction de d)
       TAPÉE dans un vrai MathLive, et les grilles à colonnes RENDUES. */
    suiteVariationDifference: { exercice: 'suite-variation-difference' },
    /* Le 4.6 (l'étude menée au TVI) : ce que jsdom ne voit pas — le tableau
       du 5.3 RENDU (flèches dessinées à taille non nulle), la page qui ne
       déborde pas, et le bouton ∞ réellement CLIQUÉ, qui écrit dans la case
       et lève l'événement input. */
    alphaSigne: { exercice: 'tvi-alpha-signe' },
    /* Le 5.6 (la fiche 5 : l'étude menée à la convexité) : le même tableau
       du 5.3 RENDU, les DEUX chaînes du 2.1 (f′ puis f″) dont la première
       case est TAPÉE pour de vrai, le bouton ∞ cliqué, et la copie de la
       fiche — 102 cases — remplie puis vérifiée d'un clic. */
    etudeConvexite: { exercice: 'etude-convexite' },
    /* Le 2.2.4 (la fiche « Prépa DS 2 ») : la chaîne LITTÉRALE du A b) — a et
       b tapés dans un vrai MathLive —, puis la copie entière remplie et
       vérifiée d'un clic sur deux visages, e^(−x) et e^(x−1). */
    etudeAlgoConvexite: { exercice: 'etude-algo-convexite' },
    /* Le 4.5.1 (l'exercice de bac sur (ax + b)e^(2x)) : la copie entière
       remplie puis vérifiée d'un clic sur deux visages, une copie presque vide
       toute corrigée, le dessin plus haut que large. */
    etudeFonctionBac: { exercice: 'etude-fonction-bac' },
    /* L'étiquette « Cf′ » du dessin partagé des dérivées (afGraphSVG) se pose
       À CÔTÉ de la courbe, jamais dessus : le banc navigateur mesure la boîte
       RENDUE (getBBox) contre le chemin RENDU (getPointAtLength) sur chacun
       des trois exercices, puis sur quarante courbes de plus dessinées par la
       fonction même de la page — jsdom n'a ni police ni mise en page. */
    etiquetteCourbe: { moteur: 'af', exercices: ['associer-derivee', 'variations-depuis-derivee', 'signe-derivee-qcm'] },
    /* LA TERMINALE EST LE SEUL NIVEAU qui pose des indices — Uₙ, eˣ — DANS des
       conteneurs flex : les cellules des grilles de récurrence, les
       numérateurs et les dénominateurs des fractions, les lignes tg et s1. Un
       <sub> ou un <sup> enfant direct d'un flex en devient un ITEM, où la
       spécification ignore vertical-align : il remonte sur la ligne de sa
       lettre, et le gap l'en écarte — « Uₙ » se lit « U n » (signalé par
       Turquet, septembre 2026, sur le 6.13). La page lui rend sa place ; le
       banc navigateur l'exige sur tous les exercices visités, et ce drapeau
       est son BORD OPPOSÉ : il dit que ce niveau a bien des indices à
       mesurer. La Seconde et la Première n'en posent aucun (mesuré : 0), donc
       elles ne le déclarent pas et le contrôle s'y affiche « non
       applicable » — un contrôle qui ne s'applique pas se déclare, il ne se
       retire pas. */
    indicesEnFlex: true,
    /* Les cases de calcul en TEXTE (data-pave-plus offrant × ou x : 6.1.2,
       6.1.3) : le banc navigateur y tape « 2*3x4 » et exige ×, et le x en
       italique. Ce drapeau est le BORD OPPOSÉ — ce niveau en a à mesurer, et
       des cases à × (fois). */
    casesCalculTexte: { fois: true },
    coursPdf: { table: 'parametres' },
    /* Les deux exercices d'origine, retirés du menu mais gardés dans TESTS :
       des notes portent encore leur identifiant, et testIdOf() y renvoie même
       les lignes trop vieilles pour en avoir un. Les supprimer de TESTS ferait
       disparaître ces notes du bilan comme du tableau du professeur. Ils sont
       donc hors de THEMES à dessein — déclaré ici plutôt que toléré en
       silence : si l'un des deux disparaît, le banc réclame cette ligne. */
    horsThemes: ['derivees', 'suites'],

    /* Les écrans qui ne sont PAS des exercices. Tout autre écran doit figurer
       dans testScreens : c'est cette liste que show() consulte pour passer en
       plein écran, et c'est elle que le contrôle de l'encadré « Énoncé »
       parcourt. Un exercice oublié là n'y était donc pas SIGNALÉ, il en était
       RETIRÉ — le banc restait vert sur un exercice qu'il ne regardait plus.
       Déclarés en négatif exprès : ajouter un exercice ne demande rien ici,
       seul un nouvel écran de menu doit être inscrit. */
    /* Les images des cartes de l'accueil (décembre 2026) : l'aide IA et les
       devoirs à la maison, dans dessins/terminale/. */
    dessins: { dossier: 'dessins/terminale' },
    ecransHorsExercice: ['setup','login','space','bilannotes','rattrapage','choose','theme','soustheme','devoirs','mode','dmenonce','grandoral','grandoralmenu','aideia',
                        'results','teacher-login','teacher',
                        /* choix du niveau de « Signe du second degré » : un menu, pas un exercice */
                        's2lvl'],
    /* Le thème des Suites est découpé en six parties (septembre 2026, la
       cinquième — Algorithme — ajoutée le même mois ; la sixième — Limite de
       qⁿ — en octobre 2026 ; la septième — Exercice de bac — en novembre
       2026) : le banc navigateur clique les deux étages comme
       le ferait un élève. */
    menu: { theme: 5, parties: 7, exercice: 'suite-explicite' },
    /* l'énoncé reste à gauche pendant que l'élève descend : un seul exercice, à l'essai */
    enonceFixe: 'proba-suite',
    niveau: 'Terminale',
    /* .tvi-instr n'est PAS un énoncé : c'est la consigne de travail qui suit
       (« Rédige la justification : »). L'application elle-même les distingue,
       dans ctxVisible(). Seul .tvi-prompt porte l'énoncé. */
    /* Deux exercices visités dans un vrai navigateur, choisis pour ce qu'ils
       exercent : « signe-produit » pose son énoncé en trois morceaux dont deux
       par JavaScript, et « limites-graphiques-2 » ajoute une légende de tableau
       qui a porté par erreur la classe des énoncés. */
    enonce: { classes: ['enonce', 'tvi-prompt'], ardoise: ['test'],
              navigateur: ['signe-produit', 'limites-graphiques-2'] },
    /* « nbQMax » : 20 questions par exercice (demande de Turquet, octobre
       2026 : « fais pareil pour la terminale », après la Seconde). La
       Terminale tire surtout par plans et par familles : onze tirages par
       distinctes() (« tiragesMin »), et le témoin de la coupe a une séance à
       forme fixe — le plafond se mesure sur {derivees} (« exercicePlafond »).
       « allonge » : les exercices dont la séance DOIT s'allonger. */
    reglagesDevoirs: { exercice: 'tangente-exp', exercicePlafond: 'derivees', allonge: ['derivees', 'equation-tangente', 'signes-variations'], nbQMax: 20, tiragesMin: 11 },
    tableResultats: 'resultats',
    /* tests/pause.js — une question corrigée ne se rejuge pas à la reprise
       (« pauseReprise » : la clé « pause », plus bas, sert déjà les bancs
       principal et navigateur — une clé écrite deux fois gagne en silence).
       horsAtteinte : les exercices que le banc ne sait pas mener jusqu'à une
       question corrigée (le correctif, lui, est commun : snapshotTest et
       resumeTest). Une déclaration qui ne sert plus rougit. */
    pauseReprise: { minuterie: 'derivees', horsAtteinte: {
      'signe-produit': 'la vérification est refusée tant que le tableau de signes n\'est pas complet et cohérent : le banc ne sait pas le construire',
      'signe-quotient-carre': 'la vérification est refusée tant que le tableau de signes n\'est pas complet et cohérent : le banc ne sait pas le construire',
      'tvi-redaction': 'la rédaction est jugée par l\'IA (action « redaction »), que le double de Supabase du banc ne sait pas simuler',
      'suite-vocabulaire': 'les réponses se cochent par groupes : le banc ne sait pas les cocher'
    } },
    /* tests/notes.js — la note enregistrée est celle qui s'affiche. La
       Terminale n'a qu'UNE fonction de fin, commune à tous ses exercices :
       quand une copie vide n'atteint pas la fin (une rédaction refuse d'être
       vérifiée vide), le banc l'appelle directement, sur une séance
       synthétique. horsAtteinte : les exercices que ni l'un ni l'autre
       n'atteint, raison comprise — vide, et c'est voulu. */
    notes: { finDirecte: 'finishTest', horsAtteinte: {} },
    tableEleves: 'eleves',
    /* « ?eleve=Prénom » : demandé pour la Seconde et la Première, puis pour la Terminale (novembre 2026) */
    prenomDuLien: true,
    navigateur: {
      exercice: 'derivees', ecran: 'test',
      /* le moteur générique enchaîne tout seul après un court délai : pas de bouton « suivant » */
      repondre: "(function(){ var q=test.questions[test.idx]; var e=document.getElementById('answerInput');"
              + " if(!e) return false; e.value=String(q.answer); return true; })()",
      valider: '#validateBtn',
      suivant: null,
    },
    temoin: {
      testId: 'derivee-exp', kind: 'dexp', ecran: 'dexp', rendu: 'renderDexp',
      generateur: 'genDexp()',
      question: 'genDexp()',
    },
    aide: {
      amorce: null,                                   /* les boutons sont posés par le rendu */
      rangee: { selecteur: '#scr-dexp .mp-actions button', attendus: 3 },
      qiaDetachee: true,
      conseil: true,
      ctx: { appel: 'conseilCtxCourant()', seuil: 80, kinds: [['dexp','genDexp()']], prepare: {} },
      /* ctxVisible() ne lit ici que .tvi-prompt, .tvi-instr et #equation — ni
         les cases, ni les menus, ni les réponses attendues. Un exercice qui y
         retombe faute d'avoir sa branche dans conseilCtxCourant() envoie donc
         au modèle l'énoncé et RIEN D'AUTRE, et les trois aides qui passent par
         là (le Conseil, la fenêtre « Question à l'IA », la bulle « Comprendre
         mon erreur ») répondent dans le vide. La Seconde et la Première ne le
         déclarent pas : leur ctxVisible() lit les SAISIES de l'élève, donc y
         retomber reste un contexte maigre mais vrai. */
      ctxChaqueExercice: true,
      mlStatic: true,
    },
    liveCheck: null,
    pause: { dm: true, boxes: { champ: 'dexp-u', valeur: '30' } },
    relance: { testId: 'derivee-exp', kind: 'dexp', fonction: 'startDexp' },
    rappels: RAPPELS_TERMINALE,
    specifique: null,
    /* LES TRAVAUX FACULTATIFS (demande de Turquet, septembre 2026) : la seconde
       famille de devoirs de la Terminale. Gérés « de la même manière que les
       DM » : tous les exercices ouverts (pas d'ordre imposé) et la note en
       points bruts — les deux différences que les fiches de la Seconde et de
       la Première portent ne valent PAS ici, et le dire est ce qui empêche
       le banc de les exiger à tort. La liste de l'élève est la liste
       historique de la Terminale, qui recopie les exercices. */
    fiches: { titre: 'Fiches de travail', badge: 'Fiche', note: 'Note de la fiche',
              ordre: false, sur20: false, compacte: false },

    ordreDevoirs: true,

    lacunes: [
      "une note que la base REFUSE à la fin d'un exercice (session remplacée par un autre compte du navigateur, jeton expiré, élève dé-relié) n'est ni gardée ni réessayée : un message de 2,6 secondes, puis l'écran de fin. La Première la garde sur l'appareil et la renvoie (envoiRate, envoyerNotesEnAttente — banc navigateur « 6 quindecies bis ») ; ce niveau ne l'a pas encore",
      "la fenêtre des tables de multiplication (bouton sur chaque exercice) n'existe qu'en Première : le contrôle du navigateur correspondant s'affiche « non applicable »",
      "trois exercices rougissent encore une case laissée VIDE (4.4.1 {etude-fonction}, 4.1.9 {etude-quotient}, 5.2.2 {recurrence-encadrement}) : ce niveau ne remplace jamais les réponses de l'élève, et la règle de la Seconde y changerait le calcul de la note — décision à prendre, pas correction technique. Les trois dérivées du 4.1 (4.1.1, 4.1.3, 4.1.4) en sont sorties en octobre 2026 (M75, option b : le vide reçoit sa correction en vert, compté non juste, la note inchangée)",
      "liveCheckCurrent() a un corps vide : la correction du mode soutien passe par submitAnswer et par un check… propre à chaque exercice, donc aucun contrôle de coloration en direct n'est transposable — c'est pourquoi « soutienEnDirect » n'est pas déclaré ici, et que le contrôle correspondant s'affiche « non applicable »",
      "le contexte envoyé au modèle n'est vérifié que pour l'exercice témoin (dexp) : la table kind -> générateur des 23 autres exercices reste à écrire",
      "aucun audit de générateur : les 45 générateurs de Terminale n'ont pas d'invariants déclarés (les 15 de la Première en ont)",
      "33 fonctions nommées vivent dans des modules enveloppés en IIFE (le bloc SA-CORE, ligne 10268, et le module de copier-coller ligne 2101) : le banc ne descend pas dedans, donc aucun contrôle de structure ne les voit. Aucune n'enregistre de note aujourd'hui — le contrôle « chaque enregistrement de note est dans une fonction que le banc voit » le vérifie à chaque exécution et virerait au rouge si un exercice y était porté",
    ],
  },
};
