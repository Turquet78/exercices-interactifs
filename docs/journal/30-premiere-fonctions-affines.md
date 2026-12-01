# Première — fonctions affines (thème 9)

## 9.1 {sens-variation-affine} — croissante ou décroissante, et pourquoi

Demande de Turquet, décembre 2026, sur une capture de sa fiche : « en première
dans le thème fonction affine faire un exercice comme l'image » — quatre lignes
« La fonction affine f(x) = 0,5x − 2 est ………… car ………… » (0,5x − 2 ;
−0,5x + 2 ; 5 − 2x ; −5 + 2x). La Première n'avait pas de thème « Fonctions
affines » : un thème neuf, le 9, ajouté EN DERNIER — rien ne se renumérote.

**Le tirage.** Chaque question est un écran de quatre lignes, comme la fiche :
les deux premières écrites ax + b (un a positif, un a négatif, ordre tiré), les
deux dernières écrites b + ax, le terme constant en tête — le piège de la
fiche : dans 5 − 2x, a = −2, pas 5. |a| parmi des décimaux simples (0,2 ; 0,25 ;
0,5 ; 1,5 ; 2…), b entier de −9 à 9, non nul. Coefficients en CENTIÈMES
entiers : aucun calcul flottant. Cinq questions par séance (`AFV_NB`), par
`distinctes(dmNbQuestions(…))`.

**La réponse.** Sur chaque ligne, une liste « croissante / décroissante », puis
la raison écrite comme sur la fiche : a = [case MathLive] [liste > 0 / < 0].
La case de a accepte un décimal signé ou une fraction (−1/2 pour −0,5).

**Le juge.** Une question est juste quand ses quatre lignes le sont (douze
réponses). En entraînement, un choix faux reste écrit en rouge et la bonne
réponse s'écrit en vert à côté (`mf-cor`) ; une liste laissée vide reçoit la
correction (`sol`) ; la case de a suit `corTrainDec`. En soutien, chaque liste
se colore au changement, la case à sa sortie (`checkAfvAnswer(true)`).

**Ce qu'aucun banc ne voit.** Les listes ne sont pas reprises par la pause
(`captureBoxes` ne lit que les cases) : une question en cours reprend ses
cases, pas ses choix — comme le {revision-fractions}.

## {expression-affine-graphique} — l'expression lue sur la droite (9.2, Première v495, décembre 2026)

**La demande** (Turquet, décembre 2026), sur une fiche jointe en image
(« Exercice 1 : Déterminer graphiquement l'expression de la fonction affine
dont on a tracé la courbe », trois repères, l'axe des ordonnées en rouge, deux
flèches grises depuis le point de l'axe, deux cadres « L = … » et « h = … »,
et f(x) = ⋯/⋯ x … sous chaque repère, des flèches en pointillés qui y mènent) :
« en première dans fonctions affines faire un exercice comme l'image, avec des
flèches et sur le dessin la largeur et la hauteur à compléter sur le dessin,
les flèches qui indiquent où mettre les résultats dans l'expression de f(x).
À la fin demander de compléter : le coefficient directeur de f(x) est … et
l'ordonnée à l'origine de f(x) est … ». La Première n'avait pas de thème
« Fonctions affines » : l'exercice s'ajoute EN DERNIER au thème 9, ouvert le même jour par le {sens-variation-affine} : rien n'est renuméroté.
Kind `eag`.

**Une question = une droite**, comme un repère de la fiche. Le repère va de
−4 à 5 en abscisse et de −5 à 5 en ordonnée ; une marge blanche à droite
(`EAG_G.MD`) reçoit le cadre « h = » quand L vaut 3. Les deux cadres sont des
éléments HTML posés SUR le dessin en pourcentage de son repère
(`eagCadres`) : L sous la flèche horizontale quand la droite monte, au-dessus
quand elle descend — du côté où la droite ne passe pas —, décalé vers la
droite (centre à x ≥ 1,3) pour ne pas mordre sur la droite à gauche de l'axe ;
h à droite de la flèche verticale.

**Les flèches en pointillés** (`eagFleches`) sont un SVG posé sur la zone,
recalculé à chaque mise en page comme celles du 6.3 (`trdFleches`) : h → le
numérateur (par la droite), L → le dénominateur (en contournant « f (x) = »
par la gauche, entrée par le coin bas de la case — le premier jet entrait par
la gauche et passait sur le « = », le second descendait tout droit et
traversait la fraction), le point de l'axe → le terme constant (par la gauche,
sous la ligne, puis vers le haut dans la case).

**Le tirage** (`eagTirage`, par `distinctes()`, lit `dmNbQuestions`) : la
forme suit le rang — L = 1 et la droite monte, L = 1 et elle descend, puis
L = 2 ou 3 avec h non multiple de L —, et recommence au-delà de trois ;
b ∈ [−3 ; 3] sans 0, b + h ∈ [−4 ; 4].

**Le juge** (`eagCheck`) : huit cases. Une fraction se juge en paire — toute
fraction égale à h/L est juste, sinon chaque étage est comparé à h et à L
(`eagPaire`). Le terme constant de f(x) exige son signe (« +2 » ; « 2 » seul
rougit, et le soutien le dit) — `data-pave-plus="+"` ; l'ordonnée à l'origine
est un nombre sans exigence de signe. Dans une fraction, la correction écrite
à côté d'une case casserait les étages : la case fausse rougit et la bonne
fraction s'écrit en vert APRÈS la fraction (`.eag-frac-cor`).

**Le rappel** (`RAP_EAG`) écrit ses fractions en `\(\frac{h}{L}\)` : le banc
principal a rougi au premier jet sur « 3/2 » en prose.

**Puis « l » minuscule, et des flèches écartées** (Turquet, décembre 2026,
v496, deux captures jointes) : « mettre l minuscule plutôt que L pour la
largeur ; faire en sorte que les flèches ne soient pas trop proches ». Tout ce
que l'élève et le modèle lisent dit « largeur l » (cadre, consigne, rappel,
correction, contexte, questions proposées) ; l'identifiant `eag-L` et le champ
`q.L` ne changent pas — un brouillon en pause se reprend. La flèche l → le
dénominateur partait du bas du cadre l, à quelques pixels du point de l'axe,
et longeait puis croisait celle du point → le terme constant. Elles sont
devenues deux courbes lisses par des points (`lisse`, Catmull-Rom) : celle de
l, INTÉRIEURE, descend à droite de l'axe et contourne « f (x) = » au plus
près ; celle du point, EXTÉRIEURE, part vers la gauche, descend ~95 px plus
loin et passe sous la ligne — elles ne se croisent plus. Retenue à 8 px du
bord de la zone : sur un téléphone, la boucle sortait de l'écran.

## {fonction-affine-exemple} — l'exemple de la fiche, porté du 11.1 de la Seconde (9.3, Première v498, décembre 2026)

**La demande** (Turquet, décembre 2026) : « mets cet exercice en première
aussi », du 11.1 de la Seconde. Ajouté EN DERNIER au thème 9 : rien ne se
renumérote. Le moteur, le tirage, les flèches, le repère point par point et le
tableau de variation et de signes sont ceux de la Seconde : leur chronique vit
dans `docs/journal/29-seconde-fonctions-affines.md`.

**Ce qui change en Première.** La note est à la question (un point par
question parfaite, « Exercices parfaits », `maxScore` = nombre de questions),
comme le reste du niveau ; les boutons d'aide IA sont posés par l'enveloppe
des rendus (`iaBoutons`), pas par `conseilInlineBtn()` ; l'énoncé est un
`.enonce`. La Première n'avait ni les lectures de calcul de la Seconde
(`eqx*`) ni la flèche du tableau (`lvArrowSVG`) : elles viennent avec le
moteur, renommées `fax*` et `fafFlecheVar` (copies : rien ne les relie aux
originaux). Les feuilles de styles de la Seconde que le moteur emploie
(`.rel-in`, `.tvi-sel`, `.eqf-*`, `.lv-vartbl2` et la bande des flèches) sont
copiées dans le bloc du 9.3.

**Vu à la capture** (Chromium) : au premier jet, toute la page était sans
mise en forme après le bloc — la règle `.eqf-g` de la Seconde s'écrit sur
DEUX lignes, la copie n'en avait pris que la première, et l'accolade ouverte
avalait la suite (le piège du « bloc CSS tronqué »). Accolades recomptées
(115 / 115).

**Ce que la note ne voit pas.** Au repère, chaque point posé porte
`.pts-case`, que le `ptsEcran()` de la Première ne compte pas : « 1 case
juste sur 1 » s'affiche sous la question 4. La note de la question n'en
dépend pas (elle exige tous les points justes), ni celle d'une évaluation à
crédit partiel autrement que par ces sept points absents du compte.
