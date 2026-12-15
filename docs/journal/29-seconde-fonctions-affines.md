# Seconde — fonctions affines (thème 11)

## {fonction-affine-exemple} — l'exemple 1 de la fiche, question par question (11.1, Seconde v778, décembre 2026)

**La demande** (Turquet, décembre 2026), sur la fiche « I. Définition » (la
fonction affine f(x) = 2x − 1, son tableau de valeurs et ses bulles « + … »,
l'antécédent de 3 résolu avec flèche et accolade, le repère à compléter, le
tableau de variation et de signes, l'image et l'antécédent de 0) : « en
seconde créer un thème fonction affine et faire un exercice comme le pdf avec
les flèches. Pour le graphique on mettra le tableau de valeurs à côté du
graphique ou au-dessus et on demandera de placer les points colonne par
colonne. Quand le point est faux le mettre en rouge et ne pas passer au point
suivant (on fera comme dans l'exercice 8.4.14 question 1). Pour le tableau de
signes et de variation on fera comme l'exercice 1.3 de Terminale. » Thème 11
ajouté EN DERNIER : rien n'est renuméroté. Kind `faf`.

**Une question par partie de la fiche, sur la même fonction** (`q.p`,
`FAF_PARTIES`) : la définition, le tableau de valeurs, un antécédent par le
calcul, le repère, le tableau de variation et de signes, l'image de 0,
l'antécédent de 0. Sept questions ; la coupe d'un devoir garde les premières ;
« Questions » au-delà de 7 ajoute une seconde fonction (`dmNbQuestions`,
`distincte()` sur (a, b)). Le barème compte les cases (`fafCases`, que
`dmPoidsQuestion` lit pour la coupe).

**Le tirage** : a = ±2, b ∈ {±1, ±2, ±3}. La racine −b/a se lit sur le repère
(entière ou demi-entière : « 0,5 », « 1/2 » se valent) et les sept images
tiennent dans un repère de hauteur raisonnable. Le nombre dont on cherche
l'antécédent (question 3) est l'image d'un x du tableau, ni 0 ni la racine.
On range a, b, k, la partie et les points posés (`q.pl`), jamais les réponses.

**Les flèches de la fiche** sont un SVG posé par-dessus, mesuré sur les
positions RENDUES (`fafTracer`, la recette d'`eqfTracer`) et retracé au
redimensionnement, à l'arrivée des polices, à chaque frappe et après la
correction : à la définition, de a et b de la formule vers leurs mots, puis de
−2 et −3 de l'exemple vers leurs cases (attribut `data-fl` : la source nomme
sa cible) ; sous le tableau de valeurs, les bulles « + … » posées entre deux
colonnes (leur `left` se calcule sur les colonnes rendues, dans le conteneur
qui défile sur un écran étroit) et leurs deux traits en pointillés ; dans les
résolutions, le moteur du 9.3 (classes `eqf-*` partagées) : le terme entouré
passe sur une flèche vers la case de la ligne 2, l'accolade descend vers
« Donc : ax = … », le facteur entouré descend au dénominateur, le numérateur
recopie la ligne du dessus (`faf-mn`, `.hors-note`).

**La ligne 2 de la fiche écrit le signe** (« 2x = 3 … » : l'élève écrit
« + 1 ») : la case attend le terme AVEC son signe, et le pourquoi le dit si
le signe manque. Elle offre « + » au pavé (`data-pave-plus`).

**Une case de calcul accepte un calcul suivi de son résultat** (la règle des
résolutions d'équation) : « −9 + 3 = −6 », « −6/−2 = 3 » (`eqxNum`), et
grandit avec ce qu'on y écrit (`fafGrandir`). Une parenthèse autour d'un
négatif se pardonne dans le tableau : « (−3) ».

**Le repère (question 4)** : le tableau de valeurs AU-DESSUS du repère, la
colonne en cours surlignée, une troisième rangée « Point placé ». Un clic pose
le point au nœud le plus proche (`fafClicRepere`) : faux, il est ROUGE, la
consigne le dit et la colonne ne change pas (le geste du 8.4.14, question a) ;
juste, il est noir, la case de la rangée reçoit ✓ et la colonne suivante
s'allume (`fafCourant` : la première colonne dont le point n'est pas juste).
Les sept points posés, la droite se trace. Chaque point est une réponse
comptée (`.pts-case` sur sa case de la rangée) ; vérifiée avant la fin, la
question montre en vert les points qui manquent et la droite. Puis « La
représentation graphique est une … » (liste).

**Le tableau de variation et de signes (question 5)** : la géométrie du 1.3 de
la Terminale (`lv-vartbl2`, menu ↗/↘ au milieu de la bande, flèche dessinée
par `lvArrowSVG`), en un seul tableau comme sur la fiche : la rangée x (−∞,
la valeur où f s'annule à choisir, +∞), la variation (une flèche de −∞ à +∞),
le signe (deux listes, le 0 sous la racine). Le badge vert d'une liste de la
bande se cale à côté d'elle, comme au 1.3.

**Vu à la capture** (Chromium, 1 280 px) : des espaces entre « f », « ( »,
« x » et « ) » dans les phrases à puces — la ligne était un `inline-flex`, dont
chaque morceau de texte devient un élément espacé ; elle est redevenue du
texte. La liste de la racine coupait « −1,5 » : colonne élargie.

## {fonction-affine-taux} — la fiche 1 : le tableau lu sur le graphique, puis les quotients (11.2, Seconde v779, décembre 2026)

**La demande** (Turquet, décembre 2026), sur la « Fiche 1 sur les fonctions
affines » (f(x) = 2x − 3, son graphique, le tableau de valeurs « à l'aide du
graphique » et ses bulles « + … » au-dessus et au-dessous, la question b sur
la proportionnalité, puis six quotients (f(b) − f(a))/(b − a)) : « faire un
exercice comme le pdf ; le graphique sera donné ; on supprimera la question
b ». Demandée « en première dans le thème fonction affine » : la Première n'a
pas ce thème, Turquet a choisi le 11 de la Seconde. Ajouté EN DERNIER : rien
n'est renuméroté. Kind `fta`.

**Deux questions par fonction** (`q.p`, `FTA_PARTIES`) : « tab », le graphique
donné et le tableau à compléter en le lisant (sept cases), les bulles du haut
(x augmente de 1, six cases) et du bas (f(x) augmente de a, six cases) ;
« taux », le tableau rempli et les six calculs de la fiche, sur ses couples et
dans son ordre (`FTA_COUPLES` : (1 ; 0), (2 ; 0), (3 ; 1), (0 ; 1), (1 ; −1),
(−3 ; −1)), chacun « f(b) − f(a) sur b − a = (… − …)/(… − …) = …/… = … »,
sept cases. Deux fonctions par défaut, quatre questions ; « Questions »
au-delà ajoute des fonctions (`distincte()` sur (a, b)). Le barème compte les
cases (`ftaCases`).

**Le tirage** : a ∈ {±1, ±2, ±3}, b entier non nul, |a|·3 + |b| ≤ 10 : les
sept points tombent sur des nœuds et se lisent. a = ±1 s'écrit « x », « −x »
(`ftaExprT`, `ftaFxH`) — les aides du 11.1 écrivaient « 1x », le 11.1 ne tirant
que ±2.

**Repris du 11.1** : le repère (`fafGraphSVG(q,'lu')`), la lecture d'un nombre
(`fafLit` : « (−3) » se pardonne, un calcul suivi de son résultat aussi), les
cases qui grandissent, les bulles et leurs pointillés (`ftaTracer`, la recette
de `fafTracer`, une rangée au-dessus en plus). Les colonnes du tableau sont
fixées à 104 px : à 64, les bulles se chevauchaient (vu à la capture).

**Vu à la capture** (Chromium, 1 280 et 390 px) : à 390 px, les rangées de
calcul dépassaient de 5 px — cases à 40 px et défilement de la grille sur
téléphone.

### Puis le tableau de valeurs a pris des cadres noirs (Seconde v780, décembre 2026)

**La demande** (Turquet, sur une capture du 11.1) : « pour le tableau faire
des cadres noirs ». Les bords du tableau de valeurs (`.faf-tab`) et du tableau
lu des questions 3 et 4 (`.faf-lu`) étaient à la couleur du quadrillage
(`--grid`), presque invisibles sur le papier quadrillé de la page : ils sont
à l'encre (`--ink`) — et celui du 11.2 avec eux, qui porte la même classe
(« en seconde dans le 11.2 mettre les cadres du tableau en noir aussi »). Le même jour, l'exercice est porté en Première (9.3,
`docs/journal/30-premiere-fonctions-affines.md`) avec ces cadres.
Le même jour, seul le coefficient de x est entouré quand il descend au
dénominateur (« Donc : (2)x = … ») — la règle et son relevé dans
`docs/journal/26-seconde-equations.md`.

### Puis la question 7 a écrit « On résout : f(x) = … x … = 0 » (Seconde v780, Première v498)

**La demande** (Turquet, sur une capture) : « dans la question 7 écrire : on
résout : f(x) = … x … = 0 à la place » de « Par le calcul : f(x) = [2x − 2]
= 0 ». L'expression entière dans une seule case (`faf-fx`, lue par
`fafLitAffine`) devient deux cases : le coefficient (`faf-fa`) puis le nombre
ajouté, écrit avec son signe (`faf-fb`, « + » offert au pavé) ; le pourquoi
nomme chacune. Même moteur aux deux niveaux.

### Puis la question 2 du 11.2 n'a gardé que les trois premiers quotients (Seconde v780)

**La demande** (Turquet, décembre 2026) : « dans le 11.2, dans la question 2,
ne demander de calculer que les 3 premiers quotients ». `FTA_COUPLES` ne
garde que [1, 0], [2, 0], [3, 1] — les trois premiers de la fiche, dans son
ordre ; ses trois autres ([0, 1], [1, −1], [−3, −1]) sont nommés en
commentaire. Le barème suit (`ftaCases` lit la liste : 21 cases au lieu de
42 par question « taux »), et le contexte envoyé au modèle dit « trois ».

## Les exercices du thème 9 de la Première portés en 11.3 à 11.10 (Seconde v801, décembre 2026)

**La demande** (Turquet, décembre 2026) : « placer les exercices de première
sur les fonctions affines en seconde dans le thème fonction affine ». Le
thème 9 de la Première en compte dix ; ses 9.3 et 9.6 sont déjà les 11.1 et
11.2 (portés dans l'autre sens). Les huit autres s'ajoutent EN DERNIER au
thème 11, dans l'ordre de la Première — rien ne se renumérote :

| Seconde | Première | identifiant | moteur |
|---|---|---|---|
| 11.3 | 9.1 | {sens-variation-affine} | `afv` |
| 11.4 | 9.2 | {expression-affine-graphique} | `eag` |
| 11.5 | 9.4 | {expression-affine-fleches} | `eag` |
| 11.6 | 9.5 | {expression-affine-marche} | `eag` |
| 11.7 | 9.7 | {expression-affine-lecture} | `eag` |
| 11.8 | 9.8 | {tracer-fonction-affine} | `eag` |
| 11.9 | 9.9 | {droite-choisir-dessin} | `afd` |
| 11.10 | 9.10 | {expression-choisir-dessin} | `afd` |

**Copies, pas liens.** Les trois moteurs, leurs écrans, leurs styles, leurs
rappels, leurs questions proposées et leurs contextes pour le modèle sont
copiés de `premiere-specifique.html` : une retouche d'un côté ne passe pas de
l'autre. Leurs commentaires gardent les numéros 9.x de la Première, et leur
chronique (tirage, juge, bords, sabotages) reste dans
`docs/journal/30-premiere-fonctions-affines.md`. Les noms ne heurtaient rien
en Seconde (aucun `afv`, `afd`, `eag` avant eux).

**Ce qui change en Seconde.** Trois choses seulement :
- la lecture d'une fraction, `vapLit` (le 1.12 de la Première, absent ici),
  vient avec le 11.3, renommée `afvLit` ;
- le contexte du 11.3 pour le modèle, écrit en Première dans le corps de la
  fonction qui le compose, devient `ctxAfv(q)` — la Seconde lit des paires
  `{nombre, contexte}` (`conseilPaire`) ;
- le « Vérifier » du 11.3 porte le bouton d'aide (`sfBoutonsAide()`, qui en
  Seconde rend `conseilInlineBtn()`) : en Première, l'enveloppe des rendus
  le posait. Les moteurs `eag` et `afd` l'appelaient déjà.
Les styles du moteur `eag` qui viennent du 6.3 de la Première
(`.trd-partie`, `.trd-titre`, `.trd-consigne`, `.trd-frac`) sont copiés avec
lui. La note reste à la question (« Exercices parfaits »), comme en Première.

**Ce que les bancs déclarent.** Les quatre tracés (11.5 à 11.8) ne se mènent
pas jusqu'à une question corrigée par le banc de la pause : déclarés dans
`pauseReprise.horsAtteinte`, pour la raison écrite en Première. Leurs gestes,
eux, sont rejoués sur la Seconde sans rien déclarer : les sections « 11
tervicies », « 11 quatervicies » et « 11 quinvicies » du banc navigateur
s'ouvrent dès que la page a ces exercices dans `TESTS`. Le premier passage de
l'action l'a montré à sa façon : la fin de « 11 tervicies » éprouve le bouton
« Indice » du 9.3 (`fafIndice`), que le 11.1 de la Seconde n'a pas — la
section a levé « fafIndice is not defined », et l'exception a coupé le banc
avant les deux sections suivantes. Ce morceau se déclare désormais non
applicable là où `fafIndice` manque ; la fin du banc rejouée seule sur la
Seconde : 69 contrôles verts, les tracés des 9.5, 9.7 et 9.8 compris.

**Exécuté.** Le banc des notes et celui de la pause, restreints aux huit
(`NOTES_EXERCICES`), verts ; les huit écrans ouverts dans Chromium, numérotés
11.3 à 11.10, sans erreur JavaScript.

### Le 11.5 sans les noms A et B (décembre 2026)

Demande de Turquet : « dans l'exercice 11.5 de seconde enlever les noms des
points A et B sur le dessin, et dans l'énoncé écrire : passe par deux
points ». Les deux points restent marqués, sans nom ; l'énoncé dit « passe
par deux points ». Tout ce qui nommait A et B au 11.5 se reformule — la
consigne (« depuis le point de l'axe des ordonnées… jusqu'à l'autre point »),
les indices du juge des flèches (`eagJugeFleche`, propre au 11.5), le rappel
`RAP_EAGF`, le contexte envoyé au modèle (qui lui dit de ne pas les appeler
A et B). Le 11.7 (`expression-affine-lecture`) garde ses noms : on y lit
les coordonnées de A et de B.

## 11.11 — {expression-affine-sans-cases} : le 11.4 sans les cases l et h, sans pointillés

Demande de Turquet (décembre 2026) : « en seconde créer un exercice comme le
11.4 mais sans les cases l et h sur le dessin et sans les flèches qui vont
vers les cases du bas. » Seconde seule ; ajouté EN DERNIER au thème 11, rien
ne se renumérote.

**Le même moteur.** Le kind `eag` et l'écran `#scr-eag` du 11.4 ; l'identité
vit sur `test.qId` (`EAGS_ID`, `eagSc()`). Le dessin garde la droite, l'axe
rouge et les deux flèches grises — la largeur et la hauteur s'y lisent —, mais
`eagCadres` ne rend aucun cadre « l = □ » / « h = □ » et `eagFleches` ne trace
aucun pointillé (la zone prend `eag-sans-fl`, comme au 11.6). Restent
f(x) = □/□ x □ et la phrase du coefficient directeur et de l'ordonnée à
l'origine, comme au 11.4.

**Le juge et la note** sont ceux du 11.4 sans les deux cases du dessin
(`eagCheck` ne les compte pas) : six cases, la fraction jugée en paire, le
terme constant avec son signe. Rappel : celui du 11.4 (`RAP_EAG`). Le contexte
du modèle dit qu'il n'y a ni case sur le dessin ni pointillé, et ne cite plus
l et h parmi les réponses secrètes.

**Exécuté.** L'écran ouvert dans Chromium à 1280 et 390 px : numéro 11.11,
aucun `.eag-cadre`, aucun `svg.eag-fl`, six cases ; une copie juste vérifiée
en entraînement : six cases bleues, aucune rouge, la question comptée.

## {expression-affine-fractions} — le 11.4 aux fractions difficiles, à la pente nulle et aux demi-unités (11.12, Seconde v817, décembre 2026)

**La demande** (Turquet, décembre 2026) : « en seconde faire un exercice comme
le 11.4 mais avec 0 comme coefficient directeur aussi et des fractions plus
compliquées au coefficient directeur, avec le numérateur et le dénominateur
tous les deux supérieurs à 2 et premiers entre eux, mais qui se tracent sur le
dessin. L'ordonnée à l'origine peut être ± …,5 (des 1/2), mais il faut pouvoir
tracer la marche sur le dessin, pas forcément sur l'ordonnée à l'origine dans
ce cas-là. » Ajouté EN DERNIER au thème 11 : rien ne se renumérote.

**Le même moteur** (kind `eag`, l'écran du 11.4) ; l'identité vit sur
`test.qId` (`EAGX_ID`, `eagXf()`). Une question se range `{L, h, b, mx, my}` :
`eagMarche` rend la marche partie de (mx ; my), et tout ce qui la lit — les
flèches grises, les cadres, le juge des fractions, le pourquoi — suit.

**Le tirage** (`eagxTirage`, par `distinctes()`), selon le rang :
- h/l parmi 3/4, 4/3, 3/5, 5/3, 4/5, 5/4, montant ou descendant, b entier
  non nul, la marche partie de l'axe rouge comme au 11.4 ;
- b demi-entier (±0,5 à ±3,5). Une droite d'ordonnée à l'origine demi-entière
  ne passe par un nœud que si l est PAIR (h/l irréductible, h impair) : parmi
  les fractions demandées, ±3/4 et ±5/4 (l ≤ 5 dans le repère). Le nœud
  tombe alors à l'abscisse ≡ 2 (mod 4) : de −4 à 5, la marche part toujours
  de x = −2 (20 droites possibles). La marche part d'un nœud de
  la droite tiré parmi ceux d'où elle tient, cadres compris (`eagxDeparts` :
  la marche reste entre −4 et 4 en ordonnée) ; le point de l'axe rouge,
  entre deux graduations, reste marqué ;
- la droite horizontale : h = 0, l = 2 ou 3, b entier non nul. Une seule
  flèche ; le cadre h = □ monte au-dessus de sa pointe (à droite il serait
  sur la droite), le cadre l descend dessous.

**Pas de pointillés vers f(x)** : les couloirs de `eagFleches` supposent la
marche partie de l'axe rouge, avec l ≤ 3 ; ici elle part de n'importe où,
avec l jusqu'à 5 (le 11.6 les a retirés pour la même raison). Les cadres se
posent comme au 11.6 (`eag-cadre-lg`, le bord gauche juste après le départ).

**Le juge** est celui du 11.4. Le terme constant et l'ordonnée à l'origine se
lisent en décimal ou en fraction (`eagValB` : « +2,5 », « +5/2 ») ; le terme
constant exige toujours son signe. À pente nulle, « 0 » seul au numérateur
(dénominateur vide) est juste, comme tout 0/l. Les nombres s'écrivent à la
française dans la correction (`eagNb` : « 2,5 », jamais « 2.5 ») — aux autres
exercices du moteur, b est entier et rien ne change.

**Exécuté.** Les trois formes ouvertes dans Chromium, à 1280 et 390 px
(une première capture a montré, à pente nulle, les deux cadres côte à côte
au-dessus de la flèche : le cadre l est descendu dessous) ; une copie juste
(décimal puis fraction) compte 8 / 8, une copie fausse écrit la correction
verte et le pourquoi ; bancs des notes et de la pause restreints au 11.12 et
au 11.4, verts.

Il a d'abord été écrit comme le 11.11 ; le {expression-affine-sans-cases}
l'a précédé dans `main` le même jour, il est devenu le 11.12 (ajouté après
lui, rien ne se renumérote) et tous deux partagent `eagFleches` et
`renderEag` (`eagSc()` et `eagXf()` côte à côte).

## {tracer-fonction-affine-fraction} — tracer la droite, le coefficient en fraction ou nul (11.13, Seconde v818, décembre 2026)

**La demande** (Turquet, décembre 2026) : « faire un exercice comme le 11.8
mais avec des dénominateurs différents de 1 pour le coefficient directeur,
il peut y avoir 0 comme coefficient directeur » — en Seconde. Ajouté EN
DERNIER au thème 11 : rien ne se renumérote.

**Le même moteur que le 11.8** (kind `eag`, `eagTr()` vaut pour les deux,
`eagtFr()` distingue le 11.13 ; `EAGTF_ID`). Les cinq étapes, leurs indices,
la note (parfaite si l'étape 0 est juste du premier coup ; les essais faux
du dessin ne comptent pas) et la reprise sont les siens.

**Le tirage** (`eagtfTirage`, par `distinctes()`) : a = h/L irréductible,
L ∈ {2, 3, 4}, h ∈ [−5 ; 5] sans 0, b ∈ [−4 ; 4] sans 0, b + h ∈ [−5 ; 5] ;
la droite qui monte et celle qui descend en alternance ; a = 0 à la
troisième question, puis une sur quatre (rangé `{L:1, h:0, b}`, et l'énoncé
écrit f (x) = b).

**L'étape 0** : la fraction est déjà dans f (x), l'élève écrit donc les DEUX
étages, a = □/□ (`eagt-n`, `eagt-d`). Le juge (`eagtJugeFraction`) nomme la
première erreur : une case vide, un dénominateur nul, le signe (« le
numérateur s'écrit avec le signe − »), la fraction inversée, une fraction
qui n'est pas égale à a, un dénominateur négatif (la largeur va vers la
droite), une fraction égale dont la marche sortirait du repère. Toute
fraction égale à a, de dénominateur positif, qui tient dans le dessin, est
juste — et c'est ELLE que l'élève trace : `st.tL`, `st.tH` (rangés avec la
pause dans `test.eagE`), lus par `eagtMarche(q)` dans le dessin et le juge
des flèches. Pour a = 0 : 0 au numérateur, un dénominateur positif
quelconque (5 au plus).

**a = 0** : la hauteur est nulle, l'étape 3 se saute — la largeur juste mène
à la droite, avec le message « h = 0 : pas de flèche à tracer » ; le dessin
écrit « h = 0 » sans flèche ; la droite est horizontale (`eagDroite` le
tenait déjà : a = 0 donne deux abscisses infinies, bornées au repère).

**Exécuté** : le banc navigateur (« 11 septvicies ») mène trois questions au
geste de l'élève — un signe faux, une fraction égale trop grande, la bonne,
une largeur fausse, la marche, la droite ; une fraction égale non simplifiée
tracée telle quelle ; a = 0 avec un numérateur non nul refusé puis 0/2, la
hauteur sautée, la droite horizontale. Capturé dans Chromium (1100 px). Le
banc de la pause le déclare (`horsAtteinte`), comme le 11.8.

La PR de {expression-affine-fractions} l'a précédé dans `main` le même
jour, avec le numéro 11.12 et la v817 : celui-ci a été ajouté après lui, et il est
devenu le 11.13, en v818.

### Le 11.12 sans flèches : des points seuls (11.14), puis la droite seule (11.15) — Seconde v819, décembre 2026

Demande de Turquet : « faire un nouvel exercice comme le 11.12 mais sans case
pour l et h, sans les flèches, uniquement des points sur le graphique », puis,
dans la même séance, « …et sans les points sur le graphique ».

- **{expression-affine-points} (11.14)** et **{expression-affine-droite-seule}
  (11.15)** sont le kind `eag` et le tirage du 11.12 (`eagxTirage` : fractions
  de `EAGX_FRAC`, b demi-entier avec ±3/4 ou ±5/4 et une marche qui part
  d'ailleurs que l'axe, droite horizontale). `eagXf()` les compte comme le
  11.12 : même juge, mêmes cases (`decimal`, « +1,5 » ou « +3/2 »), même phrase.
- `eagPo()` (les deux) retire ce qui ne se montre plus : les flèches grises
  (`eagSVG`), les cadres l et h (`eagCadres`), et donc leurs deux cases dans
  `eagCheck`. `eagNu()` (11.15 seul) retire aussi les points : la droite seule.
- Au 11.14 restent les points du 11.12 : le point de l'axe rouge (entre deux
  graduations si b est un demi-entier), le départ de la marche quand il n'est
  pas sur l'axe, et son arrivée. L'élève imagine la marche entre deux points
  aux croisements du quadrillage.
- Le contexte envoyé au modèle est celui du 11.12, réécrit : ni flèches ni
  cases (ni points au 11.15), et l et h retirés des réponses attendues, l'élève
  n'ayant plus à les écrire.
- Rappel commun `RAP_EAGP`. Écrits d'abord 11.13 et 11.14 (v818) : `main` a pris le 11.13 et la v818 entre-temps ({tracer-fonction-affine-fraction}, qui a son propre tirage et ne lit pas `EAGX_FRAC`), ils ont reculé d'un cran à la fusion. Aucun nom ne contient « fraction » : le contrôle
  des fractions irréductibles ne les sélectionne pas.
- **±1/2 et ±1/4 entrent dans le tirage des trois** (11.12, 11.14, 11.15 ;
  Turquet, dans la même séance : « pour diversifier les dessins »). Ils
  s'ajoutent à `EAGX_FRAC` et, quand b est un demi-entier, à la liste des
  pentes à l pair : la droite y repasse par un nœud (x impair pour 1/2,
  x ≡ 2 mod 4 pour 1/4). Pour chaque pente et chaque forme, le tirage a été
  compté hors de la page : chacune trouve entre 4 et 8 ordonnées à l'origine
  dont la marche tient dans le quadrillage. La règle « numérateur et
  dénominateur supérieurs à 2 » du 11.12 cède donc pour ces deux pentes-là,
  à la demande de Turquet.

## {droites-intersection} — deux droites, leur point d'intersection lu puis calculé (11.16, Seconde v839, décembre 2026)

**La demande** (Turquet, décembre 2026, sur sa fiche « affine ordi ») : « en
seconde dans fct affine créer un exercice comme le pdf, on aidera l'élève à
tracer les droites comme dans l'exercice 11.8 de seconde, on pourra mettre un
bouton indice ; il faudrait que le point d'intersection soit des nombres
entiers, ou des décimaux à 1 chiffre après la virgule ». La fiche : a) tracer
f(x) = −2x + 2 et g(x) = 2x − 4, b) lire A( … ; … ), c) le retrouver par le
calcul, ligne par ligne ; son exercice 2 avec ½x + 1 et −½x − 2, passés en
0,5x avant la résolution. Ajouté EN DERNIER au thème 11 : rien ne se renumérote.

**Un moteur à lui** (kind `dri`, écran `#scr-dri`) : le kind `eag` ne trace
qu'une droite, sur un repère de −4 à 5, et ses fonctions lisent `test.qId`
partout. Le geste, les juges du point, des flèches et de la droite, les
messages et l'entourage orange au troisième essai sont ceux du 11.8, recopiés
(`driPoser`, `driJugeFleche`…) sur un repère de −5 à 5 comme la fiche. Une
question se range `{d:[{L,h,b},{L,h,b}]}` ; l'état (`test.driE`, rangé avec la
pause) dit où en est l'élève : `cur` 0 la droite de f, 1 celle de g, 2 la
lecture de A, 3 le calcul, 4 corrigé.

**Le tirage** (`driTirage`, par `distinctes()`) : la 1re question comme
l'exercice 1 (coefficients entiers ±1 à ±3), la 2e comme l'exercice 2 (±1/2
ou ±3/2), les suivantes mélangées ; b entier non nul, b + h dans le repère,
|a₁ − a₂| ≥ 1. A a des coordonnées entières ou à « ,5 », entre −4,5 et 4,5 :
c'est la part des « décimaux à un chiffre » que le quadrillage laisse LIRE —
un 1,2 ne se lirait pas à la question b. Compté hors de la page : 508, 254 et
176 couples distincts selon la forme.

**a) Les droites** : f puis g, chacune en cinq étapes bloquantes comme au
11.8 ; la fraction s'écrit a/1 pour un entier (le numérateur écrit), en deux
cases pour un demi, et toute fraction égale qui tient dans le dessin est la
marche tracée (le juge du 11.13, `driJugeFraction`). À l'étape de g, un trait
posé sur la droite de f se nomme. Une droite finie reste, en bleu (f) ou en
violet (g), son nom au bout ; ses flèches s'effacent.

**b) La lecture de A** suit la règle des coordonnées lues (9.11 de la
Première) : des pointillés discrets de A vers les axes, sous les droites ; une
demi-unité s'écrit à leur pied ; une coordonnée fausse rougit dès qu'on quitte
la case (ou Entrée), avec un indice (inversion, signe, axe à suivre), et rien
ne s'ouvre tant qu'elle est fausse ; ces essais ne comptent pas. Juste, elle
s'écrit en bleu SANS case : sinon les deux cases verrouillées entraient dans
« 13 cases justes sur 13 » (`ptsEcran` de la Seconde ne connaît pas
`.hors-note`) — vu sur la première capture.

**c) Le calcul**, comme la fiche : f(x) = g(x), l'énoncé (et sa ligne en
décimal pour un demi), les deux termes qui changent de côté entourés en
pointillés, puis `[a₁x] − a₂x = b₂ [−b₁]`, `[ ]x = [ ]`, `x = [ ]`,
l'abscisse, la valeur qui remplace x — recopiée seule dans
f(…) = a × … + b (`driMiroirs`, entre parenthèses si elle est négative) —,
f(…) = [ ], l'ordonnée, A( [ ] ; [ ] ). La remarque de la fiche est sous les
lignes. Onze cases, lues par `fafLit`/`eqxNum` : un calcul suivi de son
résultat passe (« −8/−4 = 2 »), le terme de gauche exige son x
(`fafLitAffine`), le nombre qui passe à droite son signe. Pas de flèches
courbes sur les termes entourés : `flecheSansEcriture()` et son contrôle
universel n'en ont pas été éprouvés ici.

**Le bouton « 💡 Indice »** écrit l'indice de l'étape en cours : la méthode de
l'étape de tracé, la lecture par les pointillés, et au calcul celui de la
première case vide ou fausse, sans sa valeur.

**La note** est celle du 11.8 : « Exercices parfaits », un point par question
dont les fractions sont justes du premier coup et les onze cases du calcul
justes ; les essais faux du dessin et de la lecture s'écrivent pour le
professeur et ne comptent pas.

**Exécuté.** Le banc navigateur « 11 tricies » mène la séance au geste (les
deux droites, un trait sur f refusé à l'étape de g, l'indice, une lecture
inversée rouge et bloquante, le calcul juste — onze cases bleues, la question
parfaite —, puis des demis avec une case fausse et dix vides : aucune vide ne
rougit). Captures à 1280 et 390 px : la première montrait les lignes du calcul
en `flex` (« f ( x ) » espacé, chaque nœud de texte devenant un élément à
écart) et les fractions étirées par le `line-height` des lignes ; corrigé. Le
banc de la pause le déclare (`horsAtteinte`), comme le 11.8.

### Les cases du calcul en champs MathLive : la division en fraction (11.16, Seconde v840)

Turquet, sur une capture du 11.16 où « -3/-3=1 » s'écrivait en ligne : « mettre
l'écriture fractionnaire pour les divisions dans les cases, l'enregistrer pour
la création de tous les nouveaux exercices ». Les onze cases du calcul et les
deux de la lecture de A sont devenues des champs MathLive (`driIn`) : « / » y
empile la fraction (#fraction-numworks). `pmPlain` les rend en texte —
« (−3)/(−3)=1 » —, que `eqxNum` ne lisait pas (une fraction entre
parenthèses) : `driLin` est un petit évaluateur sans `eval` (nombres, x,
+ − × /, parenthèses, produit implicite « 0,5x »), `driLire` coupe la chaîne
aux « = » et juge chaque maillon, et nomme l'égalité fausse. La correction
d'une case vide s'écrit en LaTeX (`driLatex` : « −1{,}5 »). Le banc
« 11 tricies » pose ses réponses en LaTeX et vérifie qu'une fraction écrite
s'affiche empilée et se lit. La règle vaut pour tout exercice nouveau
(`docs/journal/11-aides-et-interface.md`).

### La note compte les trois parties du calcul, plus la construction (11.16, Seconde v847)

Turquet, 15 décembre 2026 : « dans le 11.16 en seconde j'ai une élève qui a
0 / 10 alors qu'elle n'a fait presque aucune erreur ». La séance n'a que DEUX
questions, et chacune ne valait un point que PARFAITE : les deux fractions du
coefficient directeur justes au premier essai ET les onze cases du calcul
justes. Une fraction ratée une fois (puis corrigée), ou une case fausse sur
onze, dans chaque question : 0 / 10 — le crédit partiel étant suspendu en
Seconde (`CREDIT_PARTIEL_FIN`). Même plainte, même remède que le 12.5
(`TRD_PARTIES`) : des parties d'un point, comptées par `driParties`, jamais
par `ptsEcran()`. Puis, la même heure : « il ne faut pas compter faux les
erreurs de construction des droites » — les essais du tracé et de la lecture
de A ne comptaient déjà pas, la FRACTION (première étape de chaque
construction) si ; elle ne compte plus, ni pour les parties ni pour la
question parfaite. `DRI_PARTIES` = 3 : la résolution de f(x) = g(x) jusqu'à x
(t1, t2, c1, c2, x), l'abscisse et l'ordonnée par f(…) (ab, rx, fy, or), les
coordonnées de A (Ax, Ay). Six points pour deux questions, la note ramenée sur
10. Le compteur « Exercices parfaits » compte les questions parfaites
(`test.driParfaits`) ; le retour écrit « Parties justes : n / 3 (…) ». Une
pause d'avant (un point par question) est convertie à la reprise ; les
fractions fausses restent écrites pour le professeur.
Banc « 11 tricies » : deux fractions ratées posées avant la vérification, la
question reste parfaite (3 points) ; la seconde, une case fausse et dix vides,
n'a aucune partie ; `driParties` garde résolution et A quand seule l'ordonnée
est fausse. Sabotages : la fraction recomptée, le point par question parfaite
rendu — chacun rougit.

**Les notes déjà enregistrées se recalculent** (Turquet : « oui recalcule les
notes déjà enregistrées au 11.16 ») : `supabase/corriger-notes-11-16.sql`, à
coller dans l'éditeur SQL après la mise en ligne. Une question parfaite vaut
ses trois parties ; une question rangée dans `misses` garde « donne » et
« bon » case par case, rejugés comme `driJuste` (chaîne « … = … » maillon par
maillon, terme en x avec son signe quand la correction l'écrit, « + » du
nombre qui change de côté, case vide devant x = 1) par un petit lecteur
d'expressions affines en PL/pgSQL — liste blanche de caractères, nombres en
`numeric`, la valeur en x = 0, 1, 2. Une question rangée pour sa seule
fraction reçoit ses trois parties. Les lignes écrites depuis la v847 portent
`details.bareme = 'parties'` (`finishTest`, `enregistrerNotePartielle` :
`test.bareme`) et ne sont pas reprises. Banc `npm run test:base`, 6 bis : le
cas signalé (0 → 5 / 6), une copie de la v839, une case piégée qui ne
s'exécute pas, les lignes laissées et dites, aucune baisse, le rejeu deux
fois dans la même session, le retour arrière. Sabotages : la case vide devant
x, le garde du nouveau barème, le signe du terme en x, le `drop table` du
rejeu, le poids d'une question parfaite — chacun rougit (le garde et le signe
ne rougissaient pas d'abord : le banc a reçu la copie et le rejeu qui les
rendent atteignables).

## {intersection-calcul} — le point d'intersection par le calcul, rédigé dans un seul champ, et sa photo (11.17, Seconde v842, décembre 2026)

**La demande** (Turquet, décembre 2026) : « faire un exercice 11.17 sans tracer
de droite, juste demander de déterminer le point d'intersection de deux
fonctions affines ; les coordonnées seront entières comme dans le 11.16 et la
rédaction se fera dans un seul champ de saisie ; on acceptera de sauter des
étapes et de ne pas mettre de phrase pour les étapes ou la conclusion ; on
mettra un mode photo pour récupérer la rédaction comme en terminale ».

**Le moteur** (kind `dfi`, écran `#scr-dfi`) reprend le tirage du 11.16
(`dfiGen` : entiers ±1 à ±4, puis ±1/2 et ±3/2, puis mélangés ; b de −6 à 6) et
exige A à coordonnées ENTIÈRES (|x| ≤ 6, |y| ≤ 12), x ≠ 0. Trois questions.

**Un seul champ, ligne par ligne** : une feuille de lignes MathLive, celle du
12.4 (Entrée au bout d'une ligne écrite en ouvre une juste dessous —
#entree-coupe-ligne y descend la partie de droite —, Retour arrière sur une
ligne vide la retire, la touche ⏎ du clavier à l'écran fait Entrée). Les
lignes se rangent en LaTeX dans `test.dfiE`, relues dans le DOM avant chaque
geste (`dfiRelire`).

**Le juge** (`dfiJugeLigne`), aucune phrase exigée — « donc », « ⟺ », « on
a » en tête sont ignorés : une chaîne d'équations en x est juste si chaque
égalité voisine est deux nombres égaux ou une équation de solution x₀ (toute
étape sautée passe) ; « f(x) = g(x) » et « f(x) = son expression » sont
justes ; « f(…) = … », « g(…) = … », « y = … » calculent l'ordonnée — x₀
entre les parenthèses, y₀ à chaque maillon ; « A(x₀ ; y₀) » conclut. Complet
= x₀ atteint (« x = nombre », ou A) et y₀ atteint, sans ligne rouge. Une ligne
fausse est rouge et nommée (le signe d'un terme qui change de côté, une égalité
de calcul fausse, x₀ mal remplacé, coordonnées inversées). En entraînement, la
correction écrit une rédaction modèle en vert sous la feuille ; en soutien,
« Revérifier » tant qu'elle n'est pas complète. Un point par rédaction
complète et juste. « 💡 Indice » dit la première ligne fausse, ou l'étape
suivante.

**La photo**, comme le thème 9 de la Terminale (`lnPhoto*`, recopiés en
`dfiPhoto*`) : au doigt « 📷 Prendre la photo de ma rédaction » ouvre
l'appareil ; sur ordinateur, #photo-telephone pose « 📱 Prendre la photo avec
mon téléphone » à côté de la case d'image. La fonction Edge (action « photo »,
qui reconnaît déjà `eleves_2nde`) reçoit l'énoncé, la rédaction modèle et la
consigne de transcription ; les lignes lues après @@LIGNES@@ sont recopiées
dans la feuille (proposées en remplacement si elle est remplie), sans
remarque affichée ; l'élève vérifie lui-même. Le prompt PHOTO_SYS de la
fonction se dit « de Terminale » : seule la transcription sert ici, il n'a pas
été touché.

**Le barème par parties** (Turquet, 15 décembre 2026 : « fais aussi le barème
par parties au 11.17 ») : `DFI_PARTIES` = 2 — l'ABSCISSE (une ligne atteint
x = x₀, ou A, sans ligne fausse jusque-là), puis l'ORDONNÉE (y₀ atteint, sans
ligne fausse après celle de x₀ ; sans x₀, toute ligne fausse est de la
première partie). `dfiParties`, `test.dfiParfaits` pour « Exercices
parfaits », `details.bareme`. Banc « 11 untricies » : la rédaction juste 2,
la ligne au signe faux 0 / 2, la rédaction sans ordonnée 1 / 2 ; sabotage (le
point par rédaction parfaite rendu) : rouge.

**Les notes déjà enregistrées se recalculent** (Turquet, le même jour : « oui
recalcule aussi les notes du 11.17 ») : `supabase/corriger-notes-11-17.sql`.
Une rédaction rangée (`misses[].donne`, les lignes passées par `dfiPlain`,
séparées par « | ») ne se rejuge qu'avec le juge : le fichier COPIE `driLin`
(une lecture récursive, caractère par caractère — rien de ce que l'élève a
écrit n'est exécuté), `dfiJugeLigne` et `dfiParties` en PL/pgSQL. Une copie
dérive en silence ; elle est donc tenue par une CONFRONTATION : le banc de la
base (section « 6 ter ») tire de `secondes.html` les fonctions mêmes du juge,
tire 6 840 rédactions (justes, au signe faux, inversées, en fractions
« (3)/(2)x » ou « 1,5x », abîmées d'un caractère, piégées) et exige, ligne par
ligne et partie par partie, le même verdict. Elle a d'abord rougi sur des
questions que la page ne pose jamais (A au tiers : le point rangé, au
millième, ne s'accorde plus — le fichier compte alors la question illisible) :
le tirage suit désormais celui de `driGen`. Sabotages, chacun rouge : la règle
« 1x = … » de la ligne qui atteint x₀, le refus de x × x, la règle de
l'ordonnée (toute ligne fausse au lieu de celles d'après x₀). Un quatrième
(« ligne fausse jusqu'à x₀ incluse » ramené à « avant x₀ ») est resté vert, et
à juste titre : une ligne qui atteint x₀ est toujours juste, les deux règles
ne diffèrent sur aucune copie. Le juge n'a pas changé depuis la création du
11.17 (v841) : la copie vaut pour toutes les lignes en base.

**Exécuté.** Banc navigateur « 11 untricies » : une ligne et Entrée (la ligne
suivante s'ouvre, le curseur dedans), une transcription de photo recopiée
(étapes sautées, aucune phrase : parfaite), une ligne au signe faux (rouge,
nommée, la rédaction modèle en vert), une rédaction sans ordonnée (l'indice
et la vérification le disent). Bancs des notes, de la pause et du signe
restreints aux 11.16 et 11.17 (avec le 11.2 pour que la pause et le signe
aient de quoi mesurer) : verts — le 11.17 atteint une question corrigée, il
n'a rien à déclarer. Ce qu'aucun banc ne voit : une vraie photo relue par le
modèle (le banc pose la transcription à sa place).

### Les termes qui restent écrits, des cases pour ceux qui changent de membre, des flèches, les « = » alignés (11.16, Seconde v846)

Turquet, sur une capture du calcul du 11.16 : « écrire les termes qui ne
changent pas de membre et mettre des cases pour les termes qui changent de
membres dans la résolution d'équations ; il faudrait mettre des flèches qui
indiquent où vont les termes qui changent de membres, sans que ces flèches
passent sur des écritures », puis « que les signes = des équations soient
alignés verticalement ».
- La ligne après les termes entourés s'écrit `a₁x [□] = b₂ [□]` : a₁x et b₂
  restent écrits (`.dri-reste`) ; la case de gauche attend −a₂x AVEC son signe
  (« −2x », « +0,5x » : `driJuste`, type `terme`), celle de droite −b₁ avec le
  sien, comme avant. Le pourquoi et l'indice de la case de gauche disent que
  a₂x change de signe en passant à gauche.
- `driTracer` trace deux flèches en pointillés, du terme entouré (`driE1`,
  `driE2`) à sa case, par `flecheSansEcriture()` — elles se croisent comme
  sur la fiche, sans toucher une écriture ; redessinées au rendu, à la frappe
  (une case qui grandit déplace sa voisine), à la correction et au
  redimensionnement. Un écart de 16 px entre les lignes leur laisse un couloir.
- Les lignes de l'équation, et celles de f(…), sont une grille à quatre
  colonnes : « Donc : », le membre de gauche calé à droite, « = », le membre
  de droite : les « = » tombent l'un sous l'autre.
Banc « 11 tricies » : deux traits et deux pointes dans le calque, les termes
qui restent écrits, les « = » alignés à 1 px près, le terme déplacé tapé
avec son signe.

### Le 1 devant x n’est pas exigé (11.16, Seconde v846)

La case « □ x » (`dri-c1`) laissée vide vaut 1, « − » seul −1, « + » seul 1
(`driCoefSeul`) : une copie qui écrit « x = 1 » sans le 1 est juste, et sa
case vide se peint en bleu au lieu de recevoir la correction verte. La règle
vaut pour tout exercice nouveau (`docs/journal/11-aides-et-interface.md`).
Banc « 11 tricies » : vide pour 1, « − » pour −1, « + » pour 1 justes ; vide
pour 2 et « − » pour −2 faux.

## {coefficient-directeur-dessin} — le 9.16 de la Première porté : lire une droite sur le dessin, trois QCM (11.18, Seconde v847, décembre 2026)

**La demande** (Turquet, décembre 2026) : « mettre le 9.16 de première en
seconde ». Ajouté EN DERNIER au thème 11 : rien ne se renumérote.

**Copie, pas lien** (comme les 11.3 à 11.10). En Première, le 9.16 est une
partie du moteur `qcd` du 9.12 (`QCD_PARTIE_ID`) ; seule la partie « dessin »
est venue — les bulles (9.14) et le QCM sans dessin (9.15) non : `genQcd(j)`
ne tire que des questions `t:'g'`, `qcdGroupes` ne rend que les trois QCM,
`startQcd()` n'a plus d'identité à lire. Huit questions par défaut
(`dmNbQuestions`), comme en Première ; même dessin, même tirage, mêmes
leurres, même explication. Les styles des bulles ne sont pas copiés.
Chronique du tirage et du juge : `docs/journal/30-premiere-fonctions-affines.md`
(9.12, puis 9.14 à 9.16).

**Ce qui change en Seconde.**
- La fin passe par `finishQcd()` (`noteFin`, `details.test` =
  {coefficient-directeur-dessin}), comme `finishAfd` du 11.9 : la Première
  appelle `finishTest`.
- « Vérifier » porte le bouton d'aide (`sfBoutonsAide()`), comme au 11.9.
- Le « 💡 Indice » vient du bloc `#indice-affines` de la Première, réduit à
  ce moteur : `qcdIndice`, sa zone posée par `renderQcd` en tête de
  `#qcdHost`, cachée au verrou. Même geste : le premier groupe de cartes sans
  la bonne réponse s'entoure d'ambre, un second clic sans rien changer donne
  « Indice 2 » ; l'indice ne juge rien. Le bloc entier n'est pas porté : les
  11.3 à 11.10 n'ont toujours pas d'indice.
- Le rappel `RAP_QCD` perd son ④ (deux points, sans objet ici) ; son piège
  devient celui du dessin (2 au lieu de 1/2, le signe d'une droite qui
  descend). Le contexte envoyé au modèle (`ctxQcd`) dit « Seconde ».
- `tests/profils.js` apprend son kind (`'coefficient-directeur-dessin':'qcd'`)
  pour le contrôle des rappels : sans cette ligne, « le contrôle ne connaît pas
  son kind » — et la PR touche alors les trois niveaux (`outils/perimetre.js`).

**Exécuté.** Banc des notes restreint au 11.18 (10 contrôles verts), banc de
la pause restreint aux 11.18 et 11.9 (11 verts) ; l'écran ouvert dans
Chromium à 1 280 et 390 px : numéro 11.18, huit questions, indice 1 puis 2,
« Cette réponse est à revoir » sur une équation fausse, vérification en
entraînement (justes bleues, fausse rouge, correction verte), zone d'indice
cachée après « Vérifier », aucune erreur JavaScript.
