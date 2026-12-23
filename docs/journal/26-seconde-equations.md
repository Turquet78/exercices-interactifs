# Seconde — thème 9, Équations

## {equation-deplacer-terme} — la règle 1 : déplacer un terme de l'autre côté du « = » (Seconde, 9.1, novembre 2026)

**D'où il vient.** Demande de Turquet, sur la fiche papier « Règle 1 » :
« en seconde créer un thème équation, et faire un exercice comme le pdf ;
dans les exemples qui illustrent la règle 1, faire une animation qui change
le signe des nombres déplacés ; l'animation doit se répéter ». Un thème neuf,
le 9 (« Équations »), ajouté EN DERNIER : rien n'est renuméroté. Kind `eqr`.

**La page suit la fiche.** En tête, la règle 1 : deux phrases à compléter
(une addition déplacée devient une soustraction, une soustraction devient une
addition), par deux listes — addition, soustraction, multiplication,
division. Elles ne se complètent qu'à la PREMIÈRE question (`q.regle`) ;
ensuite la règle s'écrit complétée. Puis les trois exemples de la fiche,
toujours les mêmes : x − 2 = 5, x + 2 = 5, 2 + x = 5. Puis l'exercice, en
trois colonnes comme le tableau de la fiche : l'opération à trou
(… − n = m, … + n = m, n + … = m), puis la même équation résolue par la
règle — « x = m …… » (le terme déplacé, SIGNE COMPRIS) et « x = …… ».

**Le tirage.** La première question est celle de la fiche (n = 2, m = 5) ;
les suivantes tirent n de 2 à 9 et m de n + 1 à 15, par `distincte()` avec une
clé sur (n, m) — sans quoi la question de la fiche, qui porte `regle`, ne se
reconnaissait pas dans un second tirage de (2, 5). Cinq questions, réglables
par le devoir (`dmNbQuestions`). Les opérations à trou restent dans les
entiers naturels.

**Le juge.** Une case par trou, par terme déplacé, par solution : 9 par
question, 11 à la première (`eqrCases(q)`, qui lit la règle DANS la question
pour que la coupe d'un devoir trouve le poids exact de chaque question —
`dmPoidsQuestion`). Le terme déplacé exige son signe : « 2 » seul est faux,
et le message le dit (« écris le signe devant 2 : c'est lui qui dit si on
ajoute ou si on retire »). « − », « – » et « - » se valent ; les espaces ne
comptent pas. Le message de la solution fausse rappelle que c'est le même
calcul que l'opération à trou : c'est l'idée de la fiche.

**L'animation.** En CSS, en boucle infinie (5,2 s) : dans les exemples, le
terme entouré est VIDE (`color:transparent`) — c'est un jeton mobile qui porte
son texte, part du cercle en pointillés, suit l'arc, se pose après le 5 de la
ligne du dessous, et change de signe en s'y posant (le nouveau signe grossit
sur fond jaune), puis s'efface et recommence. Seul le trajet se mesure :
`eqrTracer()` lit la place du terme entouré et celle de la case d'arrivée,
pose `--dx`/`--dy` sur le jeton et trace la flèche en pointillés de la fiche
(SVG). Elle se refait au redimensionnement, quand les polices arrivent, et
300 ms après le rendu.

**Le piège rencontré.** La première version mesurait l'arrivée sur le JETON :
`getBoundingClientRect` inclut la transformation de l'animation, si bien que
la flèche suivait le vol — mesurée au départ, elle tombait verticalement sur
le cercle. On mesure la CASE d'arrivée (`.eqr-dest`), que la transformation de
son enfant ne déplace pas.

## {equation-resoudre-glisser} — résoudre ax + b = 0 en déplaçant les termes à la souris (Seconde, 9.2, novembre 2026)

**D'où il vient.** Demande de Turquet : « une équation du type ax + b = 0,
avec une solution entière et des nombres entiers ne dépassant pas 30 dans
tout l'exercice. L'élève peut déplacer avec sa souris soit ax soit + b
n'importe où dans l'équation : si le terme reste du même côté on ne change
pas le signe, sinon oui. Quand l'élève a écrit ax = −b ou b = −ax, lui faire
comprendre qu'il peut déplacer le facteur a ou −a ; tant qu'il ne le met pas
en bas de b ou −b (au dénominateur), dire que c'est impossible ; sinon écrire
x = −b/a ou b/−a = x en écriture fractionnaire, et demander à l'élève de
cliquer sur la fraction pour obtenir le résultat. » Kind `eqd`, ajouté après
le 9.1 : rien n'est renuméroté.

**Le tirage.** a de ±2 à ±9 (positif à la première question, négatif 3 fois
sur 10 ensuite), x entier non nul, b = −ax, et |ax| ≤ 30 : a, b et x ne
dépassent jamais 30. Une question sur quatre (sauf la première) s'écrit
b + ax = 0. `distinctes()` sur (a, b), cinq questions réglables par le devoir.

**L'état vit dans la question** (`q.st`, créé au premier rendu, jamais au
tirage : la clé de `distincte()` n'en voit rien) : les deux membres, chacun
une liste de termes `{t:'x'|'c', k}` — un membre vide s'écrit « 0 », et le 0
disparaît dès qu'un terme arrive —, la fraction posée, la fin. Du JSON : la
pause le range, la reprise le redessine.

**Le glisser** se fait aux événements `pointer` (souris, doigt, stylet). Le
membre visé est le côté du « = » où est le pointeur ; le rang, le nombre de
termes de ce membre dont le milieu est à gauche du pointeur ; un trait bleu
montre la place. Le fantôme qui suit le pointeur porte DÉJÀ le signe qu'il
aura en se posant : la règle 1 se voit avant de lâcher. Posé, le terme
change de signe s'il a changé de membre (le signe neuf flashe en jaune), et
la phrase sous l'équation dit ce qui s'est passé.

**Le facteur.** Dès qu'un membre ne contient que le terme en x et l'autre
que le nombre (`eqdIsole`), le terme en x se coupe : son coefficient, signe
compris (« 3 » ou « −3 »), devient une prise orange qui sautille, et la
phrase dit « x est multiplié par 3 : tu peux déplacer le facteur 3 ». Lâché
SOUS le nombre de l'autre membre (dans sa largeur ± 30 px, plus bas que son
milieu), il s'y pose en dénominateur : « x = −12/3 », ou « 12/−3 = x » si x
était à droite. Partout ailleurs : « Impossible : on ne peut pas poser le
facteur 3 ici. » Au deuxième refus, un indice s'ajoute (« de l'autre côté
du « = », une multiplication devient une division — pose 3 sous −12 »).
Un refus ne coûte rien.

**La note.** Un point par question, gagné au clic sur la fraction, qui écrit
« donc x = −4 » et la vérification (3 × (−4) + 12 = 0 ✓). « Vérifier » avant
la fin : en entraînement et en évaluation, la résolution s'écrit en vert
(`.eqd-cor`) et la question compte fausse ; en soutien, la page dit l'étape
suivante et attend. C'est aussi ce qui laisse le banc des notes mener
l'exercice jusqu'à sa fin par « Vérifier », comme les autres.

### Puis un terme de plus à chaque question, et les termes se regroupent (v732, novembre 2026)

**La demande.** « Dans l'exercice 9.2, compliquer les résolutions au fur et à
mesure en rajoutant un terme avec x ou sans x dans le membre de gauche ou de
droite à chaque question. Il faudrait 8 questions. »

**Le tirage.** `eqdFormes(n)` tire d'abord les FORMES : la question 1 est
ax + b = 0, chaque question suivante reprend la forme de la précédente et y
insère un terme — avec x ou sans x (le plus rare des deux a plus de chances),
à gauche ou à droite, à une place tirée parmi les termes de ce membre. Puis
`eqdNombres(forme, i)` remplit chaque forme de NOUVEAUX nombres : A (le
coefficient de x une fois tout regroupé à gauche) de ±2 à ±9 (±6 à partir de
la question 3), une solution entière non nulle de −10 à 10, B = −A × solution,
et les coefficients répartis au hasard, le dernier calculé. Huit questions
(`dmNbQuestions(8)`), de 2 à 9 termes. La question est rangée en `gi`, `di`
(les deux membres de départ) et `s` (la solution) ; une séance tirée avant
la v732 (a, b) se reprend telle quelle (`eqdDepart`).

**Plus de 30 nulle part, quel que soit l'ordre des gestes.** La somme des
valeurs absolues des coefficients en x ne dépasse pas 30, celle des nombres
non plus : toute somme partielle, donc tout regroupement fait dans n'importe
quel ordre, reste entre −30 et 30, et la fraction finale aussi. |A| ≥ 2 : le
facteur à déplacer n'est jamais 1. Éprouvé sur 300 séances (2 400 questions) :
nombre de termes, bornes, solution entière et distincte, aucune entorse.

**Le regroupement.** Un terme lâché SUR un terme de la même sorte (avec x sur
avec x, sans x sur sans x) s'y additionne : il change d'abord de signe s'il a
changé de membre, puis la somme remplace la cible (surlignée en jaune pendant
le glisser) ; une somme nulle disparaît — « + 3x et − 3x s'annulent ». La
phrase sous l'équation dit les deux temps : « + 2x est passé de l'autre côté
du « = » : il devient − 2x. + 5x et − 2x se regroupent : + 3x. » Lâché sur un
terme de l'autre sorte, ou entre deux termes, il s'insère comme avant. Le
facteur ne devient prenable que quand il ne reste qu'un terme de chaque côté.

**La largeur.** Neuf termes ne tiennent pas en 2,1 rem : `eqdAjuster()` fait
descendre la police de l'équation jusqu'à ce qu'elle tienne dans la carte,
sans jamais revenir à la ligne, et les marges des étiquettes sont en em pour
rétrécir avec elle. Mesuré sur un téléphone de 390 px : 9 termes en 12,6 px,
300 px pour 322 disponibles ; sur ordinateur, la police ne bouge pas.

**La vérification finale** remplace x dans l'équation de DÉPART, membre par
membre : « à gauche, 5 × 4 − 4 = 16 ; à droite, 2 × 4 + 8 = 16 ».

### Puis deux termes côte à côte se regroupent d'un clic, dans un cadre vert (v733, novembre 2026)

**La demande**, sur une capture de « 9x = −6 − 21 » : « il ne propose pas de
regrouper deux termes côte à côte compatibles ; le faire comme quand on
calcule la division à la fin, qui est en vert ». Le regroupement existait,
mais par un geste qu'on ne voit pas — poser un terme SUR un autre.

**Le cadre.** Dans chaque membre, deux termes voisins de la même sorte (avec x,
ou sans x) sont enveloppés d'un cadre vert (`.eqd-paire`, les couleurs de la
fraction cliquable) ; les paires se prennent de gauche à droite sans se
chevaucher (`eqdPaires`) : trois nombres de suite font une paire, le
troisième attend la suivante. Un clic sur le cadre — ou sur l'un de ses deux
termes, ou Entrée quand il a le focus — les additionne (`eqdCliquePaire`),
signes compris ; une somme nulle disparaît. La phrase sous l'équation le
propose dès qu'un cadre est à l'écran. Le facteur, lui, ne s'encadre jamais :
dans l'équation réduite, il n'y a plus de paire.

**Le piège évité.** Un terme d'une paire reste prenable au glisser : après un
glisser, le navigateur envoie quand même un « click » quand le pointeur est
lâché sur l'élément de départ — un glisser raté (lâché hors de l'équation)
aurait alors regroupé la paire. Le glisser note son heure (`eqdGlisseA`), et
un clic qui le suit de moins d'une demi-seconde est ignoré. Éprouvé dans
Chromium : glisser raté sans effet, clic qui regroupe, Entrée qui regroupe.

### Puis rien ne se regroupe au départ, et chaque geste écrit une ligne d'étape (v734, novembre 2026)

**La demande.** « Je veux qu'il n'y ait jamais de termes qui puissent se
regrouper au départ dans l'équation. On peut mettre des termes en x dans le
membre de droite. Passer à la ligne quand un déplacement est effectué, pour
faire afficher les étapes. »

**Le tirage.** Chaque membre de départ porte AU PLUS un terme en x et un
nombre : rien ne se regroupe avant que l'élève ait déplacé un terme. Le « un
terme de plus à chaque question » de la v732 ne pouvait donc plus durer
au-delà de quatre termes ; la difficulté monte désormais par la forme
(`EQD_FORMES`) : ax + b = 0, ax + b = c, ax = cx + d, ax + b = cx, puis
ax + b = cx + d, l'ordre de chaque membre tiré à partir de la question 6.
Les bornes de la v732 restent (sommes des valeurs absolues ≤ 30, solution
entière non nulle, |A| ≥ 2). Éprouvé sur 300 séances : aucun membre de départ
n'a deux termes de la même sorte.

**Les étapes.** Chaque geste qui change l'écriture — déplacement, regroupement
par dépôt ou par cadre vert, facteur posé — range l'équation d'avant dans
`st.hist` (`eqdNoter`). L'écran devient une résolution écrite : les étapes en
gris, ligne après ligne, la ligne vivante en dernier dans son cadre en
pointillés, puis la fraction, puis « x = 4 » en bleu. Une seule grille
(1fr | = | 1fr) porte toutes les lignes, si bien que les « = » s'alignent ;
sa largeur suit son contenu (`max-width:100%`, sans `width`) : les deux colonnes
prennent la largeur du plus large membre, le « = » reste au milieu. La zone
de dépôt et le trait bleu se mesurent sur la ligne vivante seule
(`eqdRangVivant`), jamais sur la grille entière.

**Le piège rencontré.** `eqdAjuster()` comparait la largeur de l'équation à
celle de la carte ; une grille à `width:100%` est toujours aussi large que la
carte, et la police descendait à 11 px à chaque dessin. Sans `width`, et avec
le test du débordement réel (`scrollWidth > clientWidth`), elle ne bouge plus
que si l'équation déborde vraiment.

**Un réglage au passage.** Le clic qui suit un glisser est ignoré pendant
300 ms (500 ms en v733) : assez pour le « click » parasite que le navigateur
envoie au lâcher, pas assez pour avaler le vrai clic d'un élève rapide.

## {equation-resoudre-etapes} — résoudre ax − b = 0 pas à pas, comme sur la fiche (Seconde, 9.3, novembre 2026, v735)

**D'où il vient.** Demande de Turquet, sur la fiche « Exercice 1 » (a) « Complète
l'égalité pour qu'elle soit vraie : 2 × … − 6 = 0 », b) « Résoudre 2x − 6 = 0 »
en quatre lignes) : « faire un exercice comme le pdf, il faudra des flèches et
les termes entourés et des accolades comme sur le pdf ; quand une case est
remplie et que c'est la même en dessous, la compléter automatiquement ». Kind
`eqf`, ajouté après le 9.2 : rien n'est renuméroté.

**La page suit la fiche.** a) l'égalité à trou « a × [ ] − b = 0 » ; b) la
résolution, dans une grille à six colonnes (« Donc : », membre de gauche, « = »,
membre de droite, « = », résultat) : « ax (− b) = 0 », le terme entouré de
pointillés ; « ax = 0 + [ ] », sous une accolade bleue dont la pointe descend
vers la ligne suivante ; « Donc : (ax) = [ ] », ax entouré ; « Donc : x =
[ ]/[ ] = [ ] ». Deux flèches en pointillés : du terme entouré à la case de la
ligne 2, et de « ax » entouré au dénominateur. Flèches et accolade sont un SVG
posé par-dessus (`eqfTracer`, sur le modèle d'`eqrTracer`), qui lit les
positions RENDUES et se retrace au redimensionnement, à l'arrivée des polices
et après la correction (la case verte d'à côté décale l'accolade). La flèche
du facteur part du bord gauche de « ax » (18 % de sa largeur) : partie du
milieu, elle traversait le « x » de la ligne 4.

**La recopie automatique** (`eqfMiroirs`) : une case dont la valeur attendue
est celle de la case du dessus est un miroir (`.eqf-mir`, `.hors-note`, du
texte en pointillés) — ni noté, ni réclamé par `#confirmer-vides`, recopié à
chaque frappe, après la correction (sa couleur suit la case : bleu, rouge ou
vert) et à la reprise d'une pause (`resumeTest` appelle `eqfMiroirs`, et le
rendu se relit à 0 et 300 ms, après `restoreBoxes`). Pour « ax − b = 0 », la
ligne 3 (0 + b = b) recopie la ligne 2 et le numérateur recopie la ligne 2 :
l'élève écrit 4 cases. Pour « ax + b = 0 », « 0 − b » ne s'écrit pas comme
« −b » : la ligne 3 est une vraie case, seul le numérateur la recopie (5 cases).
Le miroir d'une case fausse recopie la faute : la correction verte est sur la
case.

**Le tirage.** a de 2 à 9, solution entière de 2 à 9 en valeur absolue,
|b| = |a × s| ≤ 40 ; la première question est celle de la fiche (2x − 6 = 0),
la deuxième est encore « ax − b = 0 », ensuite une sur deux en moyenne est
« ax + b = 0 », de solution négative. `distincte()` sur (a, s), six questions
réglables par le devoir (`dmNbQuestions(6)`). On range a et s, jamais les
réponses (`eqfDonnees`).

**Le juge.** Un entier par case (« − », « – », « - » se valent). La ligne 2
attend le nombre seul : le signe « + » ou « − » est déjà écrit, et le pourquoi
le dit si l'élève en ajoute un. Le pourquoi du résultat rappelle que c'est le
même nombre qu'au a) ; une copie juste affiche la vérification
(« 2 × 3 − 6 = 6 − 6 = 0 »).

## {equation-fractions-modeles} — résoudre une équation à fractions comme le modèle (Seconde, 9.4, novembre 2026)

**D'où il vient.** Demande de Turquet, sur la fiche papier « 203 » (deux
pages, « Modèles » | « Résoudre comme les modèles ») : « faire un exercice
comme le pdf, il faudra des flèches et les termes entourés et des accolades
comme sur le pdf ; quand une case est remplie et que c'est la même en
dessous, la compléter automatiquement ; voir les exemples si possible à côté
sur la même ligne comme sur le pdf ; après les 3 premières questions du pdf,
je te laisse mettre des cases de la même façon pour les questions
suivantes ». Kind `eqm`, ajouté après le 9.3 : rien n’est renuméroté.

**La page suit la fiche.** Deux colonnes : à gauche le MODÈLE, avec les
nombres de la fiche, toujours les mêmes ; à droite l'équation de l'élève,
résolue ligne à ligne EN FACE de la ligne du modèle — `eqmAligner()` donne à
chaque ligne des deux colonnes la hauteur de la plus haute des deux. Dans le
modèle, le terme déplacé est entouré de pointillés et une flèche courbe en
pointillés le porte après le membre de droite (`eqmTracer()`, mesuré après
rendu comme au 9.1) ; le facteur devant x aussi, à la ligne où il passe en
division ; et à la forme G, le terme en x de droite part PAR-DESSOUS vers
le x de gauche, comme sur la fiche. Les dénominateurs se colorent comme sur
la fiche : or pour le terme déplacé, olive pour l'autre. La fiche ne montre
aucune accolade : ce sont les cercles et les flèches qui la portent.
L'équation de l'élève n'est pas entourée (la fiche ne l'entoure pas).

**Sept formes, une par question, dans l'ordre de la fiche** (`EQM_ORDRE`) :
A x + a/b = c/b ; B x + a/b = c/d ; C (a/b)x = c/d ; D (a/b)x + c/d = e/d ;
E (a/b)x + c/d = e/f ; F (−a/b)x − c/d = e/f ; G (a/b)x ± c/d = (e/f)x + g/h.
Les trois premières ont les cases de la fiche ; les quatre suivantes (« Avec
des cases aussi », que la fiche laisse en pointillés) ont des cases posées de
la même façon, ligne du modèle par ligne du modèle. Sept questions, réglables
par le devoir (`dmNbQuestions(7)` : au-delà de 7, les formes recommencent).

**Une seule fonction écrit les lignes** (`eqmLignes(q, modele)`), pour le
modèle et pour l'élève : chaque nombre y est DONNÉ (écrit), une CASE (jugée)
ou un MIROIR. Le modèle ne peut pas diverger de l'exercice, et le poids d'une
question (`eqmCases`) se lit sans écran, pour la coupe d'un devoir.

**La même case en dessous se remplit toute seule.** Un miroir est la même
valeur qu'une case déjà écrite plus haut — ou plus à gauche sur la même ligne
(« = 5/4 × … » recopie le 5/4 de « 5/4 ÷ … ») : `<input readonly
class="dq-mirror" data-src>`, recopié à chaque frappe (`eqmMiroirs`), hors
note et hors de la confirmation des cases vides comme toute `.dq-mirror`, le
focus qui y arrive passe à la case suivante — comme la retenue qui redescend.
Après la vérification, le miroir d'une source FAUSSE prend la correction
écrite à côté d'elle. Le multiplicateur du dénominateur (7×3 / 5×3) n'est
PAS un miroir de celui du numérateur : « le même nombre en haut et en bas »
est justement ce qu'il faut apprendre.

**Le juge.** Une case de nombre attend son entier (« − », « – », « - » se
valent) ; un signe accepte « - », « * », « x », « : », « / ». Une fraction
marquée `jv` — un résultat, un inverse — se juge À SA VALEUR, les deux cases
ensemble : 8/6 vaut 4/3, 136/−45 vaut −136/45, et l'élève qui simplifie n'est
pas compté faux. Ailleurs, chaque case attend SON nombre : les cases de
« 21/15 − 10/15 » attendent le dénominateur commun 15, pas une fraction égale.
Comme la fiche, le modèle ne simplifie pas (24/15, 136/−45), sauf le dernier
résultat de la forme G (228/20 = 57/5, écrit sur la fiche).

**Le tirage.** Des fractions IRRÉDUCTIBLES partout (a/b … g/h, lues par le
contrôle universel des fractions de départ, l'identifiant contient
« fraction »), jamais les nombres du modèle ; dénominateurs différents
premiers entre eux de 2 à 7 (le dénominateur commun est leur produit, comme
dans le modèle) ; résultats intermédiaires positifs sauf le facteur de la
forme F ; à la forme G, le coefficient regroupé (a/b − e/f) est positif et
le membre de droite non nul.

**La largeur.** Côte à côte au-delà de 980 px ; en dessous, le modèle
au-dessus de l'équation. Sur téléphone, `eqmAjuster()` descend la police de
chaque colonne jusqu'à ce que sa plus longue ligne tienne, avec un plancher
(13 px au modèle, 16 px aux cases de l'élève) : au-delà, la colonne défile en
largeur, et se prend au clavier (`tabindex`).

**Éprouvé dans Chromium** : une copie juste tapée au clavier sur les sept
formes, le résultat final remplacé par une fraction égale non simplifiée —
toutes les cases bleues, 10/10, chaque miroir rempli ; une copie fausse et
trouée — la correction verte dans les cases vides, les miroirs qui suivent.

## {equation-resoudre-rediger} — résoudre ax + b = cx + d en rédigeant les étapes (Seconde, 9.5, novembre 2026)

**D'où il vient.** Demande de Turquet, sur la fiche papier « équation 2 » :
« faire un exercice comme le pdf, il faudra des flèches et les termes entourés
et des accolades comme sur le pdf ; quand une case est remplie et que c'est la
même en dessous, la compléter automatiquement ». Kind `eqe`, ajouté après le
9.4 : rien n'est renuméroté.

**La page suit la fiche, ligne par ligne**, dans une grille à quatre colonnes
(étiquette « Donc : », membre de gauche, « = », membre de droite) :
l'équation, où le nombre du membre de gauche et le terme en x du membre de
droite sont entourés en pointillés ; puis « [ ] + 12x = + 30 [ ] » — le terme
en x déplacé à GAUCHE, devant le terme en x qui reste, le nombre déplacé à
DROITE, après le nombre qui reste —, une accolade bleue sous chaque membre ;
puis « Donc : [ ] x = [ ] » ; puis « Donc : x = fraction = [ ] ». Les deux
flèches en pointillés de la fiche sont tracées en SVG par `eqeTracer()`, qui
mesure les termes entourés et les cases d'arrivée : le terme en x part par le
HAUT vers la case de gauche, le nombre part par le BAS vers la case de
droite. Elles se refont au redimensionnement et quand les polices arrivent.

**La fraction se recopie toute seule.** Son numérateur est le nombre de droite
de la ligne du dessus, son dénominateur le facteur de x : ce ne sont pas des
cases mais des reflets (`span.eqe-mir`), qui ne se notent pas, recopient leur
case à chaque frappe (et après la reprise d'une pause, qui remet les saisies
sans lever « input »), puis en prennent la couleur à la vérification (classes
à eux, que `ptsEcran` ne lit pas). Une case fausse corrigée (la bonne réponse
en vert à côté) passe sa correction dans la fraction, en vert : c'est la
fraction juste qui mène à la solution écrite.

**Puis la division s'est écrite par l'élève** (demande de Turquet, 27 novembre
2026 : « laisser l'élève compléter la division à la fin de la résolution »).
Les reflets sont partis : numérateur (`eqe-N`) et dénominateur (`eqe-D`) sont
deux cases notées, empilées sur le trait. Le juge attend B / A ; (−B) / (−A)
vaut aussi, chaque case jugée avec sa voisine. Le pourquoi d'une case fausse
dit d'où vient chaque nombre. Sept cases par question.

**Puis les flèches ont cessé de passer sur les écritures** (demande de
Turquet, 28 novembre 2026 : « je ne veux pas que les flèches passent sur les
écritures et elles doivent arriver à peu près perpendiculairement à la case
d'arrivée »). Les deux arcs de Bézier coupaient le « 12x » et arrivaient
presque à l'horizontale sur la case de droite. `eqeTracer()` trace désormais
des chemins à angles arrondis (`eqeChemin`) qui finissent tous les deux par un
segment VERTICAL sur le bord haut de leur case : le terme en x monte, file
au-dessus de la ligne 1, puis descend dans un couloir que rien de la ligne 1
ne surplombe (mesuré terme par terme, 7 px de marge ; à défaut, il descend à
gauche de la ligne 1 et longe l'interligne) ; le nombre descend au milieu de
l'interligne, le longe, puis tombe sur sa case. Vu dans Chromium sur
ordinateur et sur téléphone, pour les deux équations de la fiche et un tirage.

**Le juge** (d'origine). Cinq cases par question. Le terme en x déplacé est le PREMIER de
son membre : « 4x » vaut « +4x », « x » vaut « 1x », « × » et « * » sont
ignorés. Le nombre déplacé vient APRÈS le nombre gardé : son signe fait partie
de la réponse, et le message le dit s'il manque. Le facteur, le nombre réduit
et la solution sont des entiers relatifs.

**Le tirage.** Les deux équations de la fiche d'abord (12x − 2 = 4x + 30, puis
1 − 11x = 15 − 4x — l'énoncé de la fiche porte un « + 15 » de trop, coquille
non reprise) ; puis A = a − c de ±2 à ±9 (jamais ±1), une solution entière non
nulle de −10 à 10, |a|, |c| ≤ 15, |b|, |d| ≤ 30, aucun terme nul, et l'ordre
de chaque membre tiré (ax + b ou b + ax). Six questions, réglables par le
devoir, `distincte()` sur (a, b, c, d). Le bouton des tables reste offert :
32 / 8 se calcule.

## {equation-resoudre-deux-membres} — résoudre ax + b = c + dx ligne par ligne, comme la fiche (Seconde, 9.6, novembre 2026)

**D'où il vient.** Demande de Turquet, sur la fiche des exercices 2 et 3
(6x − 1 = 15 − 2x, puis −1 + 6x = −2x + 15) : « faire un exercice comme le
pdf, il faudra des flèches et des accolades comme sur le pdf ; quand une case
est remplie et que c'est la même en dessous, la compléter automatiquement ».
Kind `eqb`, ajouté après le 9.5 (`eqe`, ax + b = cx + d rédigée sur la fiche « équation 2 »), le 9.4 (`eqm`, les équations à fractions) et le 9.3 (`eqf`, ax − b = 0 pas à pas), tous trois fusionnés le même jour sous l’identifiant que ce travail portait d’abord) : rien n’est renuméroté.

**La page suit la fiche**, six lignes « Donc : » alignées sur le « = » :
l'équation, ses deux termes qui vont changer de côté ENTOURÉS dès le départ
(le nombre de gauche et le terme en x de droite — demande de Turquet, le même
jour : « il faudra aussi les termes entourés au départ ») ; puis
« ax = (membre de droite) [case] », le nombre déplacé signe compris, et le
terme en x de droite entouré ; puis le terme en x arrivé à gauche — APRÈS ax
s'il était en fin de membre (exercice 2), AVANT s'il était en tête
(exercice 3) —, une ACCOLADE bleue sous chaque membre ; puis « [case] x =
[case] » ; puis « A × x = C », le facteur entouré ; enfin « x = C / [case] =
[case] ». Une flèche en pointillés part de chaque terme entouré vers la case
où il arrive (`eqbTracer`, un seul SVG sur la grille, refait au
redimensionnement, quand les polices arrivent, à chaque frappe) : par le haut
pour les deux déplacements, par le côté pour le dénominateur, comme sur la
fiche. Les accolades sont en CSS (`.eqb-acc`, `::before` et `::after`) : elles
suivent la largeur du membre sans rien mesurer.

**« Compléter automatiquement » : les miroirs.** Le nombre déplacé à la
ligne 2 se recopie à la ligne 3, A et C de la ligne 4 se recopient à la
ligne 5, et C au numérateur de la ligne 6. Ce ne sont pas des cases : des
`span.eqb-mir` en lecture, ni jugés ni comptés, qui affichent « …… » à vide
et recopient la case source à chaque frappe (`eqbMiroirs`) — et deux fois
après le rendu, parce que `restoreBoxes()` remet les valeurs d'une pause sans
lever d'événement. Après la vérification, un miroir dont la source est fausse
recopie la bonne réponse, en vert. Le dénominateur, lui, reste une case :
c'est le geste que la flèche enseigne.

**Le tirage.** Questions 1 et 2 : les deux exercices de la fiche. Ensuite
l'ordre des termes de chaque membre au hasard, A = a − d de ±2 à ±9 (négatif
une fois sur quatre), une solution entière non nulle de −10 à 10, |a| et |d|
de 2 à 9, |b| ≤ 15, |c| ≤ 30, par `distincte()` sur (a, b, c, d, ordres).
Cinq questions, réglables par le devoir (`dmNbQuestions`).

**Le juge.** Six cases par question (`eqbCases`). Le nombre déplacé exige son
signe (« 1 » seul est faux, et le message le dit) ; le terme en x aussi, sauf
s'il est en tête de membre (exercice 3) ; « x » sans coefficient vaut 1.
Les autres cases sont des entiers relatifs.

## Six exercices de plus, sans développement ni factorisation (Seconde, 9.7 à 9.12, novembre 2026, v741)

**D'où ils viennent.** Demande de Turquet : « des idées de résolution
d'équation du premier degré sans développement sans factorisation pour mes
élèves qui sont très à l'aise sur les exercices déjà traités », puis « fais le
1, puis le 2, puis le 3, puis le 5 : programme de calcul à l'envers, problèmes
concrets sans parenthèses, choisir l'équation ». Six exercices, ajoutés après
le 9.6 : rien n'est renuméroté.

| N° | Identifiant | Kind | Ce que l'élève fait |
|---|---|---|---|
| 9.7 | `equation-nombre-solutions` | `eqn` | regroupe (A x = B), dit « une seule / aucune / une infinité », écrit la solution s'il y en a une |
| 9.8 | `equation-coefficients-fractions` | `eqq` | (a/b)x + c/d = (e/f)x + g/h : le facteur, le nombre, l'inverse, la solution irréductible |
| 9.9 | `equation-trouver-erreur` | `eqz` | trouve la ligne fausse d'une copie, le genre d'erreur, la bonne solution |
| 9.10 | `equation-programme-calcul` | `eqp` | traduit un programme de calcul en équation, la résout, vérifie |
| 9.11 | `equation-probleme-concret` | `eqc` | met un problème en équation, le résout, répond à la question |
| 9.12 | `equation-choisir-traduction` | `eqk` | choisit l'équation qui traduit l'énoncé parmi quatre, la résout |

**Un moteur, six identités.** Les six partagent `eqxRender`, `eqxCheck`,
`eqxNext`, `eqxStart` ; chaque kind déclare dans `EQX[kind]` son tirage
(`build`), ses cases (`cases`, `juste`, `bon`), son rendu (`instr`, `html`,
`maj`), ses explications (`pourquoi`) et son contexte pour l'aide (`ctx`).
Chaque identité garde son écran, son rappel, ses questions proposées, sa note.
Les fonctions nommées (`renderEqnTest`, `checkEqnAnswer`…) sont écrites UNE
PAR LIGNE : le contrôle « chaque bouton appelle une fonction définie » ne lit
que la première déclaration d'une ligne, et six fonctions posées sur la même
ligne l'ont fait rougir à la première exécution.

**Rien à développer, nulle part.** Les programmes de calcul multiplient
toujours d'abord ; les problèmes n'ont aucune parenthèse (le triangle s'écrit
x + x + 2 + x + 8, jamais 2(x + 3) ; le rectangle n'est entré qu'en écrivant ses
quatre côtés, v755). La case d'équation refuse les parenthèses et le dit.

**La case d'équation (9.10, 9.11).** `eqxLitEquation` lit des sommes de
termes k·x ou k (entiers, décimaux à virgule ou à point, « × », « * »,
juxtaposition « 3x », division par un nombre) et un seul « = ». Toute équation
ÉQUIVALENTE est acceptée — y compris déjà réduite (« 5x = 25 ») — sauf la
solution elle-même (« x = 5 », « 5 = x ») : c'est une réponse, pas une mise
en équation, et le message le dit. Le pavé offre « x », « + » et « = ».

**9.7.** Chaque membre a deux ou trois termes (cinq au moins en tout), et deux
membres écrits pareil sont refusés au tirage : 2x + 3 = 2x + 3 se verrait sans
calcul. Les trois cas sortent dans chaque séance, dans un ordre tiré. La ligne
« Sa solution : x = … » ne se montre que si l'élève choisit « une seule
solution » — ou après la correction, si l'équation en a une ; sur une équation
sans solution unique, elle n'est jamais jugée.

**9.8.** Les fractions de départ sont irréductibles et rangées sous a/b, c/d,
e/f, g/h : le contrôle « les fractions de départ d'un calcul de fractions sont
irréductibles » les lit (l'identifiant contient « fraction »). La page écrit le
regroupement ; l'élève calcule le facteur et le nombre (toute fraction égale
acceptée), l'inverse (idem), puis la solution, qui doit être IRRÉDUCTIBLE —
une fraction égale mais non simplifiée est fausse, et le message dit
« simplifie ». La solution n'est jamais entière (le dénominateur vide d'une
fraction empilée n'aurait pas eu de sens). Les fractions grises de la ligne
« x = B ÷ A » sont des reflets des cases (`eqxMir`) qui prennent la correction
en vert quand la case source est fausse.

**9.9.** La copie est cohérente avec son erreur : les lignes suivantes
découlent de la ligne fausse, comme sur une vraie copie. Cinq genres d'erreur,
un par question dans l'ordre tiré : un terme qui change de côté sans changer de
signe (ligne ①), un signe faux en regroupant (②), le facteur soustrait au lieu
de diviser (③), la fraction à l'envers (③), le signe du quotient (④). Le tirage
écarte une copie fausse qui tomberait par hasard sur la bonne solution.

**9.10.** Trois sortes : un programme et son résultat ; deux programmes au même
résultat ; un programme qui ajoute le nombre de départ, comparé au double
(triple…) de ce nombre augmenté ou diminué d'un entier. La vérification n'est
pas le résultat donné par l'énoncé (ce serait le recopier) : pour un programme
seul, c'est le nombre obtenu après « multiplier par a ».

**9.11 et 9.12.** Huit situations (`EQC_SIT`) : cinéma avec abonnement, deux
loueurs, triangle, âges, deux tirelires, trois entiers consécutifs, deux cuves,
rectangle (v755).
Chacune range ses nombres et la solution, et dit son inconnue, son équation et
sa question finale. Le 9.12 fabrique ses trois pièges sur l'équation juste :
le x posé sur le mauvais nombre, un signe changé, un x oublié, les
coefficients de x échangés d'un membre à l'autre ; un piège équivalent à la
bonne équation ou à un autre piège, ou sans x après regroupement, est écarté.

**La conclusion du 9.11 répond à la question de l'énoncé (v743, novembre
2026).** « Quel âge a Léa ? » se concluait « La mère de Léa a … ans » : la case
finale demandait un autre nombre que celui de la question (signalé par
Turquet). Même défaut sur quatre autres situations — « Pour combien de
séances… ? » concluait par le prix payé, les loueurs par le prix, les
tirelires par la somme, les cuves par le volume. Chacune conclut désormais par
ce que demande l'énoncé (« Léa a … ans », « Les deux tarifs sont égaux pour …
séances », …). Le triangle (« Combien mesure chaque côté ? ») et les entiers
consécutifs gardent leur dernière valeur à calculer, le plus grand côté et le
plus grand nombre, qui fait partie de la réponse. La phrase de « pourquoi »
ne met plus en minuscule l'initiale d'un prénom (« léa a »).

**La résolution étape par étape (9.10, 9.11, 9.12 — v747, novembre 2026).**
Demande de Turquet : « l'élève doit pouvoir résoudre les équations étape par
étape en complétant des cases avant et après le = « … = … », on acceptera toute
équation équivalente, on aura le droit de sauter les étapes ». Entre la mise en
équation (ou le choix de la lettre, au 9.12) et « Donc : x = … », le moteur
commun pose jusqu'à six lignes `… = …` (`eqxEtapesHTML`, déclarées par
`etapes` et `apres` dans `EQX[kind]`). Une ligne s'ouvre quand la précédente
est commencée ; Entrée passe d'une case à la suivante, lignes d'étapes
comprises. Chaque ligne complète est jugée équivalente ou non à l'équation du
problème (`eqxEtapeJuste` : même lecture que la case d'équation, A ≠ 0 et
A·B′ = A′·B) — la forme résolue « x = 7 » ou « x = 28/4 » est acceptée ici,
c'est une étape. Une ligne à moitié remplie n'est pas jugée (une case vide ne
rougit jamais).

**Facultatives, donc hors note.** Les cases portent `.hors-note` : sauter les
étapes ne coûte rien, et `#confirmer-vides` ne demande rien pour elles. Une
ligne fausse rougit, le message le dit (« L'étape 2 n'est pas équivalente… »,
même quand la solution est juste) ; en soutien, elle bloque comme une case
fausse, et « Passer à la suite » reste offert. Les étapes se jugent contre
l'équation JUSTE du problème, pas contre celle que l'élève a écrite ou
choisie : une étape tirée d'une mauvaise mise en équation rougit.
**Le rectangle, les dessins, toutes les situations (9.11, 9.12 — v755 ; le 1.10, le 9.10, le 6.7.1, le thème SNT et le 1.12 avaient pris les v750 à v754 sur `main` pendant les contrôles,
novembre 2026).** Demande de Turquet : « dans le 9.11 faire aussi un exercice
avec le périmètre d'un rectangle ; quand on a un problème avec un triangle ou
un rectangle, faire un dessin avec les longueurs exprimées en fonction de x
sur les côtés ; faire en sorte que tous les types de problème soient traités à
la suite ». Huitième situation (`EQC_SIT[7]`) : la largeur x, la longueur
x + m, le périmètre 4x + 2m. Le rectangle avait été écarté parce que
2(x + m) + 2x se développe ; il entre en écrivant ses QUATRE côtés à la suite
— x + x + m + x + x + m —, sans parenthèses, comme le triangle. La conclusion
répond à la question : « La longueur mesure … cm ».
Une situation peut porter `fig(q)` : le triangle et le rectangle en ont une
(`eqcFigTriangle`, `eqcFigRectangle`), posée en tête du bloc par `eqcFig`
au 9.11 comme au 9.12. Chaque côté porte sa longueur en fonction de x, le x
dans un `tspan` en KaTeX_Math (`.eqc-x`) ; les quatre côtés du rectangle
sont écrits, avec leurs angles droits. Le dessin suit les vraies longueurs
(le triangle a sa plus longue côte pour base, son troisième sommet par les
longueurs), sans qu'aucune valeur n'y soit écrite.
Une séance tire chaque situation UNE fois, dans un ordre tiré : huit
questions par défaut au 9.11 (cinq avant) et au 9.12 (six avant) ; le
réglage « Questions » d'un devoir reste maître.
**Une division en chaîne, et toutes les valeurs demandées (9.11 — v759,
novembre 2026).** Demande de Turquet, une capture à l'appui : « je veux que
l'on puisse écrire une division sous forme fractionnaire dans les champs de
saisie avec = et le résultat de la division » (« x = 21/3=7 ») ; « si
l'énoncé demande la longueur des trois côtés il faut que l'élève puisse les
écrire à la fin ».
Un membre d'étape, la case « Donc : x = » et les cases de réponse se lisent
en CHAÎNE (`eqxChaine`) : chaque maillon séparé par « = » doit valoir le
précédent (même coefficient de x, même nombre), et le dernier maillon est le
membre retenu ; une case-nombre lit sa valeur par `eqxValeur` (« 21/3=7 »,
« 15+5=20 »). Une chaîne fausse (« 30/3=11 ») rend l'étape ou la case
fausse, et le message la nomme : « « 30/3=11 » est faux : 30/3 = 10 »
(`eqxChainePourquoi`). Les lignes d'étapes du 9.10 et du 9.12, qui partagent
le juge, l'acceptent aussi. Les cases de la solution et des réponses
s'élargissent avec ce qu'on y écrit (`.eqx-chin`), et le pavé des tablettes
offre « / » et « = ».
`reps(q)` remplace `q2(q)` : une situation rend la liste des valeurs que
demande son énoncé, une case chacune (`eqc-V`, `eqc-V2`, `eqc-V3`). Le
triangle (« Combien mesure chaque côté ? ») demande les trois côtés, le
rectangle (« Quelles sont les dimensions ? ») la largeur et la longueur, les
trois entiers consécutifs les trois nombres ; les autres situations gardent
leur seule réponse.

Le banc du 9.12 a trouvé, à la fusion de main, un « −117/−9 = 13 » juste
peint en rouge : `eqxLitMembre` coupait chaque « − » en soustraction, si bien
qu'un diviseur négatif laissait « −117/ » et « −9 » en deux termes illisibles.
Un « − » qui suit « × » ou « / » est désormais le signe de son facteur
(« 2 × −3 », « −117/−9 ») ; « 3 − /2 » et « 4/−2x » restent illisibles.


**Au 9.12, la case qui nomme l'équation se juge dès le choix, et ferme la
résolution tant qu'elle est fausse (v757, novembre 2026).** Demande de
Turquet : « mettre en rouge la case qui nomme [l'équation] quand c'est faux
et bleu sinon. L'élève ne peut pas commencer sa résolution tant que la case
n'est pas bleue. » `EQX.eqk.maj` (le crochet `maj` du moteur commun) peint
la liste `eqk-C` à chaque choix, dans TOUS les modes — entraînement compris :
c'est la porte de la résolution, pas une réponse qu'on cacherait jusqu'à
« Vérifier ». Tant qu'elle n'est pas bleue, les lignes d'étapes et la case
de la solution sont `disabled` (grisées), et une phrase le dit (« Choisis
d'abord la bonne équation… »). Après la vérification, `maj` ne touche à rien
(`fin` ou `test.locked`) : `corrChoix` garde la main sur la correction. Une
liste rendue vide ne se peint pas (une case vide ne rougit jamais). Exécuté
dans Chromium, entraînement et soutien : départ fermé, choix faux rouge et
fermé, choix juste bleu et ouvert, copie juste comptée 2 / 2.

## {equation-resoudre-libre} — résoudre ax + b = cx + d ligne par ligne, sans étapes imposées (Seconde, 9.13, novembre 2026, v749 — le 1.10 avait pris les v747 et v748 sur `main` pendant les contrôles)

**D'où il vient.** Demande de Turquet : « créer un exercice comme le 9.5,
mais sans les étapes détaillées, pas de flèche et d'accolades. L'élève doit
pouvoir résoudre les équations étape par étape en complétant des cases avant
et après le = « ....... = ...... », on acceptera toute équation
équivalente, on aura le droit de sauter les étapes. » Kind `eqw`, ajouté
après le 9.12 : rien n'est renuméroté. Un moteur à lui (`renderEqwTest`,
`checkEqwAnswer`…), qui reprend les lecteurs du moteur `eqx` (9.7 à 9.12) et
l'écriture des membres du 9.5 (`eqeMembres`, `eqeTermeTxt`).

**Les lignes.** L'équation, puis « Donc : [membre de gauche] = [membre de
droite] », dans une grille à quatre colonnes : les « = » tombent l'un sous
l'autre sans rien mesurer. Une seule ligne au départ. Entrée dans le membre
de gauche passe au membre de droite ; Entrée au bout d'une ligne remplie en
ouvre une autre (le bouton « + Ajouter une ligne » fait de même au doigt —
pas « Ligne suivante » : le mot « suivant » est celui que `#passer-soutien`
lit comme un bouton pour avancer) ; Entrée au bout d'une ligne finale
« x = nombre » vérifie ; ⌫ dans une ligne vide la retire. Ces touches sont
prises sur la FENÊTRE, en capture, comme au 6.5 de la Première : la porte
des cases vides (`#confirmer-vides`) écoute Entrée sur le document. Le
nombre de lignes vit dans `test.eqwN` : il part avec la pause, le rendu
refait autant de lignes, puis `restoreBoxes()` les remplit. Les lignes
ajoutées portent `data-facultatif` : la boîte des cases vides ne réclame que
la première. Les cases sont du texte (`data-pave-plus="x + /"`), le x en
ApfX ; « 32/8 », « 32 ÷ 8 », « 8 × x » se lisent.

**Le juge** (`eqwJugeLigne`). Une ligne est juste si `eqxLitEquation` la
lit (sommes de k·x et de nombres, « × », division par un nombre, sans
parenthèses) et que sa solution unique est celle de l'équation de départ —
aucune étape n'est imposée, n'importe quelle équation équivalente passe,
« x = 4 » dès la première ligne aussi. Deux points par question : « les
lignes » (toutes les lignes écrites sont justes) et « la fin » (la dernière
est « x = nombre » ou « nombre = x », juste ; « x = 32/8 » est juste mais
pas finie, et le message dit de calculer). La note de chaque question
(`pts`, `cases:2`) est posée par le juge, pas par le compte des cases de
l'écran : une ligne a deux cases, et la fin n'en a aucune.

**La correction.** La ligne juste en bleu (ses deux cases), la fausse en
rouge, une case vide jamais — une ligne à un seul membre ne rougit que dans
le membre écrit. Aucune ligne écrite : la solution type (`eqwModele`,
« ax − cx = d − b », « Ax = B », « x = B/A » — le signe au numérateur —,
« x = S ») s'écrit en vert. Un calcul qui ne va pas au bout reçoit
« x = S » en vert sous ses lignes. Le message nomme la première ligne
fausse, et sa solution quand elle se lit simplement. En soutien, une ligne
se colore dès que ses deux membres sont écrits et validés, rien ne se fige,
et « Passer à la suite » corrige comme en entraînement.

**Le tirage.** ax + b = cx + d, comme au 9.5 : A = a − c de ±2 à ±9
(négatif une fois sur quatre), une solution entière non nulle de −10 à 10,
|c| ≤ 12, |a| ≤ 15, |b| ≤ 25, |d| ≤ 30, aucun terme nul, l'ordre de chaque
membre tiré. Six questions, réglables par le devoir, `distincte()` sur
(a, b, c, d).

**Le 9.10 ne fait plus vérifier (v751, novembre 2026).** Demande de Turquet :
« dans le 9.10 ne pas faire la vérification à la fin ». La case « Vérification :
avec ce nombre, … on obtient » est retirée avec son juge (`eqpVerif`), son
message, sa ligne dans la réponse attendue et dans le contexte de l'aide ; le
rappel de cours ne dit plus « on vérifie ». Deux cases par question :
l'équation et la solution, plus les étapes facultatives.

**Les côtés dans l'ordre qu'on veut, tous les types à la suite, et « …/… = … »
dans chaque case de solution (9.7 à 9.12 — v770, novembre 2026).** Trois
demandes de Turquet, le même jour, une capture à l'appui : un triangle où
l'élève avait écrit 15, 12, 8 au lieu de 8, 12, 15 voyait deux côtés justes
rougir. « accepter n'importe quel ordre pour les 3 côtés » ; « alterner tous
les types d'exercices » ; « dans le 9.12 accepter aussi les divisions
fractionnaires dans les cases avec un égale et la solution de la division ».

*L'ordre libre.* Une situation porte `libre:true` (le triangle seul : la
largeur et la longueur d'un rectangle, le premier des trois entiers
consécutifs ont chacun un sens). `eqcAffecte(q)` juge les cases dans leur
ordre : chacune prend une valeur attendue pas encore prise ; une case fausse
ou vide reçoit en vert la première valeur restée libre — 15, 99, 8 pour 8,
12, 15 donne 15 juste, 99 faux corrigé en 12, 8 juste ; 7, 7, 12 pour 7, 8,
12 ne compte le 7 qu'une fois.

*L'alternance.* `eqxAlterne(types, nb)` tire tous les types par tours
mélangés, et retourne le premier d'un tour quand il répète le dernier du tour
précédent : deux questions qui se suivent n'ont jamais le même type, même au
delà d'un tour (le 9.7 et le 9.10 posent six questions sur trois types ; un
devoir peut en demander vingt). Les 9.7, 9.9, 9.10, 9.11 et 9.12 tirent par
elle ; 20 000 tirages par forme, zéro répétition, chaque tour complet.

*Les chaînes.* `eqxNum` lit une case qui porte un « = » par `eqxValeur` :
chaque membre doit valoir la même chose, et la valeur est la dernière. Les
cases de solution des 9.7, 9.9, 9.10 et 9.12 prennent le format des chaînes
(`eqx-chin`, pavé « + / = »). Une chaîne fausse se nomme désormais dans le
moteur commun (`eqxCheck`) — seulement sur une case `eqx-chin`, sans quoi une
équation fausse (« x + 3 = 10 ») se lirait comme une chaîne d'égalités
illisible.

*Et le 9.13, le même jour* : « dans le 9.13 accepter aussi les divisions
fractionnaires dans les cases avec un égale et la solution de la division ».
Chaque membre d'une ligne passe d'abord par `eqxChaine` : « x = 32/8=4 » se lit
« x = 4 », et finit le calcul ; « x = −20/2=−9 » est faux, et le message le
nomme (« À la ligne 2, « −20/2=−9 » est faux : −20/2 = −10. ») au lieu de dire
la ligne non équivalente. Le pavé des tablettes y gagne « = ». Le « calcule … »
du message de fin montre le dernier maillon de la chaîne.

## Le 9.8 : la parenthèse autour des fractions à leur hauteur (novembre 2026, v776)

Le contrôle universel posé par la PR 1271 (« une parenthèse qui entoure une
fraction est à sa hauteur (.par-case) ») a rougi `main` sur le 9.8 :
« ( −8/3 − 2/3 ) x » s'écrivait avec une `.eqx-par` de 1,5 em, 39 px pour des
fractions de 60 px. Les deux parenthèses prennent la classe commune
`par-case par-frac` (71 px, mesurés dans Chromium sur six tirages) et
`.eqx-par`, qui ne servait plus qu'à elles, est retirée.

**Trois nombres consécutifs : « On veut donc que… », puis la vérification
(9.11 et 9.12 — v777, novembre 2026).** Demande de Turquet : sous la définition
de x, la page écrit « On veut donc que : x + le suivant de x + le suivant du
suivant de x = S » (`veut` de la situation 5, `eqcIncHTML`) ; à la fin, l'élève
vérifie : « x + le suivant de x + le suivant du suivant de x = … + … + … = … ».
Quatre cases (`eqc-W1`…`W4`, `eqk-W1`…`W4`, `eqcVerifCases`), x, x + 1, x + 2
puis la somme de l'énoncé, jugées par `eqxValeur` (la dernière accepte une
chaîne « … = … »). Elles comptent dans la note comme les autres. Au 9.12, elles
restent fermées avec la résolution tant que la bonne équation n'est pas
choisie (`maj`). Une vérification fausse se nomme : « Vérifie avec x = 35 :
35 + 36 + 37 = 108, la somme de l'énoncé. » Les autres situations ne changent
pas : `verif` et `veut` ne sont posés que sur la situation 5.

## Le facteur qui descend au dénominateur : seul le coefficient est entouré (décembre 2026, Seconde v780)

**La demande** (Turquet, sur une capture du 11.1) : « entourer uniquement le
coefficient du x, sans le x, quand on le met en bas au dénominateur ; faire
cette correction pour tous les exercices avec résolution d'équation où il y a
un coefficient entouré de x qui doit aller en bas avec une flèche ». Relevé
dans les trois pages : seuls le 9.3 (`eqf`, « Donc : (2x) = … ») et le moteur
`faf` (11.1 de la Seconde, 9.3 de la Première) entouraient « ax » entier. Le
9.4 (`eqm`, `R('r2',[K()])`), le 9.6 (`eqb`, « A × x ») et le tracer de droite
de la Première (`trd-cercle-a`) n'entouraient déjà que le coefficient ; la
Terminale n'a pas cette figure. Le cercle (`eqfC2`, `fafC2`) ne porte plus que
le nombre, signe compris (« −2 »), le x suit hors du cercle, et la flèche part
du MILIEU du cercle (elle partait à 18 % de sa largeur, pour ne pas traverser
le x de la ligne 4 : le cercle n'enjambe plus le x, son milieu est à gauche).

## Les flèches contournent les écritures (décembre 2026, Seconde v782)

Turquet, sur une capture du 9.3 : la flèche du « 2 » entouré passait sur le
« x = » de la ligne du dessous. Tous les tracés du thème (9.1, 9.3, 9.4, 9.5,
9.6) passent désormais par `flecheSansEcriture()`, et le banc navigateur
mesure toute flèche de tout écran — voir
`docs/journal/11-aides-et-interface.md`, « Une flèche ne passe jamais sur une
écriture ».

## {equation-moins-aide} — la fiche du 9.6, de moins en moins aidée (Seconde, 9.14, décembre 2026, v858)

**D'où il vient.** Demande de Turquet : « fais un exercice en seconde comme le
9.6 avec le plug-in 1 » — une bibliothèque de méthodes pédagogiques, non
installée ce jour-là. Deux de ses méthodes, montrées à Turquet sur un exemple,
sont appliquées sans elle : les étapes qui disparaissent et les indices
progressifs. L'erreur à trouver n'est pas reprise, le 9.9 la fait déjà. Kind
`eqh`, ajouté en fin de thème : rien n'est renuméroté.

**L'aide diminue** (`q.niv`, `EQH_DEMANDE`). La fiche est celle du 9.6, lignes,
flèches, accolades et miroirs. À écrire : 1. la fraction et la solution, chaque
ligne déjà faite portant sa raison à droite (cachée sous 900 px) ; 2. + les
membres regroupés ; 3. + le terme en x ; 4. + le nombre, soit les six cases du
9.6 ; 5. les mêmes, sans terme entouré, flèche ni accolade. Un devoir qui
change le nombre de questions garde les deux bouts de l'échelle (`eqhNiv`). Le
nombre devant x est positif aux trois premiers niveaux. 23 cases sur cinq
questions.

**Les indices** (`eqhIndices`) : une question, la règle, puis le calcul à finir.
Jamais la réponse, aucun point retiré ; `q.ind` les compte (la pause les garde)
et le professeur lit « indices lus : n ». L'indice porte sur la case où l'élève
écrit, ou sur la première case VIDE d'avant — jamais sur « la première fausse »,
ce serait la désigner. Le calcul du troisième reprend ce que l'élève a écrit
au-dessus : il ne révèle pas la réponse d'une autre case.

**Le juge.** Des champs MathLive lus par `driLire()` (11.16) : « 15+1=16 » est
juste, « 15+1 » demande d'aller au bout. Le message de la case fausse est celui
du 9.6 (`eqbPourquoi`), les flèches aussi (`eqbTracer`, qui prend un hôte).

**Vu au premier essai** : sur téléphone, la fiche dépassait de 36 px et « Donc : »
était coupé ; sous 480 px il s'efface et les cases maigrissent.
