# Terminale — probabilités (thème 6)

## {arbre-probabilites} (6.1.1) : l'arbre pondéré, tous les calculs

Demande de Turquet (octobre 2026) : « en terminale créer un thème probabilité
et un sous-thème arbre de probabilité ; créer un exercice permettant de tester
les élèves sur tous les types de calcul dans un arbre, comme sur le pdf ». Le
PDF n'était pas joint à la session : l'exercice suit les calculs classiques
d'un arbre pondéré de Terminale, et se reprendra sur la fiche si elle diffère.

**Le thème 6 « Probabilités » est découpé en parties dès sa naissance**, comme
ceux de l'Étude de fonction et des Suites : la partie 1 « Arbre de
probabilité » porte l'exercice, et la suivante s'ajoutera sans renuméroter.

**Trois questions par séance, une par FAMILLE — ce que l'énoncé DONNE change,
donc le chemin de calcul aussi.** Une situation concrète (usine, dépistage,
magasin, bus, lycée — chacune avec ses viviers de pourcentages, pour que la
scène reste vraisemblable : un test de dépistage positif à 90 % chez les
malades, pas à 15 %), deux événements, l'arbre A/Ā puis B/B̄ :

* **direct** — P(A), P_A(B), P_Ā(B) donnés : compléter l'arbre (somme 1 à
  chaque nœud), P(A∩B), P(Ā∩B̄) (multiplier le long d'un chemin), P(B)
  (probabilités totales), P_B(A) ≈ (remonter l'arbre) ;
* **inter** — P(A), P(A∩B), P_Ā(B) : la branche P_A(B) se retrouve par
  DIVISION, puis le reste, et P_B(Ā) ≈ ;
* **inverse** — P(A), P_A(B), P(B) : la branche P_Ā(B) se retrouve en
  soustrayant (P(Ā∩B) = P(B) − P(A∩B)) puis en divisant par P(Ā) ; la séance
  finit par une conditionnelle sachant B̄.

**Tout se calcule en entiers.** Les données sont des pourcentages entiers
(centièmes) ; intersections et probabilité totale sont des dix-millièmes
entiers (`apbVal`). Les réponses exactes sont des décimaux à quatre chiffres
au plus, jugées à 10⁻⁹ près — aucune erreur flottante ne peut rougir une copie
juste. Seule la dernière ligne, un quotient, porte « ≈ » : arrondi au
millième (l'arrondi de la saisie au millième doit être celui de la valeur, et
l'écart sous 0,0006) ; la valeur exacte en fraction y est acceptée aussi. Le
juge (`apbLireNb`) ne lit qu'un décimal ou un quotient de deux décimaux : un
produit tapé (« 0,4 × 0,3 ») n'est pas une réponse.

**L'arbre recopie les cases.** Les lignes qui remplissent une branche
(`br`) écrivent leur saisie sur le dessin pendant que l'élève tape (« … » tant
que la case est vide) ; à la vérification, chaque branche fausse ou vide y
prend la bonne valeur, en vert. L'arbre est un SVG construit par la page (pas
un fichier de `dessins/`) : comme celui du 3.9 de la Première, il dépend des
nombres tirés.

**Un bord vu en ouvrant la page sur un téléphone** : une case jamais tapée n'a
pas de largeur posée (`sa2Ajuster` ne joue qu'à la saisie), et la correction
écrite par `corrCase` non plus — l'input nu prenait sa largeur par défaut et
repliait sa rangée sous l'étiquette. Le rendu et la correction ajustent donc
chaque case.

## {arbre-probabilites-fiche} (6.1.2) : l'arbre de la fiche, les cinq situations

Demande de Turquet (octobre 2026), avec la « fiche 2 — tous les exercices avec
un arbre » : « les exercices ne donnent que les probabilités, comme dans les
exercices 2 à 5 du pdf — il n'y a donc pas de phrase ; la première question
est compléter l'arbre avec les probabilités données et les probabilités
contraires qu'il est possible de trouver ; l'arbre a la présentation du pdf,
P(A) = … et P_A(B) = … sur les branches, P(A ∩ B) = … au bout des quatre
chemins, P(B) = … avec l'accolade et le + ; les questions suivantes font
calculer comme les cinq exercices, dans un champ où l'élève écrit son
opération, les étapes s'il y en a, et le résultat — pas de formule avec des
lettres, sauf en fonction de x ; le clavier adapté ; les lettres varient ; les
cinq situations sont présentes ».

**La séance EST la fiche** : cinq questions, la situation k en question k
(`apfGenSession`). Ce que chacune donne, et ce qu'elle fait calculer :
1. P(A), P_A(B̄), P_Ā(B) → P(A∩B), P(Ā∩B), P(B), P_B(A) ;
2. P(A), P(A∩B), P(Ā∩B) → P_A(B), P_Ā(B), P(B), P_B(A) ;
3. P(A), P(B), P(A∩B) → P_A(B), P(Ā∩B), P_Ā(B) ;
4. P_A(B), P_Ā(B), P(A) = x → démontrer P(B) = (p − q)x + q, puis, P(B)
   donné, l'équation et x ;
5. P_A(B), P_Ā(B), P(B) → on pose P(A) = x : P(B) en fonction de x,
   l'équation, et P(A).
Les nombres de la fiche ne sont pas repris (celle du 5 est même incohérente :
P(B) = 0,18 avec P_A(B) = 0,9 et P_Ā(B) = 0,7 est impossible) ; ils sont
tirés en centièmes, de sorte que chaque division de la fiche tombe juste —
sauf P_B(A), qui s'arrondit (« ≈ »).

**Le a) n'ouvre que ce qui s'écrit sans calcul** (`apfArbreCases`) : les
données, à leur place sur l'arbre (une intersection donnée va au bout de son
chemin, P(B) donné dans la case de l'accolade), et leurs contraires. Les autres
cases restent « … ». En situation 4, P(A) = x et P(Ā) = 1 − x s'écrivent dans
l'arbre : ces deux cases-là lisent x.

**L'arbre est une grille, et ses traits se posent sur la grille rendue.**
Huit demi-rangées : Ω au milieu, A et Ā aux quarts, les quatre fins de chemin
aux huitièmes impairs ; chaque étiquette de branche est dans la demi-rangée
au-dessus (branche qui monte) ou au-dessous (branche qui descend) de son
trait, si bien qu'aucun trait ne la traverse. Les traits, les flèches et
l'accolade sont un SVG recalculé par `apfTraits()` sur les rectangles RENDUS,
à chaque changement de taille (ResizeObserver) : une case s'élargit avec la
saisie, la correction s'écrit à côté — un dessin à coordonnées fixes
décrocherait. Plus large qu'un téléphone, l'arbre défile dans son cadre ; la
page, elle, ne défile pas en largeur (mesuré à 390 px).

**Le juge d'une ligne de calcul** (`apfJugeChaine`) découpe la ligne aux « = »
et « ≈ », lit chaque membre (+ − × ÷ et parenthèses, la virgule, la
multiplication implicite ; « 0,4x0,9 » tapé au clavier est un produit) et
exige : chaque membre vaut la réponse (au 10⁻⁹ près ; après « ≈ », à la
précision des décimales écrites, deux au moins) ; le dernier est un nombre ou
une fraction ; et il y a un calcul — un résultat seul est refusé, la consigne
dit « en détaillant les étapes ». La raison s'affiche sous la vérification. En
fonction de x (`apfJugeDemo`), chaque membre est comparé à la cible en trois
valeurs de x, et le dernier doit être réduit ; l'équation (`apfJugeEq`) est
acceptée sous toute forme linéaire dont la solution est la bonne. Les
corrections que la page écrit passent par ce même juge — vérifié sur les cinq
situations : une copie faite des corrections est parfaite.

**Le clavier** : chaque case porte ses touches (`data-pave-plus`) — + × ( ) =
≈, et x là où l'on calcule en fonction de x — que le pavé des tablettes pose
sur sa seconde rangée ; et une rangée de jetons sous les calculs sert
l'ordinateur, dont le clavier n'a ni ×, ni ÷, ni ≈.

**Puis la barre des contraires est montée, et la résolution s'est écrite ligne
par ligne** (demande de Turquet, octobre 2026 : « les barres au-dessus des
lettres un peu plus haut ; quand on doit résoudre une équation pour trouver x,
des champs de la forme … = … par ligne, avec deux lignes ; Entrée crée une
nouvelle ligne »).
- La barre de `i.apb-nb` n'est plus un `text-decoration: overline`, que le
  navigateur colle au ras de la lettre : c'est un trait (`::before`) posé en
  haut d'une boîte `inline-block` rembourrée de 0,3 em — la recette de
  `i.pb-bar` en Première. Le 6.1.1 en profite aussi.
- Aux situations 4 et 5, « Équation : [ … ] » et « P(A) = x = [ … ] » sont
  devenus UN bloc de résolution (`t:'resol'`) : chaque ligne est
  « [ … ] = [ … ] », deux lignes au départ ; Entrée dans la case de gauche
  passe à droite, dans celle de droite passe à la ligne suivante — créée si
  c'est la dernière (le gestionnaire est en capture et arrête la touche :
  `navCases` l'aurait envoyée au bouton Vérifier). Le nombre de lignes est
  rangé dans la question (`q.nLig`), pour la reprise après une pause.
- Le juge du bloc (`apfJugeResol`) : chaque ligne remplie est une équation
  ÉQUIVALENTE à celle de l'énoncé — linéaire, même solution —, la dernière
  donne « x = nombre », et il en faut deux au moins (l'équation, puis sa
  solution : « x = 0,2 » seul ne démontre rien). Une ligne laissée vide n'est
  pas une faute ; il manque la conclusion ? la première ligne vide qui suit
  reçoit « x = … » en vert, et l'équation, si la ligne 1 est vide. Sous les
  lignes, la résolution entière s'écrit en vert.

**Puis les x TAPÉS se sont écrits en italique arrondi** (demande de Turquet,
octobre 2026 : « écrire les x en italique, pour avoir un caractère aux traits
arrondis »). Dans le texte, le filet `italiquerX` les tenait déjà ; restaient
les CASES — ce que l'élève tape, et les corrections que la page y écrit. Une
case de saisie ne met pas une lettre dans une balise : c'est la police qui le
fait. La police « ApfX » ne couvre que le caractère x (`unicode-range:
U+0078`) et le prend dans `KaTeX_Math-Italic.woff2`, déjà chargée pour
MathLive ; placée en tête de la pile des cases du 6.1.2, elle ne sert que le
x — chiffres et signes restent en Nunito, et le curseur suit le vrai texte
(rien n'est superposé à la case). Un piège pour le vérifier : le banc
navigateur sert la bibliothèque `mathlive@0.110.0` depuis son cache, et
TOUTES les fontes KaTeX y sont alors en échec — celle du texte comme
celle-ci. Pour voir le rendu, il faut servir le fichier de la fonte à la page
(`page.route`).

**Puis les divisions se sont écrites en FRACTION, et P_B(A) s'est donnée à
10⁻² près** (demande de Turquet, octobre 2026 : « dans le 6.1.2, les
divisions seront sous forme fractionnaire et les résultats approchés au
centième près et pas arrondis ; une valeur par excès ou par défaut ou plus
proche que le centième est acceptée »). Ce que le 6.1.3 avait reçu en deux
fois, le 6.1.2 le reçoit d'un coup.

* Les lignes de calcul (`apf-c…`) et celles de la résolution (`apf-r…g/d`)
  sont des `<math-field class="dexp-mf apc-mf …">` : la division s'écrit en
  fraction empilée (touche « / », ou le bouton de la barre « Insérer : »),
  « * » devient ×, le x s'écrit en italique arrondi. Le juge lit du texte :
  `apfVal` et `checkAPF` passent par `apcLire`, celui du 6.1.3. Les cases de
  l'ARBRE restent des `<input>` (le pavé des tablettes, le contrôle
  `casesCalculTexte`). Le jeton « ÷ » est retiré (`apfJetonsHTML(…, true)`),
  le clavier A porte x et ≈ (`kbVarsFor`), une ligne ajoutée par Entrée passe
  par `mlDexp.upgrade`, et Entrée dans une ligne de calcul mène à la case
  suivante puis au bouton Vérifier (`navCases` ne connaît que les `<input>`).
* Chaque ligne porte `tex` à côté de `corr` (`apfFrTex` pour les
  divisions) ; la résolution, `etapesTex`, dont la dernière étape est
  « x = \frac{…}{…} = … ». `apcCorrCase` écrit ce LaTeX dans la case vide
  ou à côté de la case fausse ; la « Correction : » sous les lignes se
  dessine par `mlTex`. Le juge de la résolution (`apfJugeResolL`) accepte
  désormais dans la case de droite une CHAÎNE d'écritures du même nombre
  (« 0,02/0,2 = 0,1 ») et juge la dernière — sans quoi la correction de la
  page, écrite ainsi, aurait été fausse sous son propre juge (vu à la
  première exécution : une copie faite des corrections avait une case rouge
  aux situations 4 et 5).
* P_B(A) (situations 1 et 2), quand le quotient ne tombe pas sur les
  centièmes, porte `libre` et sa consigne dit « (Donner une valeur approchée
  à 10⁻² près.) » : toute valeur DÉCIMALE à 0,01 près de la valeur exacte
  est juste, derrière « = » comme derrière « ≈ » — la troncature, l'arrondi
  par excès, une valeur plus précise. La correction écrit l'arrondi au
  centième (« ≈ 0,83 »), plus au millième. Un quotient qui tombe juste sur
  les centièmes garde le juge exact : 0,59 ne vaut pas 0,6.

Essayé dans Chromium à 1280 et 390 px, les cinq situations : une copie faite
des corrections est parfaite ; pour P_B(A) = 0,8276…, « 0,82 », « ≈ 0,83 »
et « ≈ 0,8276 » sont justes, « 0,81 » faux ; une copie vide reçoit ses
fractions vertes ; aucune erreur de page. Terminale v420.

## {arbre-probabilites-bac} (6.1.3) : l'exercice de bac, la formule avant le calcul

Demande de Turquet (octobre 2026), avec la « fiche 5 — probabilité bac »
(fiabilité d'un test de dépistage : 5 % de malades, P_M(T) = 0,9,
P_M̄(T̄) = 0,8 ; démontrer P(T) = 0,235, P_T(M) à 0,01 près, la probabilité
d'un résultat erroné) : « quand on demande de compléter l'arbre, un arbre
présenté comme le 6.1.2 ; l'élève choisit d'abord l'événement de la première
branche, le programme complète alors toutes les formules littérales de
l'arbre avec les deux lettres de l'exercice ; puis l'élève complète l'arbre
avec les valeurs comme au 6.1.2. Pour chaque question suivante, l'élève
trouve la bonne formule littérale parmi des propositions, puis la réponse se
présente comme au 6.1.2. Une proposition peut être “en posant P(A) = x et en
exprimant P(B) en fonction de x” : on présente alors P(B) en fonction de x,
puis la résolution de l'équation, comme au 6.1.2. »

**Un énoncé en phrases, cinq mises en situation** (`APC_CTX`) : dépistage
(M/T), filtre anti-spam (S/F), contrôle de pièces (D/R), carte de fidélité
(C/A), pluie et bus (J/R). Chacune porte ses lettres, ses phrases (au
subjonctif après « la probabilité que », à l'indicatif après « sachant que »,
élidées par `apcQue` : « sachant qu'il pleut »), ses viviers de pourcentages,
et la forme de sa seconde donnée — P_Ā(B̄) comme sur la fiche, ou P_Ā(B).
Trois exercices par séance, trois mises en situation différentes.

**Les questions** : a) démontrer P(B) = … ; b) une conditionnelle à
« remonter », P_B(A) ou P_B̄(Ā), à 0,01 près ; c) la probabilité d'un
résultat erroné (là où la situation en a un) ou, une fois par séance au
moins, P(A) inconnue avec P(B) donné — la question « on pose x ».

**Un choix se juge au clic, parce qu'il ouvre la suite.** L'événement des
premières branches ouvre l'arbre (la grille du 6.1.2, factorisée :
`apfGrilleHTML(pre, …)`, `apfTraits(pre)`) ; la formule d'une question ouvre
ses lignes de calcul. Choisie juste : bleue ; fausse : rouge, et la bonne
montrée en vert, en tirets, avec une phrase qui dit pourquoi. En soutien,
l'élève rechoisit ; ailleurs, le premier choix est définitif. Chaque choix
compte UNE réponse dans la note (`pts-case` sur la carte choisie, la
correction montrée est `hors-note`) ; un choix jamais fait reçoit, à la
vérification, la bonne carte en `pts-case sol` — compté non juste — et ses
lignes s'ouvrent pour recevoir leur correction. L'état des choix vit dans la
question (`q.ch`) : la reprise après une pause les redessine, avec ce qu'ils
avaient ouvert.

**Les juges sont ceux du 6.1.2** : `apfJugeChaine` pour chaque calcul (« ≈ »
à deux décimales au moins pour un arrondi), `apfJugeDemo` pour P(B) en
fonction de x, et la résolution ligne par ligne par `apfJugeResolL(l, n,
pre)` — le juge du 6.1.2 sorti de ses identifiants. Les cases de l'arbre
acceptent aussi le pourcentage de l'énoncé : « 5 % » vaut 0,05. Une copie
faite des corrections de la page est parfaite (essayé dans Chromium, à
1280 px et à 390 px).

**Puis la question est devenue une phrase, et l'élève choisit l'ÉCRITURE,
plus la formule** (demande de Turquet, octobre 2026 : « des énoncés sous forme
de phrase, et l'élève doit simplement choisir la bonne écriture littérale,
par exemple P(L), P(L ∩ M) ou P_M(L), avant de faire les calculs »). Les
questions n'écrivent plus aucun P(…) : « Démontrer que la probabilité que le
test soit positif est égale à 0,235 », « Déterminer la probabilité que la
personne soit malade ». Les quatre cartes proposent l'écriture de la
probabilité cherchée, avec les pièges de la fiche 4 : la conditionnelle
retournée (P_M(T) pour P_T(M)), l'intersection pour la conditionnelle, la
probabilité seule ; pour l'erreur, les deux intersections « croisées »
contre les deux « droites ». La question où P(M) est inconnue se choisit
P(M), puis s'ouvre comme avant sur « on pose P(M) = x ». Le reste ne change
pas : le choix se juge au clic, compte une réponse, ouvre la ligne de calcul.

**Puis l'écriture s'est choisie DANS la ligne de calcul, devant le « = »**
(demande de Turquet, octobre 2026 : « que l'on écrive simplement …… = devant
le champ du calcul, les …… représentant une case étroite où l'on choisit la
bonne écriture littérale ; l'élève fait son calcul dans le champ derrière le
= »). Les quatre cartes ont disparu : la ligne est « [……] = [calcul] », et la
case étroite ouvre un petit menu des quatre écritures. Ce n'est pas une
liste `<select>` : une option de liste n'écrit ni indice ni barre, et P_T(M)
s'y lirait « P_T(M) ». La ligne de calcul est ouverte d'emblée (plus rien ne
la cache derrière le choix) ; le choix se juge à « Vérifier » comme une case
— en direct en soutien —, juste en bleu, faux en rouge avec la bonne écriture
en vert à côté (`mf-cor`), non choisi : la bonne écriture s'y écrit en vert.
Pour P(M) inconnue, la case est dans « On pose [……] = x ». Le choix de
l'événement des premières branches, lui, reste en cartes : il ouvre l'arbre.

**Puis la lettre de la première branche est devenue modifiable** (demande de
Turquet, octobre 2026 : « il faut pouvoir changer la lettre sur la première
branche si on le souhaite »). Le choix de l'événement n'est plus définitif au
clic : il se change jusqu'à « Vérifier », dans tous les modes, et ne se juge
qu'à ce moment-là — la carte choisie est seulement marquée (`apc-pris`). En
soutien, il se juge en direct et se fige quand il est juste. L'arbre SUIT la
lettre choisie : l'autre événement en tête, il est écrit dans l'autre sens,
et l'élève voit qu'il ne peut pas y placer les données ; changer de lettre le
redessine en gardant les nombres à leur place (`data-sens` sur la zone). Un
arbre dans le mauvais sens n'a aucune case juste ; à la vérification, il
reprend le bon sens, ses cases repartent vides et reçoivent la correction.

**Puis la valeur approchée s'est demandée SANS arrondi imposé, et la
formule a suivi l'écriture** (demande de Turquet, octobre 2026 : « ne pas
compter faux si un élève met le symbole = pour une valeur approchée, ne
demander que des valeurs approchées sans arrondi ; on accepte une valeur
approchée avec une autre précision mais on signale le problème ; quand un
élève choisit son écriture littérale, rajouter ensuite la formule littérale
qui permet de calculer cette probabilité »).

* Les conditionnelles à « remonter » ne disent plus « Arrondir à 0,01 près » :
  « (Donner une valeur approchée.) ». Leurs lignes portent `libre:true`, et
  `apfJugeChaine` y accepte une valeur approchée derrière « = » comme derrière
  « ≈ », à toute précision d'au moins UNE décimale — juste au sens de
  l'arrondi (écart ≤ ½ × 10⁻ᵈ). Une valeur finale à une autre précision que
  0,01 est juste, mais rend une `note`, affichée en orangé sous le verdict
  (« Attention : la valeur approchée 0,9 est juste, mais peu précise… ») ;
  elle ne coûte rien à la note. Un entier (« = 0 ») reste faux : à 0,5 près,
  il accepterait n'importe quelle probabilité. Le 6.1.2, qui partage le juge,
  ne change pas (pas de `libre`). La correction écrite par la page garde ses
  deux décimales.
* Derrière la case étroite, la formule de l'écriture CHOISIE s'écrit avant le
  « = » du calcul (`apcDev`, parallèle à `apcFormules`) : P(B) = P(A ∩ B) +
  P(Ā ∩ B) ; P_B(A) = P(B ∩ A) / P(B), empilée (`apcFr`) ; P(A ∩ B) =
  P(A) × P_A(B) ; la somme de l'erreur se développe terme à terme. Une
  probabilité de première branche n'en a pas, et la question « on pose x »
  n'en écrit aucune. Une écriture fausse montre la formule de ce qu'elle
  écrit — c'est ce qui la trahit ; à la clôture, la formule de la bonne
  écriture la remplace, en vert, à côté de la bonne écriture verte. Rien à
  ranger pour la pause : la formule se déduit de `q.ch`.

Essayé dans Chromium à 1280 et 390 px : « 0,38 ÷ (1 − 0,56) = 0,9 » bleu avec
l'avertissement de précision, « = 0,86 » bleu sans avertissement, « = 0,88 »
faux. Terminale v407.

**Puis la résolution s'est PRÉPARÉE en trois étapes, et l'arbre est resté en
haut de l'écran** (demande de Turquet, octobre 2026 : « quand il y a une
équation avec x, que les 3 étapes soient préparées quand l'élève a déterminé
avant l'expression en fonction de x, par exemple 0,2x − 0,1 = …, puis
0,2x = …, puis x = … » ; « que l'arbre reste en haut de l'écran, toujours
visible quand on fait défiler vers le bas »).

* Le bloc de lignes « [ … ] = [ … ] » à ajouter par Entrée a disparu du
  6.1.3 (le 6.1.2 le garde). Trois lignes fixes : le membre de GAUCHE est un
  texte écrit par la page — la forme réduite a·x + b, puis a·x, puis x —, le
  membre de droite une case (`apc-r1`, `apc-r2`, `apc-r3`). Les membres de
  gauche se lisent dans la ligne P(B) = … de l'élève (`apcExprEleve` : son
  dernier membre, s'il est réduit), à chaque frappe ; tant qu'il n'y en a
  pas, ils restent « …… ». Ils suivent l'expression de l'élève, même
  fausse — c'est la sienne qu'il résout ; à la clôture, les bons membres les
  remplacent, en vert là où ils diffèrent (`apcPreparer`). Rien à ranger pour
  la pause : la reprise relit la ligne P(B) remise en place.
* Le juge (`apcJugeResolCase`) : chaque case vaut sa cible — P(B), P(B) − b,
  puis la solution — et peut écrire le calcul qui y mène
  (« 0,42 − 0,1 = 0,32 ») ; le dernier membre est un nombre. Les cibles sont
  celles de la BONNE expression : une expression fausse rend fausses les
  étapes qui en dépendent. Trois réponses comptées, comme trois cases ; une
  case vide reçoit sa valeur en vert.
* L'arbre est collé en haut (`position:sticky`, classe `apc-fixe`). Un
  élément collé ne sort pas de son parent : `#apcArbre` et `#apcArbreSuite`
  passent en `display:contents`, et l'arbre colle dans le cadre de
  l'exercice, celui des questions. **Le piège** : `overflow-x:hidden` sur
  `html` ET `body` (la ceinture de la largeur) fait du body un conteneur de
  défilement qui ne défile jamais — l'arbre « collait » au body et partait
  avec la page (mesuré : -208 px). Sur cet écran, le body prend
  `overflow-x:clip`, qui coupe pareil sans créer de conteneur. Et
  `scroll-padding-top` réserve la hauteur de l'arbre (`--apc-arbre-h`, posée
  par `apfTraits`) : une case qui reçoit le focus ne passe pas dessous. Sous
  560 px de haut (téléphone couché), l'arbre ne colle pas : il couvrirait
  l'écran. Quand le clavier est ancré, il colle 56 px plus bas, sous les
  commandes montées en haut.

Mesuré dans Chromium : 768 × 1024 (arbre 363 px collé à 0, la case visée sous
lui), 390 × 844 (299 px), 1280 × 800 ; 844 × 390, non collé. Expression
fausse « 0,5x + 0,3 » : membres « 0,5x + 0,3 », « 0,5x », « x » préparés ; à
la clôture, « 0,8x + 0,1 » et « 0,8x » en vert. Terminale v409.

**Puis les lignes de calcul sont devenues des champs MathLive, le calcul
direct a été accepté partout, et la résolution peut se faire en une ligne**
(demande de Turquet, octobre 2026 : « accepter que l'élève écrive le calcul
avec les bonnes valeurs et donne directement le résultat, sans passer par les
résultats intermédiaires, pour toutes les questions ; les réponses doivent
présenter les calculs sous forme fractionnaire pour les divisions »).

* Les cases `apc-c…` (les calculs des questions) et `apc-r…` (les étapes de
  la résolution) sont des `<math-field class="dexp-mf apc-mf">` : une
  division s'y écrit en fraction EMPILÉE (touche « / », ou le bouton
  « fraction » de la barre « Insérer : » que `pmJetons` pose sous tout écran
  à champ mathématique — c'est elle qui porte aussi le bouton du clavier),
  « * » devient × et le x s'écrit de lui-même en italique arrondi. Les
  cases de l'ARBRE restent des `<input>` en texte : des nombres seuls, et le
  pavé des tablettes les sert (elles tiennent le contrôle
  `casesCalculTexte` du banc). Les jetons `×`, `+`, `−`, `(`, `)`, `=`,
  `≈`, `x` insèrent du LaTeX dans un champ MathLive (`APF_JETON_TEX`) ; le
  clavier A du 6.1.3 porte x et ≈ (`kbVarsFor`), et « ~= » tapé au clavier
  fait ≈.
* **Le juge lit du texte, pas du LaTeX** : `apcLire` aplatit la saisie par
  le `toPlain` de la page (`\frac{a}{b}` → `(a)/(b)`, `\times` → `*`),
  après avoir traduit `\approx` en « ≈ » et `\div` en « ÷ » — `toPlain` ne
  les connaît pas, et un `\approx` resté tel quel aurait fait d'une ligne
  juste « un calcul qui ne se lit pas ». `apfEstNombre` accepte la fraction
  aplatie « (9)/(47) » comme résultat, à côté de « 9/47 ». Les juges
  eux-mêmes (`apfJugeChaine`, `apfJugeDemo`, `apcJugeResolCase`) ne changent
  pas : ils acceptaient déjà « valeurs = résultat » sans étape
  intermédiaire, et le grand quotient direct
  « (0,05 × 0,9)/(0,05 × 0,9 + 0,95 × 0,2) ≈ 0,19 » passe.
* **La résolution directe** : si la dernière étape « x = … » est juste et
  que les deux premières sont restées vides, elles ne sont pas demandées —
  classe `hors-note` (que `ptsEcran` exclut), ni couleur ni correction, et
  la note compte 14 cases sur 14 au lieu de 14 sur 16. Dès qu'une des deux
  premières est écrite, ou que la dernière est fausse ou vide, les trois
  comptent comme avant. La consigne le dit : « étape par étape, ou
  directement dans la dernière ligne ».
* **Les corrections en fraction** : chaque ligne porte `tex` à côté de
  `corr`, et la dernière étape de la résolution `etapesTex` —
  `\frac{0,45}{0,75} = 0,6`. `apcCorrCase` écrit ce LaTeX dans la case vide
  (`setValue`, via `mlTexN` pour les virgules) et le dessine à côté de la
  case fausse (`mlTex`, dans le `.mf-cor`) ; une case en texte passe par
  `corrCase` comme avant. La reprise après une pause relit les champs par
  `captureBoxes`, qui sait déjà lire et écrire un `math-field` ; Entrée dans
  un champ passe à la case suivante puis au bouton Vérifier (`navCases` ne
  connaît que les `<input>`).

Essayé dans Chromium, à 1280 et 390 px, en entraînement et en soutien : une
copie faite des corrections est parfaite (13/13, 14/14 avec la résolution
directe, 16/16 étape par étape) ; une division fausse montre la fraction
verte à côté ; aucune erreur de page. Terminale v410.

**Puis la résolution s'est écrite COMME SUR LA FICHE, avec ses équivalences
et une phrase réponse** (demande de Turquet, octobre 2026, avec la fiche
« équation » : « 0,2x − 0,1 = 0,6 ; 0,2x = 0,6 …… ; 0,2x = …… ; x = ……/……
= …… » — « tu peux compléter avec des équivalences et une phrase réponse »).

* Quatre lignes, la première écrite par la page — l'équation entière,
  « a·x + b = P(B) » —, les trois suivantes ouvertes par « ⇔ » :
  « ⇔ a·x = P(B) [……] » (l'opération faite sur les deux membres, `apc-r1`,
  case étroite `apc-op`), « ⇔ a·x = [……] » (`apc-r2`), « ⇔ x = [……]/[……] =
  [……] » (une fraction de deux cases, `sa2Frac`, `apc-r3n` / `apc-r3d`, puis
  `apc-r3`) — des champs MathLive, comme les autres lignes depuis la veille
  (`apcResIn`). Le ⇔ est collé à son membre de gauche, les « = » restent
  alignés (`apc-mbw`). Puis la phrase : « Conclusion : la probabilité que … est égale à
  [……]. » (`apc-r4`, la phrase de la mise en situation, `C.s.A`). Six
  réponses comptées au lieu de trois.
* La résolution directe reste permise : si la valeur de x (`apc-r3`, qui
  peut porter « fraction = valeur ») est juste et que les quatre cases qui y
  mènent sont vides, elles sont hors note (`APC_RES_ETAPES`) ; la phrase
  réponse reste due.
* Les membres de gauche se préparent comme avant (`apcPreparer`, quatre
  membres : a·x + b, a·x, a·x, x), d'après l'expression de l'élève, et à la
  clôture les bons les remplacent, en vert.
* Le juge (`apcJugeResolCase(q, id, raw)`, cibles dans `apcResolCible`) :
  l'opération doit commencer par un signe et valoir −b (« − 0,1 ») ; un
  nombre sans signe est faux, avec la raison dite. Les autres cases gardent
  la règle d'avant : un nombre, ou un calcul qui y mène, terminé par un
  nombre. Le numérateur vaut P(B) − b, le dénominateur a. Les cibles restent
  celles de la BONNE expression.
* Sur téléphone (≤ 600 px), les membres de gauche perdent leur largeur
  réservée et les cases se resserrent : à 390 px, la ligne « x = fraction =
  [……] » sortait de l'écran, et la correction verte de la ligne 3 aussi.

Essayé dans Chromium à 1280 et 390 px : copie juste bleue, « 0,6 » faux à la
ligne 3 rouge avec « 0,044 » en vert à côté, phrase réponse vide remplie en
vert ; résolution directe « 0,56/0,8 = 0,7 » bleue, ses quatre étapes hors
note ; aucun défilement horizontal. Fusionné par-dessus les lignes MathLive
du même jour : Terminale v411.

**Puis la question « on pose x » a reçu SON arbre, avec x et 1 − x**
(demande de Turquet, octobre 2026 : « quand on doit exprimer en fonction de
x, si ce n'est pas déjà fait, demander avant d'exprimer en fonction de x de
compléter un arbre comme dans les consignes de cet exercice, sauf que l'élève
devra placer x et 1 − x sur les branches aussi ; s'il s'agit d'un deuxième
arbre, le premier ne doit plus rester forcément visible en entier, il peut
défiler vers le haut et être masqué partiellement ou totalement »). La
demande nommait « le 6.3.1 », qui n'existe pas : c'est le 6.1.3, le seul dont
la question en x vient APRÈS un premier arbre chiffré (au 6.1.2, l'arbre de
la situation 4 porte déjà x — « si ce n'est pas déjà fait »).

* Entre « On pose [……] = x » et « Exprime P(B) en fonction de x », un second
  arbre : la grille du premier (`apfGrilleHTML('apx', …)`), six cases
  (`apx-t-…`) — x et 1 − x sur les premières branches, puis les quatre
  conditionnelles de l'énoncé, qui ne changent pas ; intersections et P(B)
  restent « … ». x et 1 − x se jugent comme expressions (`apxJugeCase` :
  `apfParse` avec x, `apfEgal` — « -x+1 » vaut « 1 − x ») ; les
  conditionnelles par le juge du premier arbre (le pourcentage accepté). Les
  deux cases du haut offrent x au pavé (`data-pave-plus="x …"`), les autres
  non : un x y devient ×. Six réponses comptées de plus.
* Le second arbre est toujours écrit dans le BON sens, quelle que soit la
  lettre choisie au 1. a) : il n'a pas de choix à lui.
* **Il colle dans SA question, par-dessus le premier.** Classe `apc-fixe`
  (les mêmes règles collantes) et `apx-fixe` (z-index 6, un cran au-dessus) ;
  son parent est le bloc `.apc-q` de la question en x, si bien qu'il colle
  pendant toute la question — expression, résolution, phrase réponse — et
  repart ensuite, rendant la place au premier, qui colle dans tout le cadre.
  Le premier arbre n'est donc plus visible en entier pendant la question en
  x : le second monte sur lui, le masque en partie, puis entièrement.
  `--apc-arbre-h` (la réserve de `scroll-padding-top`) prend la hauteur du
  plus haut des deux.
* À la reprise, les cases des deux arbres reprennent la largeur de leur
  saisie (`sa2Ajuster`) — celles du premier ne la reprenaient pas non plus.

Essayé dans Chromium à 1280 × 900 et 390 × 844 : en bas de la résolution, le
premier arbre collé à 0, le second à 0 par-dessus (à 1280 px, la question
s'arrête plus tôt : le second s'arrête à 93 px et masque le bas du premier) ;
« x », « 1-x » bleus, une conditionnelle fausse rouge avec la bonne en vert à
côté, une case vide remplie en vert ; aucune erreur de page. Terminale v413.

**Puis l'arbre en x a ouvert sa case P(B), au bout de l'accolade** (demande
de Turquet, octobre 2026 — « le 6.3.1 » encore, c'est-à-dire le 6.1.3 :
« mettre aussi une case pour la probabilité extérieure à l'arbre qui
représente la somme des probabilités de deux chemins de cet arbre »).

* `APX_ARBRE` = les six branches + `B` : la case de l'accolade du second
  arbre devient `apx-t-B`. Sa valeur est la NOUVELLE P(B) que donne la
  question (`q.bx`), pas celle du premier arbre (`apcV(q).B`) : les deux
  diffèrent toujours, P(A) ayant changé. Le juge des cases est sorti de
  `apcV` (`apcJugeVal(cible, raw)`) pour la recevoir ; « 43 % » y vaut 0,43
  comme ailleurs.
* La consigne de l'arbre la nomme (« … et P(B), qui vaut maintenant 0,43 »),
  le contexte envoyé à l'IA aussi. Les intersections restent « … ». Sept
  réponses comptées de plus, au lieu de six.

Essayé dans Chromium à 1280 px : la case est au bout de la flèche de
l'accolade ; remplie juste, bleue ; la valeur du premier arbre, refusée ; les
cases vides reçoivent la correction en vert ; aucune erreur de page.
Terminale v414.

**Puis la question en x a DONNÉ sa cible : « Démontre que P(B) = … »**
(demande de Turquet, octobre 2026 : « quand on doit déterminer x, après
avoir complété l'arbre avec x et 1 − x, l'aide doit être par exemple :
démontrer que P(T) = 0,8x − 0,1 ; puis l'exercice continue comme prévu »).
Encore nommé « le 6.3.1 » : c'est le 6.1.3. La consigne « Exprime P(B) en
fonction de x, puis réduis » devient « Démontre que P(B) = a·x + b », la
forme réduite de la question (`apfLin(L[0].a, L[0].b, true)`, le x en
italique). Rien d'autre ne bouge : la ligne « P(B) = [……] » et son juge
(`apfJugeDemo` : le calcul en x, au moins deux membres, le dernier réduit),
la préparation des étapes, la résolution et la phrase réponse. La
description envoyée au modèle dit que cette expression est affichée, donc
pas secrète. Terminale v415.

## En portrait, le cadre d'un exercice prend la largeur de l'écran — les trois niveaux

Demande de Turquet (octobre 2026) : « en mode portrait, que le cadre blanc de
l'exercice soit plus large pour mieux exploiter la largeur de l'écran ;
vérifier que ce soit fait pour les autres exercices du site ».

**Mesuré avant** : en Terminale, la largeur des cartes suit `--card-max`
(560 / 780 / 1040 / 1200) — une tablette en portrait (768 à 834 px) tombait
sous le premier palier : un cadre de 560 px centré, plus de 200 px vides ; à
1024 px, la colonne de 780 px. La Seconde et la Première prenaient déjà la
largeur (`body.plein-ecran`), à 20 px de gouttière plus 26 px de rembourrage.

**La règle** : en portrait (jusqu'à 1100 px de large), sur un écran
d'exercice, la Terminale lève `--card-max` et la colonne (`body.ecran-exo`,
posé par `show()`) ; les trois niveaux ramènent la gouttière à 10 px et le
rembourrage du cadre à 20 px × 14 px. Les menus gardent leur colonne ; le
paysage et l'ordinateur ne changent pas. Mesuré sur chaque exercice des
trois menus dans Chromium : à 768 px, 748 px de cadre partout (Terminale :
560 avant ; Seconde et Première : 728) ; à 390 px, 370 ; aucune page ne
défile en largeur. Terminale v409, Seconde v571, Première v332.

**Ce que le banc navigateur a trouvé** à la première exécution : deux échecs,
aucun dans le 6.1.3. D'abord un défaut réel, que la nouvelle largeur a mis au
jour : à 600 et 390 px, au {recurrence-fractions} et au {recurrence-complete},
un « = » se séparait de sa case (`rfr-i4`, `rec-t2` ; puis, sur le
serveur de l'action, à 820 px, `rec-i-v` — « vrai car U₀ = … »). Dans un cadre de
560 px, le repli tombait ailleurs ; dans un cadre plus large, il tombait
entre eux. Les deux sont désormais collés par `tEq`, la fabrique qui le
faisait déjà pour `rfr-n0` juste à côté. Ensuite une mesure qui ne mesurait
plus rien : au {suite-variation-recurrence}, la grille de la démonstration
devait défiler « à 900 px », mesurée à 900 × 950 — un portrait, où elle tient
désormais. La mesure se fait à 900 × 700, en paysage, dans le cadre de
780 px qu'elle éprouvait.

## {proba-phrase-formule} (6.1.4, d’abord 6.2.1) : comprendre une question — associer phrase et formule

Demande de Turquet (octobre 2026), avec la « fiche 4 — Comprendre une
question en probabilité » : « créer un exercice comme le pdf qui permet
d'associer une phrase à une formule ; il faut voir toutes les phrases et les
formules sur l'écran sans avoir à faire défiler l'écran pour toutes les voir
(sur tablette aussi) ; varier les situations, les phrases possibles et les
formules — ce n'est pas grave si on ne peut pas évaluer toutes les formules
comme sur le pdf ». Il ouvre la partie 2 du thème, « Comprendre une
question » : 6.2.1 ; aucun numéro existant ne bouge.

**L'écran est celui de la fiche** : une situation, deux événements définis,
puis huit phrases numérotées à gauche et huit formules en désordre à droite,
chacune précédée d'un « ( … ) » — un menu où l'élève choisit le NUMÉRO de la
phrase, comme on l'écrit sur le papier. Une phrase déjà choisie pâlit
(`cqpMarquerPrises`) : on voit celles qui restent. Rien ne se calcule — les
données numériques de la fiche ne servent pas, la question est de LIRE.

**Une formule désigne un OBJET, et deux formules jamais le même.** Dix-sept
objets : P(X) pour les quatre littéraux, les quatre intersections, les huit
conditionnelles (dans les deux sens : P_M(T) et P_T(M)), et P(A ∪ B). Une
question en prend huit, dont toujours le « cœur » de la fiche — une
intersection et ses DEUX conditionnelles, les trois phrases que l'on confond —
et au plus deux probabilités sans condition. Les FORMES d'un même objet
(`f`) : P(T) ou sa somme des probabilités totales, P_M(T) ou
« P_M(T) = P(M ∩ T) / P(M) » empilé — jamais les deux formes d'un objet dans
la même question, puisqu'elles iraient avec la même phrase.

**Les phrases** : chaque situation (`CQP_CTX`, huit : dépistage, usine
jour/nuit, lycée, magasin, vaccin, auto-école, filtre à spams, bac) dit
chaque littéral de cinq façons — infinitif, verbe après le sujet,
subjonctif, groupe que l'on prend « parmi », individu que l'on choisit — et
les tournures (`v`) les assemblent : quatre pour P(X), trois pour une
intersection (plus « n'être ni … ni … » pour Ā ∩ B̄ là où la situation le dit
naturellement), six pour une conditionnelle (« sachant que », « parmi »,
« l'individu choisi … : quelle est sa probabilité », « on choisit un … »,
« on sait que … : quelle est la probabilité qu'il … », « quand … »), deux pour
la réunion. Les tournures d'un même genre se distribuent sans remise dans une
question. Trois questions par séance (`dmNbQuestions(3)`), trois situations
différentes.

**Tout se voit sans défiler.** Deux colonnes dès 700 px de large, les
formules sur deux colonnes à partir de 1100 px ; et l'en-tête de
l'application (logo, titre, numéro) prend à lui seul 230 px : si la zone des
phrases et des formules descend sous les commandes flottantes du bas,
`cqpCadrer()` remonte l'écran jusqu'à l'énoncé, qui tient alors avec toute
la zone. Mesuré dans Chromium : ordinateur 1280 × 720 et 1366 × 650, tablette
768 × 1024 et 1024 × 700, iPad Pro 1024 × 1366 — énoncé, huit phrases, huit
formules et bouton « Vérifier » à l'écran, sans défilement horizontal. Sur un
téléphone (390 px) les deux colonnes s'empilent et l'écran défile : la
demande portait sur la tablette.

**Le juge** est celui d'{associer-derivee-seconde} : chaque menu est juste
ou faux, une case vide n'est jamais rouge et reçoit le bon numéro en vert ;
un numéro faux reste rouge, le bon s'écrit à côté (`corrCase`), et le
pourquoi dit ce que la phrase attendue contenait — une condition, « et »,
« ou », ou rien (`cqpPourquoi`). En soutien, la correction est en direct.

## Le 6.2.1 rejoint l'arbre de probabilité : il devient le 6.1.4

Demande de Turquet (octobre 2026) : « mettre le 6.2.1 dans le thème arbre de
probabilité ». {proba-phrase-formule} passe en fin du sous-thème 6.1, après
l'exercice de bac : il devient le **6.1.4**. La partie « Comprendre une
question » (6.2), vidée, disparaît — une partie sans exercice afficherait un
titre sur rien. Les numéros naissent de `THEMES` : rien d'autre à renuméroter,
l'identifiant ne change pas, et les résultats déjà enregistrés le retrouvent.
Terminale v402.

## Une case de calcul en texte écrit « × », et le x en italique — partout

Demande de Turquet (octobre 2026) : « dans les exercices de probabilité en
Terminale, il faut pouvoir écrire une formule mathématique, avec un × pour le
*, la lettre x aux traits arrondis (italique) pour l'inconnue, un clavier
virtuel adapté pour le mode tablette, comme pour tous les exercices de ce
site ; il faudrait que cela soit signalé pour les prochains exercices ».

**Ce qui manquait, vu dans Chromium à 820 px** : au 6.1.2 et au 6.1.3, les
lignes de calcul sont des `<input>` de texte — pas des cases MathLive, dont le
raccourci « * » → `\times` est réglé pour tout le niveau. « 0,4*0,9 » restait
donc écrit avec l'astérisque ; et dans une ligne « pas de lettres », un x tapé
entre deux nombres — que le juge lisait déjà comme un produit (`apfNorm`)
— s'affichait en italique, comme l'inconnue qu'il n'était pas. Sur le pavé des
tablettes, la touche x s'écrivait droite, à côté de la touche ×.

**La règle n'est plus celle d'un exercice : c'est celle d'une SORTE de case.**
Une case en texte dont le pavé offre × (`data-pave-plus`) est une case de
calcul ; un gestionnaire `input` posé EN CAPTURE sur le document
(`caseCalculEcrire`) y réécrit « * » en « × » sous les doigts de l'élève — et,
si la case n'offre pas la touche x, le x aussi ; là où x est l'inconnue, un X
majuscule s'écrit x. Un caractère pour un caractère : le curseur ne bouge pas.
En capture, il passe avant `sa2Ajuster` et la correction en direct du
soutien, qui lisent déjà le ×. La police « ApfX » (le x de KaTeX_Math-Italic)
s'applique à toute case en texte qui offre x (`input[data-pave-plus~="x"]`),
plus seulement aux classes du 6.1.2 ; et `paveSup` écrit la touche x — et x²
en Seconde — en `<i>x</i>`. Les juges ne changent pas : ils lisaient déjà ×.

**Le contrôle va partout** (banc navigateur, section 9, « une case de calcul
en texte écrit « × » pour « * », et le x en italique ») : sur chaque exercice
visité, chaque case en texte qui offre × ou x est relevée ; le x doit s'y
écrire en italique (fonte du texte italique — les cases du calcul littéral de
la Seconde sont en Times italique — ou une fonte de tête qui prend son x dans
KaTeX_Math-Italic), la touche x du pavé doit porter un `<i>`, et sur la
première case à × le banc TAPE « 2*3x4 » au clavier : 2×3x4 attendu là où x
est offert, 2×3×4 ailleurs. Son bord opposé est le drapeau `casesCalculTexte`
de `tests/profils.js` (Terminale : avec des frappes de « * » ; Seconde : des
cases à x seulement ; la Première n'en a aucune, non applicable).

**Et le gestionnaire est entré dans le moteur du pavé**, que le banc principal
exige identique aux trois niveaux (`MOTEUR_PAVE`, « le pavé numérique est
identique à celui de la Terminale ») : c'est ce contrôle-là qui a rougi à la
première exécution, `paveSup` ayant changé en Terminale et en Seconde avec deux
commentaires différents, et pas du tout en Première. `paveSup` et
`caseCalculEcrire` sont désormais les mêmes, octet pour octet, dans les trois
pages : une case à × ajoutée demain en Seconde ou en Première écrit « × » sans
rien porter. Terminale v406, Seconde v569, Première v330.

**Puis la précision s'est IMPOSÉE, et la troncature est devenue juste**
(demande de Turquet, octobre 2026 : « préciser que l'on souhaite une valeur
approchée à 10⁻² près dans l'énoncé ; il faut accepter une valeur approchée
au centième près et pas forcément la valeur arrondie »). La capture jointe :
« 0,17 / 0,234 = 0,72 » rouge, devant une correction « ≈ 0,73 » — 0,72 est
pourtant à 0,01 près de 0,7265….

* Les deux conditionnelles à remonter disent « (Donner une valeur approchée à
  10⁻² près.) ».
* Sur une ligne `libre`, `apfJugeChaine` accepte toute valeur DÉCIMALE à 0,01
  près de la valeur exacte, derrière « = » comme derrière « ≈ » : l'arrondi
  (0,73), la troncature (0,72), une valeur plus précise (0,7265). 0,71 ou 0,7
  restent faux. La `note` de précision disparaît : la précision est dans
  l'énoncé, il n'y a plus rien à signaler. Une fraction non exacte reste
  fausse (ce n'est pas une valeur approchée décimale).
* Le 6.1.2 (sans `libre`) garde son juge : « ≈ » au sens de l'arrondi, au
  moins deux décimales. La correction garde ses deux décimales arrondies.
  Terminale v412.

## {arbre-probabilites-bac-types} (6.1.5) : sept exercices de bac, choisis par leur numéro

Demande de Turquet (octobre 2026), avec le PDF « Exercice arbre proba bac »
(sept sujets : tomates de deux fournisseurs, lames d'escrime de trois
fabricants, réacteurs nucléaires, planches de surf, transports en commun,
filles et études d'ingénieur, navire et cabines) : « faire un exercice qui
contienne les 7 types d'exercices du pdf ; l'élève choisit d'abord un numéro
entre 1 et 7 ; chaque exercice reprend les mêmes questions dans le même
ordre ; changer le thème et les valeurs numériques ; chaque question respecte
les consignes de présentation du 6.1.3 — quand il faut déterminer une
probabilité sur une branche intérieure connaissant la probabilité d'un
événement qui représente deux chemins de l'arbre, toujours proposer les
étapes : poser x = …, compléter l'arbre avec x et 1 − x et la probabilité en
fin d'arbre, démontrer par exemple P(T) = 0,5x − 0,1, puis résoudre
l'équation avec la même présentation ».

**Le choix d'abord.** L'écran s'ouvre sur sept cartes « Type 1 … Type 7 » ;
le tirage ne se fait qu'au clic (`aptChoisirType`). Tant que rien n'est
choisi, `test.questions` reste celui d'avant : la photo papier d'un devoir le
voit et dit « ne sait pas s'énoncer », le banc des séances distinctes ne le
mesure pas, et l'enregistrement automatique est coupé (`recoveryClosed`) —
sans quoi un brouillon aurait rangé la séance d'un AUTRE exercice sous ce
nom. Une séance tire `dmNbQuestions(1)` exercices du type choisi, sur des
thèmes différents. Les bancs (navigateur, notes, pause) franchissent ce
premier écran comme un « Commencer » : leur liste des boutons de départ
reconnaît « Type 1 ».

**Les mêmes questions, sur d'autres thèmes** (`APT_TYPES`, trois thèmes par
type, aucun repris du PDF). Les clés sont abstraites : A, B, C pour les
premières branches, E, F, G pour les secondes ; le thème leur donne leur
lettre (« -C » : C barre) et leurs phrases (subjonctif après « la probabilité
que », le même sans sujet après « et », indicatif après « sachant que », et
deux tournures pour les interprétations). Les nombres (`q.d`) sont des
dix-millièmes entiers, tirés par type sous contraintes : au 1, P(C) a au plus
une décimale en pourcentage et l'affirmation « k fois moins de chances » est
vraie une fois sur deux, exactement (le rapport vaut k) ou nettement fausse ;
au 4, la part en bon état est comparée à 3/4, 2/3, 7/10 ou 4/5, jamais à
moins de 0,01 du seuil ; au 6, les pourcentages ont deux décimales, comme
dans le sujet (33,75 %).

**Le plan d'un type** (`aptPlan`) écrit ses questions dans l'ordre du sujet,
avec quatre sortes de pièces : la ligne « [……] = formule = [calcul] » du
6.1.3 (écriture choisie dans la case étroite, ses trois pièges, sa formule) ;
l'arbre, ouvert par le choix de l'événement des premières branches ; des
cartes (une interprétation : la bonne phrase contre la conditionnelle et la
conditionnelle retournée ; une affirmation : Oui / Non) ; et la branche en x.

**La branche intérieure passe par x** (types 1, 3 et 7) : « On pose [……] = x »
(au 3, l'énoncé pose déjà x et le premier arbre l'écrit, l'élève y place
1 − x : ni second « on pose », ni second arbre), puis l'arbre en x — toutes
les branches, x et 1 − x sur celles du nœud inconnu, et la probabilité
totale au bout de l'accolade —, « Démontre que P(…) = a·x + b », la
résolution à quatre lignes du 6.1.3 avec ses ⇔ et une phrase réponse. Au 7,
x n'est pas décimal : la valeur de x et la phrase réponse acceptent toute
valeur à 10⁻² près (`aptResolTol`).

**Une exception, nommée** : au type 5, la proportion de la dernière question
est une branche intérieure, mais le sujet la fait DÉDUIRE de la question 3
(P(R̄ ∩ J) = P(J) − P(R ∩ J), puis la division par P(R̄)) : l'ordre des
questions du sujet l'emporte, et la ligne accepte la division de la valeur
exacte comme celle de l'arrondi (`vs`).

**L'arbre est une grille générale** (`aptGrilleHTML`, `aptTraits`) : celle du
6.1.2 n'a que deux branches par nœud, les types 2 et 3 en ont trois au
premier niveau, le 4 trois au second. Deux demi-rangées par fin de chemin ;
une étiquette au-dessus de sa branche quand elle monte, au-dessous quand elle
descend. Essayé dans Chromium : l'étiquette d'une branche du MILIEU, qui est
horizontale, chevauchait le trait montant vers la première (P(B) au 2,
P_Ā(J) au 4) ; elle se pose désormais au bout de sa branche (`apt-mil`). Le
choix de l'événement suit la règle du 6.1.3 : modifiable jusqu'à
« Vérifier », l'arbre écrit dans l'autre sens si la lettre est fausse (ses
cases ne sont jamais justes), remis dans le bon sens à la clôture.

**Les juges** : `aptJugeChaine` est celui du 6.1.3 avec la précision de la
question (10⁻² ou 10⁻³, l'arrondi comme la troncature) ; une donnée à lire
(1. a) du type 7) se contente du nombre seul, « 75 % » compris. Essayé dans
Chromium à 1280 et 390 px, les sept types : une copie faite des corrections
de la page est parfaite (27 cases sur 27 au type 1), une copie vide reçoit
toutes ses corrections en vert, aucune erreur de page. La case de
l'opération de la résolution, trop étroite pour « − 0,546 », a été élargie.
Terminale v416.

**Puis l'accolade a rejoint la fin des chemins, et le second arbre a attendu
le premier** (demande de Turquet, octobre 2026 : « au type 1, placer aussi la
probabilité totale en fin d'arbre, donnée dans l'énoncé, même si la première
question ne s'en sert pas ; que les extrémités de l'accolade partent bien de
la fin des deux chemins ; ne pas afficher le deuxième arbre tant que le
premier ne l'est pas ; remplir l'arbre en x avec les valeurs déjà données par
l'élève — et les autres types, et le 6.1.3, s'ils sont concernés »).

* **La probabilité totale au premier arbre** : `aptT` nomme `fin`,
  l'événement dont l'énoncé DONNE la probabilité totale — types 1 et 7 (dans
  l'introduction), 3 et 5 (un peu plus loin dans l'énoncé, ce que la consigne
  de l'arbre dit). Le premier arbre l'écrit au bout de son accolade, une case
  de plus (`apt-t-fin`, jugée sur `T.fin`). Aux types 2, 4 et 6, P(E) est à
  démontrer ou à calculer : pas d'accolade au premier arbre. Un arbre écrit
  dans le mauvais sens n'a pas d'accolade (E y est au premier niveau) ; la
  valeur de la case attend à part (`data-fin`) le retour au bon sens. Au
  type 7, « compléter les quatre pointillés » devient « les pointillés ».
* **L'accolade** (`apfAccolade`, commune aux 6.1.2, 6.1.3 et 6.1.5) : ses
  pointes étaient au bord HAUT de la première cellule additionnée et au bord
  BAS de la dernière — à mi-hauteur entre deux fins de chemin, au milieu de
  rien. Elles sont désormais à la hauteur des fins de chemin additionnées, et
  un trait relie le bout de chaque écriture « P(A ∩ B) = … » à l'accolade :
  à sa pointe pour la première et la dernière, à son dos pour celle du milieu
  (trois chemins aux types 2 et 3). La pointe se pose à la hauteur du « + ».
  Au 6.1.5, la grille marque les fins additionnées (`apt-som`).
* **Le second arbre attend le premier** (`aptXZone`, `apcXZone`, attribut
  `hidden`, que `navCasesListe` saute) : une ligne dit qu'il s'affichera dès
  que l'arbre de la question 1 sera en place ; il s'ouvre avec lui
  (`aptXOuvrir`, `apxOuvrir`), et à la clôture si l'élève n'avait rien
  choisi.
* **Le second arbre reprend le premier** (`aptCopier`, `apxCopier`) : au
  6.1.5, toutes les cases sauf les deux branches du nœud inconnu (x et
  1 − x), probabilité de l'accolade comprise — c'est la même ; au 6.1.3, les
  quatre conditionnelles (P(B) y prend une NOUVELLE valeur, x et 1 − x
  remplacent P(A)). Une case recopiée suit le premier arbre tant que l'élève
  ne l'a pas réécrite (`data-copie`) ; une case qu'il a écrite lui-même n'est
  jamais écrasée ; rien ne se recopie d'un arbre écrit dans le mauvais sens,
  ni après la clôture. Les cases recopiées restent des réponses comptées.

Essayé dans Chromium : types 1, 2, 3, 5, 7 et le 6.1.3 — second arbre caché
puis ouvert au choix de l'événement, recopie case par case, une case
retouchée dans le second arbre gardée quand le premier change, aucune erreur
de page. Terminale v417.

**Puis les étiquettes se sont posées LE LONG de leur branche** (demande de
Turquet, octobre 2026, sur une capture du type 2 : « l'écriture et la case
donnant la probabilité de chaque branche alignées avec cette branche et
centrées sur elle », et P_N(B) = … de la branche du milieu ne doit plus
chevaucher la branche du dessus ; question posée : penchées le long du
trait, la case aussi — c'est la réponse). Les sept types et les deux arbres
(`apt`, `apy`) passent par la même grille : tous en profitent. Les
étiquettes sortent de la grille (`position:absolute`, `grid-area:auto` — un
enfant absolu d'une grille garde sinon sa CELLULE pour repère) et
`aptEtiquettes` les pose sur les traits rendus : au milieu du trait,
tournées de son angle, au-dessus d'une branche qui monte (et de celle du
milieu), au-dessous d'une branche qui descend. Les colonnes des branches
(`--apt-c2`, `--apt-c4`) ne sont plus tenues par les étiquettes : elles
prennent la longueur que celles-ci demandent — 40 px d'air à chaque bout
(le nœud, la flèche), aucune pente au-delà de 51°, et, pour la branche du
MILIEU, le texte puis la case (plus haute, plus à droite) restent à 7 px
sous la branche qui monte vers la première. Un nœud à trois branches a des
rangées plus hautes (`--apt-rh3`, 60 px ; 52 sous 600 px) : à 44 px, la
branche du milieu aurait demandé plus de quatre fois la largeur de son
étiquette. Les colonnes se recalculent quand une étiquette grandit (la
correction écrite à côté de la case, après « Vérifier ») : l'arbre
s'élargit alors un peu. Un piège vu à l'écran : la barre d'un événement
contraire (`i.apb-nb::before`, une bordure fine) se dessinait en
pointillés une fois penchée ; dans l'arbre, c'est un fond plein. Sur un
téléphone, l'arbre du type 2 fait 500 à 580 px de large : il défile dans
son cadre, comme l'annonçait déjà `.apf-arbre-defile`. Essayé dans Chromium
à 1280 et 390 px, les sept types, l'arbre dans les deux sens et l'arbre en
x : une case penchée se tape, → passe à la suivante, la vérification peint
dessus. Terminale v418.

**Puis le type 4 a reporté ses réponses SUR L'ARBRE, et son arbre est
resté en haut de l'écran** (demande de Turquet, octobre 2026 : « pour la
question 2, donner dans l'énoncé une égalité de la forme P(… ∩ …) = … ;
demander de l'interpréter avec une phrase, en proposant des phrases de sens
différents, comme une probabilité conditionnelle ; à la question b), faire
placer la valeur du 2) a) dans une case rajoutée sur l'arbre ; la
probabilité conditionnelle trouvée par la division, dans la case rajoutée de
l'arbre du haut ; celle trouvée par soustraction, dans la nouvelle case de
l'arbre du haut ; au type 4, l'arbre reste affiché en entier et ne défile
plus quand il est en haut de l'écran »). Le même jour, l'arbre des six autres
types avait cessé de coller : le type 4 est l'exception, parce que son arbre
REÇOIT des cases pendant la question 2.

* L'énoncé écrit « On sait que P(K̄ ∩ R) = 0,08. » ; l'interprétation se
  choisit entre QUATRE phrases : l'intersection (juste), les deux
  conditionnelles (« Parmi les vélos électriques, … sont réformés », « Parmi
  les vélos réformés, … sont électriques » — le groupe nominal vient du
  thème, `parmi`) et P(R) seule.
* `aptT` du type 4 porte `ajout` : les deux branches inconnues de B (B-F,
  B-G), qui étaient « … », et la fin du chemin B → F deviennent des cases
  (`apt-t-B-F`, `apt-t-B-G`, `apt-t-int`), encadrées en violet
  (`.apt-ajout`, posée AVANT les règles de verdict : `ok`, `bad` et `sol`
  la recouvrent). Elles ne sont pas dans `aptArbreIds` (l'arbre de la
  question 1) mais dans le plan, pièce `place`, à leur rang dans la
  question 2 b) : la valeur de l'intersection, puis la division, puis sa
  case, puis la soustraction, puis sa case. Un arbre retourné les efface ;
  leurs valeurs attendent à part (`data-ajout`) son retour au bon sens.
* L'arbre colle (`apc-fixe`, la règle du 6.1.3, rouverte pour `#scr-apt`),
  et `aptTraits` mesure sa hauteur (`--apc-arbre-h`) pour que le focus
  n'amène jamais une case dessous. Sous 560 px de haut, il ne colle pas.

Essayé dans Chromium à 1280 × 900 : une copie faite des corrections est
parfaite (17 cases sur 17, les trois cases ajoutées bleues), une copie vide
reçoit ses trois corrections en vert, l'arbre (550 px) reste entier en haut
de l'écran jusqu'au bas de l'exercice, aucune erreur de page. Terminale v422.

**Puis le 6.1.5 s'est fait SUR PAPIER** (signalé par Turquet, octobre 2026 :
« pour les devoirs maison, le 6.1.5 ne se fait pas sur papier. Pourquoi ? il
suffit de reprendre uniquement les énoncés des questions »). La cause était
le choix d'abord, décrit plus haut : `startAPT` ne tire rien, la photo papier
voyait `test.questions` inchangé et répondait « ne sait pas s'énoncer ». Un
exercice qui s'ouvre sur un choix le DÉCLARE désormais dans `TESTS`
(`papierChoix` : le HTML des cartes, chaque carte appelant `dmeChoisir(k)` ;
`papierTirer(k)` : le tirage du choix) ; `dmEnonce` montre alors les cartes
sur l'écran papier, et `dmeChoisir` tire puis photographie (`dmEnonceMontrer`,
la suite de l'ancien `dmEnonce`). Un exercice à choix ajouté demain n'a que
ces deux clés à poser.

Et le papier ne garde que le SUJET : l'écran guide par des consignes sans
case (« Quel événement places-tu sur les premières branches ? », « Calcule
d'abord… », « Place cette probabilité… », « Démontre que P(E) = a·x + b : »,
« Interprétation : », « Alors, a-t-il raison ? »), que la règle générale du
papier gardait parce qu'elles commencent par un verbe de question. Elles
portent `aide-ecran` (`B.aide` dans `aptPlan`, les paragraphes de
`aptPartHTML`) : la page les montre, le papier les tait. Reste « On sait de
plus que … », qui est une DONNÉE du type 3 (`B.texte`). Essayé dans Chromium,
les sept types : les cartes, puis l'énoncé et les questions numérotées du
sujet seuls, aucune erreur de page. Contrôle : « le devoir sur papier »
(`tests/verifier.js`, 9 bis — un faux exercice à choix, et la déclaration du
6.1.5). Terminale v459.
## {proba-suite} (6.2.1) : probabilités et suites — l'arbre qui se répète, la suite qu'il définit

Demande de Turquet (octobre 2026), avec le sujet « Baccalauréat Amérique du
Nord, 19 mai 2022, exercice 1 » (des vélos entre deux points de location) :
« en terminale créer un exercice dans les probabilités comme le pdf, avec
plusieurs énoncés possibles et différents de celui du pdf ; on rédigera
chaque question comme dans les exercices de terminale qui traitent le même
genre de questions — les arbres sont en proba, la récurrence est dans les
suites, la suite auxiliaire est dans les suites ». Une deuxième partie du
thème 6, « Probabilités et suites ».

**Les questions sont celles du sujet, dans son ordre**, et chacune emprunte
la présentation de l'exercice qui la traite déjà :

1. l'arbre des deux premiers rangs — la grille du 6.1.5 (`aptGrilleHTML`,
   `aptTraits`, préfixe `apq`), les étiquettes le long des branches, les
   événements du second rang au bout des chemins comme sur le sujet ;
2. a) a au deuxième rang, b) une probabilité qui « remonte » l'arbre,
   arrondie au millième — la case étroite devant le « = » du 6.1.3
   (`apsSlotHTML` : P(E₂), l'intersection, les deux conditionnelles), la
   formule de l'écriture choisie, puis le calcul jugé par `aptJugeChaine`
   (10⁻³ près, l'arrondi comme la troncature) ;
3. a) l'arbre aux rangs n et n + 1 (préfixe `apr`) : P(Eₙ) = aₙ écrit,
   P(Fₙ) = 1 − aₙ à écrire (la touche « aₙ » sur le pavé des tablettes), les
   conditionnelles RECOPIÉES du premier arbre tant que l'élève ne les a pas
   réécrites (`data-copie`, comme `apxCopier`), aₙ₊₁ au bout de l'accolade ;
   b) aₙ₊₁ = q·aₙ + r démontrée comme « P(B) = a·x + b » au 6.1.3 :
   `apfJugeDemo`, aₙ lu comme l'inconnue (`apsNormA` : « a_n », « a_(n) »,
   « aₙ », « an ») ;
4. la formule explicite, par l'une des deux méthodes, qui ALTERNENT d'un
   exercice à l'autre (`q.meth`) :
   * **par récurrence**, le squelette du 5.6.3 case pour case (« on le
     démontre par … », initialisation calculée — l'exposant au premier rang,
     « 1 − 1 » comme « 0 » —, hypothèse et but aux exposants levés, la chaîne
     q × ( … ) + r, développer, réduire ; conclusion) ; les juges du 5.3.1
     (`rfValEq`) ; la dernière ligne exige la forme réduite (`apsRedOk`) ;
   * **par une suite auxiliaire** vₙ = aₙ − ℓ, la chaîne du 5.6.2 :
     vₙ₊₁ = aₙ₊₁ − ℓ = [remplacer] = [réduire] = q × ( [aₙ − ℓ] ) = q·vₙ,
     « géométrique » choisi, la raison, le premier terme ; puis vₙ et aₙ en
     fonction de n — toute écriture égale passe ;
5. la limite, la ligne du 5.6.3 (… donc lim aₙ = … car lim qⁿ = … avec
   −1 < q < 1), puis l'interprétation sur des cartes (le 6.1.5) : la bonne
   phrase contre l'égalité EXACTE à partir d'un rang, la conditionnelle
   (« si … un jour, … le jour suivant »), et l'autre état ;
6. le seuil : les deux termes de la calculatrice qui l'encadrent (indices et
   valeurs à 10⁻⁴ près), le rang, et son interprétation.

**Cinq situations, aucune reprise du sujet** (`APS_CTX`) : le trajet de Lina
(vélo ou bus), le temps qu'il fait en station (beau ou neige), les parties
d'échecs de Tom, la formule d'abonnement (Solo ou Famille), les emprunts
d'Emma à la médiathèque — celle-ci commence au rang 0 (« la semaine 0 »),
les autres au rang 1 comme le sujet : l'exposant de la formule est n − 1 ou
n, et l'initialisation suit. Chaque situation écrit ses phrases à quatre
temps (indicatif, subjonctif, passé composé, subjonctif passé), pour que la
question 2 b) se lise juste : « Lina est allée au lycée à vélo le deuxième
jour. Calculer la probabilité qu'elle ait pris le bus le premier jour. » La
donnée du second état est tantôt « il y reste » (1 − r), tantôt « il passe
dans le premier » (r) : l'arbre se complète alors par le contraire.

**Le tirage part de l'arrivée** : q (0,2 à 0,7) et ℓ, avec r = ℓ(1 − q) à
deux décimales, P(rester en E) = q + r entre 0,5 et 0,95, r entre 0,05 et
0,5 ; a au premier rang à au moins 0,1 de ℓ ; le seuil ℓ ∓ 0,01, 0,005,
0,002 ou 0,001 (selon le sens de variation), atteint entre le 3ᵉ et le 30ᵉ
rang, et à au moins 2·10⁻⁴ des deux termes qui l'encadrent — une valeur
approchée à 10⁻⁴ ne retourne jamais la comparaison. Une séance compte
`dmNbQuestions(1)` exercices, sur des situations différentes.

**Essayé dans Chromium** à 1280 et 390 px : une copie faite des corrections
de la page est parfaite (39 cases sur 39 en récurrence), une copie vide reçoit
toutes ses corrections en vert (35 cases en suite auxiliaire), « a_n » tapé
au clavier se lit aₙ, « 1-an » dans l'arbre est juste, la forme réduite de
l'hérédité est reconnue. Sur un téléphone, les arbres défilent dans leur
cadre (comme au 6.1.5) et les lignes de la récurrence aussi (comme au
5.6.3). Terminale v460, puis v461 : la v460 avait été prise par #891 pendant que cette branche attendait ses contrôles.

**Puis la question 6 a reçu son tableau de valeurs** (demande de Turquet,
octobre 2026 : « ajoute un tableau de valeurs pour la question 6 »). C'est
celui du 5.5.1 (`sag-tabla`, qui défile, `tabindex` pour le clavier) :
`apsTablaHTML`, valeurs à 10⁻⁴, la précision demandée — le seuil est à au
moins 2·10⁻⁴ des deux termes qui l'encadrent, l'arrondi ne retourne donc
jamais la comparaison. Deux choses n'y sont PAS, exprès : la formule de aₙ
(c'est la réponse de la question 4 par la suite auxiliaire — l'astuce qui
l'écrivait « aₙ = … » la donnait, et elle a été retirée), et le terme du
deuxième rang (la réponse du 2 a) : le tableau commence au rang n₀ + 2.
Sur le papier il se tait (`aide-ecran`) : l'élève a sa calculatrice, et un
tableau qui défile s'imprimerait coupé. Terminale v463.

**Puis une valeur MOINS PRÉCISE que le tableau a été acceptée, quand elle
répond à la question** (demande de Turquet, octobre 2026, copie d'écran à
l'appui : « a₄ ≈ 0,287 < 0,29 et a₅ ≈ 0,294 ≥ 0,29 — mes réponses doivent
être validées »). Le juge des cases `aps-w1`/`aps-w2` ne tolérait que 10⁻⁴ ;
`apsApxSuffit` accepte en plus une valeur écrite avec d décimales si elle
est un arrondi OU une troncature du terme (écart < 10⁻ᵈ) ET si cette
précision suffit à conclure : tout nombre à moins de 10⁻ᵈ d'elle est du bon
côté du seuil (`v + 10⁻ᵈ ≤ s` avant le seuil d'une suite croissante,
`v − 10⁻ᵈ ≥ s` au seuil ; l'inverse pour une décroissante). Les bords
refusés, nommés : « a₅ ≈ 0,29 ≥ 0,29 » (0,285 s'arrondit aussi à 0,29 — la
précision ne prouve rien), « 0,3 », et un nombre trop loin du terme
(« 0,293 » pour 0,2949). Le contexte envoyé au modèle le dit aussi, pour que
l'aide ne réclame pas 10⁻⁴ à une copie juste. Contrôle :
« le 6.2.1 : au seuil, une valeur moins précise que le tableau passe si elle
permet de conclure » (banc principal), sur la copie de Turquet
(aₙ = 0,3 − 0,2 × 0,4ⁿ⁻¹) et sur une suite décroissante. Terminale v464, puis v465 : #894 avait pris la v464 pendant les contrôles.

### Les cases de l'arbre du 6.2.1 sont ajustées dès l'affichage (v467)

Signalé par Turquet sur une capture (octobre 2026) : les cases des probabilités
des branches du premier arbre étaient bien trop larges à l'ouverture, et
reprenaient la bonne largeur à la première frappe. `renderAPS` dessinait ses
cases `apf-in` sans appeler `sa2Ajuster` — seule la reprise d'une pause le
faisait — si bien qu'une case vide gardait la largeur d'un input nu (une
vingtaine de caractères). Le 6.1.5, dont l'arbre vient, ajustait les siennes.
Correctif : `renderAPS` ajuste toutes ses cases `.apf-in` avant de tracer.

Un bug trouvé devient un contrôle, et une règle valable partout va partout :
« une case qui s'ajuste à sa saisie est ajustée dès l'affichage » (banc
navigateur, section 9) relève, sur chaque exercice et dans les deux modes,
toute case vide visible dont l'`oninput` appelle `sa2Ajuster` et qui n'a
aucune largeur posée. Éprouvé par sabotage : sur l'ancien rendu, il rougit sur
le 6.2.1 seul, onze cases, entraînement et soutien.

### Deux exercices par séance, un par méthode — et sept situations de plus (v468)

Turquet (octobre 2026) : « pourquoi je ne vois plus la récurrence en 6.2.1 ? »,
puis « j'ai testé l'exercice 6 fois et il a mis la suite auxiliaire à chaque
fois ». La séance ne comptait qu'UN exercice (`dmNbQuestions(1)`), et la
méthode de la question 4 se tirait à pile ou face (`m0=rand(0,1)`) : le tirage
était juste — mesuré dans Chromium, 105 suites auxiliaires pour 95 récurrences
sur 200 séances —, mais rien ne garantissait que la récurrence sorte, et six
essais ne l'ont pas vue. **Une méthode qu'on doit pouvoir travailler ne se
confie pas au hasard d'un seul tirage.** Demande suivante : « faire en sorte
qu'il y ait deux exercices à faire avec les deux méthodes ».
La séance en compte donc DEUX (`dmNbQuestions(2)`), sur deux situations
différentes, l'un par récurrence, l'autre par la suite auxiliaire. La méthode
du PREMIER alterne d'une séance à l'autre, retenue par le navigateur
(`localStorage`, clé `APS_METH_CLE`) — la récurrence d'abord ; sans stockage
(navigation privée), le premier se tire à pile ou face, et la séance garde ses
deux méthodes. Un devoir réglé à N questions alterne toujours d'un exercice au
suivant.
**Et sept situations de plus** (« varie un peu plus les énoncés, en lien avec
l'écologie, le sport ou les jeux vidéo ») : la cigogne au nid, les courses au
marché des producteurs locaux, le covoiturage (écologie) ; le match de
handball, la sortie longue du semi-marathon (sport) ; le podium au karting en
ligne, le mode coopératif d'un jeu de stratégie, numéroté à partir de la
saison 0 (jeux vidéo). Douze en tout. Chacune a été tirée trente fois dans
Chromium, énoncé, questions et cartes d'interprétation rendus : aucun `{v}`,
aucun `undefined`, aucune élision manquée (« que il »).
Le banc principal (`tests/verifier.js`) tient la séance : vingt séances, deux
exercices chacune, deux situations, les deux méthodes. L'alternance d'une
séance à l'autre se déclare « non applicable » dans jsdom, qui n'a pas de
`localStorage` à cette origine ; elle a été éprouvée dans Chromium : rec, aux,
rec, aux…

## 6.3.1 — Variable aléatoire : loi, espérance, variance, écart type ({variable-aleatoire}, kind `vae`)

Demande de Turquet (novembre 2026) : « dans le thème probabilité créer un
sous-thème variable aléatoire et faire un exercice comme le pdf » — la fiche
« espérance » (3 boules jaunes, 2 vertes, deux tirages avec remise, mise de
1 €, une jaune fait perdre 1 €, une verte en fait gagner 2). Trois consignes :
plusieurs énoncés ; l'arbre donné avec ses événements, l'élève n'écrit que les
probabilités des branches et des quatre chemins ; les fractions acceptées dans
la loi et dans les calculs ; les interprétations CHOISIES parmi des phrases.

**Le tirage.** Quatre situations (boîte de boules, roue de loterie, sac de
jetons, paquet de cartes), N objets avec N ∈ {4, 5, 10} — les probabilités
sont alors des décimaux exacts, sur N² —, n₁ de la première couleur, une mise
m ∈ {1, 2, 3}, deux gains g₁ < g₂ (g₁ de −3 à 1, g₂ jusqu'à 5). Les trois
valeurs de X sont 2g₁ − m < g₁ + g₂ − m < 2g₂ − m, toujours distinctes ; |E(X)|
reste sous 4. Deux exercices par séance, par `distinctes()` (l'ordre des
phrases, `q.ordre`, n'en fait pas un autre : la clé `ordre` est hors identité).

**L'écran, dans l'ordre de la fiche.** a) l'arbre — la grille du 6.1.2
(classes `apf-…`) sans accolade : Ω, la première couleur, la seconde, une case
sur chaque branche, « P(JJ) = □ » au bout de chaque chemin ; ses traits par
`vaeTraits()` (et `apfTraits('vae')` y renvoie, pour la photo de l'énoncé d'un
devoir). Les cases du second niveau prennent la moitié de la hauteur de leur
nœud, posées au-dessus de la branche haute et au-dessous de la branche basse :
à une seule rangée, comme au 6.1.2, les deux cases du milieu se collaient
entre les deux nœuds et la dernière tombait sous l'arbre (vu à la première
capture). b) le gain de chaque issue, puis la loi : valeurs **dans l'ordre
croissant**, probabilités, total. c) E(X) = □ × □ + □ × □ + □ × □, puis E(X) = □.
d) V(X) terme par terme — p, x, E(X) dans chaque parenthèse —, V(X) ≈ □ et
σ(X) ≈ □. Trois termes toujours, même quand une valeur vaut 0 (la fiche
omettait le terme nul).

**Le juge.** `vaeLire` lit un entier, un décimal ou une fraction, signés, entre
parenthèses ou non (« −3 », « (−3) », « 9/25 », « -0,6 »). Une valeur exacte se
compare à 10⁻⁹ ; V(X) et σ(X) acceptent l'exacte ou tout nombre à 0,005 près
(l'arrondi au centième). La correction écrit les probabilités en fraction sur
N (branches) ou N² (chemins, loi, calculs) — le dénominateur commun qui sert
au calcul de E(X) — et E(X) en décimal exact.

**Les phrases.** Quatre cartes par interprétation ; la bonne est la 0, l'ordre
est tiré avec la question. Pour E(X) : le gain (ou la perte) moyen sur un grand
nombre de parties et le jeu favorable/défavorable ; les pièges : « exactement
… à chaque partie », le signe inversé, « équitable » (et, si E(X) = 0, la bonne
devient « équitable »). Pour σ(X) : l'écart moyen à l'espérance ; les pièges :
« au plus », « exactement à chaque partie », « en moyenne le joueur gagne ».
Le choix se range dans une case CACHÉE (`vae-iE`, `vae-iS`) : captureBoxes
l'emporte à la pause et `vaeRestaurer()` remet la carte choisie à la reprise ;
#confirmer-vides ignore les cases cachées. La carte compte dans la note par
son conteneur (`.pts-case` + `ok`/`bad`/`sol`) ; vide, il ne prend aucune
couleur, et la correction en entraînement le peint `sol` avec la bonne carte
en vert. Les encres suivent la règle : `.vae-opt.ok` bleu, `.bad` rouge,
`.sol` vert.

**Puis les cases sur les branches, et la variance sur une ligne** (demande de
Turquet, novembre 2026 : « placer les cases de l'arbre qui représente une
branche sur le centre de la branche et dans la direction de chaque branche ;
mettre le calcul de la variance sur une même ligne au maximum »). L'arbre a
quitté la grille du 6.1.2 pour celle du 6.1.5 (`aptGrilleHTML('vae', …)`,
`aptTraits`, `aptEtiquettes`) : chaque case est posée au milieu de son trait,
penchée comme lui, au-dessus d'une branche qui monte, au-dessous d'une
branche qui descend ; la grille élargit ses colonnes de branches jusqu'à ce
que la case tienne sur son trait. Au bout de chaque chemin, la lettre de la
seconde couleur puis « P(JJ) = □ ». `apfTraits('vae')` (photo de l'énoncé
d'un devoir) renvoie à `aptTraits('vae')`. V(X) s'écrit en UNE rangée
(`.vae-ligne-v`) : intervalle de 4 px et police à 1,15 rem pour la rangée
entière — texte et cases du même facteur, la case garde la taille des nombres
qui l'entourent. Mesuré sur le pire tirage (10 objets, probabilités sur 100,
E(X) = −2,8, toutes les cases remplies) : 944 px pour 986 disponibles à
1280 px de large ; plus étroit, la rangée défile, elle ne se replie pas.

**Puis l'ordre libre, les fractions empilées, les parenthèses et le radical (v501).**
Turquet a demandé cinq choses après avoir regardé une copie :
- **les produits de E(X) dans un sens ou dans l'autre, et les termes de E(X) et de V(X) dans n'importe quel ordre**, parce qu'une copie « −7 × 4/25 » était rougie case par case ;
- **les cases en écriture fractionnaire** ;
- **la case de E(X) entre parenthèses dans V(X) quand E(X) est négative** ;
- **des parenthèses plus visibles** ;
- **un radical d'un seul tenant**.

Ce qui a été fait, point par point :
- **L'ordre libre.** `vaeCasesJugees(q)` essaie les 6 ordres des termes, et pour E(X) les 8 sens des facteurs. Il garde l'affectation qui rend juste le plus de cases ; à égalité, l'ordre de la loi l'emporte. Chaque case est ensuite jugée, et corrigée, avec la valeur que cette affectation lui donne : la correction écrite suit l'ordre choisi par l'élève.
- **Les fractions.** Les probabilités de la loi et toutes les cases de E(X), V(X) et σ(X) sont des champs MathLive (`vaeMf`). Ils sont lus par `vaeVal` → `dexpCellValue`. `vaeLire` retire les parenthèses que `toPlain` pose autour d'un nombre (« (4)/(25) », « -(1)/(5) », « (-1)/(5) »). Les cases de l'arbre, des gains et des valeurs restent en texte : 4/25 y est accepté, mais pas empilé.
- **Les cases figées.** MathLive pâlit un champ désactivé ; `math-field.vae-mf[disabled]` lui rend son opacité.
- **Les parenthèses.** Celles du carré sont grandes et grasses (`.vae-par`), dans la formule comme dans le calcul. Quand E(X) < 0, la case de E(X) se met entre parenthèses.
- **Le radical.** Un √ dessiné en SVG, étiré sur la hauteur, dont le trait rejoint la barre posée sur V(X). Le glyphe √ suivi d'une bordure laissait un jour entre les deux.

Mesure : dans le pire tirage, la ligne de V(X) fait 945 px sur 986 à 1280 px de large. Exécuté : une copie aux termes permutés et aux facteurs inversés, sans autre erreur, est notée juste partout, sauf la case laissée vide exprès.

## 6.3.2 — Probabilités et variable aléatoire, un exercice de bac ({probabilites-variable-aleatoire-bac}, kind `apv`)

Demande de Turquet (novembre 2026), avec un bac blanc (exercice 4 : deux usines A et B, P_A(D) = 0,04, P(D) = 5,8 %, p = P_B(D) à retrouver ; P(A ∩ D), P_B(D) = 0,10 par les probabilités totales, P(A ∪ D), P_D(B) à 10⁻³ ; puis le bénéfice X sur un composant, sa loi, E(X), V(X), un lot de 15 000) : « faire un exercice comme l'exercice 4, données et thème différents ; l'arbre présenté comme dans les exercices du site ; chaque question comme l'exercice du site qui traite la même question, la version à cases plutôt que rédigée ; pour l'union, rappeler P(A ∪ B) = P(A) + P(B) − P(A ∩ B) avec les lettres des événements ; on peut prendre Ā comme second événement ».

**Le moteur du 6.1.5, un type 8 qui n'est pas au choix.** `APT_TYPES[8]` porte `horsChoix` : les cartes du 6.1.5 ne le montrent pas, `aptChoisirType(8)` le refuse. L'exercice a son identifiant et son kind (`apv`), son démarreur (`startAPV`, qui tire tout de suite), son rappel (`RAP_APV`) et ses questions proposées ; il partage l'écran `scr-apt` et `renderAPT`/`checkAPT` (DISPATCH `apv:['apt',renderAPT]`, comme `esg` sur l'écran du 7.1.12). `renderAPT` renvoie au bon démarreur une séance qui n'est pas la sienne.

**Partie A, question par question** : l'arbre (choix de l'événement, Ā en second — `L:{A:'L',B:'-L',…}`), x écrit sur la branche Ā → E comme au type 3, l'élève y met 1 − x ; P(A ∩ E) par la ligne à écriture choisie ; « montrer que x = … » par la démonstration en x et la résolution à quatre lignes du 6.1.3 ; la RÉUNION : une écriture `['u', a, b]` (`aptPu`, sa formule P(A) + P(E) − P(A ∩ E) derrière la case étroite, ses pièges : l'intersection, la conditionnelle, P(E)), précédée du rappel écrit avec les lettres de la situation ; puis P_E(Ā) à 10⁻³.

**Partie B, en cases** : les deux valeurs de X (une ligne de calcul `calc` chacune, le nombre seul accepté), la loi dans le tableau du 6.3.1 (valeurs dans l'ordre croissant), E(X) = □ × □ + □ × □ puis E(X) = □, l'interprétation sur des cartes (la moyenne sur un grand nombre, contre « exactement », « la moitié », « perd »), V(X) terme par terme puis sa valeur (exacte, ou à 10⁻² près si elle a plus de deux décimales), enfin « N × E(X) = [calcul] ». L'ordre libre du 6.3.1 est repris pour deux termes (`aptVaAff` : 2 ordres × 4 sens des produits pour E, 2 ordres pour V).

**Trois situations** : colis et transporteurs (retard, remboursement — X peut être négatif), smartphones reconditionnés (panne sous garantie), locations de vacances (réclamation, geste commercial). P(A) de 55 à 80 %, P_A(E) < x, P(E) à une décimale en % comme le sujet ; E(X) > 0 toujours.

Essayé dans Chromium à 1280 et 390 px : une copie faite des corrections est parfaite (35 cases sur 35), une copie vide reçoit ses 35 corrections en vert, aucun défilement horizontal, aucune erreur de page. Terminale v516 (la v515 avait été prise par le 7.1.15 pendant les contrôles).

## 6.4.1 — Loi binomiale, la fiche (`loi-binomiale`, kind `lbi`, décembre 2026)

Demande de Turquet : « en terminale créer un thème loi binomiale dans probabilité et y créer un exercice comme le pdf ; un bouton aide pour la TI à côté de l'énoncé qui affichera l'une des 3 fenêtres à la fin du pdf ; un bouton rappel à côté de l'énoncé quand il y a une ligne rappel dans le pdf ; laisser l'élève compléter les champs sans faire de proposition ; préciser de mettre au moins une étape de calcul pour l'espérance et pour la variance ; pour l'interprétation de l'espérance, préciser s'il manque une précision (moyenne, espérer, pour … personnes) ; préciser quand la précision d'un résultat n'est pas respectée ; des énoncés variés ». Le sous-thème 6.4 « Loi binomiale » est né avec lui.

**La fiche, dans son ordre.** Partie A : a) les trois phrases à trous (« On répète □ fois la □ expérience de façon □ », « X compte □ donc p = □ », « loi □ de paramètres n = □ et p = □ ») — les mots s'ÉCRIVENT, aucun menu : même/identique, indépendante, binomiale, « le nombre de … » (le mot de la situation ET « nombre » ; sans « nombre », la remarque le dit) ; b) P(X = k) = (n k) × p^k × (1 − p)^(n−k) case par case, coefficient binomial en deux cases empilées entre grandes parenthèses (`.lbi-par-binom`), puis ≈ au millième ; c) P(X □ □) ≈ au millième, au plus k ; d) de même, au moins k ; e) E = [calcul], puis l'interprétation en phrase ; f) V = [calcul]. Partie B (la « Partie C » du papier), n inconnu : P(X □ □) = (1 − p)ⁿ et 1 − (1 − p)ⁿ (juge : l'expression évaluée en n = 1, 2, 3, 7, 12) ; le seuil à la calculatrice (1 − □ˣ = □, x ≈ □ au centième, l'entier) puis par l'inéquation, ligne par ligne jusqu'à n ≥ ln(□)/ln(□) « car ln(□) < 0 ». Le papier écrit 99 % puis 0,999 : le seuil tiré (90, 95, 99 ou 99,9 %) est le même partout.

**Les aides à côté des énoncés.** « 📘 Rappel » là où la fiche a une ligne Rappel (b, e, f, B a, B b) ; « 🧮 Aide TI » aux b, c, d : la fenêtre de la fiche qui sert (binomFdp, binomFRép, 1 − binomFRép(n, p, k − 1)), avec 2nde var (distrib). Un clic ouvre la boîte sous l'énoncé, un second la referme (`lbiBascule`, `aria-expanded`).

**Les remarques sous la case, quand l'élève la valide** (événement `change` : Entrée ou case quittée), et de nouveau à la vérification ; muettes en évaluation : E ou V sans étape (« 37,5 » seul) → « Écris au moins une étape de calcul » ; un calcul sans résultat final → « Termine ton calcul par son résultat » ; chaque membre de la chaîne doit valoir la réponse (règle des calculs dans une case). L'interprétation (`lbiJugeInterp`) cherche quatre choses, sans accent : l'idée de moyenne (moyen, espér, attend), n, la valeur de E, le mot de la situation ; ce qui manque est listé. Un arrondi (`lbiJugeArr`) : trop de chiffres, pas assez, ou arrondi faux (la valeur à moins d'une unité du dernier rang gardé) — chacun nommé ; une valeur exacte plus courte que l'arrondi (0,1 pour 0,100) est juste.

**Juges.** Toute case à nombre accepte une fraction, un pourcentage, un calcul suivi de son résultat (« 1 − 0,99 = 0,01 ») : `lbiEval`, un petit analyseur (+ − × / ^, parenthèses, multiplication sous-entendue). Un signe et sa borne se jugent ensemble : X < 13 vaut X ≤ 12, X > 0 vaut X ≥ 1 (`LBI_EVTS`, égalité des événements sur 0…N).

**Six situations** (virus, ampoules, graines stériles, enfants allergiques, tickets gagnants, spams), n de 50 à 200, p de 4 à 30 %, E entre 4 et 45, trois k autour de E ; aucun arrondi demandé ne tombe à 0,02 près d'un « 5 » (`lbiSur`), la valeur de n de la partie B jamais à 0,03 d'un entier. Deux exercices par séance (`dmNbQuestions(2)`), deux situations différentes. Repli : les nombres de la fiche (100, 10 %, 12, 99 %).

Essayé dans Chromium (graines, n = 150, p = 0,25) : remarques de précision trop/pas assez, d'étape manquante et de phrase incomplète affichées sous leurs cases ; X > 37 accepté pour « au moins 38 » ; 0,75ⁿ et 1 − 0,75ⁿ justes ; à la vérification, corrections vertes à côté des fausses, « 19 cases justes sur 50 ». Terminale v560.

### 6.4.1 — les signes proposés, les fautes tolérées, les cases à la largeur de la réponse (v561, décembre 2026)

Trois demandes de Turquet, le lendemain de la mise en ligne :

- **Les signes ≤, = et ≥ sont proposés** dans les cases du signe d'un événement
  (`lbi-c1`, `lbi-d1`, `lbi-ga1`, `lbi-gb1`) : une palette `#lbiRelPal` flotte
  sous la case tant qu'elle a le focus, un clic écrit le signe (`\le`, `=`, `\ge`),
  déclenche `input` et `change` (soutien, remarques) et passe à la borne. Elle est
  en position fixe : la ligne, qui ne se replie pas (`.lbi-defile`, défilement
  horizontal), la coupait à sa première version. Taper `<`, `>` au clavier reste
  possible. Fermée sur une case corrigée (`ok`, `sol`, lecture seule).
- **Fautes d'orthographe et de frappe** : `lbiProche` reconnaît un mot à une
  distance d'édition de **quatre** au plus (« 4 caractères de tolérance
  partout », seconde demande de Turquet, qui a écarté une première borne à un
  caractère par tranche de trois lettres), bornée à la longueur du mot moins un
  — « même » : trois, donc « une » ou « mm » passent, c'est accepté. Les
  RADICAUX cherchés dans une phrase (« X compte … » : `stem`, « nombre » ;
  l'interprétation : moyen, esper, attend) gardent la moitié de leur longueur :
  à quatre, « le nombre de chats » comptait des spams et « personnes » disait
  « espérer » ; et le morceau de mot comparé fait au moins la longueur du radical
  moins un (« per » était à deux de « esper »). Majuscules et accents ne
  comptaient déjà pas (`lbiSansAccent`). Essayés : « indépandante »,
  « independente », « Meme », « binomialle », « normale » (accepté à quatre),
  « le nonbre d'enfant alérgique », « le nombre de spma », « on peut esprer »,
  « en moyene » justes ; « aléatoire », « bernoulli », « le nombre de chats »,
  « le nombre de courriels », « il y aura 12 personnes » refusés.
- **Les cases de mots ont au repos la largeur de la réponse attendue**
  (`min-width` en `ch` posé au rendu depuis `c.txt`), et le plafond de 220 px de
  `.sa2-in` est levé dans les lignes du 6.4.1 : « X compte … » grandit avec toute
  la phrase écrite.

## 6.4.2 — Loi binomiale, la fiche rédigée (`loi-binomiale-redaction`, kind `lbr`, v565, décembre 2026)

Demande de Turquet : « le même exercice mais avec des champs où l'on doit
rédiger ». Mêmes énoncés et mêmes valeurs que le 6.4.1 (`lbiTirer`, `lbiValeurs`
étendu par `lbrValeurs`), mais chaque question est une **feuille** (`mlFeuille`,
mode rédaction, Entrée ajoute une ligne) : une seule case comptée par question
(`.dexp2-sheet.pts-case`, neuf par exercice), bleue, rouge, ou la correction
verte écrite en dessous.

- **Lecture** : `lbrPlain` traduit le LaTeX de MathLive lui-même (`\binom` et
  `pmatrix` → C(n;k), `\frac`, `\le`, `\approx`, `\text`, virgule décimale) —
  `toPlain` perdait le coefficient binomial, le ≈, et avalait un « ≥ » dans un
  exposant. `lbrEval` calcule (ln, exp, C(;), multiplication implicite, n, x).
- **Juges par idées**, jamais par recopie : a) répète + n, même, indépendant ou
  avec remise, ce que X compte, binomiale, p ; b/c/d) l'événement équivalent
  (P(X ≥ 5) = 1 − P(X ≤ 4) accepté), chaque étape à 2·10⁻³, la valeur finale au
  millième (`lbiJugeArr`) ; **la formule P(X = k) = C·pᵏ·qⁿ⁻ᵏ n'est pas
  exigée** ; e/f) une étape de calcul au moins, l'interprétation sur ses
  précisions (`lbiJugeInterp`) ; B a/b) une expression en n vérifiée à n = 1, 2,
  3, 7, 12 ; B c) **méthode au choix** (« À la calculatrice » / « En résolvant
  une inéquation ») : chaque ligne est jugée par son ensemble de vérité sur
  n = 1…400, comparé à celui de 1 − rⁿ ≥ s ; le sens retourné par ln(r) < 0 est
  nommé ; la conclusion « au moins N » est exigée. **Sauter des étapes ne
  pénalise pas** : seule la justesse des lignes écrites et la conclusion
  comptent.
- **Indices** : à la sortie d'une feuille (`focusout`, hors évaluation), la
  remarque nomme le mot ou l'étape qui manque — les mêmes que le 6.4.1
  (`lbiJuge…`). Le bouton 💡 **Indice** (méthode inéquation seulement) dit
  l'étape suivante à écrire, ou « corrige d'abord la ligne en rouge ».
- **Signes** : au-dessus de chaque feuille ≤, ≥, ≈ et (ⁿₖ) (`\binom{#0}{#?}`,
  la combinaison en colonne) ; les mêmes au clavier virtuel (`KB_BINOM` et
  `kbVarsFor('loi-binomiale-redaction')`).
- `mlFeuille` accepte `focusInitial:false` : sans quoi les neuf feuilles se
  volaient le curseur et la page descendait à la dernière.
  La retouche est portée telle quelle en Première (v516) et en Seconde (v786) :
  le banc principal y compare `mlFeuille` à celle de la Terminale au caractère
  près, et l'action l'a vue diverger à la première poussée.
- Reprise : les lignes vivent dans `test.lbrLignes`, la méthode dans
  `test.lbrMeth` (le brouillon range tout `test`).

Essayé dans Chromium : numéro 6.4.2, pas de saut au chargement, remarques à la
sortie des feuilles, ≈ et (ⁿₖ) écrits par leurs boutons (`\binom{100}{12}` lu
C(100;12)), indice de l'étape 1, vérification d'une copie partielle : 2 justes
sur 9, corrections vertes sous chaque feuille. Juges éprouvés en Node sur copies
complètes, partielles, à l'événement faux, au sens retourné, sans conclusion,
à la conclusion fausse.

### La synthèse de la loi binomiale — un bouton dans chaque exercice de la partie (décembre 2026)

Demande de Turquet, avec sa « Fiche de synthèse sur la loi binomiale ou sur
l'expérience de Bernoulli » : en faire une page en couleurs, ouverte par un
bouton « Synthèse » dans tous les exercices de la partie « Loi binomiale ».

- Bouton **« 📋 Synthèse »** dans l'en-tête du 6.4.1 et du 6.4.2 (`.lbs-btn`,
  `lbsOuvrir()`). Il ouvre une **boîte de dialogue** (`<dialog id="lbsFiche">`,
  `showModal`) créée au premier clic et rattachée au `body`, donc hors des
  écrans d'exercice et des bancs qui les parcourent. Elle se ferme par ✕, Échap ou
  un clic à côté ; le focus revient au bouton. Un exercice ajouté à la partie
  reçoit le bouton en copiant la ligne de l'en-tête.
- Cinq blocs de couleur, dans l'ordre de la fiche : 1 justifier (bleu, les mots
  clés en couleur, un exemple fixe — le dé — pour ne pas souffler la question
  a) ; 2 P(X = k) avec la combinaison en colonne et ce que dit chaque facteur,
  binomFdp (violet) ; 3 exactement / au plus / au moins → l'événement et la
  touche TI, l'avertissement « au moins k = 1 − P(X ≤ k − 1) » (vert) ;
  4 E et V, l'interprétation (orange) ; 5 aucun et au moins un, la raison
  grisée comme sur la fiche, puis la résolution de 1 − (1 − p)ⁿ ≥ 0,99 (rouge)
  — ce dernier ajout sert la question B c).
- Les parenthèses de la combinaison sont des `.par-case` (règle des parenthèses
  autour d'un empilement) ; `.par-case.lbs-par` pour passer devant la taille de
  `.par-case`, définie plus bas dans la feuille. Une première version posait
  chaque formule en `flex` : les exposants (`<sup>`), devenus éléments flex,
  descendaient sur la ligne.

### « Aide synthèse » à la place de « Rappel » (v568, décembre 2026)

Demande de Turquet : « à la place de rappel mettre aide synthèse comme bouton qui
affiche toute la synthèse ». Dans le 6.4.1 et le 6.4.2, le bouton « 📘 Rappel »
des questions b, e, f, B a et B b devient « 📋 Aide synthèse » (`.lbi-btn-syn`,
violet comme le bouton de l'en-tête) : il ouvre la fiche de synthèse entière
(`lbsOuvrir()`), en haut. `lbiQ` ne pose plus la boîte repliée du rappel ; les
textes `LBI_RAP` restent dans le fichier (le rappel de la fenêtre Soutien vient
de `RAP_LBI`, qui ne change pas). « 🧮 Aide TI » ne bouge pas. Les phrases de
l'énoncé qui nommaient le bouton 📘 nomment le nouveau.

### La fenêtre de synthèse se déplace (v568, décembre 2026)

Demande de Turquet, le même jour : « il faut pouvoir déplacer la fenêtre
synthèse ». La boîte s'ouvre désormais **sans voile** (`show()`, plus
`showModal()`) : l'élève la pose à côté de l'exercice et continue d'écrire dans
ses feuilles. Elle se **saisit par sa barre de titre** (⠿, collée en haut quand
la fiche défile), à la souris, au doigt ou au stylet (événements `pointer`,
`touch-action:none` sur la barre), garde sa place d'une ouverture à l'autre, et
sa barre ne sort jamais de l'écran (`lbsBorner`, aussi au redimensionnement).
Échap la ferme quand elle a le focus ; le clic à côté ne la ferme plus (il sert
à écrire dans l'exercice). Essayé dans Chromium : glissée de 300 px, tirée hors
de l'écran puis bornée, déplacée au doigt, écrite dans la feuille a) pendant
qu'elle est ouverte, refermée par Échap, rouverte à sa place.

### La synthèse se télécharge en PDF (v604, décembre 2026)

Demande de Turquet : « quand il y a un bouton synthèse en Terminale, quand on
affiche la fenêtre, y mettre un bouton pour la télécharger en PDF pour les
élèves qui le souhaitent ». Les deux fenêtres de synthèse de la Terminale — la
loi binomiale (`lbsOuvrir`) et le logarithme népérien (`ouvrirSynLn`, voir
`27-terminale-logarithme.md`) — portent « ⬇️ Télécharger en PDF » à côté de leur
bouton de fermeture : une seule fonction, `synPdfTelecharger(bouton, 'binom' |
'ln')`, table `SYN_PDF` (nom du fichier, HTML de la fiche).

- **Un vrai fichier, pas la boîte d'impression.** html2pdf.js (html2canvas +
  jsPDF), chargé au PREMIER clic seulement (~1 Mo), à une version exacte
  (`@0.14.0`, règle du CDN). « Imprimer → Enregistrer en PDF » est un chemin
  que l'élève sur tablette ne trouve pas.
- **La fiche est reconstruite à part**, pas photographiée dans sa fenêtre : la
  boîte de la loi binomiale défile (`max-height:90vh`) et aurait été coupée.
  `synLnHTML()`/`lbsHTML()` dans un `div.syn-pdf-doc`, sans boutons ni la
  phrase « Saisis la barre du titre… » (`.syn-pdf-sans`), à la largeur de la
  page A4 que html2pdf lui donne — une largeur fixe de 780 px débordait à
  droite de la page, vu au premier essai. `windowWidth:1024` : un téléphone
  obtient la même mise en page que l'ordinateur. Un bloc coloré ne se coupe
  pas entre deux pages (`pagebreak.avoid`).
- **Sans réseau**, le bouton écrit « ⚠️ PDF impossible (connexion ?) » trois
  secondes et revient ; rien d'autre ne bouge.

Essayé dans Chromium : les deux fenêtres ouvertes, le bouton cliqué, le
téléchargement reçu (`synthese-loi-binomiale.pdf`,
`synthese-logarithme-neperien.pdf`), deux pages A4 chacune, regardées : tous
les blocs en couleurs, rien de coupé. Ce qu'aucun banc ne voit : le
téléchargement sur une vraie tablette (iPad, Android), qui passe par le
gestionnaire de fichiers de l'appareil.

### 6.4.2 : plus d'« Aide TI », un bouton « 💡 Indice » et une photo à chaque question (v572, décembre 2026)

Demande de Turquet : « dans l'exercice de terminale 6.4.2, supprimer le bouton
aide TI, et placer un bouton indice sur le modèle des exercices sur le
logarithme népérien. Ajouter aussi pour chaque question la possibilité de
déposer une photo sur le même mode qu'actuellement avec les logarithmes
népériens. »

- **Plus d'« 🧮 Aide TI »** au 6.4.2 (b, c, d) : `lbrTextes(q)` porte les neuf
  questions (lettre, texte, aides) sans elle ; le 6.4.1 garde les siennes
  (`lbiQ` et `LBI_TI` inchangés). La touche de la calculatrice passe dans
  l'indice, au moment où il faut calculer.
- **Un « 💡 Indice » sous chaque feuille** (`lbrIndZone`, la zone `.ise-zone`
  du thème 9 ; `lbrIndiceQ`). Feuille vide : la première étape (« exactement
  k » s'écrit P(X = k), E = n × p…). Feuille écrite : la PREMIÈRE remarque du
  juge local de la question (`lbrPoints`, `lbrPremierPoint` — l'événement,
  l'étape fausse, l'arrondi, le mot qui manque), et le nombre de points qui
  restent ; « donne la valeur » devient l'étape suivante avec la touche TI
  (binomFdp, binomFRép, 1 − binomFRép, `2nde var`) ou la formule ; une valeur
  fausse sans remarque du juge le dit et redonne la méthode. Tout juste : « Ta
  réponse est complète ». Au c) de la partie B : la méthode d'abord ; par
  l'inéquation, la ligne fausse est entourée d'orange (`.ise-vise`) et
  nommée, sinon l'étape suivante de `lbrIndiceTexte` (l'ancien bouton de la
  barre des symboles et `#lbrIndice` disparaissent) ; à la calculatrice,
  l'inéquation puis la table. L'indice s'efface à la frappe
  (`lbrIseEffacer`), se cache à la vérification (`lbrIseFermer`), n'existe
  pas en évaluation et ne compte pas dans la note.
- **Une photo par question** : le bloc du thème 9 (`lnPhotoHTML(cle)`, un
  `data-cle`) sous chaque feuille. `lnPhotoRef(cle)` envoie l'énoncé de
  l'exercice et de la question, et pour référence la correction de la
  question (`lbrCorrection`, la combinaison écrite C(n ; k) par
  `lnPhotoTexte`) suivie des règles du juge (`LBR_PHOTO_REGLES` : formule non
  exigée, millième, une étape, méthode au choix, étapes sautées permises, ne
  juger que cette question). La transcription (`lnPhotoConsigneLignes('lbr')`
  : une ligne par ligne écrite, mots en `\text{…}`, `\binom`, `\approx`) se
  pose dans la feuille de CETTE question (`lnPhotoFeuille(cle)`), jamais sur
  une feuille déjà écrite sans un clic. La fonction Edge n'est pas touchée :
  `PHOTO_SYS` est générique.

Exécuté dans Chromium (1 280 et 390 px) : aucun « Aide TI », neuf indices et
neuf photos ; les indices de chaque question vide, de b) à l'événement seul,
à une valeur fausse, juste, de e) sans phrase, du c) sans méthode, par
l'inéquation à la ligne 2 de mauvais sens (entourée), puis l'étape 2 ;
l'effacement à la frappe, les zones cachées après « Vérifier ». Photo (modèle
simulé) : action `photo`, `image/jpeg`, la question b) seule dans l'énoncé,
C(120 ; 5) dans la référence, vignette, deux lignes recopiées dans la feuille
b et dans le brouillon. La photo du 9.3.1 rend toujours sa chaîne. **Ce
qu'aucun banc ne voit** : la lecture réelle d'une photo de loi binomiale par
le modèle.

**Le 6.4.1 justifie la composition par ln (décembre 2026).** Demande de
Turquet : dans la 2ᵉ méthode de la dernière question, la ligne où l'on compose
par ln dit pourquoi l'ordre est gardé — « ⟺ ln(□ⁿ) ≤ ln(□) car ln *x* est […]
sur ]0 ; +∞[ ». La case est une liste (`lbi-n16`, `lbiSel`, `LBI_SENS_LN`) :
strictement croissante (la seule juste), strictement décroissante, positive,
négative. Son juge est le type `choix` de `lbiSpecs`/`lbiJuger` ; vide, elle ne
se colore pas ; fausse, elle rougit et la correction verte s'écrit à côté
(`lbiCorr`, comme une case) ; la pause la range avec les autres (`captureBoxes`
lit les `select[id]`). Vu dans Chromium avant et après vérification. Le 6.4.2
(rédigé) n'est pas touché.

### 6.4.2 : la faute en rouge, ce qui en découle en orange ; les indices sans le résultat (v603, décembre 2026)

Demande de Turquet : « pour le 6.4.2 fais de même pour les cases rédigées,
rouge et orange comme le 9.1.7, et l'indice qui ne donne pas le résultat
comme le 9.1.7 ».

**La couleur** (`lbrFautes`, `lbrMarquerFautes`, `lbrPlage`, `lbrDecolorer`).
Chaque ligne d'une feuille de calcul — b) à f), a) et b) de la partie B — se
coupe en membres par la lecture du juge (`lbrProps`, `lbrChaine`). Un membre
calculable qui ne vaut pas la réponse (à 2·10⁻³ près pour une étape, l'arrondi
au millième pour la valeur finale ; `lbiEgal` pour E et V ; l'égalité sur cinq
valeurs de n pour une expression en n) est une faute, ROUGE ; un membre qui
vaut la faute d'avant en DÉCOULE, ORANGE. Un événement faux — P(X ≤ k) pour
« exactement », un mauvais contraire dans 1 − P(…) — est une faute, et sa
probabilité devient « la faute d'avant » : « 1 − P(X ≤ 8) ≈ 0,548 » rougit
P(X ≤ 8) et met 0,548 en orange. Au c) de la partie B, une ligne fausse dont
l'ensemble de solutions (les entiers 1 à 400, déjà calculé par `lbrJugeGC`,
rangé dans `R.ens`) est celui d'une ligne fausse d'avant en découle : un sens
oublié à la ligne 2 rougit la ligne 2, la ligne ln qui le garde est orange — et
la remarque ne la reproche plus comme une seconde faute. La couleur se pose dans
la case MathLive (`applyStyle`) dès qu'une ligne est quittée (la ligne où l'on
écrit n'est pas touchée), puis à la vérification ; elle s'efface à la première
frappe ; jamais en évaluation. Elle ne passe jamais au juge : `lbrLignes`, le
brouillon et l'indice lisent `lnwValSans` (le LaTeX sans `\textcolor`). La
question a) se juge sur ses idées : rien n'y est coloré. Au c) de la partie B,
les lignes justes restent bleues à la vérification ; les fausses ne prennent
plus le fond rouge entier, elles portent leur couleur. Quand il y a de l'orange,
la remarque le dit (`LBR_SUITE_MOT`) : « corrige ce qui est en rouge, c'est la
seule faute ».

**Les indices** ne donnent plus une étape toute faite : le contraire de
« X ≥ k » se décrit (« les valeurs de 0 jusqu'à l'entier juste avant k »)
au lieu de s'écrire P(X ≤ k − 1), dans la remarque, l'indice de départ et
l'aide à la calculatrice (« 1 − binomFRép(n, p, …) avec la plus grande valeur
du contraire ») ; l'étape 1 de l'inéquation et le départ de la méthode à la
calculatrice disent de remplacer P(X ≥ 1) par l'expression de la question b),
sans l'écrire ; l'étape 2 ne dit plus « on obtient rⁿ ≤ … » ; au b) de la
partie B, P(X = 0) renvoie à la réponse du a) au lieu de (1 − p)ⁿ. Au e) et au
f), un calcul faux se nomme (« une étape de ton calcul ne donne pas E : revois
la formule et les valeurs de n et p ») — la remarque ne disait rien. Au d), la
remarque d'un mauvais contraire ne se double plus de celle de l'arrondi
voisin.

Exécuté dans Chromium sur une copie, en entraînement puis en évaluation : b)
un exposant faux (rouge) et sa valeur arrondie (orange) ; d) un mauvais
contraire (rouge) et sa valeur (orange) ; e) n × (1 − p) au lieu de n × p
(rouge) et son résultat (orange) ; b) de la partie B, 1 − pⁿ (rouge) ; c),
le sens oublié (rouge) et la ligne ln qui suit (orange) ; l'effacement à la
frappe, la vérification qui recolore, rien en évaluation ; une copie juste,
quatre tirages : aucune couleur. **Ce qu'aucun banc ne voit** : une rédaction
d'élève réelle, mots et calculs mêlés sur la même ligne.

### 6.4.2 : une seule feuille pour la dernière question, les deux méthodes acceptées (v612, décembre 2026)

Demande de Turquet : « il faudrait afficher un champ de saisie et accepter les
deux méthodes, avec calculatrice ou avec une inéquation ; donc il faut aussi
supprimer les deux boutons qui proposent les deux choix ». La feuille du c) de
la partie B restait cachée jusqu'au clic sur « À la calculatrice » ou « En
résolvant une inéquation » : l'élève croyait n'avoir aucune case.

- Les deux boutons (`.lbr-meth`, `lbrChoisirMeth`) disparaissent ; la feuille
  `#lbrGcZone` se montre d'emblée, sous une consigne qui nomme les deux
  méthodes.
- Le juge (`lbrJugeGC`) n'a jamais lu la méthode : il accepte la table,
  l'équation de la calculatrice et x ≈ …, comme les étapes par ln. Éprouvé
  dans Chromium sur deux copies justes, une par méthode : toutes deux
  `ok`, chaque ligne juste.
- L'indice DEVINE la méthode dans la feuille (`lbrMeth`) : un « ln » écrit,
  c'est l'inéquation (étapes de `lbrIndiceTexte`, ligne fausse entourée) ;
  écrite sans ln, la calculatrice ; vide, il propose les deux.
- Le 6.4.6, qui porte les mêmes feuilles (`lbrPartieBHTML`), suit. Le 6.4.5
  (`abr`, c2) garde ses deux boutons : il n'était pas visé.

Exécuté dans Chromium, en entraînement et en évaluation : aucun bouton de
méthode, une feuille visible de 67 px ; l'indice d'une feuille vide, d'une
ligne sans ln, d'une ligne avec ln ; aucune erreur JavaScript.

## 6.4.3 — La synthèse proba : l'arbre, puis la loi binomiale (`loi-binomiale-synthese`, kind `lbt`, v605, décembre 2026)

Demande de Turquet, avec la fiche « Synthèse proba » (le virus, la vaccination) :
« faire un exercice en terminale dans loi binomiale présenté comme le pdf ; il y
aura les boutons Synthèse et Indice comme dans le 6.4.1 ».

- **Partie A, comme la fiche** : M̄ et V̄ écrits en phrase (« ne sont pas
  malades » ; juge `lbtJugeNeg` : une négation ET le radical, ou un synonyme
  SANS négation — « sont saines » ; fautes tolérées par `lbiProche`) ; 1) le
  tableau Écriture / Traduction, les LETTRES dans des cases (`lbtL`, M ou m), la
  condition en indice (`.lbt-sub`), la barre du contraire dessinée au-dessus de
  sa case (`.lbt-barre`) ; 2) l'arbre, la grille du 6.1.2 (`apfGrilleHTML('lbtArbre')`)
  : les trois données imprimées, les trois contraires à écrire, au bout de chaque
  chemin P(… ∩ …) = □ × □ = □, l'accolade et P(V) ; 3) 4) les intersections,
  5) P(V) = □ + □ = □, 6) P_V(M) = P(M ∩ V)/P(V) = □/□ ≈ □ au millième.
  Écart à la fiche, assumé : les lettres des NŒUDS et des branches de l'arbre
  sont imprimées (le tableau les a déjà fait écrire), seuls les nombres s'y
  écrivent.
- **Deux cases qui se jugent ensemble** (`LBT_PAIRES`) : facteurs d'un produit,
  termes d'une somme, lettres d'une intersection sans barre — dans les deux
  ordres ; la même valeur écrite deux fois : la seconde est fausse.
- **Parties B et C = les parties A et B du 6.4.1**, telles quelles : mêmes
  cases, mêmes juges, mêmes aides (« Aide synthèse », « Aide TI »). Les
  fonctions du 6.4.1 prennent un préfixe (`lbiSpecs(q, pre)`, `lbiJuger(q, pre)`,
  `lbiPartieAHTML(q, pre)`, `lbiPartieBHTML(q, pre)` ; `lbiPre`, `lbiPreHTML`
  réécrivent `id=` et `aria-controls=` de `lbi-` en `lbt-`) ; le 6.4.1 appelle
  sans préfixe et ne change pas. p est P(M) de la partie A : la situation du
  6.4.1 (`ci`) est celle de l'arbre.
- **Les boutons** : « 📋 Synthèse » en tête (`lbsOuvrir`, la même fiche) ; un
  « 💡 Indice » à côté de l'énoncé de CHAQUE question (`lbtPoserIndices`, posé
  au rendu dans chaque `.lbi-q`, événements contraires compris) : il entoure
  d'orange la première case vide ou fausse de la question (`.ise-vise`) et dit
  comment la trouver — la remarque du juge s'il en a une, sinon l'indice de la
  case (`ind` des cases de la partie A, `lbtIndLbi` pour celles du 6.4.1) —,
  jamais la valeur. Effacé à la frappe, retiré à la vérification, absent en
  évaluation.
- **Quatre situations** (`LBT_CTX`) : virus et vaccin (M, V), ampoules et
  contrôle (D, R), allergie et test cutané (A, T), spams et filtre (S, F) ; deux
  par séance ; P_V(M) jamais sur un « 5 » ambigu (`lbiSur`). Repli : les nombres
  de la fiche (0,1 ; 0,8 ; 0,5 ; 100 ; 12).

Essayé dans Chromium (1280 px) : 99 cases, toutes présentes ; une copie faite
des corrections est parfaite sous le juge, facteurs et lettres inversés aussi ;
indices d'une case vide, d'une phrase fausse, d'un produit faux ; vérification
d'une copie fausse : corrections vertes à côté des cases rouges, aucune erreur
de page.

## 6.4.4 — Arbre pondéré et loi binomiale, un exercice de bac (`loi-binomiale-bac`, kind `apl`, v606, décembre 2026)

Demande de Turquet, avec un devoir maison en PDF (des transports en commun :
lignes L et R, personnes interrogées, puis une loi binomiale et un programme
Python de seuil) : « fais un exercice en Terminale comme le PDF dans loi
binomiale ; il faudra mettre les étapes de chaque question comme dans les
exercices 6.4.1 et 6.1.5 ; il y aura un bouton synthèse et indice aussi ».

**Un type du moteur du 6.1.5, caché de ses cartes.** `APT_TYPES[9]`
(`horsChoix`, comme le type 8 du 6.3.2) : la partie A est exactement le
type 5 (l'arbre, l'écriture choisie dans la case étroite, la formule, le
calcul) — même tirage (`aptT` : `case 5: case 9:`), quatre thèmes, celui du
PDF en tête ; chaque thème porte son vocabulaire binomial (`APL_BN`). Les
parties B et C (`aplPlan`) sont la fiche du 6.4.1 posée dans la page du
6.1.5, ses juges réutilisés (`lbiJugeNb`, `lbiJugeArr`, `lbiJugeMot`, …) :
B1 les phrases à trous de la loi binomiale ; B2 P(X = k) case par case, la
valeur au millième, l'interprétation sur cartes (exactement / au plus / au
moins / en moyenne) ; B3 « moins de m » = X ≤ m − 1, au millième, puis une
affirmation « au moins sc % » vraie une fois sur deux, Oui/Non ; B4 E(X) ;
C1 P(X ≥ 1) = 1 − (1 − p)ⁿ, puis le seuil 0,999 à la calculatrice et par ln
(le sens qui change, `LBI_SENS_LN`) ; C2 la table du programme (n, 1 − p**n à
10⁻⁴, la condition Vrai/Faux), ce qu'il retourne, sa signification sur cartes.
`lbiNomPrec` et le message de `lbiJugeArr` savent désormais dire « à 10⁻⁴
près ».

Tirage (`aplGenD`) : N ∈ {40, 50, 60, 80, 100} ; k proche de E avec
P(X = k) ≥ 0,03 ; m et sc tels que l'affirmation soit vraie une fois sur
deux, à 0,01 au moins du seuil ; le seuil réel ln 0,001 / ln(1 − p) loin
d'un entier ; chaque valeur de la table loin de 0,001 et lisible à 10⁻⁴.

**Le programme du PDF teste `1 - 0.17**n`, et non 1 − 0,83ⁿ** : il ne
calcule pas la probabilité de la question C1. Il est gardé tel quel — c'est
le sujet —, et la question de signification le fait voir : 1 − p**n est la
probabilité qu'au moins une personne ne soit PAS un succès ; la carte piège
est l'interprétation de C1. Le mot « malades » du PDF (reste d'un autre
sujet) est remplacé par le vocabulaire du contexte.

**Indice** : un bouton par question (`B.ind()`, `aplIndice(n)`) désigne le
premier élément faux, sinon le premier vide, dans l'ordre de l'écran (choix
de l'arbre, cartes, cases) ; il l'entoure (`.ise-vise`, ambre) et dit « À
revoir » ou « Étape suivante », sans jamais la réponse ; l'indice s'efface à
la frappe. **Synthèse** : le bouton de l'en-tête ouvre la fiche du 6.4
(`lbsOuvrir`), sur ce type seul ; « 📋 Aide synthèse » et « 🧮 Aide TI » sont
aussi à côté des calculs.

Le contexte envoyé au modèle a d'abord dépassé la borne de la fonction Edge
(20 279 caractères pour 20 000, banc principal) : la description des parties
B et C a été resserrée, et la phrase sur la branche « x » (absente de ce
type) retirée.

Exécuté dans Chromium (1 280 et 390 px) : une copie faite des corrections
vaut 77/77, « Parfait » ; une copie fausse ou vide reçoit les corrections
vertes, les justes en bleu, les remarques de précision ; les indices sur une
question vide, un mot faux, un arrondi, le premier choix de l'arbre ; aucun
défilement horizontal à 390 px. Bancs des notes, de la pause et du signe
verts sur l'exercice. **Ce qu'aucun banc ne voit** : la pertinence des
indices sur chaque thème tiré, et la réponse réelle du modèle.

## 6.4.5 — L'exercice de bac rédigé, l'arbre construit (`loi-binomiale-bac-redaction`, kind `abr`, v607, décembre 2026)

Demande de Turquet : « faire un exercice comme le 6.4.4, mais en mode
rédaction comme le 6.4.2 ; il faudra aussi proposer à l'élève de construire
son arbre — essaye de trouver une méthode pour construire cet arbre ».

**Le sujet est celui du 6.4.4** (`aptGenSession(9)`, `aplV`) : mêmes
contextes, mêmes nombres, même programme `seuil`. Seule la façon de répondre
change. Dix feuilles de rédaction (`mlFeuille`, comme au 6.4.2) : A.2, A.3,
A.4, B.1 à B.4, C.1 a) et b), C.2 ; plus l'arbre (question A.1) et la table du
programme. **Chaque élément vaut une case** (`ptsEcran()`) : l'arbre et la
table sont deux `.pts-case` qui enveloppent un dessin `.hors-note` — leurs
cases intérieures ne se comptent pas une à une, sinon l'arbre pèserait six
fois une rédaction.

**La méthode pour construire l'arbre** (bouton « 📐 Méthode », et les indices
qui la citent étape par étape) :
1. repérer les deux événements de l'énoncé et leurs contraires ;
2. de Ω, faire partir l'événement dont la probabilité est donnée SEULE (sans
   « parmi les … »), puis son contraire ;
3. au bout de chaque branche, l'autre événement et son contraire — les
   probabilités « parmi les … » s'écrivent là ;
4. un pourcentage s'écrit en décimal ; deux branches d'un même nœud ont pour
   somme 1 ;
5. une branche que l'énoncé ne donne pas reste vide (ou x, 1 − x) : une
   question la fera calculer ;
6. lire l'arbre : on multiplie le long d'un chemin.

**Le geste** : « ＋ » sous Ω, ou sous le bout d'une branche du premier
niveau, ouvre un petit menu des quatre lettres (l'événement, son contraire,
l'autre et son contraire) ; le choix fait partir la branche, et le curseur va
dans sa case de probabilité. « ✕ » retire une branche (et ce qui en part).
L'état vit dans `test.abrArbre` (`{k:[{e, v, k:[{e, v}]}]}`), du JSON : il
part avec le brouillon de pause et redessine l'arbre à la reprise
(`abrRestaurer`). Le dessin reprend la grille et les traits du 6.4.4
(`aptTraits`), sur des identifiants à lui (`abr-n-…`, `abr-l-…`).

**Le juge de l'arbre** (`abrArbreJuger`) : la structure d'abord — le premier
niveau doit être l'événement de la probabilité seule et son contraire, chacun
une fois ; sous chacun, l'autre événement et son contraire —, puis les
valeurs (calcul accepté, « 1 − 0,17 » ; à 10⁻³ près). Les branches que le
sujet ne donne pas (`aptT(q).inc`) peuvent rester vides. L'indice vise
l'élément en cause (`.ise-vise`) : le Ω, une lettre, une case.

**Les juges des feuilles** : ceux du 6.4.2 (`lbrJugeProba`, `lbrJugeGC`,
`lbrJugeN`, `lbrIndiceTexte`), rendus paramétrables sans changer le 6.4.2
(valeurs, contexte, nom de la question passés en options) ; et pour la
partie A, un juge à lui (`abrJugeA`) : l'écriture P(A ∩ E) ou P_B(E) doit
traduire la question (« et » → ∩, « parmi » → conditionnelle), au moins une
étape avec les nombres, un résultat juste ou arrondi à 10⁻³. Une ligne qui ne
fait que recopier une donnée (« P(J) = 0,11 ») ne se juge pas — sauf si elle
porte la valeur cherchée : c'est alors la bonne valeur sous une écriture
fausse, et c'est dit. B.2 exige une phrase avec « exactement » et le nombre ;
B.3, la conclusion vraie/fausse (« pas vraie » est une négation) ; C.2, le
nombre retourné, « le plus petit », le seuil 0,999 et la négation (« ne … pas »)
que le programme calcule. La barre du contraire se lit « R¯ »
(`abrPlain` : `\overline{R}`).

Exécuté dans Chromium (1 280 et 390 px) : l'arbre construit aux clics (menu,
curseur dans la case), une copie juste reconnue 12/12, « Très bien rédigé » ;
une copie fausse à 10/12, ses deux feuilles rouges avec la remarque et la
correction verte. À 390 px, la table du programme débordait de son cadre
(enfant d'une rangée flex) : `min-width:0`, elle défile maintenant dans son
cadre comme au 6.4.4. Les indices de l'arbre suivent la méthode (vide → Ω ;
un seul événement → le contraire ; la mauvaise lettre au second niveau →
« l'AUTRE événement »). Le contexte envoyé au modèle : ~2 100 caractères.

**Le contexte du 6.4.4 a dépassé la borne dans l'action** (20 085
caractères pour 20 000 — il dépend du thème tiré : 19 458 au banc local). Ce
n'était pas ce changement, mais un élève tombant sur ce thème aurait lu
« Demande de conseil invalide ». `aptConseilCtx` (le 6.1.5, le 6.3.2 et le
6.4.4) écrivait chaque case TROIS fois — son nom et son identifiant dans
« Cases », son identifiant dans « Saisies actuelles », son nom dans les
réponses attendues. Une seule liste désormais : « nom : saisie [réponse
attendue, SECRÈTE] », les identifiants internes en moins (le modèle parle à
l'élève avec les noms) ; les choix (premières branches, écritures, cartes)
restent dans « Autres réponses attendues » (`aptReponseChoix`). Mesuré dans
Chromium sur 40 tirages : le pire passe de ~20 100 à 16 878 caractères.

**Ce qu'aucun banc ne voit** : la pertinence des indices et des remarques
sur chaque thème tiré (le juge des phrases tolère les fautes à quatre
lettres près, mais une tournure inattendue peut être refusée), le geste du
menu au doigt sur une vraie tablette, et la réponse réelle du modèle.

### Puis l'arbre en PHOTO (v613, décembre 2026)

Demande de Turquet : « accepter d'avoir une photo pour la saisie de l'arbre ».
L'élève qui a dessiné son arbre sur sa feuille le photographie : le bouton
(`lnPhotoHTML('arbre','mon arbre')`, à côté de « 📐 Méthode » ; « 📱 » sur
ordinateur, par `#photo-telephone`) part dans le circuit des photos des
feuilles (`lnPhotoEnvoyer`, action `photo` de la fonction Edge). La référence
(`abrPhotoRef`) est l'arbre corrigé et ses règles ; la consigne de
transcription (`abrPhotoConsigne`) demande, après la balise `@@LIGNES@@`, UN
objet JSON `{"b":[{"e","p","k":[…]}]}` — les lettres de l'énoncé, l'apostrophe
pour le contraire —, comme le tableau des 9.1.7/9.1.8 (`lnwPhotoTableau`). La
page le lit (`abrPhotoLire` : `\overline{M}`, `M̄`, « non M » reconnus, une
lettre étrangère à l'énoncé écartée, quatre branches au plus par nœud), le
pose dans `test.abrArbre` et le redessine : l'élève le corrige avec « ＋ »,
« ✕ » et ses cases, et c'est le JUGE LOCAL (`abrArbreJuger`) qui le note à
« Vérifier » — jamais le modèle. Un arbre déjà commencé ne s'écrase que sur
le bouton « ✍️ Le remplacer par l'arbre de la photo ». Exécuté dans Chromium,
la réponse du modèle simulée : un arbre juste lu en `\overline{…}` se pose et
se juge juste ; un second envoi au premier niveau faux remplace sur clic et
rougit la branche ; une transcription illisible le dit. **Ce qu'aucun banc ne
voit** : la lecture par le modèle d'une vraie photo d'arbre.

## 6.4.6 — La synthèse proba rédigée, l'arbre construit par l'élève (`loi-binomiale-synthese-redaction`, kind `lbu`, v608, décembre 2026)

Demande de Turquet : « en terminale faire un exercice comme le 6.4.3, mais en
mode rédaction comme le 6.4.2 ; il faudra aussi proposer à l'élève de construire
son arbre ; essaye de trouver une méthode pour construire cet arbre ».

**Mis à la fin de la partie (6.4.6)**, pas à côté du 6.4.3 : l'y glisser aurait
renuméroté le 6.4.4, déjà en ligne. Écrit le même jour que le 6.4.5
(`loi-binomiale-bac-redaction`, kind `abr`), par une autre session, sur une
demande voisine : fusionné le premier, il a pris le 6.4.5 et la v607. Les deux
arbres construits diffèrent (ici une liste par nœud, là un menu) ; ils
partagent le code du 6.4.2.

**Les parties B et C sont le 6.4.2, tel quel.** Mêmes feuilles (`lbrPartieAHTML`,
`lbrPartieBHTML`), mêmes identifiants (`lbrSheet-…`), mêmes juges (`lbrJuger`),
mêmes indices, même rouge et orange. Le code du 6.4.2 ne testait que
`test.kind==='lbr'` : il teste `lbrKind()` (lbr ou lbu), lit les clés de
`lbrCles()`, juge par `lbrJugerTout()` et revérifie en soutien par `lbrCheck()`.
Les deux écrans portant les MÊMES identifiants, chaque rendu vide les
conteneurs de l'autre (`renderLBR`, `renderLBU`) : `$('lbrSheet-a')` ne trouve
jamais deux feuilles (essayé : 6.4.6, puis 6.4.2, puis reprise du 6.4.6).
`p` est P(M) de la partie A, comme au 6.4.3 (tirage `lbtGenSession`).

**La partie A, rédigée** — une feuille par question, une case comptée chacune :
• les événements contraires, une ligne chacun (« M̄ : … », juge `lbtJugeNeg` ;
la ligne se rattache à son événement par sa lettre barrée, sinon par ses mots) ;
1) les trois données traduites (P(M) = …, P_M(V) = …, P_M̄(V) = …) ; 3) 4) 5) 6)
les calculs. Les données sont écrites en clair sous l'énoncé (le tableau
« Écriture / Traduction » du 6.4.3 est devenu la question 1). Au-dessus de ces
feuilles, quatre boutons : la barre (`\overline{#0}`), ∩, P avec sa condition en
indice (`P_{#0}\left(#?\right)`), ≈ — aussi sur le clavier à l'écran.

**Le juge des calculs : chaque égalité écrite doit être VRAIE** (`lbuVerite`).
`lbuPlain` lit la barre (`\overline{M}` → M'), ∩ et l'indice ; chaque P(…) écrit
— P(M), P_M(V), P(M ∩ V), P_V(M), P(M̄ ∩ V)… — prend sa vraie valeur dans la
situation (`lbuProba`), puis chaque membre de la chaîne est comparé au premier.
Ce juge unique tient tout : « P(M ∩ V) = P(M) × P(V) » est fausse (la valeur de
P(M) × P(V) n'est pas celle de P(M ∩ V)), « P(V) = 0,8 » aussi (« parmi les
malades » était une condition : la remarque le nomme), « P_V(M) = 0,8 »
(condition et événement inversés : nommé). Une étape au moins (la formule ou le
calcul), la valeur exacte aux questions 3 à 5, le millième à la 6
(`lbiJugeArr`). Les mots autour (« on a P(V) = … par les probabilités totales »)
ne gênent pas ; une ligne qui commence par « = » continue la chaîne d'avant. Le
rouge et l'orange du 6.4.2 suivent (`lbuFautes`, `lbrPlage` reçoit la lecture
avec la barre).

**LA MÉTHODE POUR CONSTRUIRE L'ARBRE** (`lbuArbreHTML`, question 2). Au départ, un
seul nœud, Ω, et sous lui un bouton « ➕ ». Un clic trace DEUX branches (un
événement et son contraire : on ne trace jamais une branche seule) ; chacune finit
sur un nœud que l'élève NOMME dans une liste (M, M̄, V, V̄) et porte une case pour
sa probabilité. « ➕ » sous un nœud du premier niveau trace ses deux branches à
lui ; « ✕ » les retire (une case déjà juste, en soutien, ne s'efface pas). Les
traits se reposent à chaque changement de taille (`lbuTraits`, sans pointe : la
règle des flèches ne s'applique pas ; `apfTraits('lbu')` y renvoie, pour la photo
d'un devoir sur papier). La structure vit dans `test.lbuArbre` (les nœuds
développés), les cases dans les saisies : la pause range l'une et l'autre
(essayé : reprise identique, cases et traits).
Ce que l'élève décide, et que l'arbre imprimé du 6.4.3 décidait pour lui : QUEL
événement au premier niveau, et QUELLE probabilité sur chaque branche. Le juge
(`lbuJugeArbre`) :
- au premier niveau, l'événement dont l'énoncé donne la probabilité SANS
  condition, et son contraire ; V au premier niveau est refusé, la remarque dit
  pourquoi sans nommer M ; au second, l'autre événement et son contraire ; deux
  fois le même nom sous un nœud : le second est faux ; l'ordre haut/bas est libre ;
- la probabilité d'une branche se juge sur les NOMS QUE L'ÉLÈVE A CHOISIS : P du
  nœud au premier niveau, P sachant le nœud d'où elle part au second — une
  branche juste sous un nom faux n'est pas comptée fausse deux fois ; une
  probabilité non conditionnelle au second niveau est nommée ; un calcul
  (« 1 − 0,1 = 0,9 ») est accepté ;
- douze cases (six noms, six probabilités) : celles que l'élève n'a pas tracées
  comptent à la vérification (`.pts-vide`), une copie blanche ne gagne rien ;
  l'arbre attendu s'écrit en vert sous le sien s'il n'est pas juste.
Un « 💡 Indice » sous l'arbre (`lbuIndiceArbre`) entoure la première chose à
faire — le ➕, un nom, une probabilité — et dit comment, jamais la valeur. La
remarque sous l'arbre (`lbuArbre-rem`) nomme la première case fausse dès qu'on la
quitte.

Exécuté dans Chromium (1 280 et 390 px) : l'arbre construit au clic, ses douze
cases justes ; les juges de la partie A sur une copie juste (six questions),
puis sur des fautes — condition oubliée, condition inversée, P(M) × P(V),
sans étape, mauvais facteur (rouge puis orange), arrondi au centième, phrase
fausse ; soutien : V au premier niveau rougit, la remarque et l'indice le
disent ; pause, passage par le 6.4.2, reprise : arbre et feuilles identiques ;
vérification : 18 cases justes sur 27 sur une copie aux parties B et C vides,
l'arbre attendu en vert. **Ce qu'aucun banc ne voit** : la construction de
l'arbre au doigt sur une vraie tablette (la liste des noms est celle du système),
et une rédaction d'élève réelle de la partie A.

### Puis l'arbre en PHOTO, comme au 6.4.5 (v618, décembre 2026)

Demande de Turquet : « fais pareil pour l'arbre du 6.4.6 ». Le bouton
(`lnPhotoHTML('arbre','mon arbre')`) se pose au-dessus de la consigne de la
question 2). La LECTURE est celle du 6.4.5 — `abrPhotoConsigne` et
`abrPhotoLire`, le JSON après la balise ; `abrLettresPhoto` donne, pour le
kind `lbu`, les deux lettres de la situation et leurs contraires (`A`, `nA`,
`B`, `nB`). La référence (`lbuPhotoRef`) est l'arbre attendu de
`lbuAttendu`. La POSE (`lbuPhotoArbre`) est celle de ce moteur : au plus deux
branches par nœud ; Ω et chaque nœud du premier niveau qui porte des branches
s'ouvrent dans `test.lbuArbre` ; chaque nom va dans sa liste, chaque
probabilité dans sa case, puis `lbuRedessiner` et les traits. C'est
`lbuJugeArbre` qui note. Un arbre déjà commencé ne s'écrase que sur le
bouton « ✍️ Le remplacer par l'arbre de la photo » ; en soutien, un arbre
dont une case est déjà corrigée (verrouillée) ne se remplace pas — l'élève le
termine à l'écran. Exécuté dans Chromium, la réponse du modèle simulée : un
arbre juste (contraire lu en `\overline{…}` et en apostrophe, branches du bas
dans l'ordre inverse) se pose et ses douze cases se jugent justes ; un second
envoi au premier niveau faux remplace sur clic et rougit cette seule branche ;
une transcription illisible le dit. **Ce qu'aucun banc ne voit** : la lecture
par le modèle d'une vraie photo d'arbre.

**Puis la feuille des événements contraires est retirée (v619, décembre 2026).**
Demande de Turquet : « supprimer le premier champ de saisie qui demande
d'exprimer les événements contraires ; l'exercice commencera avec la question 1 ».
`LBU_QA` perd sa clé `ev` (plus de feuille, de juge, de note ni d'indice pour
elle) ; `lbuJugeEv` reste dans la page, sans appelant. Le contraire s'écrit
encore, à la question 1, dans P_M̄(V).

## 6.4.7 — Le devoir « loi conditionnelle et binomiale », rédigé (`loi-binomiale-devoir-redaction`, kind `lbe`, v633, décembre 2026)

Demande de Turquet, avec le PDF « Prépa devoir — loi conditionnelle et
binomiale (niveau bac) » : « fais un exercice en mode rédigé dans loi binomiale
comme le pdf, en prenant comme modèle les autres exercices sur la loi binomiale
en mode rédigé ».

**Le sujet, dans l'ordre du PDF.** A : un test de dépistage — 1. l'arbre
pondéré, CONSTRUIT (le moteur du 6.4.6 : `lbuArbreHTML`, `lbuJugeArbre`, la photo
de l'arbre) ; 2. a) démontrer P(T) = … (la valeur est donnée, comme au PDF),
b) la probabilité d'un résultat erroné, c) P_T(M) au centième. B : X ~ B(n ; p),
p = P(M) — 1. justifier (le modèle à trous du PDF écrit en gris sous la
question), 2. E et son interprétation, 3. l'écart type et son interprétation,
4. à 10. P(X = k), au plus k, au moins k, au moins 1, P(X < k + 1),
P(X > k − 1), P(k − 1 ≤ X ≤ k + 2), au millième. C : n inconnu — 1. P(X ≥ 1) en
fonction de n ; 2. le premier n pour lequel elle dépasse 0,999 (à la
calculatrice) ; 3. la table du programme `seuil(M)` et ce qu'il retourne ;
4. le même seuil par une inéquation. Le PDF place E « sur le graphique » (un
diagramme en barres) : le diagramme n'est pas repris.

**Quatre situations** (`LBE_CTX`) : l'épidémie du PDF, toujours la première
d'une séance (une situation par séance, `dmNbQuestions(1)`), puis l'allergie,
les ampoules, les spams. Leurs lettres (M et T…) passent par `lbtCtx`, qui lit
`LBE_CTX` quand la question porte `lbe` ; les valeurs de l'arbre sont celles de
`lbtVals` (`pnb` = 100 − la spécificité donnée par l'énoncé). La loi binomiale
lit `LBI_CTX` par `q.ci` : l'épidémie y a gagné une entrée (`seul:true`),
écartée du tirage du 6.4.1 et du 6.4.2 (`lbiGenSession`). Tirage (`lbeGen`,
`lbeOk`) : n ∈ {20, …, 50}, E entre 1,5 et 8, k près de E ; aucun arrondi
demandé à 0,02 près d'un « 5 » ; P_T(M) lisible au centième ; le seuil réel
loin d'un entier ; la table de 3 à 7 lignes, aucune valeur à 0,003 de M. Le
seuil 0,999 du PDF reste. Repli : les nombres du PDF (20, 10 %, 0,9, 0,8, k = 3,
`seuil(0.3)`).

**La rédaction est celle du 6.4.2 et du 6.4.6** : mêmes feuilles et mêmes
identifiants (`lbrSheet-…` ; chaque rendu vide les conteneurs des deux autres
écrans, et `renderLBE` remet `lbrFeuilles` à zéro), mêmes juges — `lbrJugeA`,
`lbrJugeCalcul` (E), `lbrJugeProba` (B 4 à 9 ; `remComp` lui donne le
contraire de « X > k − 1 »), `lbrJugeN`, `lbrJugeGC` — et, pour la partie A,
le juge de VÉRITÉ du 6.4.6 (`lbuVerite`, `lbuJugeCalc`, qui sait désormais
dire « au centième »). `lbrKind`, `lbrCles`, `lbrJugerTout`, `lbrCheck`,
`lbrFautes`, `lbrIndiceTexteQ` aiguillent le kind `lbe` ; l'arbre, ouvert par
`lbuArbreKind()`. À lui :
- **le résultat erroné** (`lbeJugeEr`) : chaque égalité vraie, une étape, la
  valeur exacte ; « P(E) = … », E une lettre étrangère à l'énoncé, est ôté
  avant le juge (`lbeSansInconnu`) ; la probabilité que le test soit JUSTE
  est nommée ;
- **l'écart type** (`lbeJugeSigma`) : la chaîne « σ = √(np(1 − p)) = √(…) ≈ … »
  (`lbeChaines` : une chaîne qui commence par σ se juge contre σ ; les lettres
  n, p, q, V, E se calculent), une étape en nombres, au centième au moins ; la
  variance prise pour σ est nommée ; la phrase dit un ÉCART, la moyenne et la
  valeur ;
- **P(a ≤ X ≤ b)** (`lbeJugeEntre`) : chaque P(…) écrit avec X, simple ou à
  deux bornes, prend sa vraie valeur ; « P(X ≤ b) − P(X ≤ a) » rougit ;
- **la table** (`lbeTabJuger`, une réponse `.pts-case` sur un `.hors-note`) et
  **ce que retourne le programme** (`lbeJugeRet` : le nombre, « le plus
  petit », le seuil M) ;
- **C 2** à la calculatrice : « pour n = 65, 1 − 0,9⁶⁵ ≈ … » se lisait
  « n = 65 », une conclusion fausse — le « n = K » suivi d'autres relations
  est une étiquette, ôtée avant le juge (`lbeGsLignes`) ; **C 4** exige ln
  (`lbeJugeGcLn`).

Trente cases : dix-sept feuilles, la table, les douze cases de l'arbre.

Exécuté dans Chromium (1 280 et 390 px) : une copie juste reconnue 30/30 dans
les quatre situations ; une copie fautive (V au premier niveau de l'arbre,
P_M̄(T) pris pour la spécificité, la probabilité d'un résultat juste, P_T(M) au
millième, σ sans racine, un mauvais contraire, P(X ≤ 4) pour X < 4,
P(X ≤ 5) − P(X ≤ 2), l'inéquation sans ln, le nombre retourné sans phrase) : la
faute en rouge, sa suite en orange, la remarque, l'indice, la correction verte
et l'arbre attendu ; aucun défilement horizontal à 390 px. **Ce qu'aucun banc
ne voit** : une rédaction d'élève réelle sur chaque question, la lecture d'une
vraie photo par le modèle.

## 6.4.2 et cie — « E = np = 0,1 × 120 = 12 » refusé (v609, décembre 2026)

**La capture de Turquet** : au 6.4.2, question e), la ligne « E = np = 0.1 × 120 =
12 on a en moyenne 12 spams sur 120 » recevait « une étape de ton calcul ne
donne pas E ». Deux causes, toutes deux dans la lecture de la chaîne, aucune
dans le calcul de l'élève : le maillon **« np »** (la formule avec ses lettres)
ne se calculait pas — `lbiEval` sans variables rend NaN, donc « faux » ; et la
**phrase d'interprétation écrite sur la même ligne** se collait au dernier
membre (« 12onaenmoyenne… »). Le 6.4.4 (`abrJugeE`) coupait la chaîne à la
première lettre : « E(X) = np = … » y devenait une chaîne vide, même message.

**Le remède est dans `lbiJugeCalc`, partagé par tous** (6.4.1 en cases, 6.4.2,
6.4.4 en cases et rédigé, 6.4.6) : un quatrième argument `{n, p}` ; un maillon
à lettres se calcule avec n, p et q = 1 − p, et il est juste s'il vaut le
résultat (« np », « n × p », « np(1 − p) », « npq ») — faux sinon
(« n(1 − p) » pour E). Il ne compte pas pour l'étape exigée, qui reste un calcul
en nombres : « E = np = 12 » demande toujours « 120 × 0,1 ». Le dernier membre
suivi de lettres se lit comme son nombre (« 12 on a… » → 12). `lbrJugeCalcul`
reconnaît « E » comme dernier mot du premier membre (« donc E = … »).
`lbiNorm` efface `\left`/`\right`.

**Contrôle** (banc principal) : « loi binomiale : « E = np = 0,1 × 120 = 12 »
suivi de sa phrase est juste, la formule fausse ne l'est pas » — éprouvé sur
l'ancienne page : il y rougit (quatre formules refusées, la ligne de la capture
aussi).

**Partie B du 6.4.1 : la chaîne qui passe par la formule ou par P(X = 0) est juste**
(capture de Turquet, décembre 2026). « (1 − p)ⁿ = 0,94ⁿ » et
« 1 − P(X = 0) = 1 − 0,94ⁿ » étaient rouges : `lbiJugeExpr` ne lisait que n, et le
« = » de P(X = 0) coupait la chaîne en morceaux illisibles. Le juge reçoit p
(6.4.1, 6.4.2 via son préfixe, et la loi binomiale de l'exercice de bac `apl`) :
p et q = 1 − p se lisent, P(X = 0), P(X ≤ 0), P(X < 1) valent (1 − p)ⁿ et
P(X ≥ 1), P(X > 0) leur contraire — remplacés AVANT le découpage aux « = ».
Chaque maillon doit valoir la réponse pour plusieurs n ; le dernier s'écrit en n
seul (« (1 − p)ⁿ » seul n'est pas la réponse, et la page le dit sous la case).
**Contrôle** (banc principal) : « loi binomiale, partie B : … » — éprouvé sur
l'ancien juge : il y rougit (les cinq chaînes de la capture refusées).

**La remarque d'une feuille se tait à la première frappe (décembre 2026).**
Signalé par Turquet au 6.4.2, question e : « E = 120 × 0,05 = 6 » écrit, juste,
et dessous « Il manque une précision — une étape de ton calcul ne donne pas
E ». Plus tard, la même ligne est passée. Aucun caractère caché : la remarque
se pose quand l'élève QUITTE la feuille (`lbrRemarquer`, au `focusout`) ou
vérifie, et rien ne l'effaçait quand il revenait corriger. Elle jugeait donc
la ligne d'AVANT. La preuve se lisait sur la capture : la feuille n'avait pas
de phrase, et le juge de la feuille telle quelle aurait ajouté « interprète le
résultat par une phrase ». Le message ne pouvait pas venir de ce qui était
écrit. Désormais, `input` sur la feuille vide sa remarque (`lbrCreerFeuilles`,
donc 6.4.2, 6.4.6, 6.4.7, et les feuilles de l'arbre, `abrSheet-…`) ; elle
revient, juste, au départ de la feuille ou à la vérification. Même principe
que la case rouge qui perd son rouge à la première frappe. Éprouvé dans
Chromium : « E = 100 × 0,5 = 50 », remarque posée, l'élève corrige sans
quitter la feuille : la remarque est vide (avant : la même, sous la ligne
corrigée). Les juges eux-mêmes ont été essayés sur les écritures possibles de
la ligne (`0{,}05`, `\,`, `\placeholder{}`, `\mathrm{6}`, espaces, phrase à la
suite) : tous disent juste.

## 6.4.7 — le premier membre répété à chaque ligne (v640, décembre 2026)

**Les captures de Turquet** : deux copies justes refusées. A 2. b) : « P(E) =
P(M ∩ T̄) + P(M̄ ∩ T) », « P(E) = 0,15 × 0,15 + 0,85 × 0,20 », « P(E) = 0,0225 +
0,17 », « P(E) = 0,1925 », une ligne chacune — « écris ces deux intersections
avec les lettres ». B 2. : « E(X) = n × p », « E(X) = 30 × 0,15 », « E (X) = 4,5 »
— « écris au moins une étape de calcul ».

**Une seule cause** : l'élève répète le premier membre au lieu d'ouvrir la ligne
par « = ». `lbeSansInconnu` ôtait « P(E) = » (E étranger à l'énoncé) : il ne
restait sur chaque ligne qu'un membre, aucune égalité, rien à juger. En tête de
ligne il devient maintenant « = », et la ligne continue la chaîne d'avant
(`lbuVerite`). `lbrJugeCalcul` ne prenait que la PREMIÈRE ligne qui commence par
le nom (« E(X) = n × p », sans nombre) : il met maintenant bout à bout toutes
celles qui le répètent, et celles qui commencent par « = » ; « E (X) », avec une
espace, se reconnaît. Le juge est partagé avec le 6.4.2 (E et V).

**Contrôle** (banc principal) : « loi binomiale rédigée : « P(E) = … » ou
« E(X) = … » répété à chaque ligne continue la chaîne, une faute reste rouge » —
les deux copies des captures justes, une intersection fausse, 30 × 0,85 et
« E(X) = 4,5 » sans étape refusés. Sur l'ancienne page, les deux copies justes
étaient refusées (exécuté dans Chromium avant le correctif).

## 6.4.6 et 6.4.7 — « P_T(M) = 0,43 » accepté comme « ≈ » (v649, décembre 2026)

**La question de Turquet** : P(T) et P_T(M) écrits « P(T) = … » à chaque ligne
passaient déjà (T est une lettre de l'énoncé, la chaîne se juge contre elle).
Mais « P_T(M) = 0,43 », arrondi écrit après « = », rougissait : « 0,43 ne vaut
pas ce qui le précède » — un calcul juste dit faux. Décision : « = » vaut « ≈ ».

**Le remède est dans `lbuEgal`** (la vérité des chaînes de la partie A, 6.4.6 et
6.4.7) : un nombre écrit après « = » vaut son arrondi dès **deux** décimales
(avant : trois) ; à une seule, il faut « ≈ » — sinon la traduction des données
accepterait « P_M(T) = 0,9 » pour 0,85. Ce qui exige une valeur exacte la garde :
P(T) (`lbuJugeCalc`, « donne la valeur EXACTE ») et le **résultat erroné**, dont
le juge (`lbeJugeEr`) ne vérifiait pas l'exactitude — « P(E) = 0,19 » y serait
devenu juste ; il dit maintenant « donne la valeur EXACTE ».

**Contrôle** (banc principal) : « arbre rédigé : « = 0,43 » vaut « ≈ 0,43 » dès
deux décimales, « = 0,9 » ne vaut pas 0,85, le résultat erroné reste exact ».
Exécuté dans Chromium sur les vraies feuilles du 6.4.7 : « P_T(M) = 0,43 » juste,
« P_T(M) = 0,45 » faux, « P(E) = 0,19 » refusé, la copie exacte juste.

## 6.4.2, 6.4.6 et 6.4.7 — « au moins k » sans l'étape 1 − P(X ≤ k − 1) (v715, décembre 2026)

Demande de Turquet : « dans les exercices du devoir maison, quand on doit calculer
une probabilité au moins, si ce n'est pas exigé, ne pas mettre l'étape
1 − P(X ≤ …) », puis « le retenir pour les prochaines créations d'exercice ». Il
l'avait déjà demandé pour « strictement plus de k » au 10.5 (v683).

- **Corrections** (`lbrCorrection` d, `lbeCorrection` k2, k3, k5) :
  P(X ≥ k) ≈ valeur, avec la touche entre parenthèses (1 − binomFRép(…)), comme
  pour « au plus ». Une TI ne calcule pas P(X ≥ k) directement : la touche reste.
- **Indices et remarques** : ils ne disent plus « passe par l'événement
  contraire », mais quoi taper à la calculatrice.
- **Photo relue par l'IA** (`LBR_PHOTO_REGLES`, `LBE_PHOTO_REGLES`) : l'étape
  n'est pas exigée, ne jamais la réclamer.
- **Rien ne change dans les juges** : ils acceptaient déjà les deux rédactions,
  et un contraire faux reste une faute.
- **Gardé** : P(X ≥ 1) = 1 − P(X = 0) = 1 − (1 − p)ⁿ en fonction de n, où
  l'étape est le calcul lui-même ; le rappel de cours et la fiche de synthèse.
  Les 6.4.1 et 6.4.3, en cases, ne demandaient déjà pas l'étape.

**Contrôle** (banc principal) : « loi binomiale rédigée : « au moins k » se corrige
sans l'étape 1 − P(X ≤ k − 1), et les deux rédactions sont justes ».

**Le 6.2.1 garde son énoncé à gauche — à l'essai, lui seul.** Turquet (décembre
2026) : l'exercice fait près de cinq écrans, et il fallait remonter pour relire
les données. À la souris et dès 1300 px, la carte passe en deux colonnes,
l'énoncé collé (`position:sticky`) ; plus haut que l'écran, il défile dans son
cadre. Au doigt, rien ne change : le clavier ancré en bas couvrirait la fin de
l'énoncé. `overflow-x:clip` sur `html` ET `body` est nécessaire, comme pour
l'arbre du 6.1.3 : sous `hidden`, l'énoncé partait avec la page.
