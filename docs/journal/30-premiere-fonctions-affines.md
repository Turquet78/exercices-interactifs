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

## Les pointillés du 9.2 refaits en couloirs (Première v499, décembre 2026)

**La demande** (Turquet, avec deux captures du 9.2, faite en même temps à
deux sessions : l'une a livré la v496 ci-dessus, l'autre ce tracé, qui la
remplace à la reprise de `main` — le « l » minuscule de la v496 est gardé,
le 9.4 compris) : que les flèches en
pointillés « ne soient pas trop proches quelquefois entre elles, ni trop
proches de la case L = … à compléter, ni qu'elles passent par l'écriture
f(x) = ». Les courbes de Bézier du premier jet (une par flèche, ses points de
contrôle calés sur les cases) ne savaient rien des autres flèches : le
pointillé de L contournait « f (x) = » en passant dessus, celui du point de
l'axe frôlait le cadre L, celui de h descendait contre le cadre L.

**Le tracé** (`eagFleches`, `eagChemin`) : des segments droits aux coins
arrondis, dans des COULOIRS. h sort de son cadre par la droite, descend dans
un couloir à droite des DEUX cadres, longe le haut de l'expression et entre
dans le numérateur par le haut. L sort de son cadre par le bas, ENTRE l'axe
rouge et la flèche verticale (`q.L/2`), part à gauche sous le point de l'axe,
descend dans un couloir à gauche de « f (x) = », passe sous l'expression et
entre dans le dénominateur par le bas. Le point de l'axe descend en biais
(ni sur l'axe rouge, ni sur son nombre), part à gauche, descend dans le
couloir EXTÉRIEUR, passe plus bas et entre dans le terme constant par le bas.
Les deux couloirs de gauche s'emboîtent : le chemin qui va le plus à droite
(le terme constant) doit être à l'extérieur, sinon sa remontée coupe le
palier de l'autre — et celui de L doit donc descendre à DROITE du point de
l'axe avant de partir à gauche, même quand son cadre est au-dessus. Les
paliers tombent à mi-carreau, entre les nombres de l'axe.

**Le cadre L s'écarte de l'axe** : sur un téléphone ses 80 px valent plus de
trois carreaux et il venait coller l'axe rouge, où passe le pointillé du
point de l'axe. `eagFleches` le décale à un demi-carreau de l'axe au moins ;
il est aussi posé un peu plus à droite (centre à x ≥ 1,6 au lieu de 1,3).

**Le contrôle** (banc navigateur, « 11 tervicies ») mesure les trois chemins
(`getPointAtLength`) sur les 84 droites que le tirage peut donner, à 1280 et
à 390 px : deux pointillés jamais à moins de 14 px, aucun à moins de 6 px de
« f (x) = », du x ou d'une case qui n'est pas la sienne, ni à moins de 12 px
d'un cadre qui n'est pas le sien ; chacun part de son cadre et arrive à sa
case. Au premier passage sur téléphone, il a trouvé 18 droites (L = 1, la
droite qui descend) où le pointillé de L passait à 11 px du cadre h : le
départ sous le cadre L serrait trop son bord gauche (`L.l + 8` → `L.l + 4`).
Passé aussi à 600, 768 et 1024 px, hors banc : zéro défaut.

## {expression-affine-fleches} — tracer la largeur et la hauteur (9.4, Première v499, décembre 2026)

**La demande** (Turquet, décembre 2026) : « faire un exercice comme le 9.2 où
il y a deux points sur la droite et on demande de tracer la flèche largeur
vers la droite puis la flèche hauteur entre les deux points. Quand la flèche
est fausse, mettre en rouge la flèche et donner un indice pour l'élève. Tant
que la flèche n'est pas réussie, ne pas passer à la suite. Il faut ensuite
que l'exercice se présente de la même façon [que le 9.2], avec L et h à
compléter à côté des flèches et l'expression de f(x) à compléter en bas du
dessin avec des flèches pour indiquer l'emplacement des nombres. » Ajouté EN
DERNIER au thème 9, après le 9.3 ({fonction-affine-exemple}, fusionné
pendant l'attente d'une place) : rien ne se renumérote.

**Le même moteur** : kind `eag`, même écran, même tirage, même juge ;
l'identité vit sur `test.qId` (`EAGF_ID`, `eagFl()`), comme les familles du
6.x. `restartCurrentTest` relance l'un ou l'autre, `renderEag` dessine l'un
ou l'autre selon l'étape (`eagEtape()` : toujours 2 au 9.2).

**L'état de la question** (`test.eagE`) : l'étape (0 la largeur, 1 la
hauteur, 2 les flèches justes), les essais faux de chaque flèche, la
dernière flèche fausse et le message. Il part avec la pause. Le départ d'un
geste en cours (`st.dep`) ne se range pas.

**Le geste** : appuyer sur un nœud, glisser, lâcher sur un autre — ou
toucher le départ (il s'entoure) puis l'arrivée ; toucher deux fois le
départ annule. Le SVG porte `touch-action:none` pendant le tracé seulement.
Un piège vu au premier essai sur téléphone : le toucher du départ réécrivait
la consigne (« Touche maintenant le point d'arrivée… »), le texte passait sur
une ligne de plus et le dessin descendait sous le doigt avant le second
toucher. La consigne ne bouge plus pendant un geste.

**Le juge d'une flèche** (`eagJugeFleche`) nomme la PREMIÈRE erreur : le sens
(une flèche tracée à l'envers), le départ, l'horizontale ou la verticale, le
côté (gauche, haut ou bas), puis la longueur (« trop tôt », « trop loin »).
La flèche fausse reste en rouge jusqu'au geste suivant ; au troisième essai
faux d'une même flèche, son point d'arrivée s'entoure d'orange sur le dessin.
Avant les deux flèches justes, ni case ni « Vérifier » : la suite reste
fermée, dans les deux modes. Une flèche fausse ne coûte rien à la note, comme
un point mal placé au 6.3 (elle doit être juste pour avancer, et `ptsExo` ne
compte que des cases) ; le nombre d'essais faux s'écrit dans la réponse
enregistrée, pour le professeur.

**Puis le 9.2** : les flèches grises de l'élève, les cadres L et h, f(x) et
ses trois pointillés (dans les couloirs ci-dessus), la phrase du coefficient
directeur ; les parties sont numérotées 2 et 3. Les noms A et B s'effacent
alors, les cadres prennent leur place.

**Les bancs** : le banc des notes le mène par la fin directe (aucun bouton
avant le tracé) ; le banc de la pause le déclare (`horsAtteinte`, il ne sait
pas tracer) — le moteur et sa reprise sont ceux du 9.2, qu'il mène ; le
tracé lui-même a son contrôle au banc navigateur (« 11 tervicies ») : une
largeur trop longue, puis à l'envers, rougit et le dit, la suite fermée ; la
largeur juste efface le rouge ; une hauteur penchée rougit (« verticale ») ;
la hauteur touchée départ puis arrivée ouvre les huit cases et « Vérifier ».

## {expression-affine-marche} — la marche sans point marqué (9.5, Première v500, décembre 2026)

**La demande** (Turquet, décembre 2026) : « faire un exercice comme le 9.4
mais il n'y a pas de point déjà tracé ; quand il commence à tracer la flèche
de la largeur, s'il est bien sur un point de la droite qui permet de dessiner
la marche, dessiner le point en noir ; si le point n'est pas sur la droite ou
s'il ne permet pas de tracer la marche, le mettre en rouge et donner une
explication. Pour la deuxième flèche, faire la même chose si la fin de la
flèche arrive sur la droite. Ne plus mettre de flèche qui indique les cases
à remplir en dessous du dessin. » Ajouté EN DERNIER au thème 9.

**Le même moteur** (kind `eag`) : `eagFl()` vaut pour le 9.4 ET le 9.5 (l'élève
trace), `eagMa()` distingue le 9.5. `restartCurrentTest` relance
`startEag(test.qId)`.

**La marche est celle de l'élève** (`st.m = {x, y, L, h}`, rangée avec la
pause). Le départ se juge AU TOUCHER (`eagDown` → `eagJugeDepart`) : un nœud
hors de la droite, ou sur la droite mais d'où aucune marche ne tient dans le
quadrillage (`eagLargeurs` vide), se peint en rouge (`.eag-pt-rouge`),
l'explication s'écrit, le geste ne part pas ; un nœud qui convient se peint en
noir sans redessiner (le doigt glisse déjà). La largeur est juste si elle est
horizontale, vers la droite, et de longueur dans `eagLargeurs` — un multiple de
q.L dont la hauteur reste dans le repère : la droite repasse alors par un nœud.
La hauteur part de la pointe, verticale ; son bout sur la droite se peint en
noir, sinon en rouge avec la flèche et l'explication (« trop tôt », « trop
loin », mauvais sens). Au troisième essai faux, un départ possible, puis la
pointe juste, s'entoure d'orange.

**Les cases jugent SA marche** (`eagMarche`) : l et h celles qu'il a tracées
(4 et 6 pour une droite de pente 3/2, s'il a pris une marche double), la
fraction toute fraction égale à h/l comme au 9.2, le terme constant et
l'ordonnée à l'origine lus là où la droite coupe l'axe rouge (aucun point n'y
est marqué). La correction verte d'une fraction écrit SA marche.

**Plus de pointillés** : `eagFleches` ne dessine rien au 9.5, la zone perd la
réserve qu'ils prenaient (`.eag-sans-fl`), l'intitulé ne dit plus « en suivant
les flèches ». Le cadre l s'ancre par son bord GAUCHE juste après le départ :
centré sous la largeur, il débordait à gauche du départ, là où passe la
droite (vu à la capture, 1280 px). Le cadre h reste à droite de la hauteur, où
la droite ne passe pas.

**Les bancs** : banc navigateur, « 11 tervicies » — aucun point au départ ; un
départ hors de la droite rougit et le dit ; un départ qui convient noircit, la
largeur juste passe à la hauteur ; une hauteur dont le bout manque la droite
rougit, son bout rouge ; la hauteur juste noircit son bout, ouvre les huit
cases, sans pointillé. Le banc de la pause le déclare (`horsAtteinte`), comme
le 9.4.

## {tracer-fonction-affine} — tracer la droite de f(x) = ax + b (9.8, Première v506, décembre 2026)

**La demande** (Turquet, décembre 2026) : « faire un exercice dans fonction
affine où l'on demande de tracer une fonction f(x) = ax + b avec a et b des
relatifs, où on demande de compléter d'abord la formule f(x) = a/….. x + b,
où a et b sont les nombres choisis pour l'exercice. Ensuite on demande de
placer l'ordonnée à l'origine sur le dessin ; tant que le point est mal
placé, le mettre en rouge et donner un indice. Ensuite demander de tracer la
flèche représentant la largeur, tant que c'est faux la mettre en rouge et
donner un indice ; puis la flèche représentant la hauteur, de même ; puis
demander de tracer la droite correspondante. » Ajouté EN DERNIER au thème 9 :
rien ne se renumérote. Préparé en même temps que le 9.5
({expression-affine-marche}), en attente d'une place : il a repris `main`
après sa fusion et pris le numéro suivant ; les deux partagent `eagEtat`
(`err` sur cinq cases, plus les champs de la marche).

**Lu ainsi** : a et b sont des entiers relatifs (« des relatifs ») ; la
formule à compléter est f (x) = a/□ x + b, numérateur et terme constant
écrits par la page, l'élève n'écrit que le dénominateur, 1. C'est ce 1 qui
donne la largeur, et a la hauteur.

**Le même moteur** : kind `eag`, l'écran, le repère, la droite, le geste et
la reprise des 9.2 et 9.4 ; l'identité vit sur `test.qId` (`EAGT_ID`,
`eagTr()`). Une question se range `{L:1, h:a, b:b}` : `eagDroite`,
`eagFleche` et `eagGrille` servent tels quels. `renderEag`, `submitEag`,
`eagLive` et `ctxEag` aiguillent vers `renderEagTr`, rien, rien et
`ctxEagTr` ; `restartCurrentTest` relance `startEag(test.qId)`, les trois
identités d'un coup.

**Le tirage** (`eagtTirage`, par `distinctes()`) : a ∈ {±1, ±2, ±3}, la
droite qui monte et celle qui descend en alternance ; b ∈ [−3 ; 3] sans 0
(« + 0 » ne s'écrit pas) ; a + b ∈ [−5 ; 5] : la pointe de la hauteur tient
dans le repère. `startEag` choisit le tirage selon l'identifiant : au
premier jet il tirait pour les trois identités celui du 9.2 (largeur 1, 2
ou 3), et la troisième question du 9.8 aurait demandé une largeur 1 sur une
droite de pente 3/2 — vu en relisant la reprise de `main`, le contrôle n'en
menait que la première. Il lit désormais le tirage de toute la séance.

**Cinq étapes** (`test.eagE.etape`, rangé avec la pause, `err` sur cinq
cases) : 0 le dénominateur (« Étape suivante » ou Entrée), 1 le point (un
toucher sur un nœud — rien ne suit le doigt), 2 la largeur, 3 la hauteur
(le geste du 9.4, glisser ou toucher départ puis arrivée), 4 la droite (un
trait d'un point de la droite à un autre, deux points quelconques de la
droite dans le repère), 5 tracée. Chaque étape fausse rougit (la case, le
point, la flèche, le trait), écrit un indice et garde l'étape ; au troisième
essai faux d'une même étape, la cible s'entoure d'orange (la droite : ses
deux points). Le bouton de l'étape 0 s'appelle « Étape suivante », exprès :
ni « Vérifier » ni « Valider » — l'étape n'a pas de correction à montrer, et
`#passer-soutien` aurait proposé « Passer à la suite » sur une case rouge,
pour la revérifier… à l'identique.

**Les indices** (`eagtJugePoint`, `eagtJugeFleche`, `eagtJugeDroite`)
nomment la PREMIÈRE erreur : le point posé sur l'axe des abscisses (b lu en
abscisse), hors de l'axe rouge, au signe opposé, ou à la mauvaise hauteur ;
une flèche à l'envers, mal partie, penchée, dans le mauvais sens, ou trop
longue ou trop courte, avec la raison (« la largeur est le dénominateur :
l = 1 », « la hauteur est le numérateur : h = −2, négatif, donc la flèche
descend ») ; un trait dont un point ou les deux ne sont pas sur la droite.

**La note** : la question est parfaite si TOUTES les étapes sont justes du
premier coup ; sinon la droite se trace quand même, et l'écran le dit
(« après 2 essais faux »). Le nombre d'essais faux de chaque étape s'écrit
dans la réponse enregistrée, pour le professeur. La case du dénominateur,
une fois juste, porte `.hors-note` : sans quoi l'écran affichait « 0 case
juste sur 1 » sous une case bleue (`ptsRep` ramène à 0 le crédit d'une case
unique d'une question non parfaite) — vu à la capture.

**Vu à la capture** (Chromium, 1280 et 390 px) : au premier jet, la dernière
étape ne rangeait pas la question — le rendu de l'étape 5 posait le verrou,
puis `eagtFin` le trouvait posé et rendait la main sans rien enregistrer. Le
contrôle le tient désormais (une réponse rangée, le message des essais
faux). L'étiquette « l = 1 » centrée sur la flèche débordait sur l'axe rouge
et le « 3 » de l'axe : elle part de l'axe.

**Les bancs** : le banc de la pause le déclare (`horsAtteinte`) ; le banc
des notes le mène par la fin directe ; le geste a son contrôle au banc
navigateur (« 11 quatervicies ») : un dénominateur faux, un point sur l'axe
des abscisses, une largeur de deux carreaux, une hauteur dans le mauvais
sens, un trait à côté de la droite — chacun rougit, le dit et garde l'étape ;
la bonne réponse ouvre la suivante, et la droite tracée ouvre « Question
suivante », la question rangée non parfaite.

## Les écarts du tableau de valeurs du 9.3 se recopient (Première v502, décembre 2026)

Demande de Turquet : « dans les exercices où il faut compléter les flèches qui
donnent les écarts entre les x ou entre les images f(x), une fois qu'une case
est complétée, compléter les autres automatiquement ». En Première, un seul
exercice en a : la question 2 du 9.3 (`faf`, partie `tab`), ses six bulles
« + … » sous le tableau de valeurs, qui valent toutes a (les x vont de 1 en 1,
aucune bulle n'est posée au-dessus ; le 9.2 et le 9.4 n'ont qu'UNE largeur et
UNE hauteur).

`fafEcartsRecopies(el)`, appelée par l'écouteur de saisie de chaque case : la
bulle que l'élève écrit se recopie dans les cinq autres qui sont vides ou déjà
recopiées (`data-faf-auto`) ; une recopiée suit sa source, même effacée ; une
bulle que l'élève tape lui-même devient la sienne (son marqueur tombe) et n'est
plus touchée — c'est elle qui mène les copies dès lors. Les copies restent des
cases NOTÉES (le même a, écrit une fois, rend les six justes ; un faux les rend
fausses) : l'écart se comprend une fois, la fiche le fait écrire six fois.
Entrée dans une bulle saute les bulles recopiées et va à « Vérifier ».

Éprouvé dans Chromium (a = 2) : « 2 » dans la troisième bulle → les six à 2 ;
effacée → les six vides ; « 7 » dans la cinquième puis « 9 » ajouté à la
deuxième → la deuxième garde « 79 », mène les copies ; la cinquième reprise à
« 2 » ne touche plus la deuxième ; vérifiée : cinq bulles bleues, la deuxième
rouge.

## 9.6 — Le tableau de valeurs lu sur le graphique, puis les quotients (v503)

Demande de Turquet, décembre 2026 : « mettre les deux exercices sur les
fonctions affines de seconde en première ». Le premier, le 11.1, l'était déjà
depuis la veille (9.3) ; le second, le 11.2 (`fonction-affine-taux`, kind
`fta`), arrive en 9.6, ajouté EN DERNIER au thème : rien ne se renumérote.

Le moteur est celui de la Seconde (`docs/journal/29-seconde-fonctions-affines.md`),
recopié tel quel : le graphique donné, le tableau de valeurs lu dessus avec
ses bulles « + … » au-dessus (x, toujours + 1) et au-dessous (f(x), toujours
+ a) et leurs pointillés ; puis le tableau rempli et les trois premiers
quotients (f(b) − f(a))/(b − a) de la fiche, recopie, numérateur et
dénominateur calculés, résultat. Il repose sur ce que le 9.3 a déjà apporté
en Première : `fafGraphSVG`, `fafLit`, `fafGrandir`, `fafVide`, les bulles et
le tracé des pointillés (`fafSvgDans`, `fafPointe`), les classes `faf-*`.

Les trois différences sont celles du 9.3 : les lectures de calcul sont les
`fax*` (`faxEgal`, `faxChainePourquoi` pour les `eqx*` de la Seconde) ; les
boutons d'aide IA sont posés par l'enveloppe des rendus (`iaBoutons`), pas
par `conseilInlineBtn()` ; et la Première note À LA QUESTION — un point par
question parfaite (« Exercices parfaits », `maxScore` = le nombre de
questions), là où la Seconde compte les cases justes. La description du menu
dit « trois quotients » (la Seconde disait encore « six », d'avant la coupe
à trois calculs).

Exécuté dans Chromium (1280 × 900 et 390 × 780) : le numéro 9.5 en tête (9.6 depuis la reprise de main, le 9.5 étant pris par la marche sans point marqué),
une case fausse rouge avec sa correction verte et le pourquoi lu sur le
graphique (0,9 / 1, 18 cases justes sur 19, aucun point) ; une copie juste
des quotients, bleue, « Chaque quotient vaut a, le coefficient directeur »,
un point.


### Un écart écrit remplit toute sa rangée (v508, décembre 2026)

Demande de Turquet : « compléter automatiquement les cases qui donnent tous
les écarts entre les x ou tous les écarts des f(x) dans le tableau quand un
élève remplit un écart ». `ftaEcarts()` : la frappe dans une bulle du haut
(rôle `h`) s'écrit dans les cinq autres bulles du haut, celle d'une bulle du
bas (rôle `b`) dans les cinq autres du bas — sur l'événement `input`, donc au
clavier comme au pavé des tablettes. Les sœurs restent modifiables : la
dernière écrite gagne et se recopie à son tour. Entrée dans une bulle saute
les bulles de sa rangée, déjà remplies. Un écart faux se recopie faux : la
Première note à la question, une seule case fausse suffisait déjà à la
perdre. Seule la Première est touchée ; le 11.2 de la Seconde reste tel quel.

Exécuté dans Chromium : « 1 » tapé dans la troisième bulle du haut remplit
les six ; « −3 » dans la première du bas, les six ; au pavé (390 × 780,
tactile), « 1 » touché dans la quatrième bulle remplit les six ; une copie
complète, 19 cases justes sur 19, un point.

### Puis quatre abscisses, des images entières et positives, et le dessin aux deux questions (Première v511)

**La demande** (Turquet, décembre 2026) : « dans le 9.6, ne donner que des
tableaux avec x = 0 ; 1 ; 2 ; 3 qui ont des images positives et entières ; le
coefficient directeur ne sera que parmi 0,5 ; 1 ; 2 ; 3 en positif ou
négatif ; on fera un dessin avant le tableau représentant cette situation ;
pour la question 2 on utilisera ce tableau avec les 4 abscisses ; même chose
pour les questions 3 et 4 ».

**La contradiction, tranchée par Turquet** : avec a = ±0,5, f(0) et f(1)
diffèrent de 0,5 — quatre images entières sur 0 ; 1 ; 2 ; 3 sont impossibles.
Réponse : « donner comme x = 0 ; 2 ; 4 ; 6 » (`ftaXs`, `ftaPas`). Les bulles
du haut valent alors + 2, celles du bas ± 1 ; le quotient vaut toujours a.

**Le tirage** (`ftaGen`) : a parmi `FTA_A` (±0,5, ±1, ±2, ±3), b entier
choisi pour que les quatre images soient entières, de 1 à 12 (`FTA_YMAX`) —
a = 3 ne laisse que b = 1, a = −3 que b de 10 à 12.

**Le dessin** (`ftaGeo`, `ftaGraphSVG`) : le repère de −1 à la dernière
abscisse + 1, de −1 à la plus haute image + 1, la droite, et les quatre points
du tableau en croix noires (`fafCroix`), sans leurs valeurs. Il est posé avant
le tableau aux DEUX questions de chaque fonction (à lire à la 1 et à la 3, à
côté du tableau rempli à la 2 et à la 4). Le repère du 9.3 (`fafGraphSVG`, de
−4 à 4) n'est plus appelé par le 9.6. Les graduations de l'axe des ordonnées
sont à 8 px de l'axe : à 5, la croix d'un point posé en x = 0 cachait la sienne.

**Les quotients** : `FTA_COUPLES` désigne désormais des INDICES du tableau
([1, 0], [2, 0], [3, 1]) — `ftaCouple(q, i)` les traduit en abscisses : (f(1) −
f(0))/(1 − 0), (f(2) − f(0))/(2 − 0), (f(3) − f(1))/(3 − 1), ou (f(2) − f(0))/(2 −
0), (f(4) − f(0))/(4 − 0), (f(6) − f(2))/(6 − 2) pour a = ±0,5. Le barème suit :
10 cases à la question du tableau, 21 à celle des quotients.

Exécuté dans Chromium (1 280 et 390 px) : a = 0,5, b = 2 puis a = −3, b = 11 ;
deux copies justes (10 et 21 cases, « Chaque quotient vaut 0,5 »), une copie
fausse en f(1) (pourquoi lu sur le graphique), 3 000 tirages sans une image
hors de 1 à 12 ni non entière, les huit coefficients tirés. À 390 px, le
tableau dépassait de l'écran à 82 px par colonne : colonnes à 66 px, bulles
resserrées (cases de 32 px), il tient.

L'écart écrit qui remplit sa rangée (`ftaEcarts`, v508) suit les rôles des cases : il remplit
les TROIS bulles de la rangée, plus six. Éprouvé dans Chromium après la reprise de `main`.

## {expression-affine-lecture} — lire f(x) sur le dessin, sans aide (9.7, Première v504, décembre 2026)

**La demande** (Turquet, décembre 2026) : « en première créer un exercice comme
le 9.4, où l'élève ne trace ni point ni flèche, il doit simplement compléter
les cases f(x) = …/… x + … à l'aide du dessin. Il n'y aura pas de phrase avec
coefficient directeur ou ordonnée à l'origine. » Ajouté EN DERNIER au thème 9, après le 9.5 ({expression-affine-marche}) et le 9.6 ({fonction-affine-taux}),
fusionnés pendant l’attente d’une place :
rien ne se renumérote.

**Le même moteur** : kind `eag`, même écran, même tirage, même juge ;
l'identité vit sur `test.qId` (`EAGL_ID`, `eagLu()`), comme le 9.4.
`restartCurrentTest` relance désormais `startEag(test.qId)`, quel que soit
l'exercice de la famille.

**Ce que l'élève voit** : la droite et ses deux points A et B nommés, comme au
départ du 9.4 — ni flèches grises, ni cadres l et h, ni pointillés (`eagFleches`
ne trouve pas de cadre et ne dessine rien) ; sous le dessin, f (x) = □/□ x □.
Trois cases : la fraction se juge en paire (toute fraction égale à h/l), le
terme constant exige son signe. La phrase du coefficient directeur et de
l'ordonnée à l'origine n'existe pas : `eagCheck` rend trois cases, et la note
de la question (un point par question parfaite) n'en compte que trois.

**Vu à la capture** (Chromium, 1280 et 390 px) : trois cases, aucune flèche,
aucun cadre, A et B nommés ; une copie juste vaut 1 / 1 ; un dénominateur faux
et un terme constant vide rougissent et la correction s'écrit en vert après
la fraction.

**Le 9.3, question 7 : « Pour déterminer l’antécédent de 0, on résout 2x + 3 = … »** (décembre 2026,
demande de Turquet). La ligne « On résout : f(x) = □ x □ = 0 » faisait recopier le coefficient et
le nombre avec son signe — deux cases qui ne disaient rien de l’antécédent. Elle devient une
phrase où l’expression est écrite et où l’élève complète seulement le second membre : une case
`faf-f0`, attendue à 0 (rôle `f0`, son « pourquoi » rappelle qu’un antécédent de 0 est un x tel que
f(x) = 0). Le 11.1 de la Seconde garde son ancienne ligne : la demande ne portait que sur la Première.

## Plus de phrase à compléter à partir du 9.4 (v509)

Demande de Turquet (décembre 2026) : « en première à partir du 9.4 ne plus
demander à la fin de compléter la phrase » — « Le coefficient directeur de
f (x) est □/□ et l'ordonnée à l'origine de f (x) est □. »

`eagPhrase()` (vraie au 9.2 seulement : ni `eagFl()`, ni `eagLu()`) garde la
partie « Complète. » au rendu, et ses trois cases (`eag-cn`, `eag-cd`,
`eag-o`) dans `eagCheck`. Aux 9.4 et 9.5, la question s'arrête à
f (x) = □/□ x □ : cinq cases (l, h, la fraction, le terme constant), et la
note d'une question parfaite ne compte plus que celles-là. Le 9.7 n'avait
déjà pas la phrase ; le 9.8 a son propre écran. Le contexte envoyé au modèle
dit qu'il n'y a pas de phrase à compléter, et ne donne plus le coefficient ni
l'ordonnée à l'origine comme attendus séparés.

Banc navigateur (« 11 tervicies ») : le tracé juste du 9.4 et du 9.5 ouvre
désormais cinq cases, et non plus huit.

## Les cases l et h du dessin sont facultatives (9.2, 9.4, 9.5 — Première v510, décembre 2026)

**La demande** (Turquet, décembre 2026) : « dans tous les exercices sur les
fonctions affines, quand il y a une marche dessinée sur une droite et qu'un
élève ne remplit pas les cases de l et h sur le dessin, ne pas compter
faux ». Les cases « l = … » et « h = … » n'existent qu'aux 9.2, 9.4 et 9.5
(kind `eag`) ; le 9.7 n'a que f(x), le 9.8 écrit « l = 1 » lui-même.

**Lu ainsi** : VIDES, elles ne comptent pas ; REMPLIES, elles se jugent comme
avant (une largeur fausse est une erreur écrite). `EAG_FAC` les nomme ;
`eagSub` marque `fac` une case facultative vide, que `eagCheck` sort du
compte (`nTotal`, `allOk`) : les autres justes, la question est parfaite.
À la correction (`eagCorriger`), une case facultative vide ne rougit jamais :
en entraînement sa valeur s'écrit en vert avec `.hors-note` (que `ptsEcran()`
ne compte pas) ; en soutien elle ne s'entoure pas de rouge et n'entre pas
dans « Complète les cases… ». Le message « Il te manquait n cases » ne les
compte pas. Elles portent `data-facultatif` : `#confirmer-vides` ne demande
pas confirmation pour elles.

**Le contrôle** (banc navigateur, « 11 tervicies ») : au 9.4, les deux
flèches tracées, les trois cases de f(x) justes, l et h vides
— un point, la réponse rangée juste, aucune case rouge, l et h vertes et
`.hors-note`.

### Un coefficient entier s'écrit sans dénominateur (v513)

Demande de Turquet (décembre 2026, capture du 9.7 : « 3 / □ », le □ rempli
d'un 1 vert) : « quand on donne un coefficient directeur, on n'est pas obligé
de mettre 1 au dénominateur ». Dans `eagPaire` (9.2, 9.4, 9.5, 9.7 — la
fraction de f(x) comme celle de la phrase du 9.2) : dénominateur laissé vide
et numérateur égal à a, la fraction est juste. La case vide porte `sansUn` :
elle ne compte pas (`fac`), ne s'écrit pas en vert, ne rougit pas ; elle porte
`data-facultatif`, et la boîte des cases vides ne la réclame pas. Le 9.8, dont
la première étape est justement d'écrire a/1, ne passe pas par `eagPaire` et
garde sa case obligatoire. Un numérateur faux sous un dénominateur vide reste
faux (le dénominateur vide s'écrit alors en vert, comme avant).

**Le contrôle** (banc navigateur, « 11 tervicies ») : au 9.7, première
question (l = 1), « a » au numérateur, dénominateur vide — un point, la
réponse rangée juste, aucune case rouge, la case vide reste vide et sans
`.sol` ; le même dénominateur vide sous a + 1 laisse la question fausse.

### Puis les coordonnées de A et B d'abord (Première v512, décembre 2026)

**La demande** (Turquet) : « dans le 9.7, demander d'abord de trouver les
coordonnées des points A et B en écrivant A( … ; … ) et B( … ; … ) ; tant que
les nombres ne sont pas bons, mettre en rouge et donner un indice. »

**Deux étapes** sur `test.eagE.etape` (rangé avec la pause) : 0 les
coordonnées, 1 l'expression. Sous le dessin, A( □ ; □ ) et B( □ ; □ ), les
parenthèses en `.par-case` ; le bouton s'appelle « Étape suivante », comme
au 9.8 — l'étape bloque, il n'y a pas de correction à montrer, et
`#confirmer-vides` / `#passer-soutien` ne s'en mêlent pas. Entrée passe à la
case suivante, puis juge. L'expression et « Vérifier » n'existent pas tant
que les quatre nombres ne sont pas justes.

**Le juge** (`eagluIndice`) rougit chaque case fausse et nomme la PREMIÈRE
erreur, A avant B : les deux nombres inversés, l'abscisse de A non nulle
(« A est sur l'axe des ordonnées »), le signe (« B est à droite de l'axe »,
« A est au-dessous de l'axe des abscisses »), sinon la lecture (« depuis B,
va tout droit vers le bas jusqu'à l'axe des abscisses » ; B sur l'axe des
abscisses a sa phrase). Une case vide ne rougit pas : la consigne demande
les quatre nombres. Une case rouge perd son rouge à la frappe.

**La note** ne change pas : la question vaut un point si l'expression est
juste. Les coordonnées justes restent bleues, désactivées, `.hors-note` ;
leurs essais faux s'écrivent dans la réponse enregistrée (« coordonnées de A
et B justes après 2 essai(s) faux »), pour le professeur — comme une flèche
fausse du 9.4 ne coûte rien.

**Exécuté** dans Chromium : inversées, signe faux, abscisse de B fausse
(B sur l'axe des abscisses), ordonnée de B fausse — chaque fois la bonne
case rouge et le bon indice ; justes, l'expression s'ouvre. Contrôle au banc
navigateur : « 11 quinvicies ».

## 9.8 — l'expression de l'énoncé devant celle à compléter (Première v515, décembre 2026)

Demande de Turquet : « écrire l'expression de l'énoncé devant l'expression à
compléter : f(x) = ax + b = a/…. x + b ». La ligne du haut du 9.8 se lit
désormais d'un trait, f (x) = −x + 2 = −1/□ x + 2 : l'élève voit que la
fraction n'est qu'une autre écriture du même coefficient. `renderEagTr()`
reprend `eagtF(q)` (l'écriture de l'énoncé) en tête de `#eagtExpr`, suivie
d'un « = » — même span, donc le « = » ne se sépare pas de la fraction.
Contrôle : « 11 quatervicies » du banc navigateur, « au 9.8, l'expression de
l'énoncé s'écrit devant celle à compléter ».

## Le 9.3 : le tableau de la question 2 sur x = 0 à 3, et un bouton « Indice » à chaque question (Première v518, décembre 2026)

**La demande** (Turquet, décembre 2026) : « en première dans l'exercice 9.3,
dans le tableau de la question 2 ne mettre que les abscisses x positives et
supprimer les autres colonnes. Pour chaque question ou chaque tableau à
compléter ou chaque point à placer il faut un bouton indice qui aide l'élève
dans la résolution de la question par rapport à là où il en est. »

**Le tableau** : `FAF_XT` = [0, 1, 2, 3] (0 compris : « positif » au sens
large). Quatre colonnes, trois bulles « + … » (la recopie des écarts boucle
sur `FAF_XT.length − 1`). Le barème de la question passe de 20 cases à 11.
Le tableau LU des questions 3 et 4 (`fafTableauLu`) et les sept points à
placer gardent `FAF_X` (−3 à 3) : la demande ne portait que sur la question 2,
et la droite se lit mieux sur sept points. Le 11.1 de la Seconde n'est pas
touché.

**L'indice** (`fafIndice`, zone `#fafIndZone` en tête de `#fafHost`) : un
bouton « 💡 Indice » à chaque question. Il prend la PREMIÈRE case, dans
l'ordre de `fafCases`, qui est vide ou fausse — au repère, le point de la
colonne en cours —, l'entoure d'ambre (`.faf-ind-cible`, levé à la frappe ou
à la pose d'un point) et dit comment la remplir (`fafIndiceTexte`, un texte
par rôle de case). Un second clic sans rien changer donne « Indice 2 », plus
précis (le calcul commencé, le chemin sur le repère) ; il ne donne pas la
valeur d'une case, sauf au repère où les coordonnées sont celles du tableau
affiché. Un point posé faux est diagnostiqué (`fafIndicePoint`) : coordonnées
inversées, bonne hauteur mais mauvaise colonne, mauvais côté de l'axe, bonne
colonne mais mauvaise hauteur. Une bulle recopiée juste est sautée. Tout
semble juste : « clique sur « Vérifier » ». L'indice ne juge rien à l'écran
(aucune couleur) et ne change pas la note ; la zone se cache au verrou.

**Exécuté dans Chromium** (1 280 et 390 px) : quatre colonnes et trois bulles ;
les indices de la question 2 suivent la case (x vide, image vide, image
fausse, indice 2) ; une copie juste vaut 1 / 1, « 11 cases justes sur 11 »,
la zone cachée ; au repère, un point à la mauvaise hauteur est nommé, puis la
colonne suivante ; les questions 1, 3, 5, 6 et 7 désignent leur première case.

## {droite-choisir-dessin} et {expression-choisir-dessin} — l'expression et quatre dessins, le dessin et quatre expressions (9.9 et 9.10, Première v519, décembre 2026)

Demande de Turquet : « faire deux exercices dans fonctions affines en
première, où on donne une expression affine simple de la forme f(x) = ax + b
ou f(x) = 1/c x + b ou f(x) = −1/c x + b, avec b un nombre relatif compris
entre −4 et 4 ; a un nombre relatif compris entre −4 et 4 et différent de
zéro, et c un entier entre 1 et 4. On proposera 4 dessins de droite et on
demandera de trouver le bon dessin. Le deuxième exercice sera avec 1 dessin et
4 expressions littérales de fonctions affines qu'il faudra retrouver. »

**Un moteur, deux identités** (kind `afd`, `test.qId`) : le 9.9 écrit
f(x) = … au-dessus de quatre cartes-dessins A, B, C, D (quatre de front sur
un grand écran, deux par deux sinon) ; le 9.10 montre un seul dessin, plus
grand, et quatre cartes-expressions. L'élève clique une carte (elle se
cerne), puis « Vérifier ». Six questions, `distinctes()`.

**Le tirage.** Le coefficient est rangé en fraction `n/d` : `d = 1` et `n`
entier de −4 à 4 non nul, ou `n = ±1` et `d = c`. **c va de 2 à 4** dans les
formes en fraction : avec c = 1, ±1/1 x n'est que ±x, déjà tiré sous la
forme ax + b — et « 1/1 x » ne s'écrit pas. Les formes tournent : ax + b,
1/c x + b, ax + b, −1/c x + b (moitié des questions en ax + b). b de −4 à 4,
zéro compris (f(x) = 2x passe par l'origine).

**Les trois leurres** sont les erreurs attendues, dans cet ordre de
priorité : la **pente opposée** (toujours) ; puis, mélangés, la **pente
inverse** (2 pour 1/2, 1/3 pour 3), **a et b échangés** (b x + a), **b de
signe contraire**, les deux signes changés, **b décalé d'une unité** ; un
tirage au hasard ne sert que si ceux-là ne suffisent pas. Quatre couples
(a ; b) distincts, donc quatre droites distinctes ; chacun tenu dans les
bornes de l'énoncé (`afdValide`). Éprouvé hors page sur 20 000 tirages :
toujours quatre propositions distinctes et valides, une seule juste, la pente
opposée toujours présente.

**Le dessin** : un repère de −5 à 5 quadrillé à l'unité, graduations de −4 à
4 à 12 px — la taille minimale de tout texte de graphique — cerclées de blanc (la droite les croise), la droite coupée au cadre. Aucun
nom d'axe : un « x » dans un SVG voudrait sa fonte mathématique, et rien ne
le demande ici.

**Le verdict** : les cartes sont des `.pt-choix-btn` (celles du 1.13), qui
ont déjà leurs encres — choisie juste en bleu (`ok`), choisie fausse en rouge
(`bad`), la bonne montrée en vert (`sol`, en entraînement seulement). Le
groupe porte `data-pts-choix` : il compte pour UNE case dans `ptsEcran()`.
Faux, le message explique sur la bonne fonction : où la droite coupe l'axe
des ordonnées, puis « quand on avance de c carreaux vers la droite, la droite
monte (descend) de … ». En soutien, la carte choisie se juge au clic
(`afdLive`), une fausse rougit et l'élève en choisit une autre ; « Passer à
la suite » vaut comme ailleurs. Le choix est rangé par son indice
(`test.afdSel`) : la reprise après pause le remet. Aucune case à remplir :
la boîte des cases vides ne s'ouvre pas, un « Vérifier » sans choix est
une réponse fausse, corrigée.

## {coefficient-hauteur-largeur} — la fiche 1, hauteur sur largeur, en trois parties (9.11, Première v534, décembre 2026)

**La demande** (Turquet, décembre 2026, PDF « cours premier degré » joint) :
« en première dans fonction affine faire un exercice comme ceux de la fiche 1
page 1 et 2 du pdf ». La fiche : quatre exercices, chacun une droite sur un
repère quadrillé au demi (deux carreaux par unité, de −1 à 4 et de −2 à 3),
deux points A et B, la marche de A à B en pointillés fléchés, puis trois
parties. Ajouté EN DERNIER au thème 9 : rien ne se renumérote. Kind `afh`.

**Une question = une partie** (`q.p`, `AFH_PARTIES`), sur la même droite,
dessinée à chaque partie :
- A « marche » : la hauteur au niveau de l'origine, l'ordonnée à l'origine,
  « on avance à plat de □ unité(s) », « puis on [monte] [descend] de □
  unité(s) » (deux mots encadrés à cliquer, `test.afhMd`, rangé avec la
  pause, un groupe `data-pts-choix` qui compte pour une case),
  hauteur/largeur = □ unité/□ unité = □ carreaux/□ carreaux, et
  f(x) = □/□ x □ ;
- B « coord » : A( □ ; □ ) et B( □ ; □ ), recopiés en dessous dans des
  ronds (pointillés pour x, tirets pour y, comme la fiche), la bulle « + □ »
  des x au-dessus, celle des y au-dessous, puis hauteur/largeur = □/□ ;
- C « images » : f( □ ) = □ et f( □ ) = □ (A puis B), les mêmes bulles,
  hauteur/largeur = □/□.
Deux droites par défaut, une qui monte puis une qui descend : six questions
(`dmNbQuestions`).

**Le centimètre de la fiche devient l'unité** : « … cm / … cm » n'a pas de
sens à l'écran ; la fiche fait 1 cm par unité, la ligne se lit donc
« … unité / … unité = … carreaux / … carreaux ».

**Le tirage** (`afhGen`) range la droite en demi-unités entières (A = (xa, ya)/2,
la marche L × H en carreaux) : L de 2 à 4 carreaux, |H| de 2 à 6, |a| de 1/4
à 3 ; b sur un nœud de l'axe et non nul ; A à droite de l'axe des ordonnées ;
A et B du même côté de l'axe des abscisses, ni l'un ni l'autre dessus — la
flèche verticale ne traverse jamais une graduation —, B à un carreau du bord.

**Le juge** (`afhJuger`) : une fraction se juge en paire, toute fraction égale
au coefficient directeur est juste (sinon chaque étage est comparé à la
hauteur et à la largeur) ; la fraction en carreaux exige des entiers ; un
coefficient entier s'écrit sans dénominateur (la règle de v513). La hauteur
de « on monte / descend de … » se juge sans signe ; la bulle des y, avec
(« −1 », « (−1) »). Le terme constant de f(x) exige son signe (« +2 »),
comme au 9.2. Une case de calcul accepte « calcul = résultat » (`faxNum`).
Dans une fraction, la case fausse rougit et la bonne fraction s'écrit en
vert après elle (`.afh-frac-cor`). Le pourquoi nomme la première erreur :
le signe d'une droite qui descend, l'unité qui vaut deux carreaux, l'abscisse
et l'ordonnée inversées.

**La note** : un point par question parfaite, comme toute la Première.

**Exécuté dans Chromium** (1 280 et 390 px) : les trois parties d'une droite
qui monte remplies justes — 1 / 1 chacune ; une partie A presque vide —
les cases vides vertes, la case fausse rouge, la bonne fraction en carreaux
écrite en vert après la fraction ; sur téléphone, le repère au-dessus, les
bulles et leurs flèches à leur place.

### Les coordonnées de A et B : pointillés, essais libres, un indice par case fausse (9.11, Première v544, décembre 2026)

**La demande** (Turquet) : « faire apparaître discrètement des pointillés
horizontaux et verticaux qui indiquent les coordonnées des points A et B sur le
dessin, sans effacer les flèches de la marche, qui doivent rester par-dessus.
Quand une coordonnée de point est fausse, la mettre en rouge et indiquer qu'il
faut la changer. On ne comptera pas comme une erreur les différents essais pour
trouver les coordonnées. À retenir pour tous les exercices qui demandent les
coordonnées. » Précisé : « c'était pour la question 2 et la question 3 » (les
parties « coord » et « images ») ; puis « quand une case est fausse dans cet
exercice, mettre un indice de correction ».

**Les pointillés** (`.afh-proj`, gris clair, 1,3 px, tirets 3/3) : de A et de B,
un trait vertical jusqu'à l'axe des abscisses et un horizontal jusqu'à l'axe des
ordonnées — parties 2 et 3 seulement, la partie « marche » n'en a pas. Ils sont
posés dans le SVG AVANT la droite et la marche : la marche reste par-dessus
(le trait vertical de B se confond avec la flèche verticale, qui le couvre).

**Les essais** (`afhCoordFausses`, appelé en tête de `checkAfhAnswer` hors
soutien en direct) : si une des quatre coordonnées ÉCRITES est fausse, elle
rougit, les justes se peignent en bleu et se figent, l'écran dit « change-la,
puis revérifie. Ces essais ne comptent pas comme une erreur », le bouton devient
« Revérifier » — et rien d'autre n'est jugé : ni correction écrite, ni point
perdu, ni réponse rangée. Une case vide ne rougit pas (elle suit la
vérification ordinaire). Le nombre d'essais (`test.afhEss`) s'écrit pour le
professeur dans la réponse rangée (« dont n essai(s) faux sur les coordonnées,
qui ne comptent pas »).

**Les indices** (`afhIndices`) : un « Indice : … » par case fausse, une ligne
chacun, doublons écartés (`#afhFeedback{white-space:pre-line}`), dans les trois
modes et sur les trois parties. L'indice d'une coordonnée ne donne plus sa
valeur (il disait « pour lire 1, … pour lire 1,5 ») : il renvoie aux
pointillés — la coordonnée se cherche par essais.

**Exécuté dans Chromium** (1 280 px) : partie 2, quatre pointillés, A( 1,5 ; −1,5 )
pour A(0,5 ; −1,5) — l'abscisse rouge, l'ordonnée bleue, l'indice, rien de
rangé, la question non verrouillée ; puis tout juste : 1 / 1, « 1 essai faux
sur les coordonnées » dans la réponse rangée ; partie 1 : aucun pointillé ;
partie 3 : quatre.

**Puis, le lendemain (v546)** : « quand une coordonnée est fausse mettre la case
en rouge, sans enlever de point. Mettre les nombres sur l'axe des abscisses ou
des ordonnées représentant les coordonnées des deux points s'ils ne sont pas
encore écrits sur les axes. » Une coordonnée se juge désormais dès qu'elle est
VALIDÉE (événement `change` : la case quittée, ou Entrée) — `afhCoordFausses(q,
res, true)` : fausse, elle rougit et l'écran le dit (« … aucun point n'est
enlevé », et l'indice) ; juste, elle passe en bleu et se fige ; le message
s'efface quand plus aucune n'est fausse. Le bouton reste « Vérifier ». Sur le
dessin (questions 2 et 3), chaque abscisse ou ordonnée de A ou B que l'axe
n'écrit pas (les demi-unités) s'écrit au pied de son pointillé (`.afh-ax-co`,
gris, 11 px) : sur l'axe des abscisses du côté opposé au point — le pointillé
ne le traverse pas —, sur l'axe des ordonnées à gauche, comme les autres
graduations. Exécuté dans Chromium : 3,5 tapé pour 2,5 puis Entrée — rouge,
message, aucun point ; corrigé — bleu, message effacé ; A(1,5 ; −0,5),
B(2,5 ; −1,5) : 1,5 et 2,5 au-dessus de l'axe, −0,5 et −1,5 à gauche ; la
question 1 n'écrit rien de plus.

## Les essais faux sur le dessin ne comptent pas (9.8 de la Première v535, 11.8 de la Seconde v809, décembre 2026)

**La demande** (Turquet) : « dans tous les exercices ne pas compter les essais
faux sur un dessin. »

**Ce que la recherche a trouvé** : un seul exercice faisait perdre le point
pour un tracé raté puis corrigé, {tracer-fonction-affine} (9.8 de la
Première, sa copie 11.8 en Seconde) — la question n'était parfaite que si
TOUTES les étapes étaient justes du premier coup, le point, les deux flèches
et la droite compris. Les autres dessins bloquants n'en comptaient déjà
aucun : les flèches des 9.4 et 9.5 (`eag`), les points du 6.x (`trd`, note
sur les cases et le graphique fini), le point G du 8.2.19, les déplacements et
schémas du bonhomme (`bhd`, `bhs`), les étapes de la section du cube (7.1.13,
7.1.14 de la Terminale) — leurs essais faux ne s'écrivent que pour le
professeur.

**Lu ainsi** : le DESSIN seulement. Les étapes 1 à 4 du 9.8 (le point, la
largeur, la hauteur, la droite) ne comptent plus (`eagtErreursDessin`) ; la
question vaut son point si le dénominateur, sa seule case, est juste du
premier coup. Un dénominateur faux reste une erreur écrite et coûte le
point, comme avant. L'écran le dit (« Les essais faux sur le dessin ne
comptent pas. ») ; la réponse rangée garde le détail par étape pour le
professeur (« … dont n sur le dessin, qui ne comptent pas »).

**Le contrôle** (banc navigateur, « 11 quatervicies ») : la question 1
garde son dénominateur faux et reste non parfaite ; la question 2, le
dénominateur juste puis un point, une largeur, une hauteur et une droite
fausses avant les bonnes, vaut son point (score 1, réponse rangée juste).

## {coefficient-directeur-fiche} — la fiche « QCM coefficient directeur » (9.12, Première v538, décembre 2026)

**La demande** (Turquet, décembre 2026, avec son cours « premier degré » en
PDF) : « en première faire un exercice sur les fonctions affines comme les
pages 7 et 8 du pdf ». Ajouté EN DERNIER au thème 9, après le 9.11 ({coefficient-hauteur-largeur}, la fiche 1 des pages 1 et 2) : rien ne se renumérote. Un premier jet visait le numéro 9.11 en même temps que la PR du 9.11 : Turquet a gardé celle-ci, puis demandé « un nouvel exercice avec les pages 7 et 8 ».

**Lu ainsi** : un seul exercice qui suit la fiche dans son ordre, en trois
parties (`q.t`, rangé avec la question) — douze questions par défaut
(`QCD_NB`, `dmNbQuestions`), un tiers par partie (`qcdPartie`) :

* **'g', les exercices 1 à 4 (page 7)** : une droite sur un quadrillage
  (x de −1 à 5, y de −3 à 3, des demi-carreaux pâles comme la fiche), trois
  QCM — l'ordonnée à l'origine, le coefficient directeur, l'équation
  « y = … ». Pentes de la fiche : ±1/2, ±1/3, ±1/4, ±2, ±3. Les deux premières
  droites portent la marche en pointillés fléchés (deux points, la largeur
  puis la hauteur) ; la quatrième coupe l'axe en ±0,5, comme l'exercice 4.
  Les propositions de pente sont rangées comme la fiche : −1/m, −m, 1/m, m ;
  celles de b dans l'ordre croissant ; les équations mélangées (la juste, la
  pente opposée, la pente inverse, b changé de signe ou décalé).
* **'p', les exercices 5 à 8** : A( x₁ ; y₁ ) et B( x₂ ; y₂ ), ou
  f( x₁ ) = y₁ et f( x₂ ) = y₂, en alternance ; les nombres cerclés comme
  la fiche (pointillés pour x, tirets pour y), la bulle « + □ » du haut
  (la largeur) et celle du bas (la hauteur) reliées par des flèches
  (`qcdTracer`, deux chemins : le second seul porte la pointe, depuis le bord
  de la bulle), puis « hauteur/largeur = □/□ ».
* **'c', les exercices 9 à 14** : le même calcul en QCM, sans bulles, les
  propositions −1/m, −m, 1/m, m (−1/2, −1, 1/2, 1 quand la pente vaut ±1) ;
  un tiers des questions a de grandes coordonnées (A(41 ; 36)).

**Le juge.** Un point par question parfaite (la note de la Première) : les
trois QCM d'un dessin, ou les quatre cases d'un calcul. Chaque groupe de
cartes est un `[data-pts-choix]` (une case pour `ptsEcran`). Les cases lisent
par `fafLit`/`faxNum` : « 7 − 4 = 3 » (chaque maillon jugé), « (−1) » ; la
fraction se juge en paire — toute fraction égale à h/l ; un coefficient entier
peut laisser le dénominateur vide (la règle du 9.7, `data-facultatif` sur la
case quand la pente est entière). En soutien, une carte ou une case se juge à
la frappe ; « Revérifier » tant que la question n'est pas juste. En
entraînement, la bonne carte se montre en vert, une case vide reçoit sa
valeur en vert, une case fausse sa correction à côté.

**Exécuté dans Chromium** (1 280 et 390 px) : trois QCM justes → 1 / 1 ; un QCM
faux → la bonne carte verte et l'explication (b lu sur l'axe, la marche,
l'équation) ; les bulles et la fraction justes → 1 / 1, « 4 cases justes sur
4 » ; une largeur fausse et un numérateur faux → rouges, leurs corrections en
vert, la hauteur et le dénominateur vides remplis en vert ; la partie 3 en
QCM. Les graduations du dessin sont posées après la droite et la marche :
au premier jet, le pointillé de la hauteur effaçait le « 1 » de l'axe.

## {equation-deux-offres} — la fiche 2, l'équation puis les deux offres (9.13, Première v540, décembre 2026)

**La demande** (Turquet, décembre 2026, avec le PDF « cours premier degré ») :
« créer un exercice en première dans fonctions affines comme la page 3 du
pdf ; on mettra les étapes avec des cases à remplir, on mettra un bouton
indice », puis « on fera des énoncés variés ». La page 3 est la FICHE 2,
« fonction du 1er degré ou affine et suite » : l'exercice 1 résout
5x + 2 = 3x + 10 (les termes +2 et 3x entourés, les flèches en pointillés,
« Donc : … + 5x = +10 … » avec deux accolades, « … x = … », « x = …/… = … »,
et la remarque « quand un nombre passe de l'autre côté du = on doit changer
son signe ») ; l'exercice 2 compare deux offres de téléphone en sept
questions. Ajouté EN DERNIER au thème 9 : rien ne se renumérote. Kind `eqo`.

**Une question = une partie** (`q.p`) : `e` l'exercice 1 ; `o1` (questions 1
et 2, « □ + □ × □ = □ € »), `o2` (3 et 4, A(t) = □ t + □), `o3` (5 : la
même résolution que l'exercice 1 sur A(t) = B(t), puis « … pour □ mois »),
`o4` (6 : A(□) = □ € et B(□) = □ € ; 7 : « moins chère à partir de □ mois »,
la solution + 1). Deux fiches par défaut, dix questions (`dmNbQuestions`).

**Les énoncés variés** : l'équation est tirée (`eqoGenE` : a de 2 à 9, c
parfois négatif, |a − c| de 2 à 12, une solution entière trois fois sur
quatre, sinon une fraction à simplifier ; jamais de terme nul) avec trois
formulations ; le contexte de l'exercice 2 est tiré parmi sept (`EQO_CTX` :
téléphone, salle de sport, cinéma, vélo, parking, école de musique, jeux
vidéo), chacun sa lettre (t, n, j, s), ses unités, son genre (« le tarif B
est moins cher »), ses fourchettes de prix ; le croisement est un entier de
3 à 12. On range l'indice du contexte (`q.cx`), jamais l'objet.

**Le juge** (`eqoJuger`) : le terme en lettre se lit par `faxLitMembre`
(« −3x », « (−3x) », « −5x+2x=−3x ») ; le nombre qui passe à droite
s'écrit AVEC son signe (« −2 » ; « 2 » est faux et le pourquoi le dit) ; la
fraction se juge en paire, toute fraction égale à la solution ; le produit
du prix se lit dans les deux ordres ; une case de calcul accepte « calcul =
résultat » (`fafLit`, la règle des résolutions). Un point par question
parfaite.

**L'indice** (`eqoIndice`) : celui du 9.3 — la première case vide ou fausse,
entourée d'ambre, et ce qu'il faut y faire, par rôle de case ; un second
clic sans rien changer donne « Indice 2 », plus précis. Il ne juge rien.

**Un défaut d'à côté** : la zone de l'indice devait se cacher au verrou
(`hidden`), mais `.faf-ind-zone{display:flex}` l'emportait — au 9.3 aussi.
Une règle `[hidden]{display:none}` la cache désormais aux deux exercices.

**La case du terme en x** porte la police « ApfX » (`.eqo-xt`), comme toute case qui offre la touche x : le banc navigateur l’a exigé au premier passage.

**Exécuté dans Chromium** (1 280 et 390 px) : la fiche entière sur 5x + 2 =
3x + 10 et l'offre de téléphone — 1 / 1 aux parties justes ; « 2 » au lieu
de « −2 » nommé ; une case vide remplie en vert ; les indices suivent la
case ; en soutien, la question reste ouverte tant qu'une case est fausse.

**Puis la question 6 s'est présentée comme le calcul d'une image (v542).**
Demande de Turquet (décembre 2026) : « pour la question 6, rappeler les
expressions de A(n) et B(n) et présenter le calcul comme quand on calcule
l'image d'une fonction dans l'exercice 6.6 question 2 ». La question rappelle
A(n) = … et B(n) = … (questions 3 et 4), puis chaque offre prend le schéma du
6.6 (`isdSchema`, tracé par `isdTrace`) : A(n) = p n + f en tête, une flèche
de chaque n vers sa case, « A( □ ) = p × ( □ ) + f », une accolade sous
chaque terme, « = □ + □ » (le « + » d'un terme positif écrit par la page,
`isdPlus`), puis « = □ € ». Les parenthèses sont des `.par-case`. Cinq cases
par offre au lieu de deux (`eqoCases`, rôles `c1`, `cp`, `cq`, `cr`, `c2`),
chacune avec son indice ; « calcul = résultat » reste accepté. Sur téléphone,
la colonne des intitulés disparaît et la grille se resserre.

**Un défaut d'à côté, au 6.6 aussi** : le calque SVG de `isdTrace` gardait la
largeur du tracé précédent, et cette largeur entrait dans la mesure suivante
(`scrollWidth`) — le schéma ne pouvait plus rétrécir et débordait à 390 px. Le
calque est remis à zéro avant chaque mesure.

**Exécuté dans Chromium** (1 280 et 390 px) : copie juste au clavier, 11 / 11,
« 29×4+30=146 » accepté ; un produit faux seul rougi, 0,9 / 1 ; les indices
des nouvelles cases ; plus aucun débordement.

## {coefficient-directeur-bulles}, {coefficient-directeur-qcm}, {coefficient-directeur-dessin} — un exercice par PDF « coeff direct » (9.14 à 9.16, Première v545, décembre 2026)

**La demande** (Turquet, décembre 2026, avec trois PDF « coeff direct 1 »,
« coeff direct 2 » et « coeff direct 3 ») : « en première faire 3 exercices
dans fonction affine, un pour chaque pdf ». Les trois PDF sont les trois
parties de la fiche du 9.12, séparées :

* **9.14 {coefficient-directeur-bulles}** — PDF 1, exercices 5 à 8 : A et B,
  ou f(x₁) et f(x₂), en alternance ; la bulle du haut (la largeur), celle du
  bas (la hauteur), puis hauteur/largeur = □/□. Huit questions par défaut.
* **9.15 {coefficient-directeur-qcm}** — PDF 2, exercices 9 à 14 : le même
  calcul en QCM, sans bulles, propositions −1/m, −m, 1/m, m, de grandes
  coordonnées une fois sur trois. Dix questions par défaut.
* **9.16 {coefficient-directeur-dessin}** — PDF 3, exercices 1 à 4 : une
  droite sur un quadrillage, trois QCM (ordonnée à l'origine, coefficient
  directeur, équation). Huit questions par défaut.

**Même moteur, pas même identité** : kind `qcd`, `test.qId` porte
l'identité, `QCD_PARTIE_ID` en déduit la partie, `QCD_NB_PARTIE` le nombre
de questions (`dmNbQuestions`). Chaque question garde sa partie (`q.t`) :
la reprise d'une pause n'a rien de plus à ranger. « Recommencer » route par
`startQcd(test.qId)` ; le corrigé type (`QIA_MODELES.qcd`) tire dans la
partie de l'exercice ouvert. Le 9.12 reste tel quel. Ajoutés EN DERNIER au
thème 9 : rien ne se renumérote.

**Exécuté dans Chromium** (1 280 et 390 px) : les trois écrans, numéros 9.14
à 9.16 ; chaque exercice mené à sa fin avec une question fausse → 7 / 8,
9 / 10, 7 / 8, la note enregistrée sous l'identité de l'exercice.

## Le bouton « 💡 Indice » dans tout le thème 9 (Première v548, décembre 2026)

**La demande** (Turquet, décembre 2026) : « mettre un bouton indice pour tous
les exercices sur les fonctions affines si le bouton indice n'y est pas ». Le
9.3 (`fafIndice`) et le 9.13 (`eqoIndice`) l'avaient ; les quatorze autres
l'ont reçu d'un seul bloc, `#indice-affines`, en fin de fichier.

**Le même geste que le 9.3** : la première case vide ou fausse — ou le groupe
de cartes d'un QCM, ou le dessin à l'étape d'un tracé — s'entoure d'ambre,
l'indice dit quoi y faire ; un second clic sans rien changer donne
« Indice 2 », plus précis. L'indice ne juge rien : aucune case ne rougit,
rien n'est compté, la note ne bouge pas ; tout juste, il le dit (« clique
sur « Vérifier » »). Les coordonnées (9.7, 9.11) suivent la règle des
coordonnées : l'indice guide sans donner la valeur.

**Une ligne par moteur** (`AF_IND`) : son écran, ses fonctions de rendu et de
vérification — enveloppées par le bloc, la zone s'y pose tant que la question
est ouverte et se cache au verrou —, et sa fonction « cible », branchée sur le
juge du moteur (`afvVaut`, `eagCheck`, `ftaJuste`, `afdMeme`, `afhJuger`,
`qcdJugeCases`) : l'indice et la vérification ne peuvent pas se contredire.
Les étapes d'un tracé (9.4, 9.5, 9.8) et les coordonnées du 9.7 ont leurs
indices d'étape. Un exercice ajouté au thème avec un moteur neuf demande une
ligne de plus dans `AF_IND`.

**Exécuté dans Chromium** (1 280 et 390 px) : les seize exercices du thème ont
un bouton (et un seul) ; deux clics → « Indice 2 » ; une réponse fausse →
« Cette case est à revoir. » et l'indice de la case, aucune case rouge ; après
« Vérifier », la zone se cache.

## {equation-deux-offres-redige} — le 9.13 rédigé (9.17, Première v554, décembre 2026)

**La demande** (Turquet, décembre 2026) : « en première créer un exercice
comme le 9.13 mais en mode rédigé. On prendra modèle pour l'évaluation de la
rédaction des autres exercices traitant du même type de question ». Ajouté EN
DERNIER au thème 9 : rien ne se renumérote. Kind `eqor`, son écran
`scr-eqor` ; le tirage, les sept contextes et les cinq parties sont ceux du
9.13 (`eqoBuildQuestions`), rangés de la même façon (`q.cx`, jamais l'objet).

**Les cases à trous font place à des lignes** que l'élève écrit, des champs
MathLive (la division s'écrit en fraction empilée) : une résolution en grille
à deux membres, les « = » alignés dans leur colonne (exercice 1, question 5) ;
un calcul de prix qui se continue par des lignes « = … » (questions 1, 2, 6 ;
à la 6, l'élève écrit le nombre entre les parenthèses de A( □ )) ; une
expression (questions 3, 4) ; un nombre (question 7). La touche Entrée ouvre
la ligne suivante ; au milieu d'une ligne de calcul, elle la coupe
(`entreeCoupeLigne.armer`, la ligne nouvelle posée juste en dessous, sans
redessiner la feuille — un redessin débranchait la ligne quittée et la coupe
ne descendait rien). Retour arrière dans une ligne vide la retire.

**Le juge n'a rien de neuf** — c'est la demande : il prend celui des
rédactions du même type déjà en ligne.

* L'équation : celui du 6.4 {tracer-droite-libre}, `trdLigneEquivalente` —
  toute ligne équivalente acceptée, étapes sautées permises, une ligne peut
  finir son calcul (« x = 14/6 = 7/3 »). La lettre du contexte (t, n, j, s)
  est lue comme x. La dernière ligne conclut si elle est « x = » une forme
  finale : un entier, un décimal ou une fraction irréductible (`eqorForme` —
  `trdLigneFinale` ne connaissait que les nombres, et le quart des équations
  du 9.13 ont une solution fractionnaire). Aucune phrase de conclusion.
* Un prix : celui des images rédigées (`trdLigneImage`, 6.5 et 6.8) — chaque
  maillon vaut le prix, la dernière ligne finit sur un nombre seul ; « 54 »
  écrit directement est accepté, comme là-bas.
* Une expression : toute écriture égale à p·L + f (« 30 + 12t », « 12 × t +
  30 ») ; « A(t) = » recopié en tête est toléré.
* Un « = » resté seul au bout d'une ligne (« x = 10/7 = ») ne la rend pas
  fausse.

**La correction** : les lignes justes en bleu, les fausses en rouge, et sous
une feuille qui n'arrive pas au résultat, la rédaction type en vert — en
lignes `.hors-note`, que l'élève n'avait pas à écrire. Une feuille vide reçoit
la première ligne du modèle dans sa case, et compte pour UNE réponse oubliée
(« Il te manquait 1 case »), pas une par case. Un point par question parfaite.

**L'indice** (`eqorIndice`) suit celui du 9.13 : la première ligne fausse ;
sinon la première feuille qui n'arrive pas au résultat — sa première case si
elle est vide, sa dernière ligne sinon ; un second clic sans rien changer donne
« Indice 2 ». Il ne juge rien et ne compte rien.

**La reprise d'une pause** : les lignes sont rangées en LaTeX dans `test.eqorL`
(leur nombre et leur contenu) ; `restoreBoxes` ne remet que le texte
(« (7)/(3) »), et la fraction revenait en ligne — `eqorRemettreLatex` la rend
empilée. (Le 6.4 a le même défaut, non corrigé ici.)

**Un défaut d'à côté, au 9.13 aussi** : la correction écrivait « x = 7/3 =
7/3 » quand la fraction était déjà irréductible (`eqoExplication`) ; elle
n'écrit plus le maillon répété.

**Exécuté dans Chromium** (1 280 et 390 px) : deux fiches entières tapées au
clavier, Entrée comprise, 10 / 10 ; une solution fractionnaire écrite
« −14/6 = −7/3 » acceptée, « 14/6 » seule non finale, « (−5)/(−2) » non
finale ; un signe oublié nommé ; une feuille inachevée ou vide corrigée en
vert ; « 30t + 12 » rouge ; la coupe d'une ligne à Entrée ; la reprise d'une
pause, fraction empilée ; en soutien, « Revérifier » tant qu'une ligne est
fausse.
