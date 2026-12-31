# Conventions du projet

Exercices de mathématiques interactifs pour trois niveaux, hébergés sur GitHub
Pages. Trois fichiers HTML **monolithiques** — HTML, CSS et JavaScript dans le
même fichier, sans étape de compilation :

| Fichier | Niveau | Tables Supabase |
|---|---|---|
| `secondes.html` | Seconde | `eleves_2nde`, `resultats_2nde`, `signalements_2nde` |
| `premiere-specifique.html` | Première | `eleves_1ere`, `resultats_1ere`, `signalements_1ere` |
| `terminale.html` | Terminale | `eleves`, `resultats`, `signalements` |

Les trois partagent un seul projet Supabase et la même fonction Edge
`corriger-definition` (aide par IA). Communication en français.

---

## Règles absolues

**1. `main` publie immédiatement — et Claude met en ligne dès que c'est
possible.** GitHub Pages publie `main` : toute fusion met le site sous les yeux
des élèves dans la minute — par l'action « Publication »
(`.github/workflows/publier.yml`, `outils/publier.js`), qui sert les trois
pages SANS leurs commentaires de code et le reste du dépôt tel quel ; la source
ne change pas (décision de Turquet, octobre 2026, audit T8). Le travail se
fait toujours sur une branche, puis
passe par une pull request que Claude prépare et teste (action « Contrôles »
verte, modification réellement exécutée — règle 3). Dès que tout est vert,
Claude **fusionne lui-même, sans attendre de feu vert**, puis vérifie la
publication (décision de Turquet, septembre 2026 : « à partir de maintenant,
toujours mettre en ligne automatiquement dès que c'est possible »). Elle
remplace la règle d'août 2026, qui faisait attendre un « mets en ligne »
explicite. Jamais de poussée directe sur `main`, et jamais de fusion sur des
contrôles rouges : « dès que c'est possible » veut dire « dès que c'est vert ».
**La fusion se lance SEULE, dans sa propre commande** (décision de Turquet,
décembre 2026) : `gh api -X PUT repos/turquet78/exercices-interactifs/pulls/N/merge -f …`,
sans `cd`, ni `;`, ni `&&`, ni boucle, ni `$( … )` : Turquet lit ainsi d'un coup
d'œil ce qu'il autorise. Dans une session cloud (iPad, web), les autorisations
(`allow`) de `.claude/settings.json` ne sont lues que si la session n'a **qu'un
seul dépôt**, d'après la documentation de Claude Code : avec deux dépôts
(`exercices-interactifs` et `site-maths`), elles sont ignorées et le contrôle du
mode automatique peut demander son accord à Turquet même pour une fusion écrite
seule. Pour l'éviter, Turquet ouvre la conversation avec le seul dépôt
concerné. Si la demande est refusée ou reste sans réponse,
Claude ne cherche pas un autre chemin : il dit que la PR est verte et qu'elle
attend l'accord de Turquet (« Autoriser pour cette session » évite
qu'elle revienne dans la même conversation).
La vérification de la publication vient ensuite, dans une autre
commande.
**De même, l'envoi d'une branche et l'ouverture d'une PR se lancent chacun dans
leur propre commande** (décision de Turquet, décembre 2026) :
`git push origin claude/…`, puis
`gh api repos/turquet78/exercices-interactifs/pulls -f …`, sans autre commande
autour. Dans une commande groupée, un seul morceau à autoriser retient tous les
autres : la #1515 a perdu sa place dans la file ainsi, le 24 décembre.

**Et Claude ne joint plus le fichier HTML de la branche** (même décision) : la
page se regarde en ligne, une fois publiée. Le compte rendu dit ce qui a
changé, ce qui a été exécuté, et ce qu'aucun banc ne voit.

**2. `npm test` avant toute proposition.** Aucune modification n'est poussée si
les contrôles échouent. `npm test` contrôle **les trois niveaux**, chacun selon
son profil (`tests/profils.js`). L'action GitHub `.github/workflows/controles.yml`
les rejoue sur chaque pull request, un travail par fichier, en parallèle — mais
seulement pour les niveaux que la PR touche (`outils/perimetre.js` : une page,
ses dessins → ce niveau ; un banc partagé, `outils/`, `main` → les trois) :
elle doit être verte avant fusion. Voir `tests/LISEZMOI.md`. **Au plus trois
pull requests actives à la fois** (décision de Turquet, novembre 2026) : la file
des machines est commune. Avant d'ouvrir sa PR — ou de pousser sur une PR
ouverte —, Claude compte les **lancements « Contrôles » en file ou en cours sur
des pull requests** (`actions_list`, `list_workflow_runs`, statuts `queued` et
`in_progress`, une PR comptée une fois ; les poussées sur `main` ne comptent
pas). **Moins de trois** : il ouvre sa PR. **Trois ou plus** : il pousse sa
branche SANS PR (aucun contrôle ne part), dit à Turquet « travail prêt, en
attente d'une place », puis se réveille **toutes les 30 minutes**
(`send_later`) pour recompter, et ouvre sa PR dès qu'une place se libère. Un
message « reprends » d'une session qui orchestre la file vaut place libre.
**Un réveil devenu inutile ne se supprime pas** (`delete_trigger` : jamais, sauf
demande de Turquet) : l'application lui demandait son accord à chaque fois
(décision de Turquet, décembre 2026). Le réveil sonne une fois ; s'il n'y a plus
rien à faire, Claude s'arrête là, sans en programmer un autre.
**Les trois places se répartissent entre les niveaux** (même décision) : deux
PR actives ne touchent pas le même niveau (le niveau d'une PR est celui que
lui donne `outils/perimetre.js`). Deux PR du même niveau visent le même
`APP_VERSION` : la première fusionnée oblige l'autre à reprendre `main`, à
renuméroter et à refaire ses ~50 minutes de contrôles, alors que trois PR de
niveaux différents se fusionnent dans la même heure (29 novembre 2026 : trois
places prises par trois PR touchant la Seconde). Une place se libère donc pour
le niveau qui n'en a pas : Claude n'ouvre sa PR que si aucune PR active ne
touche son niveau, sinon il attend comme ci-dessus. Une PR qui touche les trois
niveaux (banc partagé, `outils/`) passe seule ; une PR de documentation seule
(`.md`, `docs/`) ou de réglages de Claude (`.claude/`) ne lance aucun banc lourd et ne bloque aucun niveau. Une
session qui orchestre la file envoie « reprends », de préférence, à un niveau
absent des places occupées. **L'action tient la règle** (`outils/file-pr.js`,
travail `file`) : un lancement dont le niveau est déjà tenu par un lancement
plus ancien d'une autre PR, ou qui trouve trois PR plus anciennes actives,
échoue en quelques secondes et les bancs lourds ne partent pas — « Place
prise (CLAUDE.md, règle 2) ». Ce n'est pas un défaut du code : attendre la
fusion qui libère la place, puis relancer le lancement ou pousser.

**3. Ne jamais livrer sans avoir exécuté.** Une vérification de syntaxe ne prouve
rien. Trois pannes en production sont passées à travers des contrôles statiques
parfaitement verts — leur point commun était que personne n'avait ouvert la page.
`npm run test:navigateur` ouvre les trois pages dans un vrai Chromium et fait un
exercice de bout en bout : c'est le seul banc qui voit ce qui s'affiche.

**4. Incrémenter `APP_VERSION`** à chaque modification. Ce numéro s'affiche dans
l'en-tête et permet de savoir d'un coup d'œil quelle version est ouverte.

---

## Ce que TOUT exercice doit respecter

Les mêmes défauts revenaient exercice après exercice — la taille des cases,
l'alignement d'un signe sur un trait de fraction, une case juste qui rougit —
parce que chaque règle était écrite au moment où elle était apprise, dans le
coin où elle était apprise, et tenue par un contrôle qui ne regardait que cet
exercice-là (constat de Turquet, août 2026).

**Une règle valable partout doit être tenue par un contrôle qui va PARTOUT.**
C'est la seule chose qui empêche la répétition : pas la vigilance, pas la
relecture. Chacune des règles ci-dessous est donc vérifiée sur TOUS les
exercices, par un contrôle greffé sur la visite qui les ouvre un par un dans
les deux modes (`tests/navigateur.js`, section 9). Un exercice ajouté demain est
couvert sans rien avoir à déclarer.

| Règle | Ce qu'elle empêche | Contrôle |
|---|---|---|
| Une case où l'élève écrit a la **taille des nombres qui l'entourent** | la réponse de l'élève passe pour une note en bas de page | « les cases de saisie ont la taille des nombres qui les entourent » |
| Une **cellule de tableau a un fond blanc**, jamais transparent — `:where(td,th){background-color:#fff}` (les trois pages, sans poids : une cellule déjà colorée garde sa couleur) ; un `background:` raccourci sur une cellule (un trait en `linear-gradient`) écrit sa couleur, `… no-repeat #fff`, sinon il la remet à transparent — rien à déclarer | le quadrillage de la page passe à travers les cellules et se mêle aux nombres (fonctions affines, décembre 2026 : 61 exercices des trois niveaux) | « aucune cellule de tableau d'un exercice n'est transparente (fond blanc) » (section 9) |
| Une **parenthèse qui entoure une case est à sa hauteur** — `<span class="par-case">(</span>` de part et d'autre de la case (classe commune aux trois pages) ; les exercices antérieurs à la règle (novembre 2026) sont nommés dans `tests/profils.js` (`parenthesesCases.anterieurs`), tout nouveau est couvert sans rien déclarer | la case déborde en haut et en bas d'une parenthèse de texte, f( □ ) se lit mal (9.1.1 de la Terminale, novembre 2026) | « une parenthèse qui entoure une case est à sa hauteur (.par-case) » (section 9) ; un exercice déclaré qui n'en montre plus est signalé, sans rougir — les énoncés sont tirés |
| Une **parenthèse qui entoure une fraction est à sa hauteur** — `<span class="par-case">(</span>` de part et d'autre de la fraction, comme autour d'une case ; la fraction se reconnaît à sa forme (deux étages empilés), un signe « − » entre la parenthèse et la fraction est permis ; les écritures MathLive (`\left(`) sont hors champ — rien à déclarer | les deux nombres de la fraction sortent d'une parenthèse de texte, « (−x²/12)′ » se lit mal (9.1.5 de la Terminale, novembre 2026) | « une parenthèse qui entoure une fraction est à sa hauteur (.par-case) » (section 9) |
| Une **flèche ne passe jamais sur une écriture** — tout tracé de flèche passe par `flecheSansEcriture()` (Seconde, Première), qui garde la flèche de la fiche si elle ne touche rien et la fait contourner sinon ; rien à déclarer | la flèche du « 2 » entouré balayait le « x = » de la ligne du dessous (9.3 de la Seconde, décembre 2026) | « aucune flèche ne passe sur une écriture » (section 9 : tout trait d'un calque SVG qui finit sur une pointe ; une case inclinée se mesure tournée) |
| Une **racine carrée s'écrit d'un seul trait** — le filet `#racine-prime` (fin de fichier, les trois niveaux) remplace tout « √ » écrit en texte devant son radicande par un radical DESSINÉ (crochet SVG qui finit sur la barre) ; `racDessin(h)` l'écrit dans la source ; « √( … ) » et le symbole nommé restent — rien à déclarer | « √x » sans barre, ou un √ suivi d'une barre en bordure qui ne la rejoint pas (11.1.1 de la Terminale, 2.4 de la Seconde, décembre 2026) | « une racine carrée s'écrit d'un seul trait (#racine-prime) » (section 9) |
| Un **prime écrit en police KaTeX est monté** — le même filet enveloppe tout « ′ » d'une écriture KaTeX dans `span.prime-k` ; un prime voulu autrement vit dans un élément dont la classe contient « prime » — rien à déclarer | le ′ de KaTeX_Main est dessiné au ras de la ligne : « f′(x) » se lit « f,(x) » (11.1.1 de la Terminale, décembre 2026) | « un prime écrit en police KaTeX est monté (#racine-prime) » (section 9) |
| Les **« = » d'une égalité qui se poursuit à la ligne sont alignés** en colonne — une ligne qui commence par « = » sous une ligne qui en porte un a son « = » sous l'un des siens (une grille : membre de gauche calé à droite, « = », membre de droite ; `dvcEqL` en Terminale) ; les exercices antérieurs (décembre 2026) sont nommés dans `tests/profils.js` (`egalitesAlignees.anterieurs`), tout nouveau est couvert sans rien déclarer | les « = » en escalier : la suite d'un calcul se lit comme un autre calcul (10.1 de la Terminale, décembre 2026) | « les « = » d'une égalité qui se poursuit à la ligne sont alignés » (section 9) |
| L'**exposant d'une parenthèse haute est collé en haut de celle-ci** — la parenthèse et son exposant dans un même élément (`dvcPuiss` en Terminale), jamais un exposant posé à part dans une rangée flex ; anciens nommés (`exposantParenthese.anterieurs`) | « (3/4) ⁿ » : l'exposant tombait au milieu de la ligne, loin de sa parenthèse (10.1 de la Terminale, décembre 2026) | « l'exposant d'une parenthèse haute est collé en haut de celle-ci » (section 9) |
| Une **récurrence à cases se pose dans la grille du 5.7.1** de la Terminale (`.svr-grille`) : les « ⩽ » en colonne, le rang en indice dans une petite case, les valeurs dessous, puis la démonstration étape par étape, chaque étape annoncée sur sa ligne ; anciens nommés (`recurrenceGrille.anterieurs`) | une récurrence en lignes de texte ne montre pas les inégalités les unes sous les autres (10.1 de la Terminale, décembre 2026) | « une récurrence à cases se pose dans la grille du 5.7.1 (.svr-grille) » (section 9 : un « Initialisation » en gras sur une ligne à cases) |
| Un **signe posé à côté d'une fraction tombe sur son trait** | le « + » monte au-dessus du trait, la ligne se lit de travers | « un signe posé à côté d'une fraction tombe sur son trait » |
| Une **remarque de juge se tait à la première frappe** dans ce qu'elle commente, et revient recalculée au départ de la case ou à la vérification — `#remarque-se-tait`, fin de fichier, les trois niveaux : une remarque est un élément à identifiant dont une classe finit par « -rem », posé juste APRÈS la ligne, la feuille ou l'arbre qu'il commente (`data-rem-de` sinon) ; rien à déclarer | la remarque jugeait la ligne d'avant : « E = 120 × 0,05 = 6 », juste, et dessous « une étape ne donne pas E » (6.4.2 de la Terminale, décembre 2026) | « une remarque de juge se tait dès que l'élève écrit dans ce qu'elle commente » (section 9 ; `remarquesJuge` dans `tests/profils.js` exige une mesure en Terminale) |
| **Une case vide ne rougit jamais** à la vérification | l'élève croit avoir faux là où il n'a rien écrit | « aucune case laissée vide ne rougit à la vérification » |
| Une **vérification refusée** (« Complète au moins une case ») **ne verrouille aucune case** : le refus d'une copie se décide AVANT tout verdict — rien peint, rien désactivé — rien à déclarer | l'élève restait devant « Complète au moins une case » sans plus aucune case où écrire (4.4.1 de la Terminale, décembre 2026) | « une vérification refusée (« Complète au moins une case ») ne verrouille aucune case » (section 9 : copie vide vérifiée, aucune correction ni bouton pour avancer → aucune case nouvellement désactivée) |
| **Aucune figure SVG d'un exercice ne se sélectionne comme du texte** — `section.screen svg{user-select:none}`, les trois niveaux, rien à déclarer | un glisser qui manque la prise d'une flèche peint les étiquettes u, v, w, M en pavés bleus (la sélection de texte SVG de Chrome ; 8.2.15, novembre 2026) | « aucune figure SVG d'un exercice ne se sélectionne comme du texte » (section 9) ; le geste lui-même sur le 8.2.15 (« 6 quadragies decies ») |
| En **entraînement**, « **Vérifier** » / « Revérifier » / « Valider » (ou Entrée dans la dernière case) **sur des cases vides demande confirmation** — « Compléter mes réponses » (cases oubliées entourées d'ambre, curseur dans la première) ou « Vérifier quand même » : `#confirmer-vides`, fin de fichier, les trois niveaux, en capture sur le document, rien à déclarer (retenues, pose facultative, `.hors-note`, cases déjà corrigées ne comptent pas ; une feuille libre compte pour une réponse). Les bancs la coupent (`window.confirmerCasesVides=false`) | l'élève qui a oublié une case est corrigé sans l'avoir voulu, et la question est perdue | « en entraînement, « Vérifier » sur des cases vides demande confirmation et retient la correction » (section 9), « une copie juste et complète vérifiée en entraînement n'ouvre pas la boîte » (parcours témoin) |
| En **entraînement**, une **erreur de signe seule** ne se corrige pas : la vérification est **défaite** (rien compté, saisies gardées) et chaque case en cause s'entoure d'**orange**, « signe ? » au-dessus — un indice par question, la vérification suivante est ordinaire : `#signe-indice`, fin de fichier, les trois niveaux, aucun juge touché (la correction écrite par la page, puis la question rejouée sous garde aux signes retournés, par `afficherQuestionEnCours()`/`remettreSaisies()`), rien à déclarer. Les bancs la coupent (`window.indiceSigneActif=false`) | l'élève juste à un signe près perd la question pour une faute qu'il aurait vue seul | `tests/signe.js` (`npm run test:signe`, action « pause ») : sur chaque exercice, la vérification défaite sans rien perdre, et de vraies erreurs de signe reconnues |
| En **soutien**, une question **bloquée** (une case rouge, aucun bouton pour avancer) offre « **Passer à la suite (voir la correction)** » à côté de « Revérifier » : la question se revérifie comme en entraînement — correction écrite, comptée fausse — puis le mode revient au soutien : `#passer-soutien`, fin de fichier, les trois niveaux, rien à déclarer | l'élève qui ne trouve pas un point, une case, reste enfermé dans l'exercice et ne peut pas faire la suite du devoir (7.1.6 de la Terminale, novembre 2026) | « en soutien, une question bloquée offre « Passer à la suite (voir la correction) », et ce bouton corrige » (section 9) |
| Dans une **soustraction posée** (Première, `buildPoseSub`), **la retenue écrite en haut redescend toute seule en « +1 »** devant la colonne suivante — la case du bas est un miroir en lecture seule, le focus qui y arrive passe à la case suivante : `#retenue-redescend`, fin de fichier, rien à déclarer | l'élève écrit deux fois la même retenue, ou oublie la seconde et perd le fil de l'emprunt | « dans toute soustraction posée (buildPoseSub), la retenue écrite en haut redescend seule en « +1 » dans la colonne suivante » (banc principal, `tests/verifier.js`) |
| Une **case d'`input()`** ouverte dans une console Python (Seconde) porte à côté d'elle « **Appuyer sur la touche Entrée pour valider.** » — une règle CSS, `:has(> input[aria-label="ta réponse à la question du programme"])::after`, rien à déclarer | l'élève tape sa réponse et attend, le programme aussi | « à côté de chaque case d'un input() en attente, la page écrit « Appuyer sur la touche Entrée pour valider. » » (section 9) |
| Une **case d'`input()`** (Seconde) a son **bouton ⏎** juste après elle (son clic vaut Entrée), et sa console un **bouton rouge « ■ Arrêter le programme »** tant qu'elle attend — il retire la case, écrit « Programme arrêté. », rend « Vérifier » : `#console-entree-arret`, fin de fichier, rien à déclarer | sur tablette, rien à toucher pour valider ; un programme lancé ne se quittait pas (6.7.12, novembre 2026) | « chaque case d'un input() en attente a son bouton ⏎, et sa console un bouton rouge « Arrêter le programme » qui arrête » (section 9) |
| Une **case d'un programme Python** (Seconde) **grandit pour montrer tout le texte qui y est écrit**, puis reprend sa taille quand on l'efface — `#cases-texte-grandissent`, fin de fichier : `.pch-in`, `.pyv-in`, `.pyx-in` et toute case d'un `.pyx-prog`/`.pch-prog`, à la frappe comme quand la page y écrit ; rien à déclarer | « Entrer le 1er nombre : » se lisait « tre le 1er nombre : » dans la case de 20 caractères (6.7.3, novembre 2026) | « une case d'un programme Python grandit pour montrer tout le texte qui y est écrit, et reprend sa taille effacée » (section 9) |
| Sur tablette, **toute case d'un exercice ouvre le clavier de la page**, jamais celui de l'appareil — une case de nombre porte `inputmode="numeric"` (ou `decimal`), une case de rang, de signe ou de calcul **nomme ses touches** (`data-pave-plus="n +"`) ; seules les cases de **mots** ou de **code** gardent le clavier de l'appareil, et elles se déclarent dans `tests/profils.js` (`clavierAppareil`) | la petite case d'indice « u□ » du 10.1 de la Terminale ouvrait le clavier de la tablette, comme une vingtaine d'autres exercices (décembre 2026) | « sur tablette, toute case d'un exercice ouvre le clavier de la page » (`tests/clavier-cases.js` : section 9, et banc des notes, qui mène chaque exercice à sa dernière question) |
| Une **case MathLive n'ouvre jamais le clavier du système** : l'hôte `<math-field>` porte `inputmode="none"` comme son sink (`configureField`, `sink()`, les trois niveaux) — rien à déclarer | MathLive rend l'hôte éditable sans `inputmode` : un toucher qui le saisit avant que le focus descende au sink ouvre le clavier de la tablette, et la case peut rester sourde (3.12 de la Première, tablette Samsung, novembre 2026) | « aucune case MathLive n'ouvre le clavier du système » (section 9) |
| Une **case MathLive ne montre qu'un curseur** : le sink (zone cachée qui reçoit la frappe) a un `caret-color` transparent — `FIELD_FIX_CSS`, les trois niveaux, rien à déclarer | la tablette dessinait le curseur natif du sink, petit et « en exposant », à côté de celui de MathLive (9.3.1 de la Terminale, décembre 2026) | « aucune case MathLive ne montre un second curseur, natif » (section 9) |
| Une **case du pavé qui écrit un nombre avec son signe** (« +3 ») nomme **« + »** dans `data-pave-plus` — le pavé des tablettes n'a que « − » d'office | « je n'ai pas le signe + » (6.3 de la Première, novembre 2026) : l'élève au doigt ne peut pas écrire ce que la page lui demande | « une case qui écrit un nombre avec son signe offre la touche « + » au pavé des tablettes » (section 9 : correction écrite « +… », `aria-label` ou indication « avec son signe ») |
| À côté de **tout dépôt d'image** (`<input type="file" accept="image/…">`), un bouton « **📱 Prendre la photo avec mon téléphone** » (ordinateur seulement) : un QR code mène à `photo.html`, le téléphone dépose **sans se connecter** par une adresse signée (bucket `photos_telephone`, migration 012), la photo arrive dans la case puis s'efface du stockage — `#photo-telephone`, fin de fichier, les trois niveaux, rien à déclarer | l'élève devait se connecter sur son téléphone, ou s'envoyer la photo par un autre chemin (décembre 2026) | « chaque case de dépôt d'image a son bouton… », « la photo arrive dans la case de l'ordinateur sans aucun geste… » (section 7 bis) |
| Une **feuille rédigée** (Terminale) suit la forme **feuille → remarque → correction** : la feuille porte un `id`, sa remarque la classe `.lbi-rem` et l'`id` de la feuille suivi de « `-rem` », sa correction `.mf-cor.lbr-cor` juste après la remarque — `dmCorrigeQ` retire alors de la **correction papier** l'essai de la page et la remarque ; une nouvelle feuille de correction à rédiger prend cette forme | la correction en PDF d'un devoir sur papier montrait le « 0 » d'essai et l'encadré jaune « Il manque… » au-dessus du vert (DM n°15, décembre 2026, deux fois) | « la correction d'une feuille rédigée ne garde ni l'essai de la page (« 0 ») ni sa remarque » (section 6 sexies ter) |
| **Jamais deux cases sous le même numéro** : un `id` est unique dans TOUT le document, écrans cachés compris — un écran qui reprend les cases d'un autre vide celui-ci en s'affichant, un dessin partagé prend un suffixe par écran ; rien à déclarer | la page ne lit que la première des deux : une copie juste est comptée fausse (10.6 de la Terminale ; 7.2 de la Première, qui lisait les cases du 7.1 quitté, décembre 2026) | « jamais deux cases sous le même numéro (identifiant unique dans tout le document) » (section 9, à l'ouverture et après la vérification) |
| Une case juste se marque **`ok`**, jamais `good` | la note affichée ne la compte pas | « chaque exercice à cases compte ses cases justes » |
| Chaque exercice a son **bouton d'aide IA** | l'aide est écrite, rien n'y mène | « le bouton d'aide IA est présent sur chaque exercice » |
| Aucune référence **`{identifiant}`** ne reste affichée | l'élève lit des accolades | « aucune référence {identifiant} ne reste affichée à l'élève » |
| L'écran d'un exercice prend **toute la largeur**, et ses rangées ne se replient pas | une chaîne d'égalités se lit comme trois calculs séparés | « aucune rangée ne se replie » |
| La flèche **→ en fin de saisie passe à la case suivante**, puis au bouton de vérification ; au milieu du texte, elle avance d'un caractère — deux portes sur le document (`keydown`, `move-out`), aucune déclaration | l'élève au clavier doit reprendre la souris à chaque case | « la flèche → en fin de case passe à la case suivante ou au bouton de vérification », « au milieu du texte saisi, → reste dans la case » |
| **Entrée au milieu d'une ligne** d'une feuille de rédaction (champs MathLive) **coupe la ligne** : la partie à droite du curseur descend sur la ligne nouvelle, les lignes du dessous se décalent — `#entree-coupe-ligne`, fin de fichier, les trois niveaux, rien à déclarer (premier étage seulement) ; la feuille en cases de texte de l'image rédigée (`isdl`, 12.8 de la Seconde, 6.8 de la Première) coupe elle-même dans `isdlTouche` | l'élève qui veut insérer une étape doit tout retaper (6.4.2 de la Terminale, décembre 2026) | « 11 octovicies » du banc navigateur |
| Le **clavier mathématique** est atteignable sur tout écran à champ mathématique | sur tablette, l'élève ne peut plus rien écrire | « le clavier mathématique est atteignable sur tout écran à champ mathématique » |
| Au doigt, **aucun caractère n'est intapable** : sur TOUT écran d'exercice à champ MathLive, le clavier à l'écran porte la couche des **lettres** (clavier C en Terminale, B ailleurs) **avec leurs majuscules** (touche ⇧) **et une rangée de signes** (`< > ≤ ≥ ≠ ; [ ] à ç ê ?`) — `kbLettres`, rédaction ou non ; et le **pavé** des cases en texte porte « **abc** », qui rend à la case le clavier de l'appareil (`paveClavierSysteme`) — rien à déclarer | « la lettre g n'est pas sur son clavier » (8.1.1 de la Terminale, novembre 2026) : la greffe coupe le clavier du système sur chaque champ mathématique | « le clavier C/B porte les lettres… » (banc principal, majuscules comprises), « 11 duodevicies » du banc navigateur : « g », ⇧ « A » tapés sur un écran de calcul, « abc » qui rend le clavier de l'appareil |
| Une **case MathLive grandit pour montrer tout ce qui y est écrit** — un `max-width` posé pour la mise en page à vide ne coupe jamais une réponse : le filet `#cases-math-grandissent` (fin de fichier, les trois niveaux) lève le plafond d'une case qui déborde, jusqu'à la largeur de sa ligne — et sa hauteur fixe quand une fraction y dépasse en haut ou en bas | l'exposant « n − 1 + 1 » se lit « ı − 1 + 1 » (6.2.1 de la Terminale) ; le 100 de « 1/100 » sort sous le cadre (1.12 de la Première) | « une case MathLive grandit pour montrer tout ce qui y est écrit », « …et une fraction écrite tient dans sa case » |
| Le **calcul écrit en tête de rangée** a la taille de sa rangée | l'énoncé de la chaîne se lit comme une note de bas de page devant les cases | « le calcul en tête de rangée s'écrit à la taille de sa rangée » |
| La vérification peint le **juste en BLEU**, le faux en rouge, la **correction en VERT** | l'élève ne distingue plus sa réponse juste de la correction écrite par la page | « les règles .ok sont bleues, .sol et .mf-cor vertes, .bad rouges » |
| L'inconnue **« x » s'écrit en italique ARRONDI** — l'écriture de MathLive (`KaTeX_Math`), pas le simple penché de Nunito : `<i>x</i>` (règle globale `i{…}`), jamais un `x` droit ; dans un `<option>`, le caractère `𝑥` ; dans un SVG, un `<tspan>` de fonte mathématique. **Un filet de sécurité (`italiquerX`, script `#italiquer-x` en fin de fichier) enveloppe à l'affichage tout « x » isolé resté en texte brut** : écrire `<i>x</i>` reste la règle, le filet rattrape le reste | le « x » passe pour une lettre de texte ou pour le signe ×, sur tous les niveaux | « l'inconnue « x » s'écrit toujours en italique » — plus aucune dispense (septembre 2026) : le contrôle vérifie ce que le filet a produit ; le code en chasse fixe (Python) est hors champ |
| Une **case de calcul en texte** — un `<input>` dont le pavé offre `×` ou `x` (`data-pave-plus`, qui nomme aussi les touches du **pavé des tablettes**) — écrit **« × » pour « * »** (et pour « x » là où elle n'offre pas l'inconnue), le **x en italique arrondi** (police « ApfX », le x de KaTeX_Math), et la **touche x du pavé** en `<i>x</i>` : `caseCalculEcrire`, en capture sur le document, dans le moteur du pavé commun aux trois niveaux, suffit — rien à déclarer. Une formule qui veut des fractions empilées prend une case MathLive (raccourci `*` → `\times` réglé pour le niveau) | l'élève lit « 0,4*0,9 » comme du code ; un x droit, ou un x qui vaut ×, se confond avec le signe | « une case de calcul en texte écrit « × » pour « * », et le x en italique (case et touche du pavé) » |
| Sur ordinateur, le **clavier à l'écran écrit dans une case de calcul en texte** et reste ouvert quand on la clique — sa touche **« indice »** comprise ; **« a_n » tapé s'y écrit « aₙ »** — `clavierVersCase` et `caseIndices`, dans le moteur du pavé commun aux trois niveaux : rien à déclarer | le curseur quittait la case, le clavier se repliait, l'élève lisait « 1-a_n » (6.2.1, octobre 2026) | « 11 duodecies » du banc navigateur : « cliquer une case en texte ne replie pas le clavier à l'écran », « « a_n » tapé au clavier s'écrit « aₙ » dans une case de calcul » |
| La touche **« / » d'une case MathLive met tout le produit qui précède au numérateur**, comme la NumWorks (`3*4/2` → (3×4)/2 ; `(1+2)/3` → 1+2 sur 3, sans parenthèses) — sauf **une fraction déjà écrite** : le trait ne prend alors que le dernier facteur (`¼×2/` → ¼ × 2/□) : `#fraction-numworks`, fin de fichier, les trois niveaux, rien à déclarer | seul le 4 montait au numérateur, la ligne se lisait 3 × (4/2) | « 11 terdecies » du banc navigateur |
| Sur un clavier **AZERTY**, la touche **« < »** écrit « < » (et « > » avec Maj) dans toute case MathLive — MathLive lie son code physique `IntlBackslash` à l'entrée en mode LaTeX « \ » (le clavier britannique) ; `#touche-inferieur`, fin de fichier, les trois niveaux, retire ce raccourci au premier focus de chaque champ : rien à déclarer | « 1/5 < » s'écrivait « 1/5 \ », la case passait en mode LaTeX (8.1 de la Première, novembre 2026) | « 11 vicies » du banc navigateur |
| Au doigt (tablette, téléphone), un exercice de **vecteurs** (Seconde) qui fait **placer un point ou tracer un vecteur** montre la barre **« Je place »** : l'élève coche le point (ou le « départ », l'« arrivée » d'un vecteur), le premier coché d'office, et un toucher ne pose que ce qui est coché — `#pose-doigt`, un adaptateur `POSE_DOIGT[kind]` par moteur, la fonction de pose ouverte par `poseDoigt(kind,i,j)` | un toucher de trop retirait, reprenait ou recommençait un point sans que l'élève sache lequel | « 11 quaterdecies » du banc navigateur : « au doigt, chaque exercice de vecteurs qui fait poser un point ou tracer un vecteur a sa barre à cocher », « …un toucher pose (puis déplace) ce qui est coché et rien d'autre », « au doigt, le survol ne peint aucun point pâle sur la figure » |
| Les questions d'une séance se tirent par **`distinctes()`** — jamais deux fois les mêmes données | l'élève refait le même calcul dans la même séance | « aucune séance ne pose deux fois la même question » (banc principal, `tests/verifier.js`) |
| Un calcul de fractions (Seconde, Première) part de **fractions irréductibles** — seuls se dispensent, raison comprise, les exercices dont le sujet est la fraction réductible (`fractionsIrreductibles.sans`) | l'élève qui simplifie d'abord, à juste titre, est compté faux | « les fractions de départ d'un calcul de fractions sont irréductibles » (banc principal, `tests/verifier.js`) |
| Un **dessin** d'exercice est un **fichier** de `dessins/<niveau>/`, référencé par son chemin relatif — jamais une image en base64 dans la page (décision de Turquet, octobre 2026) | la page de Seconde pesait 4,9 Mo, dont 770 Ko de dessins téléchargés et analysés par chaque élève à chaque ouverture, même sans exercice Python | « aucune image n'est embarquée en base64 dans la page », « chaque dessin référencé par la page existe dans le dépôt », « aucun fichier des dossiers de dessins de la page n'est orphelin » (banc principal, `tests/verifier.js`) ; « chaque dessin d'un exercice est un fichier de dessins/, réellement chargé » (banc navigateur, section 9) |
| La note **enregistrée** est celle qui **s'affiche** — et elle s'affiche **sur 10, sans pourcentage** (fin d'exercice, historique, devoirs et fiches ; en soutien, la **note plafonnée** qui comptera : `afficherNoteFin`, `noteSur10Ligne`) — et le **crédit partiel** de chaque question y compte (décision de Turquet, octobre 2026) : en Terminale ; en Seconde et en Première il est **suspendu** (`CREDIT_PARTIEL_FIN`) tant que le compte de cases de `ptsEcran()` n'est pas une base de note sûre | l'élève lit « 6,4 / 10 » et le carnet « 6,5 » ; il lit « 8 / 10 » en soutien et le devoir lui en donne 4 | « la note enregistrée est celle qui s'affiche, sur chaque exercice mené à sa fin », « le crédit partiel d'une question compte dans la note finale » — ou, suspendu, « …reste suspendu à ce niveau : aucune note ne le compte » (banc des notes, `tests/notes.js` — chaque exercice du menu, dans un vrai Chromium) |
| Une question **corrigée** puis mise en **pause** ne se **rejuge** pas à la reprise : le brouillon range le verrou et la suite de la question (`snapshotTest` ; `marquerSuite()` là où « Question suivante » n'a pas encore de bouton), jamais une correction de la page (`captureBoxes` saute `sol`) | la reprise remettait les corrections vertes dans les cases comme des saisies : revérifiée, une copie fausse devenait parfaite et comptait deux fois (89 exercices en Seconde, 25 en Première, 9 en Terminale) | « une question corrigée puis mise en pause ne se rejuge pas à la reprise » (banc de la pause, `tests/pause.js` — chaque exercice du menu, dans un vrai Chromium) |

**Les couleurs de la vérification ont changé en août 2026** (décision de
Turquet) : ce qui est JUSTE se peint en **bleu**, ce qui est faux reste en
rouge, et la **correction** — la bonne réponse écrite par la page — est
**verte**. Avant, juste était vert et correction bleue : les paragraphes plus
anciens de ce fichier qui disent « la correction en bleu » ou « une copie
verte » racontent l'histoire avec les couleurs de leur époque — la RÈGLE
qu'ils enseignent reste vraie, seule l'encre a changé. Les classes, elles,
n'ont pas bougé : `ok`, `bad`, `sol` — c'est la feuille de styles qui a
tourné, et les étiquettes internes des contrôles (`peint()` rend 'vert' pour
`ok`) parlent toujours des CLASSES.
Ce qui a bougé AVEC les couleurs, parce que la sémantique l'exigeait : les
**révélations de la Terminale** (tvi, ef, eq, rc, tg, tx, ec, suites) ne
repeignent plus tout l'écran en « juste » — la case que l'élève avait juste
garde son `ok` bleu, celle qu'il avait fausse ou vide reçoit la valeur et la
classe `sol`, verte ; la note partielle relue à l'écran devient plus vraie, et
le garde-fou de `ptsRep` reste en ceinture. Même règle sur les **QCM à
cartes** (itq, ing, afq) et le plus petit ensemble (pge) : la bonne réponse
CHOISIE est bleue, la bonne réponse MONTRÉE est verte — deux familles ont
gagné leur règle `.sol` ce jour-là. Les pastilles ✓/✗, les messages de
verdict (`good`/`bad` sur le texte) et les marqueurs « fait » restent verts :
la demande porte sur les cases, et ces exceptions sont NOMMÉES dans le
contrôle. Le contrôle vit dans le banc navigateur (« 9 bis ») : il relit
CHAQUE règle CSS de verdict, résout ses `var(--…)` et classe chaque encre par
sa dominante — une famille ajoutée demain entre dans la feuille de styles,
donc dans le contrôle, sans rien déclarer. Éprouvé par sabotage des deux
côtés (un `.ok` reverdi, un `.sol` rebleui). Un piège de banc s'y est
montré : depuis l'imbrication CSS, TOUTE règle porte un `cssRules` (souvent
vide, mais truthy) — une récursion qui teste ce champ pour descendre dans les
`@media` avale alors chaque règle sans la lire, et le contrôle mesure zéro.
C'est son second bord (« la convention a des règles à tenir ») qui l'a
attrapé, à la première exécution : un contrôle qui n'a rien à mesurer ne
mesure rien, et doit le dire. Le **liseré bleu** de
{croiser-denominateurs} est devenu **violet** (`--crd-a`) : un liseré bleu à
côté de cases justes bleues aurait dit autre chose que ce qu'il dit.

**Deux autres règles ne se vérifient pas encore partout**, et le dire vaut
mieux que de le taire :

* **Une case juste ne rougit pas parce qu'une AUTRE est vide ou fausse.** Il
  faudrait, pour chaque exercice, savoir écrire une copie juste — ce que seul
  l'exercice témoin de chaque profil sait faire aujourd'hui (`navigateur.repondre`).
  Le bord voisin, lui, est tenu partout : la case vide qui rougit.
* **Le message d'erreur dit la vérité.** « Il faut le MÊME dénominateur »
  devant une copie dont il manque sept cases est un mensonge, et rien ne le
  mesure.

## Pièges éprouvés

Chacun a coûté une panne en production. Ils ne se voient pas à la relecture.

**Ce fichier ne porte que la RÈGLE ; la chronique vit dans `docs/journal/`** —
pourquoi chaque règle existe, ce qu'elle a coûté, par quel sabotage elle a été
éprouvée. Elle est dans le dépôt, entière et greppable, et rien n'en a été
réécrit : elle a seulement cessé d'être rechargée à chaque tour. **Avant de
toucher à un exercice, lis le fichier de son thème** ; avant de toucher à une
règle ci-dessous, lis le paragraphe qui la porte :
`grep -n "les premiers mots" docs/journal/*.md`.

### Infrastructure, comptes et base de données

`docs/journal/01-infrastructure-supabase.md`

- **Bloc CSS tronqué**
- **Supabase renvoie ses erreurs sans lever d'exception.**
- **`<!DOCTYPE html>`**
- **`esc()` ne protège pas un attribut `onclick`.**
- **L'authentification vit dans Supabase, pas dans la page.**
- **Les trois niveaux n'ont pas le même type d'identifiant.**
- **Une suppression que RLS refuse n'est pas une erreur.**
- **Une politique RLS grande ouverte annule toutes les autres.**
- **Un élève prévenu trop tard n'est pas prévenu.**
- **Supabase refuse tout mot de passe de moins de 6 caractères.**
- **Les codes font 6 chiffres, et la limitation de cadence de Supabase est le seul rempart.**
- **`DOMAINE_COMPTES` et `PREFIXE_CODE` sont écrits à deux endroits que rien ne relie**
- **La fonction Edge portait les gestes les plus lourds sans qu'aucun banc ne l'exécute.**
- **Une borne posée côté serveur coupe l'aide sans le dire.**
- **La fonction Edge ne se met jamais à jour toute seule.**
- **L'aide par IA tourne sur Claude Haiku 5.5, et sa fonction Edge a un banc qui l'exécute.**
- **Renommer un élève ne passe PAS par la fonction Edge, et c'est la leçon du paragraphe précédent prise à l'envers.**
- **Une sauvegarde remise en place casse la Première le lendemain.**
- **Un élève dé-relié se connecte parfaitement — et tout ce qui est à lui est refusé.**
- **La liste des prénoms s'affiche de nouveau avant le code, et le prix est nommé.**
- **L'éditeur SQL de Supabase n'affiche ni les NOTICE ni les tableaux intermédiaires.** Ce qu'un fichier collé doit faire lire passe par une erreur ou par son DERNIER `select`, jamais par une `NOTICE` seule.
- **Le plan gratuit de Supabase ne sauvegarde rien.**
- **Supabase ne rend jamais plus de 1000 lignes par requête — et il coupe EN SILENCE.** Toute lecture d'une table de résultats passe par `lireToutes()`.
- **Une table créée par une migration écrit ses `grant` — Supabase ne les donne plus d'office depuis le 30 octobre 2026.** Et un contrôle de `tests/base-controles.sql` la lit sous le rôle qui s'en sert.
- **Une bibliothèque du CDN se charge à une version exacte** (`@2.117.3`, jamais `@2`) — servie immuable, gardée un an ; et retirer des graisses aux polices Google ne fait rien gagner.
- **L'écran de connexion vit AVANT le reste de la page.** `#liste-avance` (en-tête) demande la liste, `#connexion-avance` (juste après `scr-login`) la dessine, `renderLoginNames()` reprend le prénom et le code ; rien ne se glisse avant eux. Toutes les notes de la classe se lisent par `lireNotesClasse()`.

### Conventions d'écran : énoncé, numéro, saisie, signalement

`docs/journal/02-conventions-ecran.md`

- **La classe de l'énoncé pose une étiquette « Énoncé ».**
- **Le numéro de l'exercice est en tête de son écran, et c'est `show()` qui l'y met.**
- **Les numéros d'exercice n'existent nulle part.**
- **Une copie d'écran jointe est FACULTATIVE, et tout le reste en découle.**
- **Un signalement d'élève est du texte libre tapé par un mineur, et le rejeu se fait sous le compte du professeur.**
- **Le professeur RÉPOND à un signalement, et c'est la lecture qu'il a fallu renverser.**
- **Puis l'élève EFFACE la réponse lue — « J'ai lu », et la conséquence assumée de la 008 tombe.** Migration 011 : DELETE de sa ligne répondue, et sur le stockage `remove()` exige aussi la LECTURE.
- **Le professeur revient aux signalements, à la hauteur où il les avait quittés.**
- **La case où l'élève ÉCRIT ne se colore pas.**
- **Puis la case ROUGE que l'élève modifie a PERDU SON ROUGE à la première frappe.** Levée sur « input », rien de retenu, le garde réarmé (`gardeLeverRouge`) ; une case déjà juste se re-juge toujours sous les doigts.
- **Puis aucune AUTRE case ne rougit tant que la case qu'on écrit n'est pas validée** (quittée, ou Entrée) — `gardeAutres`, les trois fichiers, rien à déclarer ; un rouge déjà validé reste. Témoin : le 6.5 de la Première (« 11 septdecies »).
- **La case rouge propose de COMPRENDRE l'erreur — et l'explication ne part que sur un clic.**
- **Puis la bulle est venue À CÔTÉ de la case, une flèche pointée sur elle.**
- **Puis la bulle GLISSE, et se RESSERRE plutôt que de retourner au coin.**
- **Puis la VÉRIFICATION a levé la bulle — et c'est la partie Algorithmique qui l'a montré.**
- **Puis la bulle a SUIVI la case que l'élève regarde — et le garde a rendu la main à la VÉRIFICATION.**
- **Puis la bulle s'est DÉPLACÉE à la main.** Saisie hors de ses boutons, elle perd sa flèche et reste où l'élève l'a posée (`bexpDeplacee`), jusqu'à une autre case ; une poignée ⠿ dans son coin le signale.
- **Puis la bulle a dit OÙ est la case.** `bexpContexte()` envoie le nom de la case (`aria-label`) et le texte de sa ligne, sans champs ni correction : sur une fiche à huit questions, le modèle expliquait une autre question.
- **Puis la bulle a proposé le PAS À PAS** (« 🪜 Pas à pas », toute case rouge, les trois niveaux) : une fenêtre hors de l'exercice, de NOUVELLES CASES à remplir étape par étape ; la méthode propre à la case si le niveau la nomme (`papFournir` — en Seconde, la réduction de deux termes ; en Terminale, le thème 10 entier, sans l'IA), sinon un plan du modèle (`PAP_MARQUE`) dont chaque case porte son CALCUL, que la page calcule et juge elle-même (`papEgal`) — jamais un verdict du modèle.
- **La bulle sait dans quel calcul est la case, et le pas à pas dessine ses fractions et ses exposants — dans TOUS les exercices.** `bexpAvant` (ce que l'écran écrit juste avant la case) et `bexpPlat` (une fraction part au modèle comme a/b, jamais `textContent`, qui lit « x²/16 » « x216 ») ; `papTexte` dessine le texte d'une étape ; `bexpFournir` (Terminale, thème 10) explique sans l'IA. Rien à déclarer ; contrôles universels, section 9.
- **`numeros()` ne passe que par trois entonnoirs.**
- **La flèche → passe à la case suivante en fin de saisie — dans TOUS les exercices.**
- **En entraînement, « Vérifier » avec des cases vides demande confirmation — dans TOUS les exercices.** `#confirmer-vides` ; les bancs la coupent par `window.confirmerCasesVides=false`.
- **En entraînement, une erreur de signe seule se corrige par l'élève — dans TOUS les exercices.** `#signe-indice` ; la vérification est rejouée sous garde, jamais un juge touché ; `click()` ne relance pas un clic en cours.
- **En soutien, une question bloquée se passe — dans TOUS les exercices.** `#passer-soutien` : « Passer à la suite (voir la correction) » revérifie comme en entraînement, le mode revient au soutien quand la correction est écrite ou au geste suivant.
- **Toute case d'un exercice ouvre le clavier de la page, jamais celui de l'appareil — dans TOUS les exercices.** `PAVE_CASES` ; les cases de mots ou de code se déclarent (`clavierAppareil`) ; chronique dans `docs/journal/15-clavier-et-tablette.md`.
- **Une case qui écrit un nombre avec son signe offre « + » au pavé — dans TOUS les exercices.** `data-pave-plus="+"` ; le pavé n'a que « − » d'office.
- **La photo prise avec le téléphone arrive sur l'ordinateur — à côté de TOUT dépôt d'image.** `#photo-telephone`, `photo.html`, migration 012 ; le téléphone ne se connecte pas.
- **Entrée au milieu d'une ligne la coupe en deux — dans TOUTE feuille de rédaction.** `#entree-coupe-ligne` ; la feuille en cases de texte de l'image rédigée coupe elle-même (`isdlTouche`) ; une autre feuille en texte reconstruite devrait en faire autant.
- **En Terminale, un exercice rédigé a « Vérifier » (sans note) et « Évaluer » (la note) — dans TOUT écran à feuille de rédaction, en entraînement.** `#verifier-evaluer` : la vérification de la page rejouée en soutien, puis défaite ; les bancs la coupent par `window.verifierEvaluerActif=false`.
- **En Terminale, la faute rougit au terme près et ce qui en découle est orange — dans TOUTE feuille de calcul.** `#faute-orange` : `FO_KINDS` (la cible ou « équations », l'énoncé) par famille ; la couleur ne part jamais au juge, elle s'efface à la frappe.
- **Une remarque de juge se tait à la première frappe — dans TOUS les exercices.** `#remarque-se-tait` ; elle commente ce qui la précède ; elle revient au départ de la case ou à la vérification.

### Verdicts, juges locaux et relecture par l'IA

`docs/journal/08-verdicts-et-juges.md`

- **Les phrases qui commentent une vérification par l'IA sont VERTES quand c'est bon, ROUGES quand c'est faux**
- **Et la même règle était PERDUE en Première et en Terminale — par deux portes différentes.**
- **Un verdict arithmétique ne se confie pas à un modèle.**
- **Un résidu invisible rend fausse une réponse juste.**
- **Le terme entier recopié dans une case de coefficient se NOMME.**

### Devoirs, fiches, notes et carnet du professeur

`docs/journal/09-devoirs-et-notes.md`

- **Une case juste se marque `ok`, jamais `good`.**
- **Deux exercices peuvent partager un moteur — mais pas leur identité.**
- **Un devoir peut allonger la séance des tables, dans des bornes.**
- **Les fiches de travail en classe sont des devoirs sous un autre nom — et c'est UNE table qui le dit.**
- **Deux réglages par exercice d'un devoir : le nombre de questions, et le plafond du soutien**
- **Sur le parcours du 1.6 (Première), « Questions » règle CHAQUE NIVEAU — la coupe générique y faisait pire que rien.**
- **LE BARÈME SUIT LA COUPE — sans quoi une copie PARFAITE est comptée fausse.**
- **LE RÉGLAGE « QUESTIONS » ALLONGE AUSSI LA SÉANCE — en Seconde, partout où le tirage le peut.** Un tirage principal par `distinctes()` lit `dmNbQuestions()`, jamais une constante nue.
- **Puis la Première a suivi, et son éditeur monte à 20** (`DM_NBQ_MAX`, une seule constante pour la liste, le setter et le tirage ; le parcours du 1.6 la lit par niveau).
- **Et les notes DÉJÀ enregistrées se réparent — celles qu'on peut PROUVER.**
- **La note d'un DEVOIR ENTIER se pose à la main — en Terminale.**
- **Un exercice BONUS vaut 1 point, et ne fait jamais dépasser le maximum.**
- **Puis le mot « BONUS » s'est ÉCRIT, et partout où l'exercice se montre.**
- **La Seconde et la Première ne changent pas, et c'est nommé**
- **Puis un SIGNALEMENT a mené à la note — et la Première a suivi, les trois niveaux.** Le signalement range son devoir (`_dm`) ; la Première pose ses notes dans le détail d'un élève.
- **Le carnet de notes du professeur : une moyenne par élève, un devoir par colonne.**
- **Supprimer un devoir ne perd plus ses notes : il s'ARCHIVE.**
- **Une fiche de travail se fait DANS L'ORDRE ; un devoir reste tout ouvert.**
- **Un devoir demande une fois chaque exercice, et tous sont ouverts.**
- **La note d'une FICHE se lit SUR 20 — celle d'un devoir reste en points bruts.**
- **L'ordre des exercices d'un DEVOIR se règle en Terminale — l'affichage, jamais un verrou.**
- **Et la Seconde a suivi — le ruban vaut pour les DEUX familles, le verrou pour une seule.**
- **Les TRAVAUX FACULTATIFS sont la seconde famille de devoirs de la Terminale — gérés comme les devoirs, rangés à part.**
- **Un élève connecté dans un autre onglet CHASSE la session du professeur, et la base répond 42501.**
- **Puis la page a REDEMANDÉ le mot de passe, sans quitter l'écran — les trois niveaux.** Toute écriture du professeur passe par `enProfesseur()` ; un refus de session ouvre la boîte, l'écriture repart ; `CONFIG_ERREUR` interdit de réécrire après une lecture ratée.
- **Puis le mot de passe a été GARDÉ DANS L'ONGLET, et la boîte n'est plus que le dernier recours.** `sessionStorage` (`CLE_MDP_ONGLET`), jamais `localStorage` ni la page ; posé à chaque porte, retiré par « Se déconnecter » ; `reconnexionSilencieuse()` avant la boîte.
- **L'écran du bilan ne bouge plus quand le professeur pose une note.**
- **Et la note du DEVOIR ENTIER est une note, elle aussi.**
- **« Mon bilan de notes » (📊, accueil, les trois niveaux) range les devoirs par trimestre ; un travail non obligatoire pas fait s'écrit « nn », jamais 0 — dans le carnet aussi.** `dmFacultatif()`, choix « Obligatoire | Facultatif » enregistré aussitôt, dans l'éditeur et la liste de tous les devoirs, lu par l'élève (`dmObligBadge`) ; la date d'un devoir est celle de son identifiant, `trimestre` la corrige. Tout champ ajouté à un devoir se recopie dans `ensureDevoir()` (et dans `saveDM()` en Première).
- **Les ÉVALUATIONS (Première) sont la troisième famille — à l'aveugle, une tentative, la copie corrigée publiée par le professeur.** Les exercices n'en savent rien : `#eval-aveugle` (fin de fichier) photographie l'écran corrigé et passe à la suite avant que le navigateur ne peigne ; la copie part avec la note (`enregistrerResultat`) et se relit nettoyée (`evalNettoyer`). Sa note est PROPORTIONNELLE aux cases justes (`creditPartielActif()`), en évaluation seulement ; une case que l'élève n'avait pas à écrire porte `.hors-note`.
- **Le devoir maison SUR PAPIER vit en Terminale et en Première (novembre 2026), un choix du devoir maison seul en Première.** Le circuit est le même ; une photo d'écrans rejoués se fait sous `REJEU`, sans quoi la garde du bouton « retour » (`#retour-navigateur`) reculait de deux entrées et l'élève quittait le site.
- **Tout un devoir maison se fait sur papier (Terminale, décembre 2026) : un PDF, une copie gardée sur l'appareil, une note PROPOSÉE sur 20 calculée par la page.** `dmtOuvrir` ; une ligne par exercice au professeur (`dmePayloadPapier`) ; les indices s'adossent aux modèles du site (`dmeAidesExercice`).
- **En Terminale, un devoir maison demande d'abord « En ligne » ou « Sur papier », sans nommer ses exercices.** `dmtCarteDevoir` ; toute porte vers un devoir (accueil, bilan, lien) passe par `ouvrirDevoirChoix`, le retour d'un exercice par `ouvrirDevoirDetail`.
- **Au doigt, un fichier fabriqué par la page (PDF, Word) ne s'ouvre jamais dans un autre onglet** : `dmeTelecharger` montre un panneau dans la page (`#dmePret`, partage et téléchargement) — la tablette endort la page derrière l'onglet.
- **La couleur d'une erreur se met DANS la formule, elle ne la coupe jamais** (copie relue par l'IA, écran, PDF et Word) : `dmcpBalisesEnMarques` ; une balise impossible à placer tombe, jamais l'écriture de l'élève.
- **Un brouillon étiqueté d'un devoir vaut une NOTE PROVISOIRE — et le bilan le dit « en cours ».** Un exercice fermé à la sonnerie sans « Voir mes résultats » ne laissait que son brouillon, compté nulle part.
- **Une note que la base REFUSE (session d'un autre compte du navigateur, jeton expiré, élève dé-relié) est gardée sur l'appareil et renvoyée — et l'écran de fin le dit (Première).** `envoiRate`, `envoyerNotesEnAttente()` en tête de `chargerMesResultats()` ; la Seconde et la Terminale ne l'ont pas encore (`lacunes`).
- **La note enregistrée est celle qui s'affiche — et un banc la tient PARTOUT.** Toute fin de séance passe par `noteFin()` (Seconde, Première — crédit partiel suspendu, `CREDIT_PARTIEL_FIN`) ou `acquisDe()`/`parfaitsDe()` (Terminale) : `details.note` porte la note, le pourcentage en découle ; un historique lit `noteDe(r)`, jamais `r.score`. `ptsEcran()` ne compte que les réponses (`.pose-fac, .dexp-facblock, .dq-mirror, .hors-note` exclus ; une réponse attendue non ouverte, `.pts-vide`, compte non juste) — sûr en Terminale ; en Seconde et en Première, pas encore (feuilles libres, cases vides hors entraînement, retenues).

### Aides, rappels, mise en page et navigation

`docs/journal/11-aides-et-interface.md`

- **Sur un téléphone (≤ 480 px), une ligne par exercice dans les listes, l'en-tête réduit à « Sortie », et « Vérifier » à portée — dans TOUS les exercices.** `#telephone`, rien à déclarer : la barre reconnaît un `.btn-primary` nommé « Vérifier… », « Valider… » ou « Évaluer… » et clique le vrai.
- **Les identifiants, eux, ne se renomment jamais.**
- **Sans balise `<form>`, le gestionnaire de mots de passe de Chrome fouille la page entière.**
- **Le bouton qui MÈNE à l'aide.**
- **« Montre-moi un exemple de rédaction de cet exercice. » est proposée partout.**
- **Le contexte de l'exercice part au modèle — et la clause de secret va avec.**
- **Et en TERMINALE, quatre exercices n'envoyaient que leur énoncé.**
- **Le modèle parle simplement, sans qu'on le lui demande.**
- **Un indice posé NU dans un conteneur flex remonte sur la ligne de sa lettre.**
- **Une case où l'élève écrit a la taille des nombres qui l'entourent.**
- **Une case MathLive grandit pour montrer tout ce qui y est écrit.**
- **Une fraction se lit empilée, ou elle ne se lit pas.**
- **Il n'y a plus aucun bouton « Explique-moi plus simplement ».**
- **Un bouton d'une fenêtre DÉTACHÉE ne trouve pas sa fonction tout seul.**
- **MathLive**
- **Un cadre prend la largeur de son plus large enfant — souvent son énoncé.**
- **Le bouton des tables n'est proposé que là où il SERT**
- **La fenêtre des tables de multiplication a deux bords opposés.**
- **Un enchaînement d'égalités se lit d'un trait.**
- **Puis l'étage des PARTIES est venu, et c'est le thème des Fonctions qui l'a réclamé.**
- **UN « = » NE SE SÉPARE JAMAIS DE LA CASE QU'IL ANNONCE.**
- **ET UN DÉFAUT EST PARTI EN LIGNE AVEC CE CORRECTIF — du CODE affiché à l'élève.**
- **Et le contrôle s'est pris en défaut deux fois avant la page.**
- **Une somme de fractions s'écrit en une seule ligne, et l'entier est un maillon.**
- **Et le CADRE lui-même prenait la colonne, pas l'écran.**
- **Le contrôle tient les deux bords, et n'en tenir qu'un ne tient rien**
- **La fenêtre « Soutien » se saisit n'importe où.**
- **Fenêtres d'aide détachées**
- **Une fenêtre d'aide FERMÉE doit se rouvrir — et « est-elle fermée ? » n'a pas de réponse au moment où on la pose.**
- **Les dessins vivent en FICHIERS, jamais en base64 dans la page.**
- **Le grand cadre de chaque écran et les cartes des menus ont le même bord fin et le même arrondi (`--cadre`, `--rayon`) ; le trait au marqueur a disparu (décembre 2026).**
- **Le trait de fraction couvre le produit qui le précède — comme la NumWorks.**
- **Un tangue encourage l'élève sans jamais couvrir une écriture, les cartes arrivent et la question suivante glisse** (`#tangue-js`, les trois pages, rien à déclarer) : il lit le verdict, il n'en rend aucun ; muet en évaluation ; les bancs le coupent par `window.animationsVives=false`.
- **Une cellule de tableau a un fond blanc, jamais transparent** (`:where(td,th)`, les trois pages, rien à déclarer).
- **Une parenthèse qui entoure une case est à sa hauteur** (`.par-case`, les trois pages) — tout nouvel exercice ; les anciens sont nommés (`parenthesesCases.anterieurs`).
- **Une parenthèse qui entoure une fraction est à sa hauteur** (`.par-case`, les trois pages, tous les exercices, rien à déclarer).
- **Une flèche ne passe jamais sur une écriture** (`flecheSansEcriture()`, Seconde et Première ; contrôle universel, rien à déclarer).
- **Une division que l'élève écrit dans une case s'écrit en fraction empilée — tout exercice NOUVEAU** : la case est un champ MathLive, jamais un `<input>` en texte (Turquet, décembre 2026 ; aucun contrôle universel encore).
- **La racine carrée s'écrit d'un seul trait, et le prime d'une écriture KaTeX se monte — dans TOUS les exercices** (`#racine-prime`, les trois pages, rien à déclarer ; `racDessin(h)` pour la source) : le √ en caractère n'a pas de barre ou ne la rejoint pas, le ′ de KaTeX_Main tombe au ras de la ligne (Turquet, décembre 2026, 11.1.1).
- **Le 1 devant x n'est jamais exigé, et les « = » d'une résolution d'équation sont alignés verticalement — tout exercice NOUVEAU** : la case du nombre devant x, vide, vaut 1 (« − » seul −1) ; les lignes d'une résolution en grille, le « = » dans sa colonne (Turquet, décembre 2026 ; premier exemple le 11.16 de la Seconde ; le « = » aligné est tenu par un contrôle universel depuis le 10.1 de la Terminale, le 1 vide non).
- **Les « = » d'une égalité poursuivie sont alignés, l'exposant d'une parenthèse haute est collé en haut, une récurrence à cases se pose dans la grille du 5.7.1 — tout exercice NOUVEAU** (Turquet, décembre 2026, au 10.1 de la Terminale ; contrôles universels, anciens nommés dans `tests/profils.js` — `docs/journal/14-terminale.md`).
- **Une étude de variations prend le tableau du 4.4.2 (question c) de la Terminale — tout exercice NOUVEAU** : les valeurs où f′ s'annule en cases, une ligne de signe par facteur de f′(x), celle de f′(x), les flèches ; ni limites ni valeurs des extremums dans le tableau (demandées à part si une autre question s'en sert), pas de passage par la parité (Turquet, décembre 2026 ; `dvcVarTab`, 10.2, 10.3, 10.6 et 10.7 ; aucun contrôle universel encore — `docs/journal/14-terminale.md`).
- **Un tableau de signes seul prend la même présentation, sans les flèches — tout exercice NOUVEAU** : les valeurs où f s'annule en cases à remplir, une ligne « Signe de … » par facteur, puis celle de f(x) (Turquet, décembre 2026 ; `dvcVarTab` sans `fleches`, premier exemple le 10.6, 1) b., de la Terminale ; aucun contrôle universel encore).
- **Le calcul d'une image écrit la fonction avec une case à la place de chaque x, puis continue — tout exercice NOUVEAU** : « f(0) = 3e^□/(e^□ + 1) = … » (Turquet, décembre 2026 ; premier exemple `B.x` au 10.2 de la Terminale, `docs/journal/14-terminale.md` ; aucun contrôle universel).
- **Les questions s'écrivent en gras et plus grand que le texte courant — tout exercice NOUVEAU** : chaque question numérotée prend le style de `.dvc-qt` (1,35 rem, graisse 800) ; une donnée qui n'est pas une question reste en texte courant (Turquet, décembre 2026 ; premiers exemples les 10.1 à 10.7 de la Terminale, aucun contrôle universel encore — `docs/journal/14-terminale.md`).
- **Les probabilités se présentent comme au 6.4.3 de la Terminale — tout exercice NOUVEAU** : la loi binomiale justifiée par ses phrases à trous (mots écrits par l'élève), un bouton « 🧮 Aide TI » à côté de chaque question qui se calcule à la calculatrice, et, quand c'est possible, les mêmes résolutions en cases (P(□ ∩ □) = □ × □ = □, P_□(□) en fraction, E avec une étape, le seuil par les deux méthodes) (Turquet, décembre 2026 ; `dvcLoiBin`, `dvcLgn`, `LBI_TI`, premiers exemples les 10.4 et 10.5 ; aucun contrôle universel encore — `docs/journal/14-terminale.md`).
- **« Au moins k » (loi binomiale) se calcule sans l'étape 1 − P(X ⩽ k − 1), sauf si l'énoncé l'exige — tout exercice NOUVEAU** : P(X ⩾ k) ≈ valeur, dans les cases, la correction et les indices ; l'élève qui écrit l'étape reste juste, la touche TI (1 − binomFRép) reste dans l'aide, et P(X ⩾ 1) = 1 − (1 − p)ⁿ en fonction de n la garde (Turquet, décembre 2026 ; 6.4.2, 6.4.6 et 6.4.7 de la Terminale — `docs/journal/20-terminale-probabilites.md`).
- **Une inéquation évidente ne se résout pas devant un tableau de signes — tout exercice NOUVEAU** : eˣ > 0, x² > 0, (eˣ + 1)³ > 0… ne sont ni posées, ni demandées, ni écrites par la page (« x² > 0, donc f′(x) a le signe de… ») ; le facteur garde sa ligne dans le tableau, où l'élève met des « + » ; seuls se résolvent les facteurs qui changent de signe (Turquet, décembre 2026 ; premiers exemples les 10.2, 10.3, 10.6 et 10.7 de la Terminale, aucun contrôle universel encore).
- **Le facteur qui change de signe se justifie par une INÉQUATION, résolue avant le tableau — tout exercice NOUVEAU** : « −3 ln x ⩾ 0 ⟺ ln x ⩽ 0 ⟺ x ⩽ 1 », le sens choisi par l'élève à chaque ligne ; l'équation « = 0 » seule donne la racine, pas les signes (Turquet, décembre 2026 ; premier exemple le 10.7, question 3, de la Terminale, aucun contrôle universel encore).
- **Dans une égalité, des cases qui remplacent des parties de la ligne du dessus se placent chacune sous sa partie — tout exercice NOUVEAU** : une accolade à la largeur de la partie, une flèche vers sa case, une couleur par partie, les « + » et les « = » en colonne, un court rappel à côté de la flèche (« formule du b. ») (Turquet, décembre 2026 ; premier exemple le 10.1, 4) c., de la Terminale, `.dvc-corr` et `dvcCorr` ; aucun contrôle universel encore).

### Séances : pause, abandon, branchements oubliés

`docs/journal/12-seances-et-branchements.md`

- **Portage depuis `terminale.html`**
- **Un brouillon de pause désigne quatre choses, pas une.**
- **Abandonner ne pose aucune note, et n'efface que la pause de son mode.**
- **Cinq oublis silencieux en ajoutant un exercice.**
- **Une question corrigée ne se rejuge plus après une pause.** Le brouillon range le verrou et la suite ; une correction dont le bouton « Question suivante » n'apparaît qu'après un autre geste (« ▶ Exécuter », une minuterie) nomme sa suite : `marquerSuite('nextXxx')`.
- **Un champ de question nommé `v` est invisible à `distincte()`** : `cleQuestion()` écarte les clés de `CLE_HORS` (`v`, `ci`, `g`, `opts`…). Des données rangées sous ces noms ne distinguent plus deux questions — la séance peut poser deux fois la même (1.15 de la Première, `docs/journal/03-calcul-pose.md`).
- **« Sortie » (en-tête, `#sortieLien`) remplace « Mettre en pause » et « Abandonner », et « Reprendre » demande « Continuer » ou « Recommencer ».** Bloc `#sortie-reprise` ; la sortie est une pause (`pauseTest`), la carte appelle `choisirReprise(mode)` — sauf l'évaluation de la Première, une seule tentative. Banc : `tests/sortie.js`. Le bouton « retour » du navigateur fait « Sortie » pendant un exercice (`#retour-navigateur`, une garde dans l'historique tant que `#sortieLien` se montre), et ramène en arrière sur le site ailleurs.

### Cours en PDF, porte du professeur et portail

`docs/journal/13-professeur-et-portail.md`

- **Un PDF déposé vit à deux endroits, et le second se perd en silence.**
- **« Mon tangue et son lagon » (Seconde) : les letchis se recalculent depuis les résultats, la base ne garde que les achats.** `#tangue-lagon`, migration 016 ; jamais dans une note.
- **Ces PDF ne s'affichent PAS dans cette application, mais sur le portail**
- **La porte du professeur n'a plus de poignée.**

### Clavier mathématique, pavé numérique et tablettes

`docs/journal/15-clavier-et-tablette.md`

- **Huit écrans de la Terminale n'offraient aucun bouton pour le clavier mathématique.**
- **Sur tablette, le clavier du système recouvre la moitié de l'écran pour taper trois chiffres.**
- **Le pavé compact de la Première sert aussi ses cases MathLive — et change de forme avec l'orientation.**
- **Puis le paysage est revenu à UNE rangée**
- **Puis les commandes du bas ont rejoint le pavé**
- **Puis le pavé est devenu AUSSI LARGE QUE L'ÉCRAN LE PERMET.**
- **La touche « ⏎ » du clavier à l'écran VALIDE — et en paysage, le clavier tient sur DEUX rangées.**
- **Puis, en PORTRAIT sur une tablette, le clavier tient sur TROIS rangées.**
- **Puis la Seconde, le jour même : « fais pareil pour la Seconde ».**
- **Et la TERMINALE, le lendemain : « fais pareil pour la terminale ».**
- **Puis le clavier de la Seconde a commencé à sa PREMIÈRE RANGÉE.**
- **Puis le pavé sur une ligne a pris la FORME DU CLAVIER — en Seconde et en Première.** Les cases `pm-mf` reçoivent le vrai clavier (`PAVE_MF` vide) ; les cases numériques simples, un pavé ancré de la même forme, touches utiles seulement (`pave.forme`).
- **En Terminale, un seul clavier sur tablette : toute case que servait le pavé ouvre le clavier mathématique.** `#clavier-unique`, rien à déclarer ; le pavé ne reste que pour le code de connexion et en secours ; les bancs du pavé le coupent par `window.clavierUniqueActif=false`.
- **Sur tablette, la feuille de calcul libre écrit plus petit.**
- **La touche « = » est sur le clavier mathématique à l'écran**
- **Sur un TÉLÉPHONE en portrait, les touches du clavier mathématique sont RÉDUITES — et ses deux couches se nomment « clavier A » et « clavier B ».**
- **Sur un TÉLÉPHONE en portrait, le pavé de la Terminale se replie sur DEUX rangées — et aucun pavé ne sort de l'écran.**
- **Puis le clavier de la Terminale s'est partagé en deux couches lisibles, et ses touches ont maigri sur tablette.**
- **Puis la TABLETTE COUCHÉE a pris la forme courte, et un exercice sur les limites a rendu ses quatre touches au clavier A.**
- **Une case où l'élève écrit une LIMITE est un champ mathématique — le clavier du 3.5.**
- **Sur tablette, la page s'installe comme une application — et sur tablette seulement.**
- **Sur tablette, la police de TOUTE la page est réduite à 90 % — par une seule règle.**
- **Puis, sur tablette, la CHAÎNE À NOMBRES a écrit plus petit que le reste — la case et ce qui l'entoure, du même facteur.**
- **Et un défaut d'à côté s'est vu en mesurant : le 2.5.2 écrivait ses cases trois fois plus petites que ses nombres.**
- **Puis la tablette a proposé un RACCOURCI, pas une installation — et le manifeste n'y était pour rien.**
- **Puis « ne marche toujours pas » — et la tablette a fini par dire le contraire, à condition de lui demander à ELLE.**
- **Puis la barre du bas a disparu — en PREMIÈRE seulement, et le prix est nommé.**
- **Et la bande du bas appartient au SYSTÈME : la Première y descendait.**
- **LE CLAVIER ANCRÉ PREND LE BAS, LES COMMANDES MONTENT EN HAUT.**
- **Là où l'élève rédige en MOTS, le clavier C porte les lettres.** (En Première et en Seconde, où le clavier n'a qu'une couche, c'est le clavier B.)
- **Puis les lettres sont venues PARTOUT, majuscules comprises, et le pavé a gagné « abc ».** Toute case MathLive d'un exercice (`kbLettres`), toute case du pavé (`paveClavierSysteme`) : aucun caractère n'est intapable au doigt.
- **Sur ordinateur, le clavier à l'écran écrit aussi dans une case de calcul en TEXTE, et « a_n » s'y écrit « aₙ ».** `clavierVersCase` (moteur du pavé) : le clavier flottant ne se replie plus au clic d'une case en texte, ses touches s'y écrivent.
- **La touche « < » d'un clavier AZERTY ouvrait le mode LaTeX de MathLive — dans toute case, aux trois niveaux.** `#touche-inferieur` retire le raccourci `[IntlBackslash]` de chaque champ.
- **Un second curseur « en exposant » clignotait dans toute case MathLive — le curseur natif du sink.** `FIELD_FIX_CSS` : `.ML__keyboard-sink{caret-color:transparent}`, les trois niveaux.
- **Une fenêtre qui change de HAUTEUR n'a pas tourné : la barre d'adresse de Safari se replie.** `kbOnRotate` ne reconstruit le clavier que si la LARGEUR change, aux trois niveaux (« 11 quatertricies »).
- **MathLive est servi par le site (`bibliotheques/`), et son absence se dit.** `#mathlive-secours` : secours `esm.run`, puis bandeau « Recharger la page » ; demandé à une adresse à part, il pouvait manquer dans Safari seul, chaque case morte sans un mot (« 11 quinquatricies »).
- **Le pavé des écrans tactiles est ANCRÉ AU BAS de l'écran, aux trois niveaux — et `#paveNum[hidden]` porte `!important`.** En Terminale il flottait à 96 px du bord (au milieu d'un téléphone couché) ; et sur un téléphone debout, une règle `body.pave-actif #paveNum{display:grid}` plus spécifique que `[hidden]{display:none}` le gardait affiché sous le clavier MathLive. Contrôle universel : banc navigateur, « sur un téléphone debout / couché, le pavé est ancré au bas de l'écran… » et « …le pavé refermé disparaît vraiment de l'écran ».

### Vérification, bancs de test et numérotation des sections

`docs/journal/17-verification-et-bancs.md`

- **La même erreur, huit fois, n'est pas huit mesures.**
- **Deux bancs jsdom ne se lancent pas EN MÊME TEMPS.**
- **Puis les trois bancs jsdom ont joué de front, chacun dans son dossier temporaire.**
- **Puis la Seconde a rendu dix minutes à chacun de ses deux bancs — mesurées contrôle par contrôle, jamais devinées.**
- **Puis l'action a donné la mesure propre, et le répit s'est allongé à 1,2 s.**
- **Un bug trouvé devient un contrôle.**
- **Une clé écrite deux fois dans `tests/profils.js` ne casse rien — elle gagne.**
- **Un NUMÉRO de section du banc ne désigne qu'une section — et un en-tête qui n'imprime pas son titre est pire qu'un titre absent.**
- **Un contrôle qui ne s'applique pas se déclare, il ne se retire pas.**
- **Une fonction déclarée deux fois au niveau global écrase la première en silence.**
- **Le banc jsdom tourne avec un tas de 6 Go dans l'action** (`--max-old-space-size=6144`), en marge : le remède au débordement est la délivrance des relevés des `MutationObserver` après chaque contrôle.
- **Un banc qui s'arrête AVANT son verdict sortait VERT.** Le code de sortie de `tests/verifier.js` n'est 0 que si le verdict a été rendu (`verdictRendu`) ; une chaîne asynchrone qui ne rend jamais la main est un échec, et le dit.
- **Un banc jsdom qui ne rend jamais la main garde chaque nœud retiré.** Les relevés des `MutationObserver` se délivrent après chaque contrôle (`__viderObservateurs()`, `tests/harnais.js`) ; sans quoi la Seconde épuise les 4 Go de l'action.
- **Un identifiant ne sert qu'une fois dans tout le document.** `getElementById` rend le premier, même sur un écran caché ; `releverDoublons` le relit sur chaque exercice.
- **Une réponse « fausse » écrite dans un contrôle l'est pour TOUS les tirages.** Sur une question tirée au sort, elle se calcule à partir de la bonne (`bonne + 7`) ou ne peut pas être une réponse (`7919`, une lettre) ; jamais un nombre plausible (77, 9, 5), sauf sur une question fixée d'avance. Un contrôle qui rougit sans raison se cherche par les rejeux : `npm run test:rejeux -- terminale.html`.
- **Un contrôle qui TAPE au clavier attend que la case ait le focus, puis relit ce qu'elle a reçu.** Sous charge, MathLive prend le focus en retard et les touches partent dans la case précédente : un contrôle qui tape à l'aveugle rougit au hasard.

### La chronique des exercices, thème par thème

Un exercice ajouté demain se lit d'abord ici : le tirage, le juge, les bords
tenus, les sabotages qui les ont éprouvés.

- Opérations posées et calcul mental (Première, et Seconde depuis septembre 2026) — `docs/journal/03-calcul-pose.md`
- Seconde — intervalles et ordre des nombres — `docs/journal/04-seconde-intervalles.md`
- Seconde — fonctions, courbes et tableaux — `docs/journal/05-seconde-fonctions.md`
- Seconde — algorithmique et Python — `docs/journal/06-seconde-python.md`
- Fractions (Seconde et Première) — `docs/journal/07-fractions.md`
- Pourcentages, évolutions et coefficients (Première, et Seconde depuis septembre 2026) — `docs/journal/10-premiere-pourcentages.md`
- Terminale — dérivées, suites, récurrences et TVI — `docs/journal/14-terminale.md`
- Seconde — calcul littéral (thème 7 : les nombres relatifs, somme et produit, réduire une somme, développer avec la distributivité, simple puis double, puis double sans les flèches, puis simple sans les flèches et dans l'ordre qu'on veut, le vrai ou faux sur des erreurs d’élèves, calculer une expression pour une valeur, puis développer et réduire une somme de produits dans une rangée, le signe − devant une parenthèse, avec puis sans les flèches ; et en Première, le thème 5 : les 7.8 à 7.10, les 7.9 et 7.10 suivis de leur question rédigée ; puis le sous-thème 1.2 « Nombres relatifs », neuf exercices de la Seconde portés) — `docs/journal/16-seconde-calcul-litteral.md`
- Première — probabilités (thème 3 : lire une probabilité, le tableau à double entrée, le sens d’une probabilité, le tableau à trois colonnes, les pourcentages, l’indépendance, les automatismes ; puis la fiche en deux parties, probabilités puis fréquences, sur un tableau d’effectifs à compléter, et sa jumelle aux fractions seules ; puis la réunion A ∪ D case par case, la case coloriée à la validation, puis P(A ∪ D), et une seconde partie où l'on clique les trois cases de A ∪ B ; puis la fiche aux fractions seules avec P(A ∪ D) et un coup de pouce devant chaque question) — `docs/journal/18-premiere-probabilites.md`
- Première — étude de fonction (thème 6 : le tableau de signes lu sur une courbe, les signes + et − écrits sur le dessin, le tableau à compléter et l’équation f(x) = 0 ; puis l'image et les antécédents d'un nombre en cinq temps : l'image avec le chemin en pointillés animé jusqu'à la courbe puis jusqu'à l'axe des ordonnées, le mot « image », l'image sans chemin, les antécédents avec le chemin inverse animé, les antécédents sans chemin, l'image et les antécédents sur le même graphique, puis une dernière question sans points rouges ; le 6.4, cette dernière question seule, six fois, sans points rouges ni chemin) ; puis tracer la droite d'une fonction affine : les images, les deux points rouges tant qu'ils sont mal placés, la règle, la droite d'un clic sur chaque point, l'antécédent lu puis calculé règle par règle, les bulles de soutien, le tableau de signes ; puis le même exercice aux calculs rédigés, une case par ligne, Entrée ouvre la suivante, toute équation équivalente acceptée, la droite seule à la question 5 ; puis l'image d'un nombre par une fonction du second degré, la fiche à ses valeurs, flèches et accolades, les termes recopiés sur la ligne du dessous écrits tout seuls ; puis le 6.5 avec un « Coup de pouce » sous chaque question rédigée autrement qu'au 6.3, qui la montre comme au 6.3 et s'enlève ; puis l'image par une fonction du second degré aux calculs rédigés, carrés compris, chaque question avec un coup de pouce en cases et le retour à la rédaction ; le thème entier copié en Seconde (thème 12, décembre 2026) — `docs/journal/22-premiere-etude-fonction.md`
- Première — suites (thème 7 : augmentation régulière, le tableau, la valeur au bout de N pas, le pas du seuil — la fiche « augmentation tableau », le pas uniquement un multiple de 10 de 10 à 100 — 10 à 30 au premier exemple, 40 à 90 au deuxième —, les cases suivantes qui recopient la donnée, les deux méthodes de la question 2 dont le tableau à compléter sur trois lignes au moins, la pose facultative de l'opération à côté de la case cliquée — tableaux, résultat de la question 2, écart de la question 3 —, le jour de départ des dates tiré avec la question, les miroirs sans pointillé ; puis le 7.2 rédigé, et le 7.3 avec un coup de pouce qui montre la question du 7.1) — `docs/journal/23-premiere-suites.md`
- Terminale — probabilités (thème 6 : l'arbre pondéré, tous les calculs ; l'arbre de la fiche, ses cinq situations et les calculs détaillés ; comprendre une question, associer phrase et formule ; l'exercice de bac, l'événement puis la formule choisis avant le calcul ; les sept exercices de bac, choisis par leur numéro ; puis la partie « Probabilités et suites » : l'arbre qui se répète, la récurrence ou la suite auxiliaire, la limite et le seuil ; puis la partie « Variable aléatoire » : l'arbre avec remise à compléter, la loi du gain, l'espérance, la variance et l'écart type, les interprétations choisies parmi des phrases) ; puis la partie « Loi binomiale » : la fiche, les phrases à trous écrites sans proposition, P(X = k), P(X ≤ k), P(X ≥ k) au millième avec l'aide TI à côté de chaque question, E et V avec au moins une étape, l'interprétation de E jugée par ses précisions, puis le seuil « au moins un » à la calculatrice et par ln ; puis la même fiche rédigée, une feuille par question, les indices du mot ou de l’étape qui manque, la formule de P(X = k) non exigée, ≤ ≥ ≈ et la combinaison en colonne en boutons et au clavier, la méthode de la dernière question au choix, étapes sautées permises ; et un bouton « Synthèse » qui ouvre la fiche de synthèse en couleurs ; puis la fiche « Synthèse proba » : l'arbre (événements contraires en phrase, tableau écriture/traduction aux lettres en cases, arbre, intersections, P(B), P_B(A)) suivi des deux parties du 6.4.1, un « Indice » à côté de chaque question ; puis l’exercice de bac d’un devoir maison : l’arbre du 6.1.5, la loi binomiale du 6.4.1, le seuil et la table d’un programme Python, un bouton « Indice » par question ; puis le même exercice rédigé, l’arbre construit par l’élève (＋ et une méthode pas à pas) ; puis la « Synthèse proba » rédigée, chaque égalité écrite jugée vraie ou fausse, l’arbre construit par l’élève (➕ trace deux branches, chaque nœud nommé dans une liste) ; puis le devoir « loi conditionnelle et binomiale » rédigé : un test de dépistage, l’arbre construit, le résultat erroné, l’écart type, sept probabilités dont P(a ≤ X ≤ b), le programme seuil(M), l’inéquation par ln — `docs/journal/20-terminale-probabilites.md`
- Terminale — géométrie dans l'espace (thème 7 : les coordonnées lues sur un repère en perspective, le milieu, le vecteur et la longueur, la fiche « vecteur 1 » ; puis le milieu, les vecteurs, les longueurs et le triangle rectangle, la fiche « vecteur 2 » ; puis l'équation paramétrique d'une droite et l'appartenance d'un point, la fiche « vecteurs 3 » ; deux droites parallèles ?, la fiche « vecteur 5 » ; deux droites sécantes et leur point d'intersection, la fiche « vecteurs 6 » ; puis le cube, ses coordonnées, ses vecteurs et les points à placer sur une arête ou son prolongement, la fiche « vecteurs 4 » ; deux droites d'un pavé, parallèles, sécantes ou non coplanaires, tracées sur la figure, la fiche « vecteur 7 » ; deux droites coplanaires ?, parallèles puis sécantes, la fiche « vecteurs 8 » ; le cube en quatre parties — équations de droites, parallèles, sécantes, le point d'intersection placé, le triangle rectangle, la fiche « vecteur 8 » ; reconnaître une équation paramétrique de droite, la fiche « vecteur 10 » ; trois points alignés, ou un plan ?, la fiche « vecteur 9 » ; la section d'un cube par un plan, construite sur la figure — droites, segments, intersections de l'espace, parallèles sur la face opposée, chaque morceau de la section en rouge —, la fiche « section espace », puis la même section étape par étape, les outils inutiles grisés, puis sans aucune indication ; puis un exercice de bac en cinq parties sur le cube — coordonnées, la droite (IK), un point P, une autre représentation, (IK) et (d) non coplanaires, I, J, K à placer, la section sur le moteur du 7.1.14) — `docs/journal/21-terminale-espace.md`
- Terminale — équations différentielles (thème 8 : vérifier qu'une fonction est solution, la fiche « équa diff » — y′ = ay + cx + d, y′ = ay + me^(ax) avec la dérivée du produit posée comme au 4.1.1, y′ = P′(x)y et ke^(P(x)) ; aucun logarithme) — `docs/journal/24-terminale-equations-differentielles.md`
- Première — synthèses (thème 8 : le bac blanc, ses douze automatismes rédigés, chacun avec un « Coup de pouce » qui ouvre la question en cases sur l'écran de l'exercice modèle ; le 2.1.3 en deux étapes pour la question 5) — `docs/journal/25-premiere-syntheses.md`
- Seconde — vecteurs (thème 8 : l'image d'un point par une translation sur une grille, le tableau des vecteurs égaux, les vecteurs égaux d'une figure, la translation d'un point sur quadrillage, le quatrième point d'un parallélogramme, le point qui manque à une égalité de vecteurs et le nom du parallélogramme, la somme de deux vecteurs, la relation de Chasles, Chasles avec trois vecteurs, écrire plus simplement une somme de vecteurs, le point défini par une somme de vecteurs dans un repère, Chasles sur une droite jusqu’au vecteur nul, la relation de Chasles sans figure, le point construit par une somme de vecteurs, le point construit par une somme ou une différence de deux vecteurs, les vecteurs égaux à u⃗, v⃗, w⃗ à tracer à la souris, les vecteurs opposés −u⃗, −v⃗, −w⃗ à tracer, la somme de deux vecteurs sans étapes, l'image d'un triangle dans un pavage, le vrai ou faux sur une figure à pièges, les milieux d'un triangle et les vecteurs égaux, insérer un point par la relation de Chasles, démontrer qu'un quadrilatère est un parallélogramme, le point dont on connaît l'image par une translation, démontrer une égalité avec Chasles, lire une somme de vecteurs sur un dessin, trois vecteurs bout à bout, comparer deux vecteurs critère par critère, égaux ou pas et la justification, trouver un vecteur égal sur la figure du 8.2.2 — le vecteur donné tracé en orange, celui de l'élève en violet, deux translations à la suite, la règle du parallélogramme, démontrer une égalité en insérant un point, le point G tel que GA⃗ + GB⃗ + GC⃗ = 0⃗ — G rouge tant qu'il n'est pas à sa place, puis les trois flèches bout à bout) ; puis le sous-thème des vecteurs colinéaires : construire k u⃗, reconnaître k u⃗, k v⃗ ou k w⃗ avec k entier puis décimal ou fraction, colinéaires ou non, puis, sans coordonnées, même sens ou plus long, placer un point par AM⃗ = kAB⃗, associer phrase et égalité, démontrer un parallélisme, puis le démontrer étape par étape, justification choisie à chaque ligne, et démontrer une égalité avec des réels, figure des vecteurs à l’appui ; puis le sous-thème des coordonnées de vecteurs : lire les coordonnées de vecteurs décomposés, retrouver un vecteur par ses coordonnées, la fiche « vecteur coord 1 », puis les lire sans la décomposition ; calculer les coordonnées d'un vecteur, fin − début, les points placés comme au 8.2.5, la fiche « coord vect différence » ; deux vecteurs égaux par leurs coordonnées, donc un parallélogramme, la fiche « vecteur coord parallélogramme » ; tracer un vecteur donné par ses coordonnées, au geste du 8.3.1, puis avec sa décomposition grise et noire pendant le tracé ; calculer le quatrième point M d'un parallélogramme par BA⃗ = CM⃗, puis M placé pour vérifier et ABCM tracé, la fiche « parallélogramme 2 » ; démontrer que ABCD est un parallélogramme, les lettres placées sur un schéma, deux vecteurs égaux tracés dès qu'ils sont nommés, la fiche « parallélogramme » ; le quatrième point M avec le schéma A, B, C, M et les deux vecteurs égaux choisis par l'élève, le second finissant sur M, puis le calcul et le repère du 8.4.7 ; le point d'une somme de vecteurs, construit par le glisser du 8.2.5 puis calculé comme au 8.4.7, sans l'autre méthode, sur des points tirés, jamais ceux de la fiche « coord vect somme », puis le même exercice où l'élève place d'abord les quatre points et trace les deux vecteurs, aux gestes du 8.4.4 ; colinéaires par les coordonnées, la fiche « colinéaire et coordonnées », ses cinq cas alternés — parallèles ou non, alignés ou non, parallélogramme —, la figure posée d'abord, puis fin − début et le produit en croix ; puis un devoir surveillé, cinq questions sur les mêmes points, chacune sur le moteur de son exercice (q.kd), F décimal, le même graphique ; puis le même devoir sans dessin, aux coordonnées fractionnaires, l'étape du même dénominateur dans chaque calcul qui la demande, les deux points réécrits avant chaque vecteur, une fraction recopiée en deux cases, le « + » d'un négatif soustrait, le résultat en deux cases puis simplifié, les quatre propositions — `docs/journal/19-seconde-vecteurs.md`
- Terminale — primitives et intégrales (thème 11 : les trois tableaux de la fiche côte à côte, en une question — dérivées usuelles, dérivées de fonctions composées, primitives de u′eᵘ… —, chaque case un menu de quatre propositions dessinées, fractions empilées et radical d'un seul trait, la bonne et trois leurres tirés des erreurs attendues ; puis choisir d'abord la ligne du tableau des primitives — f(ax + b), puis u′e^u, u′/u, u′ × u, u′/u², u′/√u —, puis écrire F, jugée en la dérivant ; puis les cartes qui se retournent sur la dérivée qui prouve le choix, u′ en violet ; colorier u en orange et u′ en violet dans f, puis le facteur k qui manque, la courbe de l'écriture de l'élève posée sur celle de f ; les courbes de f et de F, la pente de la tangente d'une candidate reportée sous la courbe de f ; puis la fiche « faire apparaître la formule » : la colonne du tableau, le facteur et u′ à compléter, la flèche « dérivée » et l'accolade « Primitive » en gris, la dernière question sans aide) — `docs/journal/31-terminale-primitives.md`
- Terminale — dénombrement (thème 12 : la fiche 3, factorielle n! — un produit écrit n! puis calculé à la calculatrice, les quotients de factorielles à simplifier, un produit d'entiers qui se suivent transformé en quotient ; les facteurs d'un produit acceptés dans tout ordre ; puis deux ensembles et leur diagramme, la fiche « dénombrement 2 » — les nombres placés sur le diagramme, card(A ∪ B) + card(R) = card(Ω), puis card(A ∩ B) par la formule, une accolade et une flèche sous chaque terme, onze situations ; puis « combinaison ou arrangement ? » — l'ordre est-il important, la méthode, le calcul, « Je ne sais pas » qui ouvre les aides une à une, les touches de la TI et de la NumWorks, une synthèse) — `docs/journal/32-terminale-denombrement.md`
- Seconde — SNT (thème 10, sous-thème « Réseaux sociaux », d'après le carnet « Graphes et réseaux sociaux » : la topologie d'un réseau — étoile, anneau, arbre ou maillée ; l'ordre et le tableau des distances ; l'excentricité, le centre, le rayon, le bord et le diamètre ; le groupe d'amis décrit par des phrases, son graphe montré après la correction ; puis le sous-thème « Données structurées » : la fiche « historique, généralités » entière, ses deux vidéos dans un cadre à cliquer, notée sur 20 par un juge local par idées, la correction de ce qui manque proposée à 90 % de cases justes ; puis la fiche « format de fichier et métadonnées », un bouton « Indice » à côté de chaque question, le collage refusé, des indices nommant l'erreur dans la table et les répertoires CSV et JSON ; puis la fiche « le cloud » : deux vidéos, les logos des clouds, le coût annuel et le cloud le moins cher, un « Indice » par question) — `docs/journal/28-seconde-snt.md`
- Terminale — logarithme népérien (thème 9 : l'étude de ln(ax + b) + cx + d, puis celle de ax(ln x)², extremums en e⁻² et 1 — la dérivée en cases comme au 4.1.1 puis au même dénominateur, le tableau du 4.4.2, la valeur du maximum ; a = ±1 et c = −a, imposés par les deux conditions entières ; puis ln(ax + b) + cx², extremums d'abscisses entières — c = 1/(2r1r2), Δ et deux racines dont une seule parfois dans I, un maximum ou un maximum et un minimum ; puis démontrer une égalité avec les propriétés de ln, six exemples de la fiche, avec les étapes à trous du modèle ou sans étape, une égalité juste par ligne jusqu'à la forme de l'énoncé ; puis résoudre ln(ax + b) = 0 et c ln(±x + b) + d = 0, avec les étapes ⟺ de la fiche ou sans étape, toute équation équivalente sur l'ensemble de définition acceptée ; puis le signe de f′ avec ln ou exp, alternés, résolu comme la fiche — e^(ln x) = x, ln(eˣ) = x —, la courbe de f′ au choix, les tableaux de signes et de variations, la chaîne arrêtée net quand l'inéquation est vraie sur ℝ ou sans solution ; puis l'étude de m(ax + b) ln(ax + b) + px + k, f′(x) = c ln(ax + b) − d, la dérivée d'un produit case par case, le signe de f′ résolu comme au 9.1.3, l'extremum en x₀ entier puis en (e − b)/a, et celle de (a ln x + b)/x, la dérivée d'un quotient, l'extremum en 1/e, 1, e ou e² ; puis ln(u) + ln(v) = … sur I, solutions entières, avec les étapes de la fiche — développe, réduis, Δ, les racines dans I — ou sans étape, toute équation équivalente sur I acceptée ; puis résoudre e^(…) − k = 0, avec les étapes de la fiche ou sans étape, toute équation équivalente acceptée ; puis la même étude que le 9.1.5 rédigée, la dérivée ligne par ligne, le tableau construit par l’élève avec les facteurs de f′(x), les valeurs exactes, une photo par question ; puis celle du 9.1.6, (a ln x + b)/x, présentée comme le 9.1.7 ; puis celle du 9.1.2, ax(ln x)², présentée comme le 9.1.7, extremums en e⁻² et 1 ; puis un exercice de bac rédigé sur ln x / x — une partie A sur la courbe et sa tangente en 1, f(1), f′(1), a et b, puis la limite conjecturée et l'asymptote, la dérivée, les variations, le TVI et α à 10⁻² près, une primitive et la convexité, jugés en mots ligne par ligne) — `docs/journal/27-terminale-logarithme.md`
- Seconde — fonctions affines (thème 11 : l'exemple de la fiche, une question par partie sur la même fonction — affine, coefficient directeur et ordonnée à l'origine fléchés, le tableau de valeurs et ses bulles « + … », un antécédent résolu avec flèche et accolade, les points placés colonne par colonne, rouges et bloquants quand ils sont faux, la droite, le tableau de variation et de signes du 1.3 de la Terminale, l'image et l'antécédent de 0 ; puis la fiche 1, le graphique donné, le tableau de valeurs lu dessus et ses bulles « + … » au-dessus et au-dessous, les trois premiers quotients (f(b) − f(a))/(b − a) ; puis les huit autres exercices du thème 9 de la Première, portés en 11.3 à 11.10 ; puis tracer la droite comme au 11.8, le coefficient directeur en fraction ou nul, les deux étages écrits par l'élève, la hauteur nulle sautée ; puis deux droites tracées comme au 11.8, leur point d'intersection lu — pointillés, coordonnée fausse rouge et bloquante — puis calculé ligne par ligne comme la fiche, A entier ou à « ,5 », un bouton « Indice » ; puis le même point par le calcul seul, rédigé ligne par ligne dans un seul champ, étapes sautées et aucune phrase, la photo de la feuille recopiée comme en Terminale ; puis le 9.16 de la Première, la droite lue sur le dessin en trois QCM) — `docs/journal/29-seconde-fonctions-affines.md`
- Première — fonctions affines (thème 9 : croissante ou décroissante, quatre fonctions par question comme la fiche, dont 5 − 2x et −5 + 2x, justifié par a = … > 0 ou < 0 ; puis l'expression d'une fonction affine lue sur sa droite, L et h complétés sur le dessin, les flèches en pointillés vers f(x) = □/□ x □, puis le coefficient directeur et l'ordonnée à l'origine ; puis l'exemple de la fiche du 11.1 de la Seconde, question par question, noté à la question ; les pointillés du 9.2 en couloirs, sans croisement ni passage sur f(x) = ; puis la largeur et la hauteur tracées par l'élève, rouges et bloquantes tant qu'elles sont fausses, avant la question du 9.2 ; puis la même marche sans point marqué, le départ choisi par l'élève, noir s'il convient, rouge et expliqué sinon, le bout de la hauteur de même, sans pointillés sous le dessin ; puis la fiche 1 du 11.2 de la Seconde, le tableau lu sur le graphique et les trois quotients ; puis f(x) = □/□ x □ seul à compléter sur le dessin, rien à tracer, sans la phrase du 9.2, après A( □ ; □ ) et B( □ ; □ ), rouges avec un indice tant qu'ils sont faux ; puis tracer la droite de f(x) = ax + b, a et b entiers : a/1 complété, le point de l'ordonnée à l'origine, la largeur, la hauteur, la droite, chaque étape rouge, avec un indice, et bloquante tant qu'elle est fausse ; puis l'expression donnée et le bon dessin choisi parmi quatre droites, et le dessin donné et la bonne expression choisie parmi quatre, a entier ou ±1/c, les leurres faits des erreurs attendues ; puis la fiche 1, hauteur sur largeur en trois parties — la marche de A à B, les coordonnées et leurs bulles « + … », puis f(…) = … ; puis la fiche « QCM coefficient directeur » des pages 7 et 8 : trois QCM sur un dessin, les bulles de la largeur et de la hauteur, le coefficient directeur sans dessin ; puis la fiche 2 de la page 3 : l'équation ax + b = cx + d en étapes à cases, termes entourés et fléchés, puis deux offres comparées en sept questions, sept contextes tirés, un bouton « Indice » ; puis la même fiche rédigée, chaque calcul écrit ligne par ligne, jugé comme les autres rédactions — `trdLigneEquivalente`, `trdLigneImage`) — `docs/journal/30-premiere-fonctions-affines.md`
- Seconde — équations (thème 9 : la règle 1, une addition déplacée de l'autre côté du « = » devient une soustraction et inversement, ses exemples animés en boucle, les opérations à trou et les mêmes équations résolues par la règle ; puis ax + b = 0 résolue à la souris, chaque terme glissé où l'on veut — son signe change s'il passe le « = » —, le facteur posé au dénominateur, la fraction cliquée ; puis huit questions, aucun terme regroupable au départ, des termes en x à droite, les termes regroupés en posant l'un sur l'autre ou d'un clic sur leur cadre vert, chaque geste écrit en une ligne d'étape ; puis ax − b = 0 pas à pas comme sur la fiche, l'égalité à trou, les termes entourés, les flèches et l'accolade, les cases identiques à celle du dessus recopiées seules ; puis une équation à fractions résolue comme un modèle affiché en face, ligne par ligne, terme entouré et flèche, sept formes jusqu'à x des deux côtés, la même case en dessous remplie toute seule ; puis ax + b = cx + d rédigée comme la fiche, les termes à déplacer entourés et fléchés, une accolade sous chaque membre, la fraction recopiée toute seule ; puis ax + b = c + dx résolue ligne par ligne comme la fiche des exercices 2 et 3, flèches et accolades, les cases recopiées à la ligne du dessous écrites toutes seules ; puis, sans développement ni factorisation, une solution, aucune ou une infinité, des fractions des deux côtés, l'erreur d'une copie à trouver, un programme de calcul à l'envers, un problème mis en équation, la bonne équation choisie parmi quatre ; puis ax + b = cx + d résolue ligne par ligne, « … = … », sans étapes imposées, toute équation équivalente acceptée ; puis la fiche du 9.6 de moins en moins aidée — des lignes déjà faites à la première question, plus de flèche à la dernière —, un bouton « Indice » à trois indices progressifs) — `docs/journal/26-seconde-equations.md`

## Ajouter un exercice

Seize points de branchement. En oublier un ne provoque aucune erreur visible
— l'exercice fonctionne, mais l'aide, la reprise ou la note manquent.

1. `TESTS` — nom, icône, description, fonction de démarrage
2. `THEMES` — l'identifiant dans le bon sous-thème (la numérotation en découle,
   et le tableau du professeur en découle aussi)
3. l'écran `<section class="screen" id="scr-…">`
4. `show()` — ajouter l'écran à `testScreens`
5. la réserve du bas en CSS — `#scr-…{padding-bottom:84px}`, sinon les
   commandes flottantes recouvrent la dernière ligne de l'exercice
6. `liveCheckCurrent()` — correction en direct du mode soutien
7. `restartCurrentTest()` — bouton « Recommencer »
8. `resumeTest()` / `afficherEcranDe()` — reprise après une pause, et rejeu
9. la liste des fonctions de rendu enveloppées en fin de fichier (jetons + boutons IA)
10. `RAPPELS` — rappel de cours, obligatoire ; un `console.warn` signale l'oubli
11. `QIA_SUGG` — questions proposées dans la fenêtre d'aide
12. `conseilCtxCourant()` — description de l'exercice envoyée au modèle
13. `QIA_MODELES` — corrigé type généré par l'application (facultatif)
14. `details.test` à l'enregistrement du résultat, avec l'identifiant exact
15. l'énoncé dans un élément de classe `enonce` — il prend l'encadré et
    l'étiquette. Deux contrôles l'exigent ; un exercice dont l'énoncé est
    l'ardoise se déclare dans `tests/profils.js` (`enonce.ardoise`)
16. en Terminale, `node docs/consignes-ia/generer-methodes.js` — la consigne
    pour l'IA (méthodes, numéros « S'entraîner sur le site ») suit les
    exercices ; l'action « Contrôles » rougit tant qu'elle n'est pas régénérée

Le point 4 est le seul dont l'oubli rendait le banc **aveugle** au lieu de le
faire rougir : `testScreens` est la liste que parcourt le contrôle de l'énoncé,
si bien qu'un écran absent en sortait au lieu d'y être signalé. Un contrôle
l'exige désormais, à partir des écrans de menu déclarés dans `tests/profils.js`
(`ecransHorsExercice`) : ajouter un exercice ne demande rien là-bas, ajouter un
écran de menu si.

Les points 2, 5, 6, 11 et 14 n'étaient contrôlés nulle part : les cinq trous ont
été fermés en août 2026, et trois d'entre eux ont trouvé un manque déjà en place
(voir « Cinq oublis silencieux » plus haut). Il n'y a plus de constante `MENU` :
elle listait les exercices pour le tableau du professeur, mais celui-ci se
construit depuis `THEMES` — elle ne servait plus à rien, et une liste morte qu'on
croit vivante est pire qu'aucune liste.

**Et la chronique va dans `docs/journal/`, jamais ici.** Ce fichier est rechargé
à CHAQUE tour : tout ce qu'on y écrit se paie à chaque tour, pour toujours. Un
exercice neuf raconte son tirage, son juge, ses bords et ses sabotages dans le
fichier de son thème ; seule la règle qui vaut PARTOUT — celle qu'un exercice
ajouté demain doit respecter sans avoir rien lu — gagne une ligne dans l'index
des pièges ci-dessus, et le tableau « ce que TOUT exercice doit respecter » si
un contrôle universel la tient. Une règle qui ne concerne qu'un exercice reste
dans son journal : c'est là qu'on la cherchera.

Puis `npm test`.

---

## Énoncés

Chaque exercice tire sa formulation dans une table de variantes, et son contexte
concret dans une table de mises en situation. Deux principes :

**La variante et le contexte sont tirés à la génération**, puis rangés dans la
question (`q.v` et `q.ci`). Jamais au moment de l'affichage : l'énoncé changerait
sous les yeux de l'élève à chaque redessin, et à la reprise d'une pause.

**On range l'indice, jamais l'objet.** Les questions partent en base de données
pour la reprise après pause : elles doivent rester du JSON, sans fonction.

Une variante peut porter une condition (`si`) et un poids (`poids`) — les
tournures de soldes ne sortent qu'en euros, les mises en situation sortent plus
souvent que les formulations abstraites. Un contexte peut porter `nOk`, qui
écarte les nombres rendant la scène absurde : un loyer à 44 €, une classe de
9 000 élèves.

---

## Fiches imprimées (`.docx`)

Les fiches d'exercices sur papier ne vivent pas dans le dépôt et aucun script du
projet ne les produit : elles se modifient à la main, dans le XML du `.docx`.
Deux règles les tiennent (décisions de Turquet, août 2026).

**Les traits de fraction sont épais.** Une barre de fraction fine s'imprime
grise et se confond avec le cadre des cases. Il y en a de deux sortes, et n'en
traiter qu'une ne traite rien : les fractions IMPRIMÉES sont des formules Word
(`m:f`), leur barre suit le `m:ctrlPr` de la fraction — on y pose `<w:b/>`, Word
épaissit alors la barre sans toucher aux chiffres ; les fractions que l'ÉLÈVE
écrit sont deux cases empilées, et leur barre n'est que le côté partagé de deux
cadres, à 1 pt comme les trois autres côtés — rien ne disait que c'était une
barre. Ce trait-là est à 2,25 pt en bleu nuit (`w:sz="18"`, `1F3864`, la couleur
du trait des opérations posées), posé sur le `bottom` du numérateur ET le `top`
du dénominateur : Word garde le plus épais des deux, en oublier un laisse le
résultat à la merci du sens de résolution.

**Les exercices se suivent sur la même page.** Aucun `<w:pageBreakBefore/>` sur
les titres d'exercice : un exercice qui s'arrête au tiers de la page laisse
deux tiers de papier blanc, et la fiche passe de trois pages à quatre. Mais
retirer les sauts ne suffit pas — c'est là que le piège se referme. Le saut de
page cachait ce qu'il empêchait : dès que le texte s'enchaîne, une
multiplication posée se coupe en deux, l'opération en bas d'une page et ses
cases de résultat en haut de la suivante. Trois solidarités le tiennent, et il
les faut toutes les trois : `keepNext` sur toutes les rangées d'un tableau sauf
la dernière (le tableau ne se coupe plus), sur l'intitulé
« *3. Calcule 92 × 0,5.* » (il reste avec sa ligne de fractions), et sur la
consigne
« *✎ Pose la multiplication…* » (elle reste avec l'opération qu'elle annonce).
Ces solidarités repoussent les blocs et regagnent une page à elles seules : la
place se reprend sur les paragraphes VIDES qui séparent deux questions — un
paragraphe vide coûte une ligne entière (~15 pt) en plus de son espacement. On
le retire et on reporte son `after` sur le `before` du bloc suivant :
l'intervalle reste, la ligne perdue disparaît. Jamais sur la hauteur des cases,
qui est la place où l'élève écrit.

**Une fiche se juge en l'ouvrant, comme une page.** `soffice --convert-to pdf`
suffit à voir la pagination (`apt-get install libreoffice-writer` — le conteneur
n'a que le noyau, sans les filtres Writer, et sans eux la conversion répond
« *source file could not be loaded* », ce qui ressemble à un fichier corrompu
alors que le fichier est parfait). Deux réserves à connaître : LibreOffice
IGNORE le gras sur la barre des fractions OMML — les barres imprimées y restent
fines même quand le fichier est correct, seul Word tranche — et il dessine les
`=` des formules en `¿`. La pagination, elle, est fiable à une ligne près ; les
solidarités rendent cet écart sans conséquence.

---

## Quand passer à Fable

Turquet crée les exercices avec Opus et garde Fable, dont la limite
hebdomadaire est courte, pour ce qui résiste (décision de septembre 2026).
**Si un problème résiste après deux tentatives de correction** (contrôles
toujours rouges, ou bug introuvable), Claude cesse d'essayer et le dit, en
proposant deux options :

1. **passer toute la conversation sur Fable** : c'est Turquet qui change de
   modèle dans le sélecteur ;
2. **confier seulement le point bloquant à un sous-agent Fable** (outil
   `Agent`, `model: "fable"`), avec une tâche précise, puis reprendre la suite
   sous Opus.

L'option 2 consomme la limite Fable : elle se **propose**, elle ne se lance
jamais sans accord. Cette règle ne s'applique pas quand la session tourne déjà
sous Fable.

---

## Vérifier

```bash
npm install          # une seule fois
npm test             # les trois niveaux
npm run test:secondes # un seul, quand on travaille dessus
npm run test:navigateur # les trois pages ouvertes dans un vrai Chromium
npm run test:notes   # chaque exercice mené à sa fin : la note enregistrée est celle qui s'affiche
npm run test:pause   # chaque exercice : une question corrigée ne se rejuge pas à la reprise
npm run test:sortie  # « Sortie » garde l'exercice, « Reprendre » demande continuer ou recommencer
npm run test:signe   # en entraînement, une erreur de signe seule : la vérification défaite, l'indice
npm run test:rejeux -- terminale.html # chaque contrôle rejoué sur d'autres tirages : lesquels rougissent au hasard (long, à la main)
npm run test:base    # les règles d'accès de la base, sur un PostgreSQL jetable
npm run test:fonction # les deux fonctions Edge, réellement exécutées
npm run test:version # les numéros de version, comparés à ceux de `main`
```

`npm test` et `npm run test:navigateur` remplacent Supabase par un double en
mémoire — exprès : aucun contrôle ne doit approcher les comptes réels. Ils sont
donc **aveugles aux règles d'accès de la base**, et c'est là qu'étaient les
fuites. `npm run test:base` comble ce trou sans jamais toucher au projet : il
lève un PostgreSQL jetable, y recrée l'état d'avant, y joue les vraies
migrations (001 à 004, 008 à 011, et 016 — les 005 à 007 sont du `storage`, propre
à Supabase, que ce banc ne sait pas lever), puis joue chaque rôle — visiteur,
deux élèves, professeur — et vérifie ce que chacun obtient. Il éprouve aussi
les scripts qui ÉCRIVENT dans la base vivante — la restauration d'une
sauvegarde, le reliage des comptes, la réparation des notes faussées par la
coupe : ce sont les gestes les plus dangereux du dépôt, et aucun autre banc ne
peut les voir. Il exige PostgreSQL installé localement ; à défaut il le dit
bruyamment plutôt que de passer au vert.

Ce qu'aucun banc ne voit, et qui reste à vérifier à la main sur le projet : le
réglage de l'authentification Supabase, le déploiement de la fonction Edge, et
le fait que `COURRIEL_PROF` désigne un compte réel. Voir `supabase/LISEZMOI.md`.

**Une erreur qui revient à l'identique se diagnostique en remontant la
chaîne, jamais en la répétant** ; **les trois bancs jsdom se jouent de front, chacun dans son dossier
temporaire — `npm test` les lance ensemble (octobre 2026)** ; **une clé dupliquée dans
`tests/profils.js` gagne en silence** ; **un NUMÉRO de section du banc
navigateur ne désigne qu'une section, et se relit à chaque fusion de `main`
comme `APP_VERSION`** ; **un contrôle qui ne s'applique pas à un fichier se
déclare dans `lacunes`, il ne se retire pas**. Chronique, sabotages et
paragraphes complets : `docs/journal/17-verification-et-bancs.md`.
