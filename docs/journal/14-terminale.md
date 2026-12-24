# Terminale — dérivées, suites, récurrences et TVI

Chronique du projet — pourquoi cette règle existe, ce qu'elle a coûté,
par quel sabotage elle a été éprouvée. Les règles qui valent à chaque
tour vivent dans `CLAUDE.md` ; ce fichier garde le détail et les preuves.

---

**Associer f à f′, sans une seule formule.** {associer-derivee} (Terminale,
thème Dérivée, demande de Turquet, août 2026) est repris de la fiche 9 : a) une
courbe de f dont on déduit le tableau — signe de f′, variations —, b) une
courbe de f′ dont on déduit le MÊME tableau, c) la question de la fiche : ces
deux courbes sont-elles COMPATIBLES ? Une séance = deux paires, l'une
compatible et l'autre non — sans quoi l'élève apprendrait que la réponse est
toujours du même côté —, à rang mélangé, chacune en trois questions sur les
mêmes dessins conservés.
**Le dessin est le moteur de courbes de {lecture-variations} de la Seconde,
PORTÉ au caractère près** — cinq fonctions (lvPickSubset, lvGenPts, lvAnalyze,
lvTangents, lvPath) comparées entre les deux fichiers par un contrôle, la
leçon de mlFeuille — et le tableau est celui d'{etude-fonction} (efTableHTML,
efArrowChange, mêmes ids `ef-*`) : chaque rendu VIDE les hôtes des autres
écrans, le piège documenté du tableau fantôme. La bonne réponse n'est jamais
rangée à côté de la question : la question ne porte que les deux courbes, et
la compatibilité est la COMPARAISON des deux tables, recalculées par les
fonctions qui corrigent.
**L'incompatible se fabrique en MUTANT la vraie table de f** — signes opposés,
un zéro décalé, un zéro de plus ou de moins — puis la paire est REVÉRIFIÉE par
la fonction qui corrigera : une mutation qui ne mute rien ferait dire « non »
à un élève qui a raison. Les zéros de f′ changent de signe (un zéro sans
changement n'est pas un extremum), jamais voisins (le segment entier serait
posé sur l'axe — la leçon des solutions voisines d'{equation-graphique}),
jamais au bord.
**Une case vide ne rougit jamais — tenue ici dès le premier jour.** Le 5.2,
copié au départ, marque tout ce qu'il voit et vit pour cela dans la liste des
dispenses du banc navigateur (`casesVides.sans`) ; l'exercice neuf n'y entre
pas : rien n'est peint tant que la copie est vide, et une case vide ne reçoit
aucune couleur avant le verrouillage. C'est le contrôle universel du banc
navigateur qui l'a vu, à la première visite.
**Et la correction est celle de la convention COMMUNE (`corrCase`), pas la
révélation en vert du 5.2.** Le premier jet révélait tout en VERT : « 7 cases
justes sur 8 » sous un tableau entièrement vert — l'écran contredisait le
message, et on ne voyait plus quelle case reprendre (signalé par Turquet sur
une capture, août 2026). La case fausse RESTE rouge avec la saisie de
l'élève, la bonne réponse s'affiche en bleu à côté (badge `mf-cor`, calé près
de SON menu pour les flèches — inséré dans le flux, il s'empilait au coin du
tableau), la case vide est remplie en bleu. Et la famille `s1-in` n'avait
AUCUNE règle `.sol` : la leçon de `.itv-sel.sol`, revenue en Terminale — la
règle posée répare d'un coup tous les exercices qui remplissent une `s1-in`
vide. Éprouvé en le cassant treize fois — et le sabotage de la case vide est
d'abord resté vert : le bord n'est atteignable qu'en SOUTIEN, l'entraînement
le masque sous la correction — la leçon des sabotages impossibles, encore.

**Et le même savoir, à l'envers du QCM : choisir le tableau de f parmi
quatre.** {variations-depuis-derivee} (Terminale, thème Dérivée, demande de
Turquet, août 2026) est l'exercice 4 de la fiche 9 : la courbe de f′ donnée,
quatre tableaux de variations proposés, et les distracteurs sont les pièges
MÊMES de la fiche — celui qui lit les SOMMETS de f′ au lieu de ses zéros (le
« 3,25 » de la fiche est l'abscisse du sommet), celui qui INVERSE les sens,
celui dont un zéro manque ou s'est décalé. Des propositions qui différeraient
par autre chose se laisseraient éliminer sans lire la courbe — la leçon
d'{intervalles-inegalite}, et « à forme égale le rang change » aussi.
La question ne porte que la courbe, l'ordre et les indices des distracteurs
(on range l'indice, jamais l'objet) ; les quatre tableaux sont CONSTRUITS
depuis la courbe même, et la correction nomme le piège du tableau choisi.
Moteur d'{associer-derivee} réutilisé (afGraphSVG, afpZeros, afpCourbeDer),
tableau statique dessiné avec les classes du 5.2. Deux défauts attrapés par
le contrôle avant la mise en ligne : lvAnalyze compte les bords d'un PALIER
comme des sommets — le piège aurait listé un sommet que l'œil ne voit pas,
d'où afqSommets — et un garde-fou « sommet sur un zéro » qui n'écartait
jamais rien (une courbe traverse l'axe en montant, jamais en tournant) :
le cinquième garde-fou mort du projet, retiré, sabotage à l'appui. Éprouvé
en le cassant neuf fois.

**Le QCM de la fiche : le tableau de f′ ET de f, puis UNE SEULE affirmation vraie.**
{signe-derivee-qcm} (Terminale, thème Dérivée, demande de Turquet, septembre
2026 — « un exercice comme le pdf : l'élève complète le tableau de signe de
f'(x) avec les variations de f(x) sur la ligne suivante et répond au QCM, il
ne doit y avoir qu'une seule bonne réponse ») suit {variations-depuis-derivee}
au menu. On donne la COURBE de f′, l'élève complète le tableau — zéros, signes
de f′, flèches de f — puis choisit parmi quatre affirmations : « f admet un
minimum en 1 », « f admet un minimum en 0 », « f est décroissante sur
[−1 ; 1] », « f est décroissante sur [0 ; 2] », la fiche au mot près.
**Tout est repris, rien n'est recopié** : le dessin et la table lue sont ceux
d'{associer-derivee} (afGraphSVG, afpZeros, afpCourbeDer), le tableau celui du
5.3 (efTableHTML, ids ef-* partagés — un CINQUIÈME écran entre dans la règle
des hôtes vidés symétriquement, et le contrôle sème un fantôme pour l'exiger),
le sommet celui de {variations-depuis-derivee} (afqSommets).
**LES QUATRE NE DIFFÈRENT QUE PAR CE QUI FAIT L'ERREUR**, et ce sont les
pièges mêmes de la fiche : un extremum posé sur un SOMMET de f′ (c'est f′ qui
a un creux en 1, pas f — f′ ne s'y annule pas), le bon zéro pris pour le
mauvais GENRE (« minimum en 0 » là où f′ passe du + au − : un maximum), un
intervalle qui ENJAMBE un zéro (« décroissante sur [−1 ; 1] » quand f′ change
de signe en 0), le SENS inversé sur un bon intervalle. Deux affirmations sur
un extremum, deux sur un sens — la composition de la fiche — et la vraie est
tantôt de l'une, tantôt de l'autre famille, chaque visage deux fois par séance
en ordre mélangé ; à famille égale, son rang change.
**« UNE SEULE BONNE RÉPONSE » EST TENU PAR LA CONSTRUCTION, ET EXIGÉ PAR LE
CONTRÔLE — pas par un garde du tirage.** La question ne porte que la courbe
et les quatre affirmations — leur NATURE, jamais leur vérité ni le nom de
leur piège, qui seraient la réponse rangée à côté de la question — ;
sdqVrai() relit chacune sur la courbe pour juger l'élève, et sdqPourquoi()
retrouve le piège choisi de la même façon pour le NOMMER dans le retour.
Chaque famille de piège est fausse par définition (un sommet n'est pas un
zéro, l'autre genre au même zéro, un zéro strictement dans l'intervalle, le
signe contraire sur un morceau sans zéro) et les quatre sont distinctes par
construction : le garde qui relisait les quatre par sdqVrai avant de retenir
la question — le premier jet le portait — n'écartait donc JAMAIS rien, le
sabotage l'a montré en restant vert, et il est retiré, le QUINZIÈME garde-fou
mort du projet. Le contrôle refait la vérité de chaque affirmation par une
SECONDE arithmétique — sur les signes relus dans les valeurs de la courbe,
sans jamais appeler sdqVrai — et exige exactement une vraie sur chaque
tirage (une dérive de la construction, l'intervalle qui enjambe devenu un
vrai morceau, rougit en nommant les deux vraies), le piège du sommet sur
chaque question, la composition 2 + 2, les deux familles, le rang qui varie,
et construit sur le repli de la courbe les affirmations des deux familles
pour les juger de même : le premier repli, inventé à la main, posait son
« sommet » en −2 quand le creux de f′ est en −1 — la sonde l'a montré avant
le premier banc.
**Et la question ÉPINGLÉE du contrôle a dû porter la phrase de la fiche pour
atteindre le juge** : avec « croissante sur [−1 ; 1] », un sdqVrai qui
oublie le zéro intérieur restait vert en parlant d'autre chose — il lit le
signe au milieu, c'est-à-dire en 0, le zéro même, compté à droite, donc −,
et « croissante » y est fausse de toute façon. Avec « décroissante sur
[−1 ; 1] », la phrase de la fiche, le même sabotage fabrique deux vraies et
refuse la copie juste — la leçon du sabotage impossible, une fois de plus.
**« f admet un minimum en 2 » s'écrit comme sur la fiche**, sans « local » :
c'est la phrase du professeur, et le tableau ne dit rien des valeurs — l'élève
lit un changement de signe, la page juge la même chose.
**Le QCM se choisit au CLIC comme une carte** (la choisie s'entoure en encre
NEUTRE — jamais un verdict avant la vérification, à quatre propositions il
suffirait d'essayer, et la liste ne se colore pas en direct même en soutien,
là où les cases du tableau le font), la bonne choisie est bleue, la bonne
montrée verte, la fausse choisie rouge ; chaque case se juge seule, la case
vide ne rougit jamais, et le QCM COMPTE une case dans la note affichée
(6 cases sur la question épinglée : 5 du tableau, 1 du QCM). Les contrôles
universels des deux bancs ont couvert l'exercice au premier passage sans rien
déclarer. Dix sabotages, neuf rougissant en nommant leur défaut ; le dixième,
le garde mort ci-dessus, est resté vert et disait vrai.

**L'étiquette « Cf′ » se pose À CÔTÉ de la courbe, jamais dessus — et c'est
la courbe ÉCRITE qui décide de la place.** Signalé par Turquet (septembre
2026) sur le 2.8 : « le nom de la courbe Cf′ doit toujours être à côté de la
courbe et pas sur la courbe comme cela peut arriver de temps en temps ».
L'étiquette du dessin partagé des dérivées (`afGraphSVG` — le 2.6, le 2.7 et
le 2.8) était posée à une place FIXE, au-dessus du point d'abscisse −2 : chaque
fois que la courbe DESCEND entre −3 et −2, elle passe au-dessus de ce point,
exactement là où l'étiquette s'écrit. Mesuré avant tout correctif : 132
courbes sur 600 la portaient sur la courbe — « de temps en temps » était une
fois sur cinq.
**LA COURBE EST ÉCHANTILLONNÉE SUR LES BÉZIER MÊMES QUE `lvPath` ÉCRIT**
(`afEchantillons`, les tangentes de `lvTangents`) — aucune coordonnée
supposée, une échelle qui changerait resterait mesurée juste (la leçon du
schéma des intervalles) — et `afEtiquettePos` BALAIE le dessin par pas de
3 px : une place est bonne si sa boîte est dans le dessin, hors de l'axe des
x et de ses nombres, et À CÔTÉ de la courbe — entre 5 et 15 px de tout point
de la courbe, ni dessus ni loin ; parmi les bonnes, la plus proche du point où
la courbe ENTRE dans le dessin, là où l'œil la cherche.
**Le premier jet calait des places SUR LA HAUTEUR de la courbe, et la sonde
l'a renvoyé** : six abscisses, au-dessus puis au-dessous — 132 échecs sur 600
encore. Sur une courbe qui monte ou descend raide, une boîte de 30 px de large
calée sur un point est TRAVERSÉE par la courbe quelle que soit sa hauteur :
c'est à GAUCHE ou à DROITE de la courbe qu'il faut aller, et seul un balayage
le trouve. Sonde après correction, 600 courbes : distance minimale 5 px,
jamais plus de 15 px de la courbe, jamais plus de 32 px du point d'entrée,
0 recours au secours.
**La boîte de l'étiquette est celle que Chromium REND** — relevée par
`getBBox` sur du vrai Fredoka (17,5 px de large, 12,6 au-dessus de la ligne
de base, 5,5 dessous) et prise avec de la marge — jamais devinée : le premier
jet la supposait 12 px au-dessus, et le rendu débordait de 0,6 px.
**UN SEIZIÈME GARDE-FOU MORT y a été écrit, puis retiré** : la bande qui
écartait l'axe des y et ses nombres. L'étiquette se pose près du point
d'entrée, à 110 px de cet axe — retirer la bande n'a changé AUCUN placement
sur 3000 courbes, et le sabotage l'a montré en restant vert. C'est le
CONTRÔLE qui tient ce bord. La bande de l'axe des x, elle, est VIVANTE :
retirée, 44 étiquettes sur 400 tombent sur les nombres de l'axe.
**Deux bancs, la répartition habituelle.** jsdom ne fait AUCUNE confiance
au placement : il lit le SVG que la page ÉCRIT — la position du texte, le
chemin de la courbe, les lignes des axes —, rééchantillonne lui-même les
Bézier, et exige la boîte rendue à ≥ 3 px de la courbe (la marge moins la
tolérance de l'échantillonnage), ≤ 20 px (une étiquette posée dans un coin
ne nommerait plus rien), dans le dessin, hors des deux axes — sur 400 courbes,
le tirage du 2.8 et celui de la Seconde, dans les deux habillages. Le
NAVIGATEUR (« 6 tricies », déclaré par `etiquetteCourbe` dans
`tests/profils.js`) mesure ce que jsdom n'a pas — la POLICE : la boîte par
`getBBox`, la courbe par `getPointAtLength`, sur chacun des trois exercices
ouverts pour de vrai puis sur quarante courbes de plus dessinées par la
fonction même de la page, et une boîte non nulle (un CSS perdu rendrait
l'étiquette invisible sans qu'une erreur ne se lève).
Sept sabotages au banc jsdom, cinq rougissant en nommant leur défaut — la
place fixe d'avant (260 sur 400), la marge à zéro, la borne « ni loin »
retirée (« loin de la courbe (99 px) »), la bande de l'axe des x oubliée, la
courbe échantillonnée à ses seuls nœuds (201 sur 400 : la page se croit à
côté, le contrôle voit la courbe passer sous l'étiquette). **Les deux verts
disaient vrai** : le score inversé (« la plus loin possible ») reste vert
parce que la borne des 15 px tient « à côté » à elle seule — le score ne fait
qu'ORDONNER les bonnes places, et sans la borne il rougit ; et la bande de
l'axe des y est le garde mort ci-dessus. Un huitième ne rougit QU'AU
NAVIGATEUR : la police de l'étiquette doublée — jsdom, qui ne lit pas une
police, reste vert sur sa boîte supposée, et Chromium nomme la courbe sous
l'étiquette rendue.
**La Seconde portait le même défaut, et il a été corrigé depuis** (deux fois :
voir les deux paragraphes ci-dessous) : `lvGraphSVG` et `adrSVG` posaient leur
« Cf » à une place fixe — sondé : 160 courbes sur 300 le portaient sur la
courbe. La demande d'alors ne nommait que le 2.8 de la Terminale ; ce
paragraphe raconte l'histoire avec ce qu'on en savait ce jour-là.

**Puis la Seconde a suivi — par une AUTRE branche, le même jour, et avec un
contrôle qui va PARTOUT.** Une seconde capture de Turquet — le 5.4, « L'écriture
"Cf′" est toujours sur la courbe » — avait lancé une deuxième session sur le
même défaut pendant que la #253 corrigeait la Terminale : deux moteurs pour la
même étiquette sont nés le même jour. C'est celui de la #253, en ligne et
éprouvé, qui reste en Terminale ; la seconde branche n'a gardé que ce que la
#253 n'avait pas fait — la SECONDE, que le paragraphe ci-dessus laissait en
décision à prendre, et le contrôle universel.
**Le contrôle vit dans le banc navigateur, greffé sur la visite de TOUS les
exercices** (section « 9 ») : toute étiquette de courbe (« Cf », « Cf′ »,
« Cg » — classes `lv-cf`, `sv-cf`, `eqg-cg`) est mesurée contre les courbes
RENDUES de son dessin, chemins ET droites, parcourues au pas de 1,5 px
(`getPointAtLength`) ; aucun point ne doit tomber dans la boîte du texte,
rognée d'un pixel. Il ne remplace pas le « 6 tricies » de la #253 — qui tient
en plus « ni loin » et la boîte de la police — : il tient le bord COMMUN sur
les trois niveaux, les dessins que personne n'avait déclarés (`tvgSVG`, le
repère du 4.5) et l'exercice à courbe qu'on ajoutera demain. C'est la règle du
projet : un défaut vu dans un coin devient un contrôle qui va partout.
**Et il en a trouvé VINGT en Seconde à sa première visite**, sur deux dessins
qui posaient leur « Cf » à une place fixe — `lvGraphSVG` (9 px au-dessus du
deuxième nœud du morceau) et `adrSVG` (le grand dessin). La sonde a mesuré le
fichier en ligne avant d'y toucher : sur 150 tirages, 63 étiquettes sur la
courbe pour le petit dessin, 69 sur un morceau (et 51 posées sur une
GRADUATION), 39 et 46 pour le grand — un défaut sur trois ou quatre.
**La pose se CHOISIT** (`lvEchantillon`, `etqLibre`) : la spline que `lvPath`
ou `adrPath` trace est échantillonnée sur ses Bézier mêmes, et des places sont
CONSTRUITES 4 px au-dessus du point le plus HAUT de la courbe sur toute
l'étendue de la boîte (ou au-dessous du plus bas), à des abscisses candidates
— les bouts du MORCEAU d'abord (une courbe qui n'existe que de −1 à 2 n'a rien
à offrir en −3), puis vers le centre — ; la première qui tient dans le cadre
sans mordre un axe ni ses graduations est retenue. **C'est un AUTRE moteur que
celui de la Terminale, et c'est nommé plutôt que tu** : la #253 balaie le
dessin et cherche « à côté » — 5 à 15 px, près du point d'entrée — sur UNE
courbe de sept nœuds ; la Seconde a des morceaux, treize nœuds, et deux courbes
qui se disputent un dessin de 258 px. La leçon de la #253 sur les « places
calées sur la hauteur » ne s'applique pas ici : une place est construite
au-dessus du plus haut point sur toute la LARGEUR de la boîte, pas calée sur
un point — une courbe raide ne la traverse pas. Le contrôle universel tient la
règle commune aux deux moteurs, et le dire vaut mieux que de le taire.
**Une constante ne se hisse pas, une fonction si — et la page entière est
morte au chargement.** `ETQ_W` posée à côté du moteur de courbes tombait dans
sa zone morte : le rappel de cours du 2.4 (`RAP_ING`) DESSINE au chargement
avec `lvGraphSVG`, bien avant que la ligne de la constante ne s'exécute —
« Cannot access 'ETQ_W' before initialization », et le bloc de script
s'arrête là, tout ce qui suit n'existe plus. Le commentaire de `RAP_ING` le
disait déjà en toutes lettres (« toutes les fonctions appelées ici sont des
déclarations, donc hissées ») : la règle valait pour une constante ajoutée
quatre mille lignes plus loin, et rien d'autre que le banc ne pouvait le
voir — c'est `npm test` qui l'a nommé, à la première exécution, avant la sonde
(« RAPPELS_ID before initialization », la page entière rouge). La constante
vit donc AVANT `RAP_ING`.

**Puis « Cg » est venue à son tour, et l'AUTRE courbe est devenue un
obstacle.** Le banc navigateur l'a nommée le jour même où « Cf » a été
corrigée — « Cg posée sur sa courbe », sur {lecture-deux-courbes} et
{equation-graphique}. Les trois poses de la seconde courbe — la droite de g du
2.5 (`eqgExtra`) et de la synthèse (`synDessus`), la spline de g du 2.6
(`ifgExtra`) — choisissaient un point une fois pour toutes, un demi-carreau
au-dessus du bout droit ; et une étiquette libre de SA courbe peut tomber sur
l'AUTRE, ou sur « Cf ». La sonde a mesuré le fichier en ligne avant d'y
toucher, sur 150 tirages par dessin : au 2.5, « Cf » sur une courbe 105 fois
et « Cg » 71 ; au 2.6, 92 et 79, plus 51 « Cg » posées sur une graduation ; à
la synthèse, 61 et 65 — plus d'une étiquette sur deux, parce que le premier
correctif n'évitait que la courbe de f, jamais celle de g.
`etqLibre` apprend donc des OBSTACLES — un sixième paramètre, facultatif — :
la boîte ne recouvre ni un point de l'autre courbe ni l'étiquette déjà posée. Le
dessin reçoit la courbe de g en obstacle pour poser « Cf » (`lvGraphSVG` et
`adrSVG` ont gagné un dernier paramètre `obst`) et transmet la BOÎTE de
« Cf » à ce qui dessine par-dessus — le troisième argument des fonctions
`extra`/`dessus`, qu'un dessin sans étiquette ignore ; `cgEtiquette` pose
« Cg » par le même chemin, la courbe de f et cette boîte en obstacles, le
cadre RELU dans les sx/sy mêmes du dessin (`lvCadre`) plutôt que recopié.
**Le contrôle mesure aussi les DROITES** (`line.eqg-g`) : il ne regardait que
les chemins, et une « Cg » posée sur la droite du 2.5 lui échappait.
**Et le repli a dû devenir la place la MOINS MAUVAISE.** Cinq abscisses
candidates laissaient, au 2.6, une étiquette sur seize au repli — deux
courbes et deux étiquettes se disputent un dessin de 258 px —, et le repli
prenait la PREMIÈRE place, ramenée dans le cadre : sur la courbe, ou sur une
graduation (9 « Cf » et 9 graduations sur 150, mesurés après le premier
jet). Les candidats vont désormais par demi-graduation jusqu'au centre
(`etqCandidats`, les bouts d'abord — le droit pour « Cg », où elle a toujours
été), et faute de place libre `etqLibre` choisit la boîte qui contient le
moins de points de courbe, un axe recouvert comptant pour beaucoup.
Après correction, la sonde rend ZÉRO sur 300 tirages de chacun des quatre
dessins — la scène et les cartes du 2.5, le 2.6, la synthèse — : aucune
étiquette sur une courbe, aucune sur une graduation, aucune sur l'autre
étiquette, et le banc navigateur est vert sur les trois niveaux.
**Deux sabotages au banc navigateur, chacun rougissant en nommant son
défaut** — « Cg » posée en plein milieu de sa courbe, SANS hasard (le banc
nomme {lecture-deux-courbes}, {equation-graphique} et {synthese-fonction} :
l'ancienne pose, elle, n'atteignait sa cible qu'une fois sur deux, et un
sabotage intermittent ne dit rien du contrôle visé), et la droite de g
retirée des obstacles de « Cf », qui rougit sur {equation-graphique}. Mais
un obstacle retiré ne fait tomber l'étiquette dessus qu'un tirage sur deux
ou sur quatre : ces sabotages-là se COMPTENT à la sonde plutôt qu'au banc —
la droite de g retirée des obstacles de « Cf » remet 63 « Cf » sur 150 sur
une courbe au 2.5 ; les obstacles retirés de la pose de « Cg » en remettent
36 au 2.5, 30 au 2.6 et 18 à la synthèse, et une fois « Cg » sur « Cf ».
Compté sur 150 tirages, un sabotage dit exactement ce qu'il retire.

**Puis « à côté » a voulu dire À CÔTÉ, avec de l'air — et la boîte supposée
était le défaut.** Demande de Turquet (septembre 2026) : « même chose en
seconde », après le dessin des dérivées de la Terminale. **La sonde a mesuré
avant qu'on ne touche à quoi que ce soit, et elle a redressé la demande** :
les étiquettes de la Seconde ne se posaient DÉJÀ plus sur leur courbe — le
paragraphe ci-dessus tient, zéro sur 4 800 étiquettes — mais elles la
FRÔLAIENT : 684 sur 1200 à moins de 3 px, médiane 2,8 px sur le petit dessin,
minimum 1,1 px. Ce n'est pas la règle de la Terminale, qui garantit 5 px
d'air ; et le contrôle universel, qui demande « aucun point de courbe DANS la
boîte », restait vert à bon droit sur un dessin où le nom touche la courbe.
**LA CAUSE EST LA BOÎTE SUPPOSÉE, la leçon de la Terminale payée une seconde
fois.** `ETQ_W`/`ETQ_H` valaient 30 × 17 avec la ligne de base 13 px sous le
haut ; relevée au `getBBox` sur les VRAIES polices — Nunito 800 italique 15 px
pour « Cf », Fredoka 700 pour « Cg » —, l'encre fait 15,5 px de large, 15 px
AU-DESSUS de la ligne de base et 6,2 px dessous. La boîte qu'`etqLibre`
écartait était donc 2 px trop haute et 2,2 px trop basse : l'encre débordait
des deux côtés, et les 4 px d'air se réduisaient à moins de 2. Elle épouse
l'encre désormais (`ETQ_MONTEE`, `ETQ_DESCENTE`, et `ETQ_W` à 16), et l'air
est `ETQ_MARGE` — 5 px, la marge du dessin de la Terminale — et lui seul.
**Une largeur réservée plus LARGE que l'encre n'est pas une précaution** :
elle desserre en silence la borne « ni loin » du balayage, qui se mesure sur
la boîte réservée quand le contrôle mesure l'encre — 15 px garantis devenaient
17 mesurés, et le banc accusait une page juste. Le sabotage la remet, et il
rougit.
**LA BANDE HORIZONTALE COMPTAIT POUR 2 px, ET C'ÉTAIT LE SECOND TIERS DU
DÉFAUT.** Une place est construite `ETQ_MARGE` au-dessus du point le plus haut
de la courbe sur la LARGEUR de la boîte — mais cette largeur était élargie de
2 px seulement : un point JUSTE hors de la bande n'est contraint par rien
verticalement, il peut se poser à la hauteur de l'étiquette, et ces 2 px sont
alors tout ce qui l'en sépare. La bande s'élargit de `ETQ_MARGE`, et 28
étiquettes de plus quittent la courbe.
**UN ÉCHANTILLON DOUBLÉ Y A ÉTÉ ÉCRIT, PUIS RETIRÉ** — 60 points par segment
au lieu de 30. Il servait vraiment tant que le resserrement ci-dessous
existait : à marge 3, une étiquette sur 800 tombait à 2,8 px d'une courbe que
la page croyait à 3, l'écart entre le point échantillonné et le vrai extremum.
La marge revenue à 5 partout, ces 0,2 px ne coûtent plus rien : mesuré à
l'identique des deux côtés sur 14 600 étiquettes (minimum 5,0 px, zéro sous
3 px). Un garde-fou qui n'écarte plus rien fait croire qu'on vérifie quelque
chose ; son sabotage reste vert, et son vert dit vrai.
**ET LE BALAYAGE EST VENU DU CÔTÉ DE LA TERMINALE — c'est la part de la
demande qui se voit le mieux.** Les places d'`etqLibre` sont calées sur des
abscisses candidates (les bouts du morceau, puis vers le centre) ; sur le
dessin encombré du 2.6 — deux courbes et deux étiquettes dans 258 px —
aucune ne tenait à 5 px, et le REPLI prenait alors la place la moins
mauvaise, c'est-à-dire sans aucune marge garantie : elle tombait à côté par
chance, et une propriété heureuse n'est pas une propriété tenue. `etqLibre`
BALAIE donc le dessin avant de renoncer, comme le fait `afEtiquettePos` en
Terminale : pas de 4 px, la boîte à `ETQ_MARGE` au moins de toute courbe et
de tout obstacle, et parmi les places libres la plus proche du DÉBUT de la
courbe — là où l'œil cherche son nom. Il ne coûte rien d'ordinaire : sur
6 200 poses, il ne sert que 15 à 21 fois, toutes au 2.6, et le repli n'est
plus jamais atteint.
**Un RESSERREMENT de la marge y a été écrit, puis retiré — le garde-fou mort
de cette page.** Le premier jet réessayait à 4 px puis à 3 px avant de
renoncer, et il servait vraiment tant que le balayage n'existait pas (4
replis sur 300 dessins du 2.6, ramenés à zéro). Le balayage l'a rendu inutile
et même NUISIBLE : il trouve une place à 5 px là où les abscisses calées n'en
offrent aucune, si bien que le resserrement ne faisait plus que dégrader ce
qu'il croyait sauver — 3,4 px au plus juste au lieu de 5,0, mesuré sur 14 600
étiquettes, pour zéro repli des deux côtés. Son sabotage restait vert, et son
vert disait vrai.
**ET LA SONDE A ATTRAPÉ UN DÉFAUT DU BALAYAGE AVANT QUE LE MOINDRE TIRAGE NE
LE MONTRE** : il bornait la distance à TOUTES les courbes confondues, la
sienne et les obstacles. Une place à 6 px de la courbe de f et à 32 px de la
droite qu'elle nomme satisfaisait donc « ni loin » sans nommer quoi que ce
soit. **L'écart à SA courbe et l'écart aux AUTRES ne se mélangent pas** : le
premier est borné des deux côtés (entre `ETQ_MARGE` et `ETQ_MARGE` + 10), le
second seulement par le bas. Cela ne s'est vu qu'en FORÇANT le balayage — en
ne lui donnant aucune abscisse candidate —, jamais au tirage.
**Deux bancs, la répartition habituelle.** jsdom lit le SVG que la page ÉCRIT
— la position de CHAQUE étiquette, le chemin de CHAQUE courbe, les lignes des
axes —, rééchantillonne lui-même les Bézier et mesure la boîte RENDUE contre
toutes les courbes du dessin : ≥ 3 px, ≤ 17 px, dans le dessin, hors des deux
axes, sur les SIX dessins qui portent une étiquette (le petit, le grand, les
deux à deux courbes, la synthèse, les petites cartes du QCM), 800 étiquettes.
Il COMPTE les replis et les refuse — une pose sans marge garantie n'est pas
une pose —, et il ÉPROUVE LE BALAYAGE DIRECTEMENT, en le forçant : il ne sort
qu'un dessin sur 800 au tirage, et un contrôle qui l'attendrait ne mesurerait
à peu près jamais rien. La moitié des cas forcés le sont sur « Cg » du 2.6,
avec « Cf » déjà posée en obstacle : c'est là que la borne haute se joue.
Le NAVIGATEUR (« 6 tricies », déclaré par `etiquetteCourbe` dans
`tests/profils.js`) mesure ce que jsdom n'a pas — la POLICE : `getBBox` contre
`getPointAtLength`, sur trois exercices ouverts pour de vrai puis sur quarante
dessins de plus. **Sa mesure ne connaît plus aucun moteur** : toutes les
étiquettes du dessin contre toutes ses courbes, l'hôte étant le parent du
premier SVG affiché ; seul le redessin diffère, et le profil le NOMME
(`moteur`) — le même contrôle sert les deux niveaux, ce que « même chose en
seconde » voulait dire.
Après correction, sur 14 600 étiquettes des six dessins : minimum 5,0 px,
maximum 7,7 px pour une place calée et 15,4 px pour une place de BALAYAGE —
la fourchette que la page s'impose —, zéro à moins de 3 px, zéro repli.
**La borne du banc est à 17 px et non à 15** : la page mesure sa boîte
RÉSERVÉE, le contrôle mesure l'ENCRE, et les deux diffèrent de 0,8 px en bas —
15,4 px ont été mesurés sur une page juste, et une borne à 16 n'aurait laissé
que 0,6 px de marge à un banc, c'est-à-dire un contrôle intermittent en germe.
**Treize sabotages, dix rougissant en nommant leur défaut.** **Et la bande de l'axe des y, morte en
Terminale, est VIVANTE ici** : la retirer pose 12 étiquettes sur les nombres
de l'axe, parce que les morceaux du 2.6 amènent la courbe tout près de lui.
**Les TROIS verts disent chacun quelque chose, et aucun n'est un contrôle
faible.** Deux sont les garde-fous morts nommés ci-dessus — le resserrement de
la marge et l'échantillon doublé. Le troisième, la borne haute du balayage
retirée, ne rougit qu'une exécution sur trois : le balayage ne sort qu'un
dessin sur quelques centaines, le banc ne l'atteint donc pas à tous les coups,
et un sabotage intermittent ne dit rien du contrôle visé. **Il se compte à la
SONDE**, qui le chiffre sans ambiguïté : sans cette borne, le maximum du 2.6
passe de 15,4 à 21,0 px sur 2 400 étiquettes. C'est le motif déjà employé sur
les obstacles de « Cg » au paragraphe précédent.


**Le 1.3 (Signes & variations) suit la convention commune de correction.**
Signalé par Julien, transmis par Turquet (août 2026) : « toutes les cases
correctes, mais 0,9/1 ». L'écran RÉVÉLAIT tout en vert par-dessus la copie —
la convention abandonnée du 5.2 — si bien que l'élève ne voyait plus quelle
case était fausse, et que la note ne tenait qu'au garde-fou de `ptsRep`
(« 7 cases justes sur 8 » sur un écran tout vert : l'écran contredit le
message, le défaut déjà corrigé sur {associer-derivee}). `checkSV` passe par
`corrCase` : la case fausse reste rouge avec la réponse de l'élève et la
bonne s'affiche en bleu à côté (badge calé près de SON menu pour les
flèches — la leçon du 5.4), la case vide est remplie en bleu et ne rougit
jamais, même en soutien, et la note enregistrée compte les vraies cases. La
famille `vt-sel2` n'avait AUCUNE règle `.sol` — la leçon des familles de
listes, revenue une énième fois : la règle posée sert aussi au 5.4, qui
remplissait déjà des flèches vides en bleu invisible. Un contrôle tient ces
bords, éprouvé par deux sabotages.

**Le signe du premier degré pose 5 questions, et non plus 15** (demande de
Turquet, août 2026). Les trois niveaux restent TOUS représentés — 2 du
niveau 1, 2 du niveau 2 (la racine en fraction), 1 du niveau 3 (la racine
0) —, dans leur ordre. Le compte vit dans `S1_NB`, à côté de sa fabrique
`s1BuildQuestions()`, et le contrôle le compare à `tests/profils.js`
(`nbQuestionsSignePremier`) — deux sources, comme `SF_NB`. Il tient aussi la
COMPOSITION : un niveau qui disparaîtrait de la séance ne casserait rien, et
personne ne le verrait — une aide absente ne se signale pas.

**Le 1.1 a trois boutons, et chacun fait ce qu'il dit.** La racine du
niveau 1 peut être π — le SEUL symbole de toute la famille des tableaux de
signes, à taper dans des cases en texte brut : « pi » était accepté par
`s1RootOK` depuis toujours, mais rien ne le disait, et aucun clavier ne porte
π (demande de Turquet, août 2026 : « un bouton pour lettre pi, un bouton pour
le clavier virtuel math et le bouton pour les raccourcis »).
**Un bouton qui ne ferait rien serait pire que pas de bouton** — la doctrine
du bouton MORT — et c'est ce qui a décidé de chacun des trois :
· **π INSÈRE au curseur par `paveInserer`**, le moteur d'insertion du pavé,
  déjà éprouvé : il pose la sélection ET lève l'événement `input`, sans quoi la
  correction en direct du soutien ne verrait jamais la frappe — la leçon
  documentée du pavé, qui aurait été repayée ici. Cible : la case qui a le
  focus, sinon la dernière visitée, sinon celle de la racine — jamais une case
  verrouillée : l'écran vérifié reste figé.
· **⌨️ montre le clavier de la PAGE — le pavé — et non le clavier MathLive** :
  l'écran n'a aucun `math-field` (toute la famille des tableaux est en champs
  texte), et le clavier MathLive ne sait pas y écrire — un ⌨️ qui l'ouvrirait
  serait un bouton mort. `__paveManuel` ouvre au pavé une porte qu'il n'avait
  que sur écran tactile, et elle RESTE ouverte tant qu'on ne reclique pas : un
  clavier demandé reste demandé. Sur tablette, le pavé vient déjà tout seul —
  les cases du 1.1 sont enfin déclarées `inputmode="numeric"`, la convention
  de `spBox` qu'elles n'avaient jamais reçue : c'était le clavier du SYSTÈME,
  une moitié d'écran, qui s'ouvrait sur elles.
· **☰ dit les raccourcis VRAIS de cet écran** — « tape pi », le signe moins,
  la fraction à la barre, la virgule — dans sa propre fenêtre (`#s1help`, le
  cadre de `#kbhelp`) : la table MathLive de `mlDexp.showShortcuts()` n'a pas
  UNE ligne qui vaille dans un champ texte, l'afficher ici mentirait.
**Et « tape pi » se VOIT** : la valeur complète `pi` (ou `-pi`, à la casse
près) devient π sous les doigts, comme dans un champ MathLive — en phase de
CAPTURE, pour que la correction en direct, attachée en phase de bulle, lise la
case déjà convertie. On ne convertit que la valeur ENTIÈRE : un « p » seul
n'est jamais mangé, sans quoi taper « pi » deviendrait impossible.
La photo du circuit papier retire les rangées d'outils (`.s1-jetons`, et
`.sa-jetons` qui laissait traîner son « Insérer : » sans boutons). Neuf
sabotages, chacun rougissant en nommant son défaut — et le neuvième n'est vu
QUE par le banc navigateur : la règle `#s1help.open` retirée, jsdom lit la
classe et reste vert pendant que la fenêtre a un rectangle NUL — le piège
documenté de `[hidden]`, par la porte d'à côté.

**Au 1.4 et au 1.5, un + 0 inutile ne s'écrit pas — et l'écriture nue est
juste.** Signalé par Turquet (août 2026) sur deux captures : quand la racine
d'un facteur vaut 0, le tirage fabriquait « −x + 0 » et « 3x + 0 » — l'énoncé
les affichait tels quels, et l'élève qui recopiait « −x », l'écriture du
cahier, ROUGISSAIT (« la case rouge doit être bonne car +0 ne sert à rien »).
Une réponse juste comptée fausse : le pire défaut du projet, par la porte du
formatage.
**Deux faces, un entonnoir chacune.** `spFacteur()` écrit l'affine NUE quand
b = 0 — et comme l'énoncé, les étiquettes du tableau, la correction verte
(`spCorr`) et le rappel de cours lisent tous ses `tex`/`plain`, une seule
branche corrige les quatre affichages d'un coup. `spFactForms()` — le juge,
que `spMatchFact` et `spCarreOk` partagent, donc le 1.4 ET le 1.5 — accepte
l'écriture nue et GARDE les écritures au + 0 (« 3x+0 », « 0+3x », « 3x−0 ») :
une question mise en pause avant le changement affiche encore son « + 0 », et
la recopier doit rester juste — les formes se recalculent depuis a et b, pas
depuis les étiquettes rangées, c'est ce qui rend les vieilles pauses sûres.
**Le bord opposé compte autant** : quand b ≠ 0, la constante reste EXIGÉE —
« 3x » pour 3x − 6 est faux, et un contrôle qui ne tiendrait que
l'acceptation laisserait passer un juge devenu laxiste. Le contrôle épingle
les deux captures, tient les deux bords, balaie 400 tirages (aucune étiquette
au + 0, aucune constante perdue) et EXIGE que le tirage produise encore des
racines nulles — un contrôle qui n'a rien à mesurer ne mesure rien, et doit
le dire. Cinq sabotages, chacun rougissant en nommant son défaut.

**La tangente à (ax+b)eˣ démontre ce que l'énoncé annonce — et les deux lisent
la même fonction.** {tangente-exp} (Terminale, à côté d'{equation-tangente},
demande de Turquet, août 2026) est repris de la fiche papier : f(x) = (ax+b)eˣ
et sa dérivée sont DONNÉES, l'élève démontre f(0), f′(0), la tangente en 0,
puis f(1), f′(1) et la tangente en 1 — avec les mêmes étapes que l'exercice de
tangente : y = f′(a)(x−a) + f(a), substituée, remplacée, développée, réduite.
Le tirage suit la demande : a entier non nul entre −2 et 2, b entier entre −2
et 2, les trois fonctions d'une séance distinctes.
**Chaque « Démontre que » RÉVÈLE sa cible, et c'est la forme de la fiche** : le
travail noté est la route, pas le résultat. Le danger est donc l'énoncé qui
contredit sa correction — le pire défaut du projet, déjà vu sur les
intervalles. La question ne porte QUE a et b ; `txAns()` recalcule tout, et
l'énoncé comme la correction le lisent. Le contrôle recalcule ces valeurs par
sa PROPRE arithmétique et exige que les phrases les disent, puis que les cases
remplies avec elles passent toutes au vert.
**Les pentes ne sont jamais nulles** (a+b ≠ 0 et 2a+b ≠ 0) : une tangente
horizontale ferait disparaître le terme en x des lignes à remplir, comme
{equation-tangente} écarte déjà m = 0. Et **b = 0 retire la case du « + 0 »**
de la ligne réduite au lieu de l'exiger : une case pour écrire zéro n'apprend
rien, c'est la leçon des retenues de la soustraction.
**En 1, le « e » est écrit par la page et la case porte le coefficient** —
« [3]e » — sinon il aurait fallu analyser « 3e » tapé librement, et « −e »
s'écrit avec une case à −1. Les deux constantes de la ligne développée
s'acceptent dans les deux ordres, comme dans {equation-tangente}. Une case
vide ne rougit pas en soutien — l'exercice modèle le faisait, la règle de
partout l'emporte — et l'entraînement révèle les bonnes réponses en vert,
comme le modèle. Éprouvé en le cassant sept fois : a = 0 autorisé, pente
nulle, la réponse rangée dans la question, une case qui ne se juge plus, les
constantes à ordre imposé, l'énoncé qui contredit la correction, la case vide
rougie — chacun rougit en nommant son défaut.

**L'étude complète, c'est la fiche entière sur un seul écran — et trois moteurs
qui servent au lieu d'être recopiés.** {etude-exponentielle} (Terminale, 5.5,
demande de Turquet, août 2026) est repris de la fiche « étude de fonction
expo » : f(x) = (ax + ab)e^(−x), a = ±1, b entier de −4 à 4, et les sept
parties de la fiche dans son ordre — les intersections avec les axes, la
dérivée RÉDIGÉE dans la feuille du 2.2 (u, v, u′, v′ facultatifs, l'IA lit la
rédaction), le tableau de signes et de variations du 5.3 (`efTableHTML`,
`efSyntHTML`, `efArrowChange` — le même moteur, généralisé d'une ligne), la
valeur de l'extremum, f(1), f′(1), et la tangente en x = 1 avec les étapes du
5.2, écrites en FRACTIONS empilées sur e. Écrire la constante ab (et non b)
donne un zéro ENTIER (x = −b) et un extremum entier (x = 1 − b).
**La bonne réponse n'est jamais rangée à côté de la question** : elle ne porte
que a et b, et `ecAns()` — que l'énoncé, le rendu et la correction lisent
tous — recalcule tout ; le contrôle refait ces calculs par sa propre
arithmétique sur les 14 couples possibles. Le tirage écarte b = 0 (f′(1)
serait nulle : tangente horizontale, la leçon des pentes nulles) et b = −1
(f(1) = 0 : le point de tangence tomberait sur l'axe).
**Deux juges, une seule note.** 46 cases locales et une feuille dont le
verdict vient du modèle : la note les compte ensemble (47), et le contrôle
CLIQUE — la feuille vide arrête la vérification AVANT l'appel au modèle, la
dérivée refusée coûte exactement son point, les cases fausses sont révélées
en vert (la convention du 5.2) et une case vide ne rougit jamais en soutien.
**Les ids du tableau sont partagés avec l'écran du 5.3** : chaque rendu vide
l'hôte de l'autre écran, sans quoi `$()` lirait le tableau FANTÔME de l'écran
quitté. Éprouvé en le cassant treize fois — la réponse rangée dans la
question, b = 0 et b = −1 autorisés, `ecAns` faussée, le titre qui annonce
toujours un maximum, la case vide rougie, la paire de la tangente à ordre
imposé, la feuille vide envoyée au modèle, l'attendu faussé (chaque moitié),
la note qui ignore le verdict, la révélation débranchée, le tableau aux
signes inversés — chacun rougit en nommant son défaut. **Deux contrôles se
sont pris en défaut au premier essai** : « maximum » cherché dans tout
l'écran ne prouvait rien (le sélecteur min/max porte toujours les deux mots —
on vise le TITRE de la partie d), et la dérivée cherchée dans tout l'attendu
non plus (la moitié « autre ordre » la portait encore — on exige chaque
moitié).

**L'étude de la fiche, menée au TVI : la solution α et le signe.**
{tvi-alpha-signe} (Terminale, demande de Turquet, septembre 2026, repris de
la fiche « Exercice 2 : Étude de f(x) = (x + 2)e⁻ˣ ») ferme le thème TVI :
c'est la fiche MÊME du 5.5 (a = 1, b = 2), menée cette fois jusqu'au TVI —
a) conjecturer les limites en ±∞ et l'asymptote sur la COURBE, b) démontrer
f′(x) = (−x − 1)e⁻ˣ (la cible est révélée, la route est notée — la forme de
{tangente-exp}), c) le tableau de signes et de variations du 5.3, d) le
maximum M = e, e) f(x) = 0 admet une UNIQUE solution α sur la branche
monotone — les mots du 4.1 (« continue », « strictement croissante »,
« TVI », « unique ») —, α à la calculatrice, f) en déduire le tableau de
SIGNE de f, α en tête.
**Tout est repris, rien n'est recopié** : le tirage est `genECCase()` — le
générateur MÊME du 5.5 —, l'arithmétique `ecAns()`, le tableau
`ecTab()`/`efTableHTML`/`efArrowChange`, la courbe `ecGraphSVG()`, la lecture
des limites `lgLimOK()` du 3.2 (« inf » accepté), l'expression de la dérivée
`checkExprFn()` (toute écriture égale — « −(x+1) » vaut « −x−1 »), la
correction `corrCase()` et la phrase `msgCorrCouleurs()`. La séance montre
les DEUX visages, a = 1 et a = −1, chacun UNE fois en ordre mélangé, b jamais
le même — sans quoi l'élève apprendrait que le signe de f est toujours
« − puis + ». La bonne réponse n'est jamais rangée à côté de la question :
elle ne porte que (a, b), et le contrôle REFAIT l'arithmétique par ses
propres moyens — f numérique, dérivée par différence finie, e de Math :
f(−b) = 0 exactement, la stricte monotonie de la branche, M = a·e^(b−1), les
limites et les signes attendus comparés à la fonction même.
**La fiche se contredit — « f(x) = 0 » dans le titre de son e), « f(x) = 1 »
au milieu — et c'est f(x) = 0 qui est tenu** : le f) ne se déduit de α que si
f(α) = 0, et α = −b tombe alors sur un entier, que la calculatrice confirme
au lieu de le contredire.
**Un QUATRIÈME écran partage les ids ef-*, et jsdom a montré le piège avant
le navigateur** : dans un vrai navigateur l'ordre du document protégeait les
trois écrans amont du nouveau venu (posé en dernier), mais le cache d'id de
jsdom rend l'élément créé en PREMIER — le contrôle du 5.4 s'est mis à peindre
les cases du 4.6 restées dans leur hôte. Les hôtes se vident désormais
SYMÉTRIQUEMENT : chacun des quatre rendus vide les trois autres, et le
contrôle sème un fantôme pour l'exiger. Onze sabotages jsdom, chacun
rougissant en nommant son défaut — dont un d'abord à l'ancre NON UNIQUE (la
ligne de la case vide vit aussi dans `checkRF` : un sabotage se pose sur une
ancre PROPRE à sa cible, la leçon retombée telle quelle). Le banc NAVIGATEUR
(« 6 vicies ter », déclaré par `alphaSigne`) tient ce que jsdom ne voit pas :
les flèches du tableau DESSINÉES à une taille lisible, la page qui ne déborde
pas, et le bouton ∞ réellement CLIQUÉ — il écrit dans la case et lève
`input`, la doctrine du bouton mort — avec deux sabotages à lui, jsdom
restant vert à bon droit sur chacun.

**Puis la dérivée du 4.6 s'est présentée COMME AU 2.1** (demande de Turquet,
septembre 2026 : « je veux que le calcul de la dérivée soit présenté comme
dans l'exercice 2.1 ») : le b) n'est plus trois cases en texte — c'est la
chaîne du 2.1, en cases MathLive : « On pose u/v/u′/v′ », la formule
u′×v + u×v′, la substitution ( )×( )+( )×( ), le développement en
coefficients devant e⁻ˣ, la factorisation e⁻ˣ( … ). Douze cases au lieu de
trois (44 sur l'écran), et la cible reste RÉVÉLÉE dans l'énoncé — la forme
de la fiche, « Démontre que ».
**Le juge est TRANSPOSÉ de dexpVerdicts, pas recopié à moitié** :
`asgDerVerdicts` porte la doctrine entière du 2.1 — les DEUX ordres u/v
acceptés (l'ordre retenu est celui qui colle le mieux à la copie, et la
correction le suit), la substitution jugée d'abord en LIGNE entière puis par
paires LIBRES, le développement apparié aux termes attendus sans ordre
imposé, la case vide d'une ligne juste = le facteur 1 OMIS — elle compte
juste et ne manque pas, sans quoi une copie mathématiquement complète serait
comptée fausse —, et le terme ENTIER recopié dans une case de coefficient
NOMMÉ dans le message (le signalement de Julien, porté avec la
présentation). La CORRECTION reste la convention commune de l'écran :
`rfReveal` — l'entonnoir du 6.6 — pour les cases math (badge `mf-cor` à
l'exposant rendu, posé APRÈS la parenthèse fermante d'une case `dexp-pwrap`,
jamais dedans), `corrCase` pour le reste ; jamais la « bonne démarche » du
2.1, qui n'écrit pas dans les cases. Les cases math ne se colorent qu'à la
SORTIE (le répartiteur `dexpLiveCheck` route le focusout vers
`checkASG(true)`), la rangée « Clavier mathématique » naît avec l'écran
(`renderASG` enveloppé), et le banc navigateur TAPE « x+2 » dans la case u
pour de vrai — jsdom n'a pas la sérialisation réelle que le juge doit lire,
et le piège documenté du 6.8 a mordu à la première exécution : les
premières frappes tombaient dans le vide, la case n'avait pas fini de
prendre le focus. Huit sabotages, chacun rougissant en nommant son défaut —
celui de la case vide remplie en `sol` rougit chez le 6.6, la preuve que
`rfReveal` est bien l'entonnoir partagé et non une copie.

**Un exercice de devoir montre d'abord son énoncé — et le papier est un choix.**
En Terminale, un exercice lancé depuis un devoir affiche D'ABORD l'énoncé
complet, toutes les questions, puis demande : sur papier, ou sur l'ordinateur
(demande de Turquet, août 2026). Les énoncés étant TIRÉS au hasard, le
professeur ne peut corriger une feuille que s'il reçoit le tirage exact de
l'élève : c'est toute la raison du circuit.
**Le tirage montré est fait par la porte normale** (`TESTS[id].start()`), puis
photographié question par question par la porte du REJEU (`afficherEcranDe`) —
les cases de saisie deviennent des pointillés, les boutons disparaissent.
Réutiliser les rendus mêmes de l'exercice garantit qu'un énoncé ne peut pas
diverger de l'exercice, et un exercice ajouté demain est couvert sans rien
déclarer ; un exercice dont le kind est inconnu du rejeu retombe sur le chemin
d'avant au lieu d'enfermer l'élève sur un écran vide. Le minuteur d'un
exercice à chronomètre est COUPÉ après la capture — il aurait avancé tout seul
derrière l'écran d'énoncé.
**Le papier part par le canal des signalements** — la table existe, l'élève a
le droit d'y écrire, le professeur la lit déjà : aucune migration à jouer, la
leçon de la 003 prise à l'envers. La ligne porte le prénom dans son message,
la marque `dmPapier` et l'identifiant du devoir dans son contexte, et
l'instantané du tirage EXACT montré à l'élève. L'échec d'envoi se DIT et ne se
fait pas passer pour un succès (le refus muet, encore), et un second clic
n'envoie pas une seconde ligne.
**Côté professeur, la ligne se DISTINGUE d'un signalement** — pastille 📄,
« devoir sur papier », bouton « Voir l'énoncé complet » au lieu de « Rejouer
l'écran » — et l'énoncé s'affiche par le MÊME capteur que l'écran de l'élève :
deux rendus auraient fini par diverger. REJEU est posé avant la capture — la
boucle rejoue de vrais écrans d'exercice sous le compte du professeur.
**Les DEUX portes d'un exercice de devoir passent par l'énoncé** — le panneau
de l'accueil et la page du devoir : une seule porte détournée aurait laissé
l'autre lancer l'exercice sans le choix, et personne ne l'aurait vu. « Sur
l'ordinateur » rend exactement le chemin d'avant, reprises de pause comprises ;
le tirage de l'aperçu est jeté, c'est l'exercice qui se joue qui fait foi.
Éprouvé en le cassant dix fois : l'énoncé réduit à sa première question, les
cases restées interactives, le prénom absent, l'échec d'envoi avalé, le double
clic qui double la ligne, la marque dmPapier perdue, la porte qui contourne
l'énoncé, le verrou REJEU oublié, la ligne du professeur non distinguée, le
tirage envoyé qui n'est pas celui montré — chacun rougit en nommant son
défaut.
**Une photo ne porte AUCUN id — et jsdom était structurellement aveugle à ce
défaut.** Les conteneurs clonés dans l'énoncé (s1Res, s1Table, …) gardaient
leurs id, et l'écran d'énoncé vient AVANT les écrans d'exercice dans le
document : après « Le faire sur l'ordinateur », `getElementById` rendait le
CLONE — le rendu de l'exercice écrivait dans l'énoncé caché, l'élève
remplissait un écran que la vérification ne lisait pas, et « Vérifier »
répondait « Complète au moins une case » devant une copie pleine, sans une
couleur nulle part (signalé par Turquet sur une capture du signe du premier
degré, août 2026 — le défaut frappait TOUT exercice lancé depuis un devoir).
jsdom, lui, garde un cache d'id qui rend l'ORIGINAL : aucun banc jsdom ne
pouvait le voir, et c'est un vrai Chromium qui a tranché entre les deux
comportements. `dmEnonceQ` retire donc tous les id de la photo, quitter
l'écran d'énoncé VIDE son hôte (`dmeViderCorps`, par les deux sorties), et le
contrôle tient ces deux bords en STRUCTURE — jamais par `getElementById`, qui
ne mesurerait rien là où il tourne. Éprouvé par sabotage des deux côtés. Un piège d'outillage s'est montré dans le SCRIPT DE VUE, pas dans la
page : `Object.assign({id:'s1'}, ligne)` laissait l'id du double écraser celui
du script, et la vue accusait la page d'un défaut qu'elle n'avait pas.

**Un démarreur qui ne tire pas casse les trois promesses du circuit d'un
coup.** Signalé par Turquet (août 2026) sur le DM n°2, en trois symptômes qui
semblaient trois bugs : après avoir abandonné le 1.1, l'énoncé du 1.2
montrait des questions du PREMIER degré ; en commençant le devoir directement
par le 1.2, le choix papier/ordinateur n'était pas proposé ; et le 1.2 en
devoir posait 5 questions quand le devoir en réglait moins. Une seule cause :
`startS2()` n'ouvre qu'un écran de CHOIX DE NIVEAU — le tirage n'arrive que
dans `startS2Run(1)` — alors que les entonnoirs du devoir passent JUSTE APRÈS
`start()` en supposant le tirage fait. L'énoncé photographiait donc
`test.questions` resté de l'exercice PRÉCÉDENT (le 1.1 abandonné traînait là —
et à la première entrée, rien : le repli « kind inconnu » prenait le chemin
direct, d'où le choix papier absent), et la coupe `nbQ` tombait AVANT le vrai
tirage, qui repartait à 5.
**Dans un devoir, `startS2()` tire directement** : un seul niveau existe (le
2 est « bientôt disponible »), l'écran de choix n'y choisit rien. Hors
devoir, rien ne change.
**Et `dmEnonce` tient la promesse au lieu de la supposer** : il note
`test.questions` AVANT d'appeler `start()`, et si le tableau n'a pas changé
d'identité — un démarreur ajouté demain qui ouvrirait son menu sans tirer —
il retombe sur le chemin direct au lieu de photographier le tirage d'un
autre exercice : un énoncé qui ment est pire qu'un choix qui manque. Trois
sabotages, chacun rougissant avec les mots du signalement (« il photographie
ce qui restait du 1.1 », « le choix papier/ordinateur n'est pas proposé »,
« 5 question(s) au lieu des 2 réglées »), plus le menu qui s'interpose.
**Un piège de SONDE s'y est montré, le second en deux jours** : la trajectoire
rejouée en Chromium accusait la coupe nbQ de ne pas mordre — or les chemins de
devoir RECHARGENT `mesDevoirs` depuis `loadConfig()`, si bien qu'un réglage
semé dans le seul global de la page est écrasé par le double VIDE à la
première recharge. En production la recharge rend la vraie configuration ; la
sonde mesurait un devoir sans réglages, pas la page. Un réglage de devoir se
sème dans le DOUBLE (`__faux.semer('parametres', …)`), jamais dans le seul
global.

**Puis le CHOIX est venu avant l'énoncé : trois cartes, et le papier se
confirme.** Demande de Turquet (septembre 2026) : « en terminale pour les
devoirs maison, afficher plutôt la page quand on choisit un exercice : mode
soutien ; mode entraînement, sur papier ; si l'élève choisit papier alors on
affiche la version papier et on demande la confirmation avant d'envoyer le
document au professeur ». C'est un RENVERSEMENT du paragraphe ci-dessus :
l'énoncé ne vient plus EN PREMIER, il est devenu le contenu d'un des trois
choix — les deux paragraphes qui précèdent racontent le circuit de leur époque.
**CE QUE LE RENVERSEMENT CORRIGE SE MESURE** : l'élève qui venait s'entraîner
traversait la VERSION PAPIER de son exercice — l'énoncé entier, toutes les
questions — pour arriver à la question 1 ; et son exercice était TIRÉ deux
fois, le tirage de l'aperçu étant jeté aussitôt. La page des modes existait
déjà (soutien, entraînement) : elle gagne une troisième carte, et c'est là, et
là seulement, que le papier se décide.
**L'ENVOI NE SE DÉFAIT PAS, ET C'EST TOUTE LA RAISON DE LA CONFIRMATION** : le
professeur reçoit une ligne que l'élève ne peut pas retirer, et un clic parti
tout seul lui laisserait l'énoncé d'un devoir que personne ne rendra. C'est
`confirm()`, la convention du fichier pour un geste irréversible côté élève —
celle d'« Abandonner cet exercice » — et le bord OPPOSÉ compte autant : refusée,
RIEN ne part, rien n'est marqué « envoyé », et le bouton reste utilisable. Le
contrôle tient les deux.
**IL N'Y A QU'UNE PORTE, et la règle des « deux portes » mesurait un écran
DISPARU.** Le panneau des devoirs de l'accueil — `renderDM()` et
`lancerDevoir()` — écrivait dans un `#dmPanel` qui n'existe plus dans la page :
aucun appelant, aucun hôte, deux fonctions MORTES, et le contrôle qui exigeait
que « les deux portes passent par l'énoncé » les exerçait sans rien mesurer de
ce que l'élève voit. Elles sont retirées avec leur feuille de styles, et c'est
le CONTRÔLE qui tient désormais la propriété : l'entonnoir `lancerDevoirExo()`
n'est appelé QUE par les cartes de la page des modes — tout appel ailleurs est
une seconde porte, et il le NOMME. Au passage, la coupe « Questions » du devoir
manquait à ce chemin mort : l'accueil lançait la séance entière quand la page
du devoir la coupait.
**LE CONTRÔLE COMPTE SUR LA SOURCE SANS SES COMMENTAIRES**, et il a fallu le
lui apprendre : un commentaire a le droit de nommer la fonction qu'il
explique — celui de la porte unique le fait — et le premier jet comptait sa
propre doctrine comme une seconde porte.
**UN EXERCICE QUI NE SAIT PAS S'ÉNONCER LE DIT, et rend le choix.** Avant, le
repli enchaînait en SILENCE sur le chemin direct (« sur l'ordinateur ») ;
maintenant qu'il n'y a plus de suite, le silence laisserait l'élève dans l'écran
que le tirage vient d'afficher — un exercice qu'il n'a pas choisi. On revient
donc à la page des modes, avec un message qui dit pourquoi. Le minuteur d'un
exercice à chronomètre est coupé AVANT ce repli, et plus seulement avant
l'énoncé : sans quoi il avancerait tout seul derrière la page des modes.
**RIEN D'AUTRE NE BOUGE, et c'est ce qui rend le geste sûr** : la photo est
toujours `dmEnonceHTML()` — les rendus MÊMES de l'exercice, cases remplacées
par des pointillés, aucun id (le piège du clone) —, la coupe « Questions »
s'applique toujours AVANT la photographie, l'énoncé part toujours par le canal
des signalements avec le prénom et le tirage EXACT, et la vue du professeur —
ligne distinguée, énoncé rejoué, verrou REJEU — n'a pas changé d'une ligne.
**Le contrôle a été RETOURNÉ, pas retiré** : « l'énoncé d'abord, et il part
avec le prénom » est devenu « un choix de la page des modes, et l'envoi se
confirme », et ses neuf sections suivent le parcours entier — la page des modes
et ses trois cartes, l'exercice qui n'est PAS tiré avant le choix, l'énoncé
sans une case, la confirmation refusée puis acceptée, le second clic muet,
l'échec d'envoi DIT, la porte unique, la vue professeur, et le repli.
**Quatorze sabotages, chacun rougissant en nommant son défaut** — l'énoncé
revenu avant le choix, la carte papier retirée, la confirmation retirée puis
demandée-mais-ignorée, le bouton d'envoi laissé hors service après un refus, le
second envoi qui repart, le repli muet, le repli qui affiche un énoncé étranger,
le repli qui laisse l'élève dans l'exercice, la coupe « Questions » perdue, le
panneau mort revenu, une seconde porte, le tirage avant le choix, le tirage
envoyé qui n'est plus celui montré. **Et le premier jet de l'un d'eux ne
sabotait RIEN** : il ajoutait une ligne inerte au lieu de déplacer la
désactivation du bouton AVANT la confirmation — son vert ne disait rien du
contrôle visé, et rejoué sur la vraie ancre il rougit en nommant le bouton.
**Le parcours a été joué dans un vrai Chromium**, et lui seul montre la
confirmation comme l'élève la voit : la page du devoir, les trois cartes, la
version papier (deux questions — la coupe du devoir —, 61 pointillés, aucune
case), le dialogue REFUSÉ qui n'envoie rien, puis accepté.
**ET LE BADGE « BONUS » EST ARRIVÉ SUR LES MÊMES LIGNES, par une autre branche,
le jour même** : son contrôle du banc NAVIGATEUR suivait le trajet d'avant —
`openTestDevoir` menait à l'énoncé, puis `#dmeOrdiBtn` menait aux modes —, et
ce bouton n'existe plus. Il a été RETOURNÉ, pas retiré : les modes d'abord, la
carte « sur papier » ensuite, le retour au devoir puis l'entraînement par sa
carte — les trois écrans portent toujours le mot, et c'est la propriété que le
contrôle tient, jamais le chemin. Le titre de l'énoncé garde donc son badge, et
le passe en `innerHTML` avec `esc()` : le libellé d'un exercice est du texte, le
badge est du balisage, et poser l'un sans échapper l'autre est le piège que ce
fichier nomme ailleurs.

**La même démonstration, mais l'élève ne pose que des nombres.**
{suite-auxiliaire-2} (Terminale, 6.3, demande de Turquet, août 2026) est repris
de la fiche « Exercice suite Vn » : U₀ = 10 000, Uₙ₊₁ = 0,95 Uₙ + 200,
Vₙ = Uₙ − 4000, et les trois questions du papier — la chaîne qui montre que
(Vₙ) est géométrique, V₀, puis Vₙ et Uₙ en fonction de n.
**C'est le MOTEUR DE TIRAGE de {suite-auxiliaire}**, pas un second : `SA.mk`
lie a, b, k et U₀ par b = k(a−1), et `POOL_MODEL` portait DÉJÀ le cas exact de
la fiche. Un second générateur aurait fini par diverger, et deux exercices
voisins se seraient contredits sous les yeux de l'élève. Même moteur, pas même
identité : la note passe par `currentTestId`, le rappel par `RAPPELS.sa2`
(la même leçon), les questions par `QIA_SUGG.sa2`.
**Ce qui change est la SAISIE, et c'est tout le sujet** : là où {suite-auxiliaire}
fait écrire des expressions entières en écriture mathématique, celui-ci n'a que
des cases à un nombre ou un mot — la PAGE écrit les signes et les symboles.
Une case qui attendrait « + 200 » ferait buter sur la saisie du signe un élève
qui sait parfaitement d'où vient le 200, or ce n'est pas la saisie qu'on fait
travailler ici. Et « géométrique » se CHOISIT dans une liste : l'orthographe
n'est pas ce qu'on évalue, et « géometrique » ne doit pas compter faux.
**Le bord qui compte est arithmétique, et il est SILENCIEUX** : toute la fiche
ne tient que si b = k(a−1). Sans cette identité, la factorisation par a ne
retombe pas sur Uₙ + k, la chaîne de l'énoncé est FAUSSE avant que l'élève ne
commence, et la correction lui donne tort sur un calcul juste — le pire défaut
possible. Le contrôle REFAIT ce calcul par sa propre arithmétique sur chaque
tirage, plutôt que de faire confiance à `SA.mk`.
**Puis trois choses ont changé sur capture** (demande de Turquet, août 2026) :
· **la page n'écrit plus le signe devant une case** — c'est l'élève qui le
  pose, et la case porte le nombre SIGNÉ (« +200 », « −3800 »). Un signe
  imprimé faisait la moitié du travail : savoir si l'on ajoute ou si l'on
  retire EST une partie de la démonstration. Les seuls signes encore écrits
  sont ceux de l'ÉNONCÉ — la définition de Vₙ —, jamais ceux d'une réponse, et
  le contrôle lit le texte qui PRÉCÈDE chaque case pour l'exiger.
· **la case est étroite au repos et GRANDIT sous la frappe** : une case large
  laisse croire qu'on attend un long calcul, une case fixe couperait
  « 10 000 ». La largeur se pose en JavaScript — un input ne sait pas se
  dimensionner sur son contenu en CSS — et la CORRECTION la réajuste, sans quoi
  la réponse écrite en bleu serait tronquée ; ce dernier bord a son contrôle,
  parce que le premier ne le voit pas.
· **la raison est DÉCIMALE, strictement entre 0 et 1** — le 0,95 de la fiche.
  Le tirage puise dans le vivier de {suite-auxiliaire} plutôt que d'en écrire
  un second, mais il le FILTRE : une entrée à raison entière ajoutée demain à
  cette liste partagée n'entrerait pas ici en silence. Le contrôle exige la
  propriété sur le tirage plutôt que de faire confiance au vivier.

**Et le sabotage a trouvé un vrai défaut, que le contrôle ne regardait pas** :
une case laissée VIDE recevait `bad` à la vérification. L'entraînement le
masque — la correction en bleu repasse derrière — mais le SOUTIEN s'arrête
avant elle, et la case restait rouge. C'est la leçon des sabotages impossibles,
retombée telle quelle : éprouver ce bord en entraînement ne prouvait rien. La
coloration du soutien a d'ailleurs DEUX chemins — « Vérifier » et la frappe —
et n'en tenir qu'un ne tient rien : le sabotage du second est resté vert
pendant que le premier rougissait. Neuf sabotages en tout, chacun rougissant en
nommant son défaut.

**Puis l'encre des cases, la place du 2000, et la phrase qui porte ses
couleurs** (demande de Turquet, août 2026, sur une capture du 6.3). Trois
demandes, et aucune ne se mesure hors d'un navigateur.
· **La case écrit comme la rangée qui l'entoure** — même police, même taille,
  sans gras : `font:inherit`, là où Fredoka 600 faisait de la réponse une
  écriture d'un autre alphabet. La case d'INDICE reste plus petite (décision
  antérieure), mais garde famille et graisse. Le contrôle lit l'encre RÉSOLUE.
· **« une partie de 2000 est effacée »** : la largeur se pose en `ch`, et la
  page étant en `box-sizing:border-box`, ces ch comprenaient rembourrage et
  bordure — 16 px mangés sur le texte. La case passe en `content-box` : les ch
  redeviennent la place du TEXTE. Mesurer `scrollWidth > clientWidth` n'aurait
  rien dit — un input rend 1 px de plus même VIDE — : le contrôle mesure la
  largeur du texte au CANEVAS, dans la police effective de la case, et exige
  qu'il tienne avec une marge.
· **La phrase de la correction porte les couleurs qu'elle nomme** : « tes
  cases justes sont en bleu » en BLEU, « les fausses sont rouges » en ROUGE,
  « avec la bonne réponse en vert » en VERT, le reste en encre ordinaire. Elle
  vit dans un `.mp-feedback.bad`, où tout était rouge — elle annonçait le bleu
  en rouge. UN SEUL endroit l'écrit (`msgCorrCouleurs`), six écrans
  l'appellent : deux copies auraient fini par dire deux choses.
**Et le premier jet a payé une leçon de CASCADE que rien d'autre n'enseigne** :
il nommait ses fragments `fb-ok` — une classe qui désigne DÉJÀ les morceaux
[OK] du retour de l'IA, peints en VERT par une règle plus spécifique
(`.mp-feedback .fb-ok`) posée exactement là où la phrase vit. « tes cases
justes sont en bleu » s'écrivait donc en vert, sans qu'un caractère du HTML ne
le dise : la cascade trompait, pas le balisage, et AUCUN banc hors navigateur
ne pouvait le voir — le contrôle jsdom lisait les classes et restait vert. Le
banc navigateur, qui mesure l'encre résolue, l'a nommé à la première
exécution. Les classes sont à elle seule désormais (`msg-…`), un contrôle
refuse qu'une seconde règle les reprenne, et le navigateur compare chaque
fragment aux VARIABLES de la convention (`--blue`, `--red`, `--green`) — jamais
à une dominante : « le reste en noir » est #1E2A4A, un noir bleuté qu'aucune
dominante ne sait ranger, et il se compare à l'encre du texte ordinaire. Huit
sabotages, chacun rougissant en nommant son défaut — et la campagne elle-même
s'est prise en défaut : interrompue pendant qu'un banc tournait, elle n'avait
RIEN restauré (`execFileSync` bloque la boucle, le signal attend), et la
mesure suivante partait d'un fichier déjà saboté. Une campagne de sabotage
restaure depuis une COPIE PROPRE hors dépôt, jamais depuis sa mémoire.

**La chaîne du a) du 6.3 pose UNE étape par ligne, les « = » alignés.**
Demande de Turquet (août 2026, sur une capture) : la première rangée empilait
DEUX étapes — « Vₙ₊₁ = U… − k = a·Uₙ + b − k » — quand toutes les suivantes
n'en posaient qu'une. Le remplacement de Uₙ₊₁ descend sur sa propre ligne, et
son « = » tombe dans la colonne des « = » (`.sa2-eq`, largeur fixe alignée à
droite), sous celui de la ligne du dessus — la présentation du cahier, que
l'échelle portait déjà pour les étapes suivantes.
Deux bords, chacun chez le banc qui SAIT le voir : le banc principal tient la
STRUCTURE — six rangées, et aucun « = » hors de la colonne, sans quoi deux
étapes se recollent sans qu'un contrôle de calcul ne bronche — et le banc
navigateur mesure l'ALIGNEMENT au pixel, bord droit de chaque `.sa2-eq` :
une étiquette « Vₙ₊₁ = » qui déborderait de la largeur réservée enverrait son
« = » à droite des autres sans qu'aucune classe ne change — jsdom reste vert,
le navigateur nomme l'écart (55 px au sabotage). Éprouvé par deux sabotages.

**Démontrer une FORMULE par récurrence, dans le squelette guidé du 6.5.**
{recurrence-formule} (Terminale, fiche « Exercice 4 », demande de Turquet,
septembre 2026) suit {recurrence-encadrement} au menu : on donne U₀ et
Uₙ₊₁ = aUₙ + b, et la formule Uₙ = k ± aⁿ à démontrer — initialisation
CALCULÉE (rang, indice, exposant, valeur, « c'est vrai »), hypothèse et but
dont les EXPOSANTS n et n+1 s'écrivent dans des cases levées, puis la chaîne
de la fiche : substituer l'hypothèse dans a × ( … ) + b, développer, réduire.
**Le tirage part de l'ARRIVÉE** (la leçon de {simplifier-barres}) : a et k
sont choisis pour que b = k(1−a) soit ENTIER et u0 = k ± 1 — l'énoncé est
fait des nombres mêmes que la correction recalcule, il ne peut pas la
contredire, et le contrôle refait l'identité par sa propre arithmétique (la
leçon du 6.3). Les DEUX visages (k + aⁿ et k − aⁿ) sortent chacun une fois,
en ordre mélangé, jamais sur le même couple (a, k).
**Les deux lignes de calcul sont LIBRES et se jugent À LA VALEUR** (n = 0..3,
la doctrine de sarExprVal) : toute écriture égale est acceptée, l'égalité
fausse rougit sa case et elle seule. **La DERNIÈRE ligne exige en plus la
forme réduite** k ± a^(n+1), dans les deux ordres — le développement recopié
n'y suffit pas : c'est elle qui fait la démonstration. Une écriture à
l'exposant NON groupé (2 − 0,5^n + 1) est numériquement fausse et rougit à
bon droit. La lecture passe par compileExprExp après n → x, et un « − » de
tête devant une puissance est réécrit « 0− » : JS refuse -a**x nu — le
piège s'est montré à la sonde, avant le premier contrôle.
**Une case vide ne reçoit jamais de couleur** — tenue ici dès le premier
jour, là où le 6.5 vit encore dans la liste des dispenses — et l'entraînement
révèle par la convention COMMUNE : le rouge garde la saisie et la bonne
réponse s'affiche à côté (badge mf-cor), la case vide est remplie en sol.
Le contexte du modèle porte l'énoncé, les saisies et la clause anti-recopie.
Onze sabotages, chacun rougissant en nommant son défaut.

**Puis la touche morte « ^ » d'AZERTY, et le badge en écriture mathématique**
(signalé par Turquet, septembre 2026, sur le 6.6 : « quand je tape ^n il
rajoute le signe intersection », « il donne une correction à côté qui n'est
pas en écriture mathématique »). Sur un clavier AZERTY « ^ » est une touche
MORTE : le navigateur livre du TEXTE composé, jamais une frappe — et MathLive
AVALE le « ^ » (Windows : le n s'écrit sur la ligne, faux sans rien montrer)
ou GARDE le « ˆ » U+02C6 tel quel (Mac : le chapeau que l'élève lit comme un
signe ∩). Sondé sur du vrai MathLive AVANT tout correctif : seul
`beforeinput` (annulable) porte ce texte avant traitement. `chapeauMorte` —
posé sur le document en phase de capture, pour TOUS les champs mathématiques
de la Terminale : les dérivées tapent x^2 avec la même touche — remplace le
geste : le texte avant le chapeau s'insère tel quel, puis un vrai exposant
(insert('^{#?}') — le curseur tombe dedans), puis la suite. ON NE TOUCHE
QU'AU TEXTE TAPÉ NU : les dispatchs internes de MathLive portent
« #@^{#?} » et des accolades — les intercepter doublerait l'exposant de la
frappe directe QWERTY, qui marche déjà (sondé aussi). Et le badge `mf-cor`
du 6.6 écrit l'exposant RENDU (`rfCorHTML` : « ^(n+1) » devient un
`<sup>`) — un exposant n'empile rien, pas de LaTeX. Deux bancs, la
répartition habituelle : jsdom éprouve le gestionnaire NOMMÉ sur un champ
factice — sept bords, les opposés compris (le dispatch interne ignoré, la
case verrouillée figée, le champ non mathématique intouché) — et le
NAVIGATEUR tape les deux touches mortes ET la frappe directe dans la case
rf-s1, puis relit le LaTeX et le juge. Sept sabotages, chacun rougissant en
nommant son défaut — dont l'écouteur DÉBRANCHÉ, la fonction restée juste :
jsdom vert à bon droit, seul le navigateur voit le branchement.

**Puis DEUX gestionnaires se sont partagé la touche morte, et l'un a empilé
son exposant dans l'autre** (signalé par Turquet, septembre 2026, sur le 2.5 :
« il met la case en rouge alors qu'elle est bonne » — la case « u = e^x »,
capture à l'appui : un x minuscule, perché, une case rouge). Un vrai clavier
AZERTY ne livre pas QUE du texte composé : la touche morte fait D'ABORD un
`keydown` avec `key="Dead"` (`code="BracketLeft"`), et le champ lui-même —
`configureField`, dans le module MathLive — le transforme en exposant
(`insert('#@^{#?}')`, le curseur tombe dedans) depuis bien avant le 6.6 ;
puis, au caractère SUIVANT, le texte composé « ^x » (ou « ˆx » sur Mac, ou
« ^ » seul puis la lettre) arrive au `beforeinput`, et c'est `chapeauMorte`
qui le voit, en capture sur le document, AVANT le gestionnaire du champ qui
savait déjà ôter ce résidu. `chapeauMorte` ouvrait alors un SECOND exposant —
dans le premier, encore vide : `e^{^{x}}`, que `toPlain` lit `e^(^(x))` et
que `compileExprExp` refuse. Depuis le 26 septembre, tout exposant tapé à la
touche morte en Terminale rougissait — dérivées, suites, récurrences. Le banc
navigateur ne l'a pas vu parce qu'il ne jouait que le TEXTE
(`keyboard.insertText('^')`), jamais le `keydown` qui le précède : il
n'éprouvait que `chapeauMorte` seul, qui, seul, est juste. Rejoué en
Chromium avec le geste entier (le `keydown` dispatché comme le fait le
navigateur, puis le texte), dans ses trois découpages : les trois donnaient
`e^{^{x}}`, juge faux ; sans le `keydown`, `e^{x}`, juge vrai — la signature
exacte du défaut.
Le correctif fait PARLER le champ : quand son `keydown` ouvre l'exposant, il
pose `_chapeauOuvert` (un instant) ; `chapeauMorte`, s'il trouve ce drapeau
récent (moins de deux secondes), n'insère QUE le texte, dans l'exposant déjà
ouvert, et l'éteint. Le premier texte tapé dans le champ l'éteint aussi
(gestionnaire `beforeinput` du champ) : un « ^ » tapé APRÈS avoir écrit
« n » est un nouveau geste, et `2^{n^{2}}` reste possible — le garde ne vaut
que pour l'exposant VIDE. Et le `keydown` lui-même refuse d'ouvrir un second
exposant tant que le premier est récent et vide : certains navigateurs
relivrent le « ^ » en résolvant la touche morte (`key="^"` sur la frappe
suivante, comme le faisait déjà la barre d'espace). Le banc navigateur joue
désormais le geste ENTIER sur `rf-s1` — Windows, Mac, chapeau seul —, exige
UN exposant et le juge au vert, vérifie le second étage `n^{2}`, puis ouvre
le 2.5 avec la question de la capture et tape « u = e^x » à la touche morte :
`e^{x}`, juge vrai. Le banc jsdom éprouve le drapeau sur le champ factice :
récent, le texte seul s'insère et le drapeau s'éteint ; périmé, l'exposant
s'ouvre comme avant. Éprouvé par sabotage : `chapeauMorte` rendu aveugle au
drapeau — le jsdom et le navigateur rougissent en nommant l'exposant empilé.
APP_VERSION 349.

**Rédiger une récurrence, c'est l'écrire EN ENTIER — et deux juges s'en
partagent la lecture.** {recurrence-redaction} (Terminale, 6.7, demande de
Turquet, septembre 2026) : « des énoncés comme le 6.5, mais la rédaction
entière dans une seule case comme celle du 2.2, sans le "f'(x) =" devant ».
Le tirage est celui du {recurrence-encadrement} — `genRCA` et `genRCH`,
appelés TELS QUELS : un second générateur aurait fini par diverger, et deux
exercices voisins se seraient contredits sous les yeux de l'élève. Même
moteur de tirage, pas la même identité (`currentTestId`, `RAPPELS.rr`,
`QIA_SUGG.rr`). Ce qui change est la SAISIE, et c'est tout le sujet : le 6.5
guide la démonstration case par case — il apprend le SQUELETTE ; celui-ci ne
donne rien, pas une amorce, et c'est à l'élève d'écrire les mots. La feuille
est `mlFeuille` en mode « rédaction », le composant du 3.5 : lignes libres,
sans préfixe, barre d'espace active et raccourcis MathLive réduits à une
liste blanche — sans quoi « on » deviendrait un symbole au milieu d'une
phrase.
**DEUX JUGES, ET ILS NE JUGENT PAS LA MÊME CHOSE.** La PAGE juge la
STRUCTURE : elle ne prononce que des faits PROUVABLES — un mot est écrit ou
il ne l'est pas, un nombre est là ou il n'y est pas. C'est la doctrine du
juge des rédactions de la Seconde et de la Première, transposée : un verdict
qu'on peut prouver ne se confie pas à un modèle. Le MODÈLE juge le CALCUL et
la logique, ce qu'aucune expression régulière ne saura lire. Sept critères
côté page — le mot « initialisation », sa vérification CHIFFRÉE (la valeur de
U au rang de départ, encadrée par les deux bornes), le mot qui la conclut
(« vrai », « bon », « vérifiée »…), le mot « hérédité », « on suppose… »,
« on montre que… », et la justification par la CROISSANCE de f — chacun
annoncé à l'écran AVANT que l'élève n'écrive : un critère qu'on mesure sans
l'avoir demandé donnerait tort à une copie honnête.
**Le verdict de la page PRIME dans le sens du REFUS**, et il part au modèle
avec l'énoncé : une structure incomplète ne peut pas valoir le point, quoi
qu'en dise la prose, et le modèle reçoit la liste de ce qui manque avec
l'ordre de ne pas la répéter — l'élève la lit déjà, en rouge, juste
au-dessus. Modèle en panne : on n'enregistre rien et on ne verrouille pas —
le bilan de la page reste vrai, mais la note se joue sur le calcul, que
personne n'a relu.
**Le bilan s'écrit en VERT pour ce qui va, en ROUGE pour ce qui manque**
(demande de Turquet) : ce sont `fb-ok` et `fb-ko`, les classes dont le retour
de l'IA se sert depuis toujours — la convention d'août 2026 (juste en bleu,
correction en vert) porte sur les CASES, et il n'y en a AUCUNE sur cet écran.
La couleur ne porte jamais seule : chaque ligne commence par ✓ ou ✗.
**LA LÉNIENCE EST DÉLIBÉRÉE.** Un faux NÉGATIF donne tort à un élève qui a
raison — le pire défaut du projet ; un faux positif ne coûte rien, le modèle
relit le calcul de toute façon. Les mots se cherchent donc sans accents, sans
espaces et sans ponctuation (« l'hérédité », « heredite » et « HÉRÉDITÉ » sont
le même mot), et l'ordre des moments est libre — une copie qui écrit
l'hérédité avant l'initialisation n'est pas fausse.
**Une seule ASYMÉTRIE dans le juge, et elle a sa raison** : « suppos » et
« heredit » sont des RACINES, « montre » ne peut pas en être une. L'énoncé dit
« Démontrer par récurrence », et un élève qui recopie ce titre en tête de sa
copie aurait satisfait le critère sans avoir énoncé le BUT de l'hérédité. On
exige donc les formes conjuguées (« montrons », « on montre », « montrer
que »…) — c'est le seul mot de la liste qui se trouve aussi dans l'énoncé, et
le contrôle épingle ce piège.
**Mais « hérédité » ANNONCE la partie, il ne la conclut pas.** Signalé par
Turquet (septembre 2026) sur une copie qui posait le mot tout seul à la
DERNIÈRE ligne : la page ne mesurait que sa PRÉSENCE, et laissait donc passer
un mot qui ne présentait plus rien. Il doit venir AVANT « on suppose » et
« on montre » — c'est le titre de la partie, et l'écran le demande en toutes
lettres (« écris le mot d'abord »).
**Le LIBELLÉ distingue les deux cas, et c'est la moitié qui compte** : un ✗
sur « le mot hérédité » devant une copie qui le porte serait un mensonge de
plus — l'élève chercherait un mot qu'il a écrit. Le bilan dit donc « il est
bien là, mais APRÈS ta démonstration : il doit l'annoncer », et le modèle
reçoit la même raison.
**Et quand il n'y a NI hypothèse NI but, on retombe sur la présence seule** :
sans aucun repère, il n'y a pas de position à juger, et accuser un placement
qu'on ne peut pas mesurer serait un faux négatif de plus. C'est la lénience
ci-dessus, appliquée un cran plus bas.

**Le modèle ne juge QUE les mathématiques — et il fallait le lui interdire en
toutes lettres.** Second signalement du même jour, sur une copie que Turquet
a jugée claire : le modèle a refusé en écrivant que « la rédaction est très
difficile à lire : les symboles ≤ et les indices sont mélangés ou mal
placés », puis a réclamé les calculs de f(2) et de f(4). Les deux reproches
sont hors sujet, et le second est faux : appliquer f aux trois membres et
poser les images obtenues EST la démonstration — détailler f(2) n'a jamais
été exigé.
**Ce qu'il lit n'est pas ce que l'élève voit**, et c'est la racine du premier
reproche : la copie lui arrive d'un champ mathématique APLATI en texte
(« U_(n) », « U_(n+1) »), une écriture parfaitement lisible qu'un modèle peut
prendre pour du charabia. La règle le lui dit, et lui INTERDIT de refuser
pour la présentation, pour des symboles « mal placés », ou pour des étapes
intermédiaires manquantes — l'orthographe, l'ordre et le découpage des lignes
y étaient déjà.
**Et tout refus doit NOMMER l'erreur mathématique précise** — quelle ligne,
quelle valeur, ce qu'elle devrait être ; s'il n'en trouve aucune, la réponse
est `correct:true`. Sans ce second bord, l'interdiction se contournerait par
un refus vague, qui est exactement la forme qu'avait le refus signalé.
Les deux clauses ont été FONDUES en une seule : écrites côte à côte, elles
répétaient la liste « ne compte pas faux » et la règle passait à 3446
caractères — 554 de marge sur la troncature. Fondues, elle en fait 3271, et
la marge est mesurée à chaque exécution.

**Puis la clause a échoué en production, et le verdict a changé de camp.** Le
lendemain de sa mise en ligne, le modèle a RE-refusé une copie juste — sept
critères verts à l'écran — en la disant « très difficile à lire : les
symboles ≤ et les indices sont mélangés », en réclamant les calculs de f(2)
et f(4) que la règle venait d'affranchir, et en exigeant une conclusion que
l'exercice ne demande pas (signalé par Turquet, septembre 2026). Une consigne
répétée n'est pas une seconde mesure — c'est la leçon du diagnostic,
transposée : **un verdict qu'on peut prouver ne se confie pas à un modèle**,
et il fallait le tenir dans les DEUX sens, pas seulement celui du refus.
**Le verdict de la page a maintenant TROIS positions**, la doctrine de
libreJuge et de salJuge transposée à la prose : elle REFUSE sur un fait
prouvable (structure incomplète, ou une comparaison numérique fausse) ; elle
ACCEPTE — et son verdict PRIME, part au modèle en tête (« VERDICT DE LA
PAGE, PRIORITAIRE ») et remplace toute prose qui le conteste — quand TOUT ce
que l'exercice annonce est positivement vérifié : les sept critères, les
IMAGES f(m) et f(M) écrites (les nombres que l'élève calcule, ceux que
l'énoncé ne donne pas), et aucune comparaison fausse ; elle S'ABSTIENT sinon,
et le modèle reste alors seul juge, comme avant. En panne, le juge répond
seul là où il a tout vérifié — la leçon de libreJuge — et continue de ne
rien compter là où il s'abstient. La copie de production est ÉPINGLÉE au
contrôle : si elle ne passe pas au juge, c'est le juge qui a tort.
**Le micro-juge des comparaisons ne lit que ce qu'il peut prouver** : sur
chaque ligne, les paires adjacentes d'une chaîne de ≤, <, ≥, > ou = dont les
DEUX côtés sont PUREMENT numériques — « 8 ≤ 7 » est faux et se nomme dans le
bilan, « f(8) = 7 » ne se juge pas, son côté gauche n'étant pas le nombre 8.
Ce garde n'est pas une précaution de papier : un extracteur laxiste lit
« 1 » dans l'INDICE de U₍ₙ₊₁₎ et fabrique « 3 ≤ 1 » sur la copie de
production elle-même — le sabotage l'a montré. Sur un refus que la page sait
prononcer, le modèle n'est pas appelé : la phrase du juge s'affiche, jamais
une prose (la leçon du quotient de la Première).
**Et la CONCLUSION n'est PAS exigée** (décision de Turquet, septembre 2026 :
« on n'oblige pas les élèves à faire une conclusion ») : la règle le dit en
toutes lettres et ne compte plus que TROIS moments, l'écran ne dit plus
« et conclus », et le conseil la présente comme facultative — un critère
exigé d'un côté et pas de l'autre ferait mentir l'écran. La démonstration de
référence, elle, GARDE sa ligne de conclusion : montrer mieux que le minimum
n'est pas l'exiger.
**Deux bords du contrôle ont été RETOURNÉS, pas retirés** : « le refus du
modèle prime sur structure complète » est devenu « il ne prime plus quand la
page a tout vérifié — et sa prose n'atteint plus l'écran », et la panne s'est
scindée en deux selon le verdict. Le banc navigateur exige en plus que le
verdict d'ACCEPTATION tienne sur du VRAI MathLive — la sérialisation réelle
ne doit ni cacher les images ni fabriquer une comparaison fausse, et c'est
exactement la surface par laquelle la production a échoué.
**Puis la barre a MONTÉ : le but porte la propriété au rang n+1, et la
croissance NOMME son intervalle** (demande de Turquet, septembre 2026, sur une
copie aux sept critères verts : « tu dis que c'est bon mais il manque la
propriété au rang n+1 après on montre », « je veux que l'élève précise sur
quel intervalle la fonction est croissante »). Deux faits prouvables de plus,
PLIÉS dans les critères existants « montre » et « croiss » plutôt qu'ajoutés à
côté : la barre de l'acceptation monte d'elle-même, et la copie d'hier aux
sept ✓ redevient un refus qui NOMME ses deux manques.
· La propriété au rang n+1 est une ligne qui porte U(n+1) — hors d'un f(…),
  sans quoi la ligne d'APPLICATION satisferait le critère — avec les DEUX
  bornes. N'IMPORTE quelle ligne : l'annonce après « on montre » comme
  l'élargissement final la portent, l'ordre des moments reste libre — la
  lénience de toujours, et le contrôle tient ce bord-là aussi.
· L'intervalle : après « croissant… », un MARQUEUR (« sur », « entre »,
  « [ ») puis les deux bornes. Le marqueur est ce qui empêche « croissante
  donc f(0) ≤ f(U(n)) ≤ f(6) » de passer — les bornes y suivent le mot sans
  que l'intervalle soit écrit, et c'est précisément la copie signalée.
Les libellés suivent la règle du mot « hérédité » : « on montre » est là mais
la propriété n'est écrite nulle part, « croissante » est là mais SANS son
intervalle — jamais « le mot manque » devant une copie qui le porte. L'écran
et la règle du modèle ANNONCENT les deux critères — un critère qu'on mesure
sans l'avoir demandé donnerait tort à une copie honnête — et la copie de
production épinglée a SUIVI la barre au lieu d'être retirée : sans
l'intervalle elle est désormais refusée sur « croiss » seul, et c'est sa
jumelle à intervalle qui doit passer au juge. Les témoins du banc NAVIGATEUR
l'ont suivie aussi — sa copie « un seul mot manque » écrivait « f est
croissante » nue, et deux lignes rougissaient au lieu d'une : la barre
levée s'est vue jusque sur le vrai MathLive, exactement là où elle devait.
Dix sabotages de plus, chacun rougissant en nommant son défaut.
**LA BARRE D'ESPACE SORT DE L'INDICE, et ce défaut-là n'a été trouvé qu'en
TAPANT.** Le mode « rédaction » pose une VRAIE espace (sans quoi « on suppose »
s'écrirait « onsuppose »), et la convention de MathLive — l'espace SORT d'un
indice — disparaît avec elle : un élève qui tapait « U_n » restait PRISONNIER
de l'indice, et toute la suite de sa phrase tombait dedans. La lecture rendait
« U_(0 =3 et 0 ≤ 3 ≤ 6 donc…) », une phrase illisible pour le modèle, sans la
moindre erreur nulle part. `rrEspace` lit la PROFONDEUR du curseur
(`getElementInfo(...).depth` vaut 0 au sommet, 1 dans un indice) plutôt que de
la deviner, et sort du groupe ; au sommet il laisse faire MathLive. L'écouteur
est posé en CAPTURE sur la feuille, UNE fois : les lignes naissent au fil des
« Entrée », et un écouteur posé ligne par ligne aurait laissé les suivantes
dehors. `mlFeuille` n'est pas touchée — c'est le MÊME TEXTE dans les trois
fichiers, et un contrôle le compare au caractère près. **Et l'écran le DIT** :
l'indication sous la feuille annonce la barre d'espace, comme la consigne du
1.6 annonce le « +1 » que la page pose.
**Les JETONS donnent les symboles, jamais les mots** : ≤, ≥, le U de DÉPART,
Uₙ et Uₙ₊₁ — qu'aucun clavier ne porte — sont sur des boutons ; « hérédité »
et « on suppose » ne le sont pas. Un bouton qui écrirait à la place de l'élève
exactement ce que l'exercice lui demande de savoir viderait l'exercice.
**Et le bouton U-DÉPART SUIT L'ÉNONCÉ** (demande de Turquet, septembre 2026 :
« les touches ≤ et ≥ et le bouton U0 ou U1 en fonction de l'énoncé ») : il dit
U₀ quand la suite démarre au rang 0, U₁ au rang 1 — et les deux rangs sortent
dans chaque séance, donc il CHANGE entre les deux questions. Le bord qui
compte est le bouton FIGÉ, le plus sournois — la leçon du numéro d'exercice de
`show()` : un U₀ écrit sous un énoncé qui commence à U₁ serait recopié tel
quel dans l'initialisation. Le libellé est posé par `renderRR()` et
l'insertion relit `q.n0` AU CLIC (`rrInsertU0`/`rrRangU0`) — la même source,
ils ne peuvent pas diverger — et le contrôle CLIQUE le vrai bouton sur les
DEUX rangs, libellé et insertion, plus ≥ (aucun antislash littéral dans ce
contrôle — le piège documenté des deux analyseurs, `String.fromCharCode(92)`).
Le banc navigateur clique ≥ et U₀ sur du VRAI MathLive et relit la ligne. La
photo du circuit papier les retire avec la rangée, sans rien déclarer. Quatre
sabotages de plus, chacun rougissant en nommant son défaut — le premier a
montré exactement la divergence visée : « le bouton dit U₀ et insère U_1 ».
**Et la lettre du juge a buté sur l'orthographe et sur la SAISIE de
l'indice** (capture de Turquet, septembre 2026) : deux ✗ sur une copie que
l'œil lit juste — le faux négatif, deux fois, par deux portes.
· « on supose » — un seul p — échappait à la racine « suppos » : elle
  s'écrit `sup+os` désormais, parce que l'orthographe n'est pas ce qu'on
  évalue — la règle du modèle le disait déjà, le juge de la page ne le
  faisait pas encore (la leçon de « géometrique », revenue par le juge
  maison). Le bord opposé est tenu : une copie sans aucune hypothèse liste
  toujours le manque.
· La propriété au rang n+1 tapée jeton Uₙ puis « +1 », ou U_n-espace-+1, se
  sérialise « U_(n)+1 » : le + est HORS de l'indice, et l'écran ne le montre
  pas — l'œil lit Uₙ₊₁. La SONDE sur vrai MathLive l'a nommé AVANT tout
  correctif : le témoin du banc, qui tape « U_n+1 » d'un trait, laisse le +1
  DANS l'indice (c'est l'espace suivante qui l'en sort) et passait déjà — le
  geste diffère, la sérialisation aussi, et corriger sur une supposition
  aurait visé à côté. Le motif accepte donc AUSSI la parenthèse d'indice
  FERMÉE puis « +1 », et rien d'autre : la prose « un + 1 » n'a pas cette
  parenthèse, « f(U_(n))+1 » ferme celle de f, et les deux bornes restent
  exigées — chaque bord opposé a son contrôle.
· Et la règle du modèle apprend à LIRE « U_(n)+1 » : sur une abstention, le
  modèle seul juge relirait « Uₙ plus un » dans un calcul juste et le
  refuserait — le refus halluciné de production, par une autre porte.
La capture est épinglée au contrôle (si elle ne passe pas au juge, c'est le
juge qui a tort), et le banc navigateur REFAIT le geste — le jeton Uₙ puis
« +1 », « supose » compris — puis relit la sérialisation qu'il croit mesurer
avant d'exiger le verdict. Quatre sabotages de plus, chacun rougissant en
nommant son défaut.
**Puis l'APLATISSEUR lui-même a été pris à mentir sur la copie** (capture de
Turquet, septembre 2026, v283) : ✗ « la propriété au rang n+1 n'est écrite
nulle part » sur une copie qui la portait — « mais c'est bien la !!! » — et
le modèle exigeait les calculs de f(0) et f(8) devant une ligne qu'il citait
« f(0)(Uₙ)(8) ». La sonde sur vrai MathLive a nommé les deux morsures, dans
`toPlain()` :
· un U STYLÉ — `mathbf`, `mathrm`, `text`, `mathbb`, l'habillage des
  variantes du clavier virtuel — perdait ses accolades et devenait
  `\mathbfU`, un faux nom de commande que le nettoyage aval efface AVEC son
  U : le juge cherchait un « u » qui n'existait plus ;
· « `\le` devant une lettre » mourait de la même mort : la suppression des
  espaces le RECOLLE au `f` suivant (`\lef`), effacé avec son f — les trois
  écritures (`\le`, `\leq`, `\leqslant`) perdaient le ≤ ET le f, et le
  modèle disait vrai sur ce qu'il recevait : c'est l'aplatissement qui
  mentait sur la copie.
Le correctif vit dans `toPlain`, AVANT la suppression des espaces — les
relations converties, l'habillage retiré et son argument gardé — et sert
d'un coup TOUS les juges et TOUS les envois au modèle des trois niveaux :
`toPlain` est le même texte dans les trois fichiers, et il était identique
par discipline seule — il a maintenant son contrôle d'identité
(`readArg`/`struct`/`toPlain`), comme `mlFeuille`. Le banc jsdom éprouve le
toPlain de la SOURCE (le double du harnais pose un mlDexp passe-plat — un
passe-plat mesuré passerait au vert en parlant d'autre chose), la capture
est épinglée en LATEX à travers la vraie chaîne toPlain → rrClair → rrJuge,
les bords opposés sont tenus (`\left(x\right)` reste `(x)`, `\ln` reste
`ln`), et le banc navigateur fait le trajet setValue → lecture réelle.
**Et la règle du modèle a gagné la décision de Turquet** (« on n'est pas
obligé de justifier le calcul de f(0) et f(8) si ils sont bien en dessous ») :
une CHAÎNE d'encadrements — « 0 ≤ 2 ≤ U(n+1) ≤ 8 » — écrit les images et
conclut d'un coup, le modèle n'exige jamais qu'elles soient posées sur une
ligne à part. Trois sabotages de plus, chacun rougissant en nommant son
défaut.
**Puis le clavier À L'ÉCRAN a gagné les quatre inégalités** (demande de
Turquet, septembre 2026 : « les touches inférieur ou égale et supérieur ou
égale… et strictement < et strictement > aussi ») : sur le 6.7, la première
rangée du clavier virtuel — celle que `kbVarsFor()` fait varier selon
l'exercice, Uₓ et n pour les suites — porte aussi ≤, ≥, < et >. La demande
nomme le 6.7, et la table de routage l'y tient : les touches ne fuient pas
sur les autres suites — le bord opposé a son contrôle. Les raccourcis
« <= » et « >= », eux, existaient déjà — la liste blanche du mode rédaction
les garde depuis le premier jour — : le contrôle les ÉPINGLE au lieu de les
supposer, et la fenêtre des raccourcis (☰) les DIT désormais, parce qu'un
raccourci que rien ne dit est une aide que personne ne demande. Deux bancs,
la répartition habituelle : jsdom ÉVALUE `kbVarsFor` depuis la SOURCE (le
clavier vit dans la greffe module, qu'il ne sait pas charger) — la vraie
table de routage, pas une recherche de texte ; le NAVIGATEUR ouvre le
clavier par le vrai bouton ⌨️, CLIQUE les quatre touches RENDUES et relit
la ligne aplatie — la doctrine du bouton mort —, tape « >= » et lit ≥, puis
REFERME le clavier : resté ouvert, il recouvrirait les boutons que la suite
du banc clique. Quatre sabotages de plus, chacun rougissant en nommant son
défaut.
**La reprise après une pause remet la rédaction.** Elle voyage DANS `test` —
que `snapshotTest` photographie en entier — et non dans `_boxes`, qui ne sait
restaurer que des cases à id : la feuille n'en a aucune. Le curseur revient AU
BOUT de ce qui est écrit, `setValue` le remettant au début — sans quoi l'élève
reprenait au milieu de sa propre phrase (vu à la sonde).
**Rien à redéployer chez Supabase** : la fonction Edge porte un correcteur
GÉNÉRIQUE, tout appel `verif` qui n'est pas l'un des deux exercices de dérivée
historiques décrit lui-même son énoncé et sa règle. La règle vit donc dans la
PAGE et part avec elle — la leçon de `MAX_CTX`. Mais la fonction TRONQUE
« attendu » en silence : la borne est LUE dans sa source, jamais recopiée, et
la marge s'affiche à chaque exécution (3867 caractères pour 4000, la règle
de l'acceptation mesurée avec celle du refus).
**Deux bancs, et ils ne voient pas la même chose.** Le PRINCIPAL éprouve le
juge critère par critère dans les deux sens, la lénience, le piège de l'énoncé
recopié, la règle envoyée au modèle, la note et la peinture — sur des chaînes
qu'il écrit lui-même. Le NAVIGATEUR TAPE une démonstration entière dans un
vrai MathLive : la prose française et ses accents ressortent telles quelles,
la barre d'espace sort de l'indice, Entrée ajoute une ligne, le jeton tombe
dans la ligne où l'élève écrit, et le bilan est mesuré à l'encre RÉSOLUE —
jamais à la classe, la leçon de la phrase des couleurs du 6.3. Soixante-huit
sabotages en tout (cinquante-neuf au banc principal, neuf au navigateur), chacun
rougissant en nommant son défaut ; deux sont d'abord restés VERTS et disaient
la même chose — l'un cassait la syntaxe (il ne dit rien du contrôle visé),
l'autre ne pouvait pas ATTEINDRE ce qu'il visait, `rrActiveMF` retombant sur
la dernière case visitée. La leçon du sabotage impossible, retombée telle
quelle.
**Et la photo du circuit papier retire enfin la rangée `.rc-jetons`** : elle
n'était pas dans la liste de `dmEnonceQ`, si bien qu'un « Insérer : » sans
boutons traînait sur la feuille du professeur — le défaut déjà corrigé pour
`.sa-jetons`, resté en place sur le 6.5. Un exercice ajouté à côté d'un
manque le fait voir.

**Et les suites auxiliaires se rédigent à leur tour : quatre questions,
quatre feuilles.** {suite-auxiliaire-redaction} (Terminale, demande de
Turquet, septembre 2026) : les suites du {suite-auxiliaire-2}, mais plus une
seule case — chaque question s'écrit dans une feuille libre du
{recurrence-redaction} : a) la chaîne Vₙ₊₁ = Uₙ₊₁ − k, le remplacement par
la récurrence, l'aboutissement à a × Vₙ ; b) V₀ ; c) la nature de la suite
et Vₙ en fonction de n ; d) la formule Vₙ = Uₙ − k pour retrouver Uₙ.
**Le tirage part de k et en dérive b** — la leçon de {simplifier-barres},
tirer depuis l'arrivée : le coefficient est STRICTEMENT entre 0,5 et 1 (une
baisse de 5 à 45 %, demande de Turquet), b = k·p/100 est alors un multiple
de 100 entre 100 et 10000 (« le plus simple possible »), et b = k(1 − a)
est une identité d'ENTIERS (b·100 = k·p) que le contrôle refait par sa
propre arithmétique — la leçon du 6.3 : sans elle, la chaîne du a) est
fausse avant que l'élève ne commence. U₀ est un multiple de 1000 strictement
au-dessus de k, et les deux questions d'une séance ne portent jamais la
même baisse.
**Le juge de la page juge chaque critère sur la feuille de SA question** —
huit faits prouvables : la définition en n+1 (avec k), le remplacement (a et
b sur une même ligne), l'aboutissement (a et Vₙ), V₀ à la bonne valeur, le
mot de la nature (racine `geometri` — jamais écrit dans un libellé, une
suggestion d'aide ni le conseil : c'est LA réponse du c)), l'expression
V₀ × aⁿ, la formule Uₙ/Vₙ/k, l'expression finale avec le « + k ». La
lénience du 6.7 est reprise porte à porte — « geometrique » sans accent,
l'écriture décimale au point, « V_(n)+1 » le + tapé hors de l'indice,
l'ordre commuté Vₙ × 0,95 — plus une porte NEUVE : « 10 000 » à l'espace
des MILLIERS est UN nombre (`sarNombres` le recolle) — les valeurs montent
à 20000 ici, et l'écriture du cahier avec.
**Le verdict a les trois positions du 6.7**, et l'abstention a un visage
précis : la factorisation directe a(Uₙ − k), parfaitement juste, n'écrit
jamais le nombre intermédiaire k − b (le « −3800 » de la fiche) — la page
accepte quand il y est, s'abstient quand il n'y est pas, et le modèle
décide alors seul. Le refus prime dans les deux sens, la règle nomme les
quatre parties et interdit le refus pour la forme, et une comparaison
fausse se prononce sans appeler le modèle.
**Deux pièges de banc s'y sont montrés, tous deux du BANC** : les deux
premières frappes d'une sonde tombent dans le vide si le champ n'est pas
CLIQUÉ avant de taper — la mesure accusait la page d'avaler « V_ » — et un
ré-épinglage qui ne remet pas `test.score` mesurait le point du passage
PRÉCÉDENT. Une mesure qui accuse la page se mesure elle-même d'abord. Cinq
sabotages, chacun rougissant en nommant son défaut — et les quinze
branchements de l'exercice neuf sont passés au premier coup : les contrôles
universels des deux bancs couvraient le 6.8 sans rien déclarer, exactement
ce pour quoi ils existent.
**Puis la structure a béni une chaîne FAUSSE, et le juge a appris à lire les
égalités** (capture de Turquet, septembre 2026 : « il y a un problème dans la
question a) et tu dis que c'est bon !!! »). La chaîne du a) portait
« 0,65 Uₙ + 2800 − 8000 = 0,65 Uₙ » — le − 5200 avalé — et la page affichait
trois ✓ sur le a) pendant que le modèle écrivait « Ta démonstration en (a)
est correcte » : les critères du a) sont des faits de PRÉSENCE, tous vrais
sur cette copie, et le calcul était confié au modèle — le refus halluciné de
production, dans l'autre sens. Un verdict arithmétique ne se confie pas à un
modèle, une fois de plus : `sarLinExpr` lit chaque morceau d'une chaîne en
expression LINÉAIRE en Uₙ — un couple (coefficient, constante), exact sous
les substitutions de l'énoncé — et `sarFaussesExpr` refuse, en la NOMMANT,
toute égalité entre deux morceaux lisibles qui ne valent pas la même chose ;
le modèle n'est plus appelé, c'est la phrase du juge qui s'affiche.
**Les trois positions valent pour le LECTEUR aussi** : un morceau qu'il ne
sait pas lire EN ENTIER — une puissance, une fraction, de la prose, deux
nombres côte à côte sans opérateur — ne se juge pas, parce que refuser une
écriture qu'on devine recréerait le faux négatif qu'on corrige. Les formes
« n+1 » s'essaient AVANT « n », la parenthèse d'indice fermée puis « +1 »
comprise : lue « Vₙ + 1 », la définition JUSTE du + tapé hors de l'indice
deviendrait fausse — le sabotage l'a montré en toutes lettres. Une ligne qui
COMMENCE par « = » poursuit la chaîne de la ligne du dessus — la
présentation du cahier, celle que le 6.3 enseigne — et une ligne SANS « = »
la rompt : recoller par-dessus la prose jugerait ensemble deux calculs qui
ne se suivent pas. La capture est ÉPINGLÉE au contrôle dans les DEUX styles
d'écriture (la chaîne d'un trait, et une étape par ligne), sa jumelle JUSTE
— le − 5200 écrit — doit passer au juge, et le banc navigateur rejoue la
chaîne fausse sur du VRAI MathLive : l'égalité nommée, le point refusé, le
modèle jamais interrogé. Trois sabotages de plus, chacun rougissant en
nommant son défaut.
**Puis Turquet a levé la barre — « il faut vérifier que chacune des égalités
est vraie » — et le lecteur linéaire est devenu un ÉVALUATEUR en trois
points** (septembre 2026). Le premier lecteur ne lisait que le linéaire en
Uₙ : les puissances du c) et du d) restaient des angles morts — « Uₙ =
6000 × 0,95ⁿ » sans son « + 4000 » ne rougissait pas, faute de savoir lire
l'exposant. `sarExprVal` évalue maintenant chaque morceau NUMÉRIQUEMENT en
n = 1, 2 et 3, sous les valeurs vraies de l'énoncé — Uₙ par la récurrence,
les puissances calculées telles qu'écrites, QUELLE QUE SOIT leur base : une
identité fausse en un point est fausse, et « 0,9ⁿ » à la place de « 0,95ⁿ »
se refuse en se nommant. Égaux aux trois points, l'égalité est VÉRIFIÉE — et
c'est la moitié qui change tout : **une égalité restée INVÉRIFIABLE interdit
l'acceptation forcée**. Le bloc « VERDICT DE LA PAGE, PRIORITAIRE » ne part
plus que si CHAQUE égalité écrite a été évaluée vraie ; un indice chiffré
(U₁), une lettre étrangère, « ^(n)+1 » dont rien ne dit si le +1 est dans
l'exposant (la leçon du 6.7 remontée à l'étage), la fraction élevée à une
puissance « (95)/(100)^(n) » dont l'aplatissement perd la portée — tout cela
retombe en ABSTENTION : le modèle juge seul, on n'accepte que ce qu'on a
vérifié. **Les MOTS coupent la chaîne comme les lignes** : « Vₙ = Uₙ − k
donc Uₙ = Vₙ + k » est deux égalités, chacune vérifiée — et la fausse
derrière un « donc » rougit, quand une phrase (« la raison est = 0,95 »)
n'affirme aucun calcul et ne bloque rien. Les milliers à l'espace, l'euro en
unité et le point final sont tolérés ; « 65% » ne l'est pas — le strip du %
ferait 65 ≠ 0,65, un faux flag sur une écriture juste, donc illisible. Le
banc épingle chaque bord des deux côtés, le navigateur évalue la puissance
sur la sérialisation réelle, et trois sabotages rougissent en nommant leur
défaut — l'acceptation forcée malgré l'invérifiable, les puissances
débranchées (la copie de la fiche même retombe en abstention : un contrôle
qui n'a rien à mesurer le dit), les mots qui ne coupent plus.

**La récurrence en FRACTIONS : la fiche à compléter, et une famille dont
l'identité se prouve en entiers.** {recurrence-fractions} (Terminale, 6.10,
demande de Turquet, septembre 2026 — « un exercice comme le pdf ») est
repris de la fiche « récurrence et fractions », Exemple 2 : U₀ = 3,
Uₙ₊₁ = (3Uₙ − 1)/(Uₙ + 1), et il faut montrer Uₙ = (n+3)/(n+1). a) On
VÉRIFIE la formule sur U₀, U₁, U₂ par les deux voies — la récurrence, puis
la formule explicite : les mêmes trois valeurs, deux fois. b) On DÉMONTRE
par récurrence en complétant la fiche : le rang du départ, l'initialisation
avec sa vérification chiffrée, l'hypothèse, le but, puis la CHAÎNE de la
fiche — six étapes, une par ligne, les « = » alignés dans la colonne du 6.3
(`.sa2-eq`) — avec ses six repères (1) à (6) en légende. L'élève ne tape que
des nombres et des expressions en n ; la page écrit les signes, les barres
de fraction et les coefficients de la récurrence. Trente-sept cases par
question, deux questions par séance. Son préfixe est `rfr` (kind `rfr`,
`#scr-rfr`, `startRFR`…) et non `rf` : {recurrence-formule}, arrivé sur
`main` le même jour par une autre branche, porte déjà `rf` — deux exercices
sous un même préfixe se seraient marché dessus (kind, écran, rappel,
questions), sans qu'aucune erreur ne le dise.
**La famille est CHOISIE pour que la fiche reste vraie, et l'identité se
prouve** : Uₙ = (n+a)/(n+b), avec d = a − b dans {2, 3, 4}, b dans {1, 2, 3}
et a, b premiers entre eux — six couples, dont celui de la fiche. La
récurrence est alors Uₙ₊₁ = ((d+1)Uₙ − 1)/(Uₙ + d − 1), et elle CONSERVE la
formule explicite : ((d+1)(n+a) − (n+b)) / ((n+a) + (d−1)(n+b)) =
(dn + d(a+1)) / (dn + d(b+1)) = (n+a+1)/(n+b+1). Sans cette identité, la
chaîne de l'énoncé serait fausse avant que l'élève ne commence — la leçon
du 6.3 — et le contrôle la REFAIT en produits croisés d'entiers, pour n de 0
à 6, sur chaque tirage, plutôt que de faire confiance au générateur. Le
tirage impose deux d DISTINCTS par séance : à d égal, la chaîne serait la
même à un nombre près. La question ne porte que a et b ; `rfrAttendu`
recalcule tout, et le contrôle refuse tout autre champ. Et l'énoncé AFFICHÉ
est comparé à celui que la correction suppose — un δ faux à l'écran ferait
mentir l'énoncé sans qu'aucune correction ne bronche.
**Deux juges, et une règle des paires.** Un NOMBRE (`rfrNb`) se lit entier,
décimal ou fraction, et se compare EXACTEMENT — « 1,67 » n'est pas 5/3,
« 10/6 » l'est. Une EXPRESSION en n (`rfrLin`) se juge comme une FONCTION :
évaluée en n = 0, 1, 2, elle doit être affine, et « 3(n+3) », « n + 1 + 3 »,
« 3+n » valent leurs jumelles — toute écriture égale est acceptée, comme
partout — quand « n^2 » n'est pas lu et « n·n + 3 » n'est pas affine. Les
caractères sont BORNÉS (chiffres, n, + − × ( )) : rien d'autre ne s'évalue.
L'avant-dernière étape est une PAIRE À FACTEUR LIBRE — (2n+8)/(2n+4) sur la
fiche, mais un élève qui simplifie par 2 un cran plus tôt écrit
(n+4)/(n+2), et il a raison : chaque case se juge sur sa PROMESSE (être
proportionnelle à l'expression attendue), puis les deux doivent partager
leur facteur — « n+4 » sur « 2n+4 » sont chacune défendables et fausses
ensemble, la règle des paires de {somme-fractions}. Une case seule qui
promet est juste, sa jumelle vide reçoit la correction.
**Tout le reste est celui du 6.3, repris et non recopié** : les cases
`sa2-in` qui grandissent sous la frappe (`sa2Ajuster`), les fractions
`sa2Frac` — IMBRIQUÉES ici, une fraction dont le haut et le bas sont des
fractions à cases —, la correction `corrCase` avec la bonne réponse en vert
à côté de la case fausse (et la case vide en `sol`, jamais rouge, en
soutien comme à la vérification), la phrase des couleurs `msgCorrCouleurs`,
la note par `ptsExo` (un point par question, les cases justes comptées
dans la note affichée). Le contexte du modèle nomme la méthode et déclare
les réponses STRICTEMENT SECRÈTES.
**Deux bancs.** Le PRINCIPAL tient le tirage, la fiche épinglée (U₀ = 3 :
U₂ = 5/3, « 3n+9 », « 2n+8 » sur « 2n+4 »…), la structure, la copie vide,
la copie juste, les écritures égales, les refus, la paire, le soutien, la
case qui grandit et les branchements. Le NAVIGATEUR (« 6 vicies bis »,
déclaré par `recurrenceFractions` dans `tests/profils.js`) tient ce que
jsdom ne voit pas : la barre EXTÉRIEURE d'une fraction imbriquée doit
envelopper les barres intérieures — trop courte, elle se lirait comme deux
fractions côte à côte —, aucune rangée de la chaîne ne défile, la case
grandit sous « 3n+9 » tapé pour de vrai, et la copie de la fiche TAPÉE case
par case, puis « Vérifier » cliqué, vaut le point. Vingt sabotages au banc
principal, chacun rougissant en nommant son défaut — et l'un d'eux a d'abord
frappé le VOISIN : la ligne « if(!ok) allOk=false; verd[id]=ok » est la
même, au caractère près, dans `checkSA2` du 6.3, et le remplacement de la
première occurrence a saboté le 6.3 pendant que le contrôle du 6.10 restait
vert à bon droit — un sabotage se pose sur une ancre PROPRE à sa cible, la
leçon d'{antecedents-droite}, retombée telle quelle. Un autre n'a d'abord
rien trouvé à saboter : la légende de la fiche s'écrit avec une espace
INSÉCABLE devant son « ! », et une ancre tapée à l'espace ordinaire ne la
désigne pas. Deux sabotages de plus ne rougissent QU'AU NAVIGATEUR — la
case qui ne grandit plus sous la frappe (« 57 px → 57 px, texte coupé »),
et la barre extérieure raccourcie (« 6 barres trop courtes, de 56 px ») —
jsdom restant vert à bon droit sur l'un comme sur l'autre.
**Puis le « − 1 × (n+b) » s'est DISTRIBUÉ dans la parenthèse** (demande de
Turquet, septembre 2026, sur une capture du 6.10 : « je veux que −1 soit
distribué dans le facteur n+1, il doit donc y avoir un plus entre 5n+25 et
le développement du −1 dans (n+1) »). La rangée F3 écrivait « [5n+25] −
[n+1] » — le signe posé par la page, la parenthèse laissée à l'élève ; elle
écrit « [5n+25] + [−n−1] » : c'est l'élève qui distribue le signe, et c'est
le geste du cahier que la première version lui épargnait. `rfrAttendu`
attend donc « −n−b » dans la seconde case (la lecture affine accepte
« -n-1 » au tiret comme au signe moins), l'ancienne écriture « n+1 » y est
REFUSÉE — le contrôle l'épingle parmi les refus, et exige le « + » rendu
entre les deux cases —, et la consigne, le message et le contexte du modèle
disent le nouveau geste. Le dénominateur, lui, portait déjà son « + ».

**Le sens de variation se conjecture sur un ESCALIER, puis se démontre par
récurrence.** {suite-variation-recurrence} (Terminale, 6.11, demande de
Turquet, septembre 2026, repris de la fiche « Exercice 2 ») ferme le thème
Suites : U₀ = 2, Uₙ₊₁ = 3/(4 − Uₙ), donc Uₙ₊₁ = f (Uₙ) avec f (x) = 3/(4 − x),
et les cinq questions de la fiche dans son ordre, sur un seul écran — a) tracer
les 3 premiers termes en escalier, b) calculer U₁, c) conjecturer le sens de
variation et la limite, d) étudier les variations de f, e) démontrer par
récurrence 1 ≤ Uₙ₊₁ ≤ Uₙ ≤ 2. Les quatre premières préparent la cinquième : le
dessin fait conjecturer, l'étude de f donne la CROISSANCE, et c'est elle qui
conserve les inégalités dans l'hérédité.
**L'ENCADREMENT DIT LE SENS ET LA BORNE D'UN SEUL COUP, et c'est ce qui le
distingue du {recurrence-encadrement}** : celui-là démontre m ≤ Uₙ ≤ M — la
suite est bornée, on ne sait rien de son sens ; celui-ci glisse Uₙ₊₁ dans la
chaîne, et la même récurrence rend la monotonie par-dessus le marché.
**LA FAMILLE, ET POURQUOI ELLE EST HONNÊTE** : f (x) = ℓL/(ℓ+L − x) a pour
points fixes EXACTEMENT ℓ et L, puisque x(ℓ+L−x) = ℓL s'écrit (x−ℓ)(x−L) = 0,
et elle est croissante partout où elle est définie. Le tirage place U₀ d'un
côté ou de l'autre du petit point fixe, et les DEUX VISAGES SORTENT DANS CHAQUE
SÉANCE, en ordre mélangé : ℓ < U₀ < L donne une suite DÉCROISSANTE minorée par
ℓ (le cas de la fiche), 0 ≤ U₀ < ℓ une suite CROISSANTE majorée par ℓ. Sans
eux, la réponse de c) serait toujours « décroissante » et l'élève répondrait
sans lire le dessin. Le contrôle ne suppose pas l'encadrement : il SIMULE la
suite sur trente rangs et le vérifie rang par rang — sans quoi l'énoncé serait
faux avant que l'élève ne commence, le pire défaut du projet (la leçon du 6.3).
**LA DERNIÈRE LIGNE A CINQ TERMES, ET C'EST LA FICHE QUI LE DIT** : on applique
f aux quatre termes de l'hypothèse, puis il faut ÉLARGIR pour retrouver la
propriété — à la décroissante le terme en trop est à DROITE
(1 ≤ Uₙ₊₂ ≤ Uₙ₊₁ ≤ U₁ ≤ U₀), à la croissante tout se retourne et il passe à
GAUCHE. Le terme qui élargit est f (U₀), c'est-à-dire U₁ — celui-là même que
l'élève vient de calculer en b). Le contrôle le REDÉRIVE par sa propre table
(f (ℓ) = ℓ, f (Uₙ) = Uₙ₊₁, f (Uₙ₊₁) = Uₙ₊₂, f (U₀) = U₁) plutôt que de le lire
dans la page.
**LES TERMES DE LA DÉMONSTRATION SE CHOISISSENT, ILS NE SE TAPENT PAS** :
« Un+1 » écrit dans un champ de texte est Uₙ₊₁ pour l'œil et Uₙ + 1 pour la
machine — le piège documenté du 6.7 et du 6.8 —, et une saisie libre y
recalerait une lecture juste. Les onze cases de la chaîne sont donc des listes
aux six mêmes options (ℓ, U₀, U₁, Uₙ, Uₙ₊₁, Uₙ₊₂), dont l'ORDRE est tiré par
question et conservé : à visage égal, le rang de la bonne varie. Les RANGS (les
petites cases d'indice) et les NOMBRES se tapent, eux, et sont lus par `rfrLin`
et `rfrNb`, les lecteurs MÊMES du 6.10 — « n+1 », « 1+n » et « n + 1 » valent
la même chose.
**L'ESCALIER SE CLIQUE, ET LES DEUX RAILS SONT DEUX CIBLES** : la courbe et la
droite y = x sont chacune doublées d'un chemin TRANSPARENT épais
(`pointer-events:stroke`), si bien que c'est le NAVIGATEUR qui dit sur quel
rail l'élève a cliqué — jamais une arithmétique de distance, qui hésiterait là
où les deux courbes se rapprochent. TROIS points, et c'est voulu : (U₀ ; U₁)
sur la courbe, (U₁ ; U₁) sur la droite, (U₁ ; U₂) sur la courbe — on lit alors
U₁ sous la droite et U₂ à hauteur du dernier point. Un quatrième demanderait de
cliquer en (U₂ ; U₂), où les rails sont déjà trop proches pour qu'on les
distingue du doigt : le tirage EXIGE un écart d'au moins 44 unités de dessin
aux abscisses cliquées, et ce garde-là est VIVANT — il écarte la moitié du
vivier brut (11 tirages décroissants et 19 croissants lui survivent).
**Les trois points sont des RÉPONSES, pas un décor** : `pts-case`, la classe de
{simplifier-barres} portée en Terminale — sans elle l'écran aurait annoncé
« 35 cases justes sur 35 » sur une question qui en vaut 38, le défaut de
« good » au lieu de « ok » par une autre porte. La MÉTHODE (l'escalier juste en
vert et les deux lectures d'axe) est dessinée à la VÉRIFICATION, jamais avant,
et rien n'est coloré au fil des clics (la règle de {solutions-graphique}) :
colorer une cible au moment où on la pose dirait laquelle est juste avant même
de vérifier. Le tracé de l'élève est VIOLET — ni bleu ni rouge ni vert, les
encres du verdict : la leçon du liseré de {croiser-denominateurs}.
**Les deux bornes de l'intervalle se jugent sur ce qu'elles PROMETTENT** : f
étant croissante partout où elle est définie, [0 ; 2] et [1 ; 2] sont tous deux
vrais, et refuser le second serait refuser une lecture juste. Le contrôle exige
les deux bords — la borne qui ne contient pas les termes, et celle qui franchit
l'asymptote, sont refusées.
**Deux défauts ne se sont vus que sur la capture** : « y = x » était posé PILE
sur la droite qu'il nomme et se lisait barré (les étiquettes portent un halo
désormais), et la chaîne de la conclusion se coupait en deux — une chaîne
d'inégalités coupée se lit comme deux chaînes.
Vingt-cinq sabotages au banc principal, chacun rougissant en nommant son
défaut — et DEUX sont d'abord restés VERTS en montrant des trous du CONTRÔLE :
il n'exerçait jamais la correction EN DIRECT (la branche « live » n'était pas
touchée, et une case vide colorée sous la frappe passait), et sa clause de
secret se cherchait en `/STRICTEMENT/i`, qui attrapait le « strictement
positive » que l'exercice écrit lui-même — un contrôle qui passe au vert sous
le sabotage parle d'autre chose. Un troisième était IMPOSSIBLE : ouvrir le
garde du côté de U₀ à U₀ = ℓ ne produit aucun tirage, l'écart des rails y
valant zéro. Le banc NAVIGATEUR (« 6 vicies nonies », déclaré par
`suiteVariation` dans `tests/profils.js`) tient ce que jsdom ne peut pas voir —
il n'a ni mise en page ni `getScreenCTM` : les trois points CLIQUÉS pour de
vrai aux coordonnées lues sur le SVG RENDU, le rail que le navigateur
départage, un clic entre les deux rails qui ne pose rien, le repère à une
taille lisible, l'escalier vert d'étendue non nulle et les trois rangées de la
démonstration d'un seul tenant.

**Puis la dérivée du 6.11 s'est présentée COMME AU 2.5.** Demande de Turquet
(septembre 2026) : « dans l'exercice 6.11 en terminale je veux que la question
sur le calcul de la dérivée soit présentée comme dans l'exercice 2.5 ». Le
d) faisait écrire f ′(x) dans UNE case de texte de 260 px — la dérivée d'un
quotient n'y tient pas, et rien n'y aidait à la trouver. Il porte maintenant
la présentation du 2.5, au mot près : le bloc « Facultatif — On pose (u =
numérateur, v = dénominateur) » et ses quatre champs mathématiques, puis la
FEUILLE ligne par ligne, préfixée « f ′(x) = » puis « = ». Les deux listes du
signe et des variations n'ont pas bougé.
**LA DEMANDE PORTE SUR LA PRÉSENTATION, PAS SUR LE JUGE, et c'est tout
l'arbitrage** : le 2.5 confie sa dérivée au modèle parce que c'est son sujet et
qu'il n'a rien d'autre à noter ; ici les trente-sept autres réponses de l'écran
se calculent, et **un verdict qu'on peut PROUVER ne se confie pas à un modèle**
(la doctrine de `libreJuge`, de `salJuge` et du 6.8). La dérivée reste donc lue
par `checkExprFn` — comme une FONCTION, en sept points —, exactement le juge de
la case qu'elle remplace : même sévérité, même tolérance, toute écriture égale
acceptée.
**CHAQUE LIGNE VAUT f ′(x), et c'est la leçon du 6.8** : les préfixes
l'affirment, l'écran le dit, donc une ligne qui ne vaut pas f ′(x) est une
égalité fausse. Elle rougit SEULE — la ligne juste d'à côté garde son bleu — et
la feuille entière porte le verdict de la RÉPONSE. Ne juger que la dernière
ligne aurait laissé passer « f ′(x) = 3/(4 − x) = 3/(4 − x)² », c'est-à-dire
« la structure a béni une chaîne FAUSSE », le signalement du 6.8 retombé tel
quel.
**PUIS UNE LIGNE A PORTÉ DEUX MEMBRES, et la dérivée JUSTE a rougi.** Capture
de Turquet (septembre 2026, 6.2.5) : « (0 × (5 − x) − (−1) × 4)/(5 − x)² =
4/(5 − x)² » écrit d'un trait dans la première ligne, sans passer par
« Entrée » — comme sur le papier, où l'on n'ouvre pas une ligne par égalité.
Le juge recevait la ligne ENTIÈRE, et `compileExprExp` ne connaît pas le
« = » : il rendait `null`, la ligne rougissait, la feuille avec, et le point
était perdu sur une réponse exacte. La règle n'a pas changé — chaque membre
vaut f ′(x) au même titre qu'une ligne —, c'est sa LECTURE qui manquait :
`derMembres` coupe la ligne sur « = », et la ligne est juste si TOUS ses
membres le sont (« 3/(4 − x) = 3/(4 − x)² » sur une ligne rougit comme sur
deux — la leçon du 6.8 tient dans les deux sens). Deux membres ne sont pas
des valeurs : un « f ′(x) » recopié du préfixe, et le vide laissé après un
« = » ; ils sont ignorés, et une ligne qui n'a QUE cela est une ligne vide,
qui ne rougit pas. Le contrôle tient les trois bords (chaîne juste sur une
ligne, membre faux au milieu, préfixe recopié) et lit la source de
`derVerdict` ; éprouvé par sabotage (la coupe désactivée : cinq griefs, tous
nommés). La feuille est partagée avec la synthèse du 6.15 : elle gagne la
même lecture sans rien déclarer.
**PUIS LA CHAÎNE JUSTE A ENCORE ROUGI — ET LE COUPABLE N'ÉTAIT PAS CELUI QUE
LE DIAGNOSTIC DÉSIGNAIT.** Trois captures de Turquet après la coupe sur « = »,
toutes identiques, toutes rouges, sur un PC au clavier du PC, Firefox comme
Chrome. Aucun rejeu ne reproduisait : clavier physique, « ² », clavier à
l'écran, fraction par « / » avant ou après, Node, Chromium, Firefox installé
exprès — tout acceptait. La feuille s'est mise à écrire dans la console ce
qu'elle lisait (v346 : LaTeX, lecture en clair, membres ; v347 : les codes
des caractères, la valeur attendue, les valeurs lues en x = 0,37 ; v348 : la
raison d'un refus). Les relevés disaient : « ne compile pas » sur
« (7)/((8−x)^(2)) », puis « terme attendu, trouvé ^ » — et, tapée à la main
dans la même console, la même chaîne compilait. On en a conclu, à tort, que
`new Function` et l'opérateur `**` rendaient un verdict que le moteur
décidait, et `compileExprExp` a été réécrit en analyseur (`exprLire`, ci-après).
**Ce n'était pas ça** : la version 349 (une autre branche, le même jour) a
trouvé la cause sur le 2.5 — **la touche morte « ^ » d'AZERTY était traitée
DEUX fois**, par le `keydown` du champ et par `chapeauMorte`, qui empilait un
second exposant dans le premier : `^{^{2}}`, que `toPlain` lit `^(^(2))`. C'est
exactement ce que les deux juges disaient — `**(**(2))` n'est pas du
JavaScript, et « terme attendu, trouvé ^ » est ce qu'un analyseur répond à un
« ^ » qui suit un « ^ ». Les rejeux ne le voyaient pas parce qu'ils ne
jouaient que le TEXTE de la touche morte, jamais le `keydown` qui le précède
(voir « DEUX gestionnaires se sont partagé la touche morte », plus haut). La
leçon vaut plus que le détour : **un rejeu qui n'imite pas le GESTE ENTIER
du clavier n'éprouve rien**, et **un diagnostic qui relit la chaîne APRÈS que
le dommage est fait dans le champ ne montre pas le geste qui l'a causé**. Ce
qui reste de ce détour, et qui reste utile : `derMembres` (une ligne
« A = B » se lit membre par membre), le nettoyage des caractères invisibles,
le diagnostic de la console (il ne coûte rien, et c'est lui qui a fini par
dire « ^ après ^ »), et l'analyseur.
**LA PAGE LIT ELLE-MÊME SES EXPRESSIONS** : `exprLire`, un analyseur à
descente récursive (nombres, x, + − × ÷ ^, parenthèses, exp(…) ; le « − »
unaire plus faible que la puissance, −x^2 = −(x^2) ; la puissance associative
à droite), rend une fonction de x ou null AVEC SA RAISON
(`compileExprExp.derniere`). Les trois compilateurs du fichier y passent —
`compileExprExp`, `compileExpr` (les polynômes des dérivées) et `rfrLin` (les
expressions en n du 6.6) — et il ne reste AUCUN `new Function` dans la
Terminale : un contrôle l'interdit, et éprouve l'analyseur sur la chaîne du
signalement, −x^2, 2^3^2, (2x+1)e^(3x), et ses refus nommés. Ce n'est pas ce
qui a corrigé le 6.2.5 ; c'est un juge qui ne dépend plus du moteur, et qui
dit pourquoi il refuse.
**LA FEUILLE EST UNE RÉPONSE, ET UNE SEULE** (`pts-case`, la classe des trois
points du tracé) : la note ne peut pas dépendre du NOMBRE de lignes écrites,
sans quoi l'élève qui détaille son calcul serait noté sur un autre total.
L'exercice vaut donc toujours 38 réponses — la case unique en a cédé une, la
feuille l'a reprise — et le contrôle le mesure sur une chaîne de trois lignes.
**LES QUATRE CASES FACULTATIVES SE PEIGNENT APRÈS LA MESURE** : elles sont
jugées localement (u = p, v = s − x, u′ = 0, v′ = −1) et ne valent AUCUN point,
comme au 2.5 — mais ici la note se lit à l'écran par `ptsEcran()`, qui compte
les `math-field` colorés : colorées avant `ptsExo()`, elles auraient changé le
total sous les yeux de l'élève, le défaut de « good » au lieu de « ok » par une
porte de plus. Une case facultative vide ne reçoit jamais de couleur.
**EN SOUTIEN, LA FEUILLE SE JUGE À LA SORTIE, JAMAIS À LA FRAPPE** : colorée au
fil des touches, « 3/ » déclarerait fausse une dérivée qu'on n'a pas fini
d'écrire — c'est la convention des champs mathématiques de la Terminale (le
`focusout` du 2.1), et les deux bords ont leur contrôle : sans le premier le
soutien ne corrigerait plus rien sur d), sans le second il mentirait.
**RIEN N'EST TOUCHÉ DANS `mlFeuille`** : le composant est le même texte dans les
trois fichiers et un contrôle le compare au caractère près — on s'en SERT
(mode « calcul », les préfixes en paramètre), on n'y touche pas. Et comme la
feuille n'a AUCUN id, `_boxes` ne sait pas la restaurer : elle voyage dans
`test.svrLignes`, que `snapshotTest` photographie — le motif du 6.7 —, et
`startSVR` l'efface, `test` étant global.
**`renderSVR` entre dans la liste des rendus enveloppés** : l'écran porte des
champs mathématiques désormais, donc il lui faut sa rangée « Clavier
mathématique » — le contrôle universel l'exige, et le banc navigateur la
mesure.
Le banc NAVIGATEUR TAPE la dérivée au clavier dans la vraie feuille MathLive
(jsdom n'a pas la sérialisation réelle que le juge doit lire), mesure la BOÎTE
du bloc facultatif et de la feuille — un CSS perdu les rendrait invisibles sans
qu'une erreur ne se lève — et relit l'encre RENDUE du verdict.
**ET UN DÉFAUT EST NÉ AVEC LA FEUILLE, que seule la SONDE a vu** : `mlFeuille`
donne le focus à sa première ligne — c'est ce que veut le 2.5, dont la feuille
EST l'exercice. Ici l'écran commence par le TRACÉ, et ce focus faisait descendre
la page de **485 px** à l'arrivée : le graphique de a) sortait par le haut, et
l'élève découvrait l'exercice sur la question d). **Sur TABLETTE la sonde a
mesuré pire** — 820 × 1180, écran tactile : 764 px de défilement, le graphique
370 px au-dessus du bord, et le clavier mathématique déployé tout seul avant
que l'élève n'ait rien fait ; avec le correctif, aucun défilement, pas de
clavier, le graphique à l'écran. `renderSVR` rend donc la main
— elle relit la position AVANT et la repose, et relâche le champ — à TROIS
instants, parce que MathLive reprend le focus après coup (le motif que
`mlFeuille` emploie déjà pour son curseur) : à un seul instant, la mesure
montrait le champ encore focalisé. `mlFeuille` n'est pas touchée — c'est
l'appelant qui reprend ce qu'il n'a pas demandé. Le contrôle vit au banc
navigateur, seul à avoir une mise en page et un défilement, et il tient les
trois bords : la page n'a pas défilé, le graphique de a) est à l'écran, et la
feuille ne garde pas le focus.

**Puis les « ≤ » du 6.11 sont tombés les uns SOUS les autres.** Demande de
Turquet (septembre 2026) : dans l'initialisation, que les deux termes de la
ligne « donc » soient alignés avec les « ≤ », leur VALEUR une ligne en
dessous, et les « ≤ » de cette ligne sous ceux de la première ; dans la
démonstration, que les « ≤ » soient alignés « pour que le résultat du dessus
soit juste en dessous à la ligne suivante ». Les chaînes étaient des rangées
flex indépendantes — l'étiquette « Initialisation — vrai pour n = 0 : » et le
« donc : » n'ont pas la même largeur, donc leurs « ≤ » ne pouvaient pas tomber
au même endroit, et la ligne « donc » empilait chaque terme SUR sa valeur
(`svrPile`), ce qui les désalignait encore. **Ce sont désormais deux GRILLES à
colonnes** (`.svr-grille`) : les termes aux colonnes IMPAIRES, les « ≤ » aux
colonnes PAIRES, chaque cellule placée en toutes lettres (rangée / colonne,
relues par les bancs en `data-r` / `data-c`). Un « ≤ » tombe sous un « ≤ »
par construction, pas par vigilance.
**Le visage CROISSANT décale les deux chaînes du dessus d'une colonne de
terme.** La dernière ligne a CINQ termes, et celui qui élargit est à DROITE
quand la suite décroît (1 ≤ Uₙ₊₂ ≤ Uₙ₊₁ ≤ U₁ ≤ U₀), à GAUCHE quand elle croît
(U₀ ≤ U₁ ≤ Uₙ₊₁ ≤ Uₙ₊₂ ≤ ℓ) : pour que f(U₀) reste au-dessus de U₁, les
lignes de l'hypothèse et des f(…) commencent une colonne de terme plus loin
dans ce second cas. Le contrôle exige que le terme qui élargit n'ait RIEN
au-dessus de lui, au bon bout.
**La justification a d'abord changé de place, puis Turquet l'a REMISE** :
« car f (x) est croissante sur [0 ; 2] » vivait au bout de la ligne des f(…).
Les colonnes se calant désormais sur le plus large de chaque colonne, cette
ligne débordait de la carte dès 1400 px — 66 px de trop quand la suite
décroît, 214 quand elle croît, mesurés — et la démonstration DÉFILAIT. Le
premier jet l'avait donc mise en tête du bloc, sur sa propre ligne (« f est
croissante sur [ 0 ; 2 ], et on l'applique à l'encadrement : »). Turquet a
tranché le lendemain : « je préfère que l'on écrive sur la même ligne que
f(…) ≤ f(…) ≤ f(…) ≤ f(…) « car f(x) est … sur [ ; ] » et enlever la 1re
ligne de la démonstration qui dit la même chose ». Elle est donc AU BOUT de
la ligne des f(…), et **c'est sa cellule qui cède, pas la démonstration** :
elle va jusqu'au bout de la grille — une dixième colonne SOUPLE
(`minmax(0,1fr)`) prend le reste de la ligne, et un élément qui enjambe une
piste souple ne compte pas dans la largeur des pistes — et elle SE REPLIE
(`flex-wrap`) quand la place manque, en DEUX morceaux insécables
(« car f(x) est [croissante] » / « sur [ 0 ; 2 ] », `.svr-morceau`) : le
premier repli libre coupait entre une borne et son crochet (« sur [ 0 ; » /
« 2 ] »), vu sur la capture. Mesuré à 1400 px : les deux morceaux font
534 px pour 575 de place quand la suite décroît — une ligne sur l'écran
neuf, deux dès que les badges de correction élargissent les colonnes du
dessous (la cellule perd 45 px) ; deux lignes quand la suite croît, deux à
1280 px dans les deux sens. La démonstration ne défile plus ni à 1400 ni à
1280, et la récurrence non plus — elle défilait de 22 px à 1280 avant que
les « ≤ » ne perdent 2 px de marge de chaque côté. La même colonne souple
porte le « c'est vrai » de l'initialisation.
**Chaque cellule est ENVELOPPÉE (`.svr-cel`), et il le faut** : `corrCase`
insère son badge de correction APRÈS la case, et un badge posé nu dans une
grille deviendrait une cellule de plus, qui décalerait tout ce qui suit. Le
contrôle pose une copie fausse et exige que chaque badge vive DANS sa cellule.
**Puis l'hérédité a suivi** (« fais la même chose pour les lignes de
l'hérédité », Turquet, le même jour) : ses trois lignes — « on suppose »,
« on montre », « donc » — ont trois étiquettes de largeurs différentes, donc
leurs « ≤ » ne pouvaient pas tomber au même endroit. Elles vivent dans la
MÊME grille que l'initialisation (`.svr-grec`, rangées 4 à 6), dont elles
partagent les colonnes : tous les « ≤ » de la récurrence tombent les uns
sous les autres, l'hérédité sous l'initialisation comprise — c'est la
conséquence de la grille unique, pas une demande de plus, et elle coûte à
l'initialisation une colonne d'étiquette élargie à celle de « Hérédité — on
suppose que c'est vrai pour n : ». Le premier jet de ce paragraphe disait
« l'hérédité n'est pas touchée » ; il racontait la première demande.
**Et la dernière rangée s'est fait TRANCHER ses indices, ce qui ne s'est vu que
sur la capture** : `overflow-x:auto` emporte `overflow-y`, donc ce qui
dépasse la boîte EN BAS est coupé — et l'indice d'un terme Uₙ descend sous
sa ligne (`.svr-sub`, `top:.32em`). Tant que la grille finissait par la
rangée des VALEURS, rien ne dépassait ; l'hérédité venue, la dernière rangée
porte des indices, et leurs cases sortaient de 4 px sous le bord. La boîte
garde une réserve de 10 px en bas. **Et le contrôle qui la tient a d'abord
mesuré autre chose** : un `Range` sur le contenu des cellules ne voit PAS
l'indice décalé (1899 contre 1903 pour la case, sondé), et restait à zéro
sur une grille tranchée ; il lit le DÉBORD VERTICAL de la boîte
(`scrollHeight − clientHeight`), le signal direct de ce qui est coupé.
**Deux bancs, la répartition habituelle.** jsdom lit la STRUCTURE : la même
colonne pour un terme de la ligne « donc » et son homologue de la première
ligne, pour chaque terme de l'hérédité et le sien, pour une valeur et son
terme (rangée 3 sous rangée 2), pour chaque
f(…) et son résultat — les deux visages, le croissant pris au vivier —, la
justification sur la ligne des f(…) en deux morceaux, le terme qui élargit
au bon bout, le badge dans sa cellule. Le NAVIGATEUR mesure le RENDU, que jsdom n'a pas : un `display:grid`
perdu laisse toutes les classes en place et met tout à la file — il exige que
les cellules d'une même colonne aient le même CENTRE d'une rangée à l'autre, que
chaque rangée soit d'un seul tenant, que les valeurs soient centrées SOUS
leur terme et une ligne plus bas, que la justification partage sa bande avec
les f(…), que rien ne défile à 1400 px et que la démonstration défile à
900 — une grille ne sait pas se replier. Il rend aussi le visage CROISSANT
à 1400 px : c'est lui qui manque de place au bout de la ligne des f(…), et
un repli débranché s'y voit (« la démonstration défile de 97 px »), pas sur
le décroissant.
**Vingt-quatre sabotages en tout, sur quatre jours de demandes** — treize au
banc jsdom (la ligne « donc » décalée, les valeurs remontées, les valeurs
croisées, le décalage oublié, le décalage au mauvais visage, la justification
remise en tête, les résultats posés nus, l'hérédité décalée, sa ligne « donc »
sortie de la grille, ses « ≤ » glissés, la justification en un seul morceau…)
et onze au navigateur —, **vingt-deux rougissant en nommant leur défaut**.
Les deux verts ont chacun appris quelque chose. Le premier a nommé un TROU
DU CONTRÔLE : « les cellules ne se centrent plus dans leur colonne »
restait vert parce que le banc mesurait la BOÎTE de la cellule — qui
s'étire sur toute sa colonne, donc a le centre de la colonne quoi qu'elle
fasse de son contenu ; il mesure le CONTENU (un `Range`, qui rend la boîte du
glyphe « ≤ » comme celle d'une liste), et le sabotage rejoué rougit (« la
colonne 4 de la récurrence n'est pas alignée : 18 px d'écart »). Le second
disait vrai : « le décalage du visage croissant est oublié » ne pouvait pas
atteindre un banc navigateur qui ne rendait alors que le visage décroissant,
où le décalage vaut zéro de toute façon — c'est jsdom qui tient ce bord et le
nomme (« croissante : le résultat svr-g2 n'est pas SOUS svr-f1 »), et le
navigateur rend le visage croissant depuis, pour la place et l'alignement.
Un troisième sabotage a manqué sa cible sans rester vert : la ligne « donc »
de l'hérédité sortie de la grille fait rougir jsdom (« une case de
l'hérédité n'est pas dans une cellule ») comme le navigateur (« la rangée 6
de la récurrence porte 0 « ≤ » au lieu de 3 : l'hérédité a quitté la
grille »).

**Le théorème de convergence monotone, puis la limite par passage à la
limite : la fiche, case par case.** {suite-tcm-limite} (Terminale, 6.12,
demande de Turquet, septembre 2026, repris de la fiche « suite TCM et
limite ») ferme le thème Suites — ajouté en DERNIER, il ne renumérote rien.
On DONNE une hypothèse — la chaîne m ≤ Uₙ ≤ Uₙ₊₁ ≤ M, ou les bornes et le
signe de Uₙ₊₁ − Uₙ, les deux écritures de la fiche — et ses trois questions :
a) en déduire les variations, b) « la suite est [croissante] et [majorée] par
[4], avec le [théorème de convergence monotone], elle admet une [limite]
finie (ou elle est [convergente]) », c) déterminer ℓ par passage à la limite
dans Uₙ₊₁ = f (Uₙ) : lim Uₙ = [ℓ] et lim Uₙ₊₁ = [ℓ], la relation devient
[ℓ] = 0,5 [ℓ] + 1, puis la résolution ligne par ligne, puis « Donc lim Uₙ = [2] ».
**Deux familles de récurrence, celles de la fiche** : l'AFFINE Uₙ₊₁ = a Uₙ + b
(0 < a < 1, ℓ = b/(1−a) entier — seize couples, calculés en centièmes ENTIERS
parce que 1 − 0,8 vaut 0,19999999999999996 en JavaScript) et la QUADRATIQUE
Uₙ₊₁ = Uₙ² − Uₙ + 1 de la fiche, généralisée en f(x) = x ± (x − r)² : le
passage à la limite donne ℓ² − 2rℓ + r² = 0, soit (ℓ − r)² = 0, une racine
DOUBLE — une seule limite possible.
**LE RISQUE PROPRE EST L'ÉNONCÉ QUI CONTREDIT SA CORRECTION, et la fiche
elle-même le porte** : son exemple 2 donne « 3 ≤ Uₙ ≤ 7 », une suite
DÉCROISSANTE, et trouve ℓ = 1 — or une suite décroissante minorée par 3 a une
limite au moins égale à 3 (la leçon du 2.18 et du 2.19 de la Seconde, la fiche
qui se contredit). Chaque tirage est HONNÊTE : il existe un U₀ pour lequel
l'hypothèse est vraie ET la limite est celle qu'on trouve — pour l'affine,
U₀ = m (croissante) ou M (décroissante) ; pour f(x) = x + (x − r)², f(x) ≤ r
exactement quand r − 1 ≤ x ≤ r, donc m = r − 1 ; pour f(x) = x − (x − r)²,
M = r + 1. Le contrôle ne suppose rien : il SIMULE la suite par sa propre
arithmétique sur chaque tirage — 5000 rangs, parce que la quadratique
converge LENTEMENT (l'écart à r suit 1/n) — et exige la monotonie annoncée,
les bornes, et la limite que la correction attend. L'exemple 2 est épinglé
dans sa version honnête (0 ≤ Uₙ ≤ Uₙ₊₁ ≤ 1, croissante, ℓ = 1).
**Les deux visages de chaque chose sortent dans chaque séance, en ordre
mélangé** : les deux familles, les deux SENS (sans quoi « croissante »
tomberait toujours juste) et les deux FORMES de l'hypothèse.
**Les mots se choisissent, les nombres se tapent** (le motif du 6.3 et du
6.11) : « croissante », « majorée », le nom du théorème, « limite »,
« convergente » et le symbole ℓ sont des listes ; les bornes et les
coefficients sont les cases étroites du 6.3, qui grandissent sous la frappe.
Deux justifications ÉQUIVALENTES sont acceptées en a) — « Uₙ ≤ Uₙ₊₁ » et
« Uₙ₊₁ − Uₙ ≥ 0 » disent la même chose, refuser l'une serait refuser une
lecture juste — et la correction écrit la forme de l'ÉNONCÉ ; « 1/2 » vaut
0,5 dans une case à nombre. Une case vide ne rougit jamais — en direct comme à
la vérification, et le bord opposé du 6.3 est tenu ici dès le premier jour :
« Vérifier » sur une copie vide ne fige aucune case. La bonne réponse n'est
jamais rangée à côté de la question (famille, sens, forme, coefficients,
bornes — le contrôle refuse tout autre champ) : `tclAns()` recalcule tout.
Le banc NAVIGATEUR (« 6 vicies quindecies », déclaré par `suiteTcmLimite`)
tient ce que jsdom ne voit pas : le « lim » qui porte son « n → +∞ » EN
DESSOUS, les rangées qui ne défilent pas, puis la copie de la fiche CHOISIE
dans les vraies listes et TAPÉE dans les vraies cases, « Vérifier » cliqué,
la note relue et l'encre RENDUE de la liste juste, sur les deux visages.
**Onze sabotages, neuf rougissant en nommant leur défaut** — les bornes qui
passent sous la limite (« la limite 3 n'est pas dans [4 ; 4] », le défaut de
la fiche à l'envers), la borne inversée, la case vide rougie par les deux
chemins, la justification équivalente refusée, les familles au même rang, la
limite affine faussée, la fraction refusée, le sens décroissant perdu, le
contexte sans clause. **Les deux verts disaient vrai**, et chacun a appris
quelque chose : élargir le MINORANT d'une suite croissante (m = r − 2) ne rend
pas l'énoncé faux — « minorée par r − 2 » reste vrai, le sabotage était
impossible et c'est celui du majorant qui l'atteint ; et retirer UNE des deux
phrases de secret du contexte laisse l'autre — la propriété est tenue une
phrase plus loin, et retirer les deux rougit. Un contrôle qui passe au vert
sous le sabotage n'est pas forcément un contrôle mort : il faut d'abord
vérifier que le sabotage pouvait l'atteindre.

**La même suite, par la DIFFÉRENCE : l'encadrement opération par opération,
puis le signe de Uₙ₊₁ − Uₙ.** {suite-variation-difference} (Terminale, 6.13,
demande de Turquet, septembre 2026, repris de la fiche « VARIATION
DIFFÉRENCE ») suit {suite-tcm-limite} au menu : la MÊME suite que le 6.11 —
U₀ = 0, Uₙ₊₁ = 3/(4 − Uₙ) — et l'AUTRE méthode. Là-bas la récurrence
démontre d'un coup le sens et la borne en appliquant f croissante ; ici elle
ne démontre que l'ENCADREMENT 0 ≤ Uₙ ≤ 1, en transformant les deux bornes
opération par opération — l'opposé ÉCHANGE, ajouter 4 conserve, l'inverse
ÉCHANGE, multiplier par 3 conserve, la discipline de {suites-encadrement} —,
puis le sens vient du SIGNE de Uₙ₊₁ − Uₙ, mis au même dénominateur
(Uₙ² − 4Uₙ + 3 sur 4 − Uₙ) et lu dans un tableau de signes. Six questions,
celles de la fiche dans son ordre : a) l'escalier, b) la conjecture, c) la
récurrence, d) la fraction, e) le signe, f) les variations.
**TOUT EST REPRIS, RIEN N'EST RECOPIÉ, et le REPÈRE est PARTAGÉ pour de bon** :
le tirage est `svrVivier` — le vivier même du 6.11, points fixes ℓ < L —,
l'arithmétique `svrAns`, et le repère, ses deux rails cliquables, la pose,
le juge des points et la méthode dessinée sont `svrSVG`, `svrPoser`,
`svrPtJuste`, appelés tels quels : `svrHote()` choisit l'hôte par le kind
(`svdGraph` ou `svrGraph`), et `svrClic` accepte les deux kinds — un second
repère aurait fini par diverger, et deux exercices voisins auraient dessiné
la même courbe autrement. Les grilles à colonnes du 6.11 (`.svr-grille`, les
« ≤ » les uns sous les autres — la demande de Turquet, tenue ici dès le
premier jour), les cases qui grandissent (`sa2In`), les fractions
(`sa2Frac`), les lecteurs du 6.10 (`rfrNb` : entier, décimal ou fraction,
comparé EXACTEMENT — « 1/3 » se tape en fraction ; `rfrLin` pour les rangs),
la correction commune (`corrCase`, `msgCorrCouleurs`) : rien de neuf.
**LES DEUX VISAGES sortent dans chaque séance**, en ordre mélangé : U₀ < ℓ
donne une suite CROISSANTE (le cas de la fiche, différence positive), ℓ < U₀
une suite DÉCROISSANTE (ℓ ≤ Uₙ ≤ U₀, différence négative) — sans eux l'élève
apprendrait que le signe est toujours « + ». L'encadrement est
[min(U₀, ℓ) ; max(U₀, ℓ)], et la DERNIÈRE ligne ÉLARGIT : quand la suite
croît, 0 ≤ 3/4 ≤ Uₙ₊₁ ≤ 1 (la fiche — le terme qui élargit est f(m) = U₁, à
GAUCHE) ; quand elle décroît, m ≤ Uₙ₊₁ ≤ U₁ ≤ M (à DROITE). Le contrôle
REFAIT la chaîne par sa propre arithmétique, vérifie que f envoie [m ; M]
dans lui-même (sans quoi l'hérédité mentirait), que (x − ℓ)(x − L)/(s − x) a
le signe annoncé sur tout l'intervalle, que ℓ et L sont bien les racines du
trinôme, et SIMULE la suite — la leçon du 6.11.
**LES FRACTIONS DE d) SE LISENT COMME DES FONCTIONS DE Uₙ** : les cases sont
des champs mathématiques, « Uₙ » tapé U_n, Un ou U devient la variable de
`checkExprFn` (le juge du 2.1), et toute écriture ÉGALE est acceptée —
3 − Uₙ(4 − Uₙ) comme 3 − 4Uₙ + Uₙ². La DERNIÈRE ligne exige en plus la forme
DÉVELOPPÉE (aucune parenthèse — l'exposant « ^(2) » que l'aplatissement
écrit n'en est pas une) : c'est elle que l'énoncé fait démontrer, et
recopier la ligne d'avant n'y suffit pas, la leçon de {recurrence-formule}.
Le clavier à l'écran offre Uₓ et n (`kbVarsFor`), et le contrôle l'ÉVALUE
depuis la source — le clavier vit dans la greffe module, que jsdom ne
charge pas, et une recherche dans l'`outerHTML` restait vide : le premier
jet du contrôle a rougi sur une page juste.
**LES PAIRES, ET LE SIGNE QUI SUIT SON ÉTIQUETTE** : les racines de e) et les
deux étiquettes du tableau (le numérateur, le dénominateur, parmi cinq
propositions à l'ordre tiré par question) suivent la règle des paires
d'{antecedent-nombre} — l'ordre est libre, le doublon défendable une fois et
faux la seconde —, et la case restée vide reçoit la valeur RESTANTE, jamais
la première. Le signe d'une ligne se juge sur l'étiquette CHOISIE dans cette
ligne, et sur sa promesse (être l'un des deux signes attendus) si
l'étiquette est fausse : c'est le visage décroissant qui rend ce bord
mesurable — le numérateur y est négatif et le dénominateur positif —, sur
la fiche les deux signes sont « + » et un juge qui ignorerait l'étiquette
resterait vert. Une case vide ne rougit jamais, chaque case se juge seule
(un refus ne rougit QUE sa case, le contrôle le compte), les trois points
du tracé sont des réponses (`pts-case` : 48 réponses par question), rien
n'est révélé en soutien, la méthode se dessine à la vérification, et les
champs mathématiques se jugent à la SORTIE, jamais à la frappe.
Le banc NAVIGATEUR (« 6 tricies quinquies », déclaré par
`suiteVariationDifference` dans `tests/profils.js`) tient ce que jsdom ne
voit pas : les trois clics qui posent dans le repère de CET écran et non
dans celui du 6.11, le trinôme TAPÉ pour de vrai (U, indice, exposant — la
sérialisation réelle relue comme une fonction ET comme une forme
développée), les deux grilles RENDUES au même centre par colonne sans rien
qui défile, le tableau de signes avec une boîte, et la copie juste cliquée
qui vaut le point, sur les deux visages.
**Vingt et un sabotages au banc jsdom, chacun rougissant en nommant son
défaut** — l'opposé qui ne renverse plus les bornes, f(M) à la place de f(m),
les deux visages perdus, la réponse rangée dans la question, la forme non
développée acceptée, le signe qui ne suit plus son étiquette, le doublon
compté deux fois, la case vide rougie (à la vérification, puis sous la
frappe), la méthode révélée en soutien, le champ mathématique jugé à la
frappe, le clic refusé sur le kind svd, le repère dessiné dans l'hôte du
6.11, Uₙ₊₁ hors de la colonne des termes, la valeur de U₀ posée à côté, le
badge en LaTeX nu, la racine restante confondue avec la première, le clavier
sans Uₓ, la clause anti-recopie retirée, les étiquettes à ordre figé, et le
`pts-case` retiré des points du tracé — ce dernier rougit AUSSI chez le 6.11
(« 35/35 au lieu de 38/38 »), la preuve que le repère est bien partagé et non
recopié. Les deux bancs ont couvert l'exercice au premier passage sans rien
déclarer — les contrôles universels, exactement ce pour quoi ils existent —
et le premier échec du banc était celui du contrôle, pas de la page.

**Le vocabulaire des suites se COCHE sur un dessin — et une borne plus large
est une phrase vraie.** {suite-vocabulaire} (Terminale, 6.14, demande de
Turquet, septembre 2026 : « créer un exercice en terminale comme le pdf sur
les suites », la fiche « Vocabulaire sur les suites ») ferme le thème
Suites : les termes U₀ à U₁₂ d'une suite en croix sur un quadrillage, et
l'élève coche ce qu'elle SEMBLE être, ligne par ligne comme sur le papier —
croissante / décroissante / non monotone ; majorée par … / minorée par … /
bornée ; a comme limite … / n'a pas de limite ; convergente / divergente.
Les neuf exemples de la fiche sont neuf VISAGES tirés au hasard (décroissante
ou croissante vers ℓ, vers +∞ ou −∞, non monotone vers l'infini, alternée
sans limite, oscillation amortie, oscillation qui s'amplifie), et une séance
en pose quatre : une croissante, une décroissante, deux non monotones
distinctes, les deux natures toujours présentes, en ordre mélangé — sans quoi
l'élève apprendrait que la réponse est toujours du même genre.
**LE JUGE EST LARGE SUR LA VALEUR ET EXACT SUR LA PROPRIÉTÉ** : « majorée
par 10 » devant une suite qui plafonne à 4 est VRAIE, et la refuser serait le
pire défaut du projet — toute borne au-delà du plus grand terme de la suite
ENTIÈRE (jamais des treize dessinés) est acceptée, la correction écrit la
plus serrée. Les extremums tombent sur des graduations par CONSTRUCTION
(U₀ et ℓ entiers, et pour l'oscillation amortie un couple (A, q) dont le
produit est entier), et la suite monotone convergente, dont les termes
n'atteignent jamais leur borne côté limite, reçoit la droite y = ℓ dessinée —
les exemples 1 et 2 de la fiche font exactement cela : sans elle, « majorée
par 4 » devant une suite qui tend vers 5 serait défendable sur treize termes
et fausse sur la suite. **Une limite infinie EST une limite** (« a comme
limite +∞ »), et la suite est alors divergente : c'est le rappel de la fiche,
et « inf » se lit par `lgLimOK`, le lecteur du 3.2.
**LES CASES COCHÉES VIVENT DANS LA QUESTION (`q.rep`)**, pas dans un état de
l'écran : `captureBoxes` ne photographie que la VALEUR d'un champ, et une case
à cocher n'en a pas — la pause aurait tout perdu. Trois groupes sont EXCLUSIFS
(le sens, la limite, la nature) et valent chacun UNE réponse ; la ligne des
bornes est un vrai choix multiple, trois réponses oui / non ; les valeurs
n'ouvrent qu'une fois leur case cochée. Une case NON cochée qui aurait dû
l'être est une case laissée VIDE : cochée en vert par la correction, jamais
rougie. Aucune correction au fil des clics, même en soutien — à trois options
par ligne il suffirait d'essayer, la règle du QCM du 2.8 — et le soutien ne
révèle rien. Les cases sont des `span` à rôle de case à cocher, pas des
boutons : la photo du circuit papier retire les boutons, et la fiche du
professeur doit garder ses cases. **Deux bancs, la répartition habituelle** :
jsdom refait le tirage par une SECONDE arithmétique sur les treize termes
(le sens sur les différences, une borne annoncée atteinte ou égale à la
limite, une suite « non majorée » qui s'échappe vraiment, une limite finie
approchée, la droite y = ℓ là et seulement là) et joue les gestes sur trois
questions ÉPINGLÉES ; le NAVIGATEUR (« 6 tricies quater », déclaré par
`suiteVocabulaire` dans `tests/profils.js`) CLIQUE les cases, lit l'encre
RÉSOLUE des verdicts, mesure la hauteur d'une RANGÉE rendue — un dessin de
cinq rangées est court sans être illisible, et le premier jet mesurait la
hauteur brute — et la fiche sous le dessin sur une tablette en portrait.
Treize sabotages, chacun rougissant en nommant son défaut ; l'un d'eux est
d'abord resté VERT en montrant un trou du contrôle — la copie de soutien ne
laissait aucune case oubliée, donc « rien n'est révélé » n'avait rien à
mesurer. Le premier jet du contrôle a rougi sur du code JUSTE (7 réponses
attendues là où l'écran en compte 8) : un essai faux se reconnaît à ce qu'il
rougit sur une page juste. L'exercice est placé en FIN de thème, en 6.14 :
ajouté en tête — où le vocabulaire aurait sa place — il aurait renuméroté les
onze autres, et les numéros écrits du banc avec.

**La fiche entière sur une suite dont f est un QUOTIENT : la synthèse.**
{suite-synthese-variations} (Terminale, 6.15, demande de Turquet, septembre
2026, repris de la fiche « FICHE 3 — Synthèse sur variations de suites ») ferme
le thème Suites — ajouté en DERNIER, il ne renumérote rien. C'est son
Exercice 2, en entier et dans son ordre, sur un seul écran : a) les premiers
termes à la calculatrice au centième près, b) le tracé en escalier, c) la
conjecture du sens, d) l'étude des variations de f, e) la récurrence qui
démontre l'encadrement, f) Uₙ₊₁ − Uₙ mis sur un dénominateur commun et le
signe de ce quotient, g) les variations de la suite, h) le théorème de
convergence monotone, i) la limite par PRODUIT EN CROIX. Chaque partie a son
exercice au menu — le tracé et la récurrence au {suite-variation-recurrence},
le théorème et le passage à la limite au {suite-tcm-limite} — ; celui-ci les
rassemble sur une seule suite, et c'est ce que « synthèse » veut dire.
**LA FAMILLE, ET POURQUOI ELLE EST HONNÊTE** : on prend l'homographique
f (x) = (a x − p)/(x + c) avec a = ℓ₁ + ℓ₂ + c et p = ℓ₁ℓ₂, si bien que les
points fixes sont EXACTEMENT ℓ₁ et ℓ₂ — x(x + c) = a x − p s'écrit
(x − ℓ₁)(x − ℓ₂) = 0. La fiche est le cas c = 0, ℓ₁ = 0,5, ℓ₂ = 2, U₀ = 1, et
le contrôle l'ÉPINGLE telle quelle. Trois conséquences, et ce sont les trois
questions que les exercices voisins n'ont pas : f ′(x) = (ac + p)/(x + c)² est
strictement positive, donc f croissante (d)) ; Uₙ₊₁ − Uₙ vaut
(− Uₙ² + s Uₙ − p)/(Uₙ + c), dont le numérateur est − (Uₙ − ℓ₁)(Uₙ − ℓ₂), donc
le signe se lit sur la position de Uₙ par rapport aux deux points fixes (f)) ;
et le passage à la limite redonne LE MÊME trinôme, donc DEUX solutions — c'est
l'encadrement démontré en e) qui dit laquelle garder (i)).
**LE RISQUE PROPRE EST L'ÉNONCÉ QUI CONTREDIT SA CORRECTION**, et il court sur
toute la fiche : si la suite tirée ne se comporte pas comme on l'annonce,
l'élève est compté faux sur une lecture juste. Le contrôle ne le suppose pas —
il refait l'identité des points fixes en arithmétique exacte, SIMULE la suite
sur quatre cents rangs et vérifie l'encadrement ET la monotonie rang par rang,
recompte le signe du trinôme sur l'intervalle, et redérive la mise au même
dénominateur (la leçon du 6.3, b = k(a−1)). Sonde : 0 défaut sur les 65
tirages du vivier.
**LES DEUX VISAGES SORTENT DANS CHAQUE SÉANCE**, en ordre mélangé : ℓ₁ < U₀ < ℓ₂
donne une suite CROISSANTE encadrée par U₀ ≤ Uₙ ≤ ℓ₂, U₀ > ℓ₂ une suite
DÉCROISSANTE encadrée par ℓ₂ ≤ Uₙ ≤ U₀. Sans eux, la réponse de c) serait
toujours « croissante » et l'élève répondrait sans lire le dessin. La limite
est ℓ₂ dans les deux cas, et c'est ℓ₁ qu'il faut écarter : la borne INFÉRIEURE
de l'encadrement est strictement au-dessus de lui, et le contrôle l'exige sur
chaque tirage — sans cette propriété, rien ne départagerait les deux solutions.
**LE DÉCALAGE c EST CE QUI OUVRE LE SECOND VISAGE, et c'est un arbitrage qui se
nomme** : à c = 0 — la forme exacte de la fiche — une suite décroissante
converge à la vitesse ℓ₁/ℓ₂, trop vite pour que le TROISIÈME point de
l'escalier se distingue de la droite ; la sonde n'a trouvé AUCUN tirage
décroissant à c = 0, et le meilleur écart de rails y valait 41 px pour 44
exigés. Le facteur de convergence vaut (a − ℓ₂)/(a − ℓ₁), donc il se rapproche
de 1 quand a grandit : c > 0 donne des marches visibles. Vivier mesuré : 13
tirages croissants (dont la fiche) et 52 décroissants, écart minimal des rails
45 px, fenêtre au plus 5,5 unités.
**TOUT EST REPRIS, ET DEUX MOTEURS ONT ÉTÉ EXTRAITS POUR CELA.** Le repère et
l'escalier du 6.11 deviennent `escSVG` / `escPtJuste` / `escAbscisse`, la
feuille de la dérivée du 2.5 devient `derLignes` / `derVerdict` / `derPeindre`
/ `derReveler` / `derVerrouiller` / `derPoseVerdicts` : deux copies auraient
fini par diverger, et la même construction se serait dessinée autrement d'un
écran à l'autre sous les yeux de l'élève. Le contrôle tient le bord du
refactor — les mêmes fonctions doivent encore servir le 6.11, sans quoi un
refactor qui cesse de servir son premier appelant est une copie qui recommence.
Le reste vient des voisins sans une ligne neuve : les listes du théorème et de
la limite sont celles du 6.12 (TCL_OPT_BORNE, TCL_OPT_THM, TCL_OPT_LIM,
TCL_OPT_L), les cases qui grandissent sous la frappe et les fractions empilées
du 6.3, les lecteurs de nombres et de rangs du 6.10, la correction la
convention commune (corrCase, msgCorrCouleurs).
**CE QUE L'ÉLÈVE TAPE, ET CE QU'IL CHOISIT** : les NOMBRES se tapent, les
TERMES se choisissent — « Un+1 » tapé dans un champ de texte est Uₙ₊₁ pour
l'œil et Uₙ + 1 pour la machine, le piège documenté du 6.7 et du 6.8, et une
saisie libre y recalerait une lecture juste. Les DEUX RACINES suivent la règle
des paires de {somme-fractions} : l'ordre est libre — rien ne dit laquelle est
ℓ₁ — et la même racine posée deux fois est défendable une fois, fausse la
seconde. **U₀ n'est PAS redemandé en a)** : il est écrit dans l'énoncé, et une
case pour le recopier n'apprendrait rien (la leçon des retenues de la
soustraction) — la fiche, elle, le demande. Une question vaut 47 cases, plus
les trois points du tracé et la feuille de la dérivée : 51 réponses, et la note
affichée les compte toutes.
**LE TRACÉ S'ARRÊTE À TROIS POINTS, comme au 6.11 et pour la même raison** : un
quatrième demanderait de cliquer là où les deux rails sont déjà trop proches
pour qu'on les distingue du doigt. La fiche en demande quatre ; le dire vaut
mieux que de le taire.
**L'EXERCICE 1 DE LA FICHE RESTE DEHORS, et c'est nommé** : f (x) = x/(x+1) a
un point fixe DOUBLE (0), donc pas de « deux solutions » à départager — c'est
la question même de l'Exercice 2, et c'est elle qui fait cet exercice.
Deux bancs, la répartition habituelle : jsdom tient le tirage honnête, la fiche
épinglée, la règle des paires, le centième de la calculatrice, la case qui se
juge SEULE, la case vide qui ne rougit jamais, le soutien qui ne révèle rien et
le PARTAGE des deux moteurs ; le NAVIGATEUR (« 6 tricies septies », déclaré
par `suiteSynthese` dans `tests/profils.js`) CLIQUE l'escalier pour de vrai —
c'est lui qui départage les deux rails —, TAPE la dérivée dans un vrai
MathLive, mesure les « ≤ » de la récurrence alignés en colonnes (un
`display:grid` perdu laisse toutes les classes en place et met tout à la file),
exige que les chaînes de f) et de i) tiennent sur UNE ligne — coupée en deux,
une chaîne d'égalités se lit comme deux calculs — et relit l'encre RENDUE des
verdicts.
**Dix-neuf sabotages au banc jsdom, tous rougissant en nommant leur défaut** —
mais DEUX ont dû être rejoués, et chacun a appris quelque chose. « Chaque case
ne se juge plus seule » est d'abord resté VERT en montrant un TROU DU
CONTRÔLE : en ENTRAÎNEMENT, `corrCase` repose la couleur de CHAQUE case depuis
son verdict, si bien qu'une peinture qui aurait débordé sur les voisines est
EFFACÉE avant qu'on la mesure — le bord se mesure en SOUTIEN, où rien ne
repeint derrière, et rejoué là il rougit en listant les quarante-six cases
teintes à tort. Et « le quatrième point se pose » n'a pas pu se poser : ses
deux lignes sont les mêmes, au caractère près, dans `svrPoser` — un sabotage se
pose sur une ancre PROPRE à sa cible (la leçon d'{antecedents-droite}), et
rejoué sur une ancre à trois lignes il rougit.
**ET LE BANC NAVIGATEUR A TROUVÉ DEUX DÉFAUTS RÉELS À SA PREMIÈRE
EXÉCUTION**, qu'aucun contrôle jsdom ne pouvait voir :
· **la courbe n'était pas coupée au cadre, et son PÔLE rendait le chemin
  invalide.** Une homographique a un pôle — f (x) = (a x − p)/x plonge vers
  −∞ en 0, c'est-à-dire au bord GAUCHE de la fenêtre —, et `Y(−∞)` écrit
  « Infinity » dans le chemin. Le navigateur cesse alors de le dessiner ET de
  le rendre cliquable À PARTIR DE LÀ : le premier point de l'escalier ne se
  posait plus (« trois clics posent 1 point »), et le dessin était faux. On
  saute les points hors du cadre en rouvrant un sous-chemin de l'autre côté ;
  le 6.11, dont la courbe reste dans la fenêtre, ne change pas d'un pixel.
  jsdom n'a pas de test de survol : il restait vert à bon droit.
· **la grille de e) DÉFILAIT de 46 px à 1400 px**, et une démonstration qui
  défile se lit en deux morceaux. Les étiquettes prennent maintenant les mots
  de la FICHE — « on suppose pour n », « on montre pour n + 1 » —, plus courts
  de cent dix pixels : le correctif rend l'écran plus fidèle au papier, pas
  seulement plus étroit.
**Et un troisième défaut était celui du CONTRÔLE, pas de la page** : « un clic
posé entre les deux rails » reprenait le repère du 6.11 — 90 px au-dessus de
la droite —, or la courbe passe ICI presque exactement là quand la suite
croît, et le banc accusait la page d'un défaut qui était le sien. Le point
« loin » se CHERCHE désormais : on balaie le cadre, on retient le plus éloigné
des deux rails RENDUS, et on exige que la distance soit franche — un contrôle
qui n'a rien à mesurer le dit.
**Trois sabotages au banc NAVIGATEUR, chacun rougissant en nommant son
défaut** — la grille de e) rendue en `display:block` (« la colonne 2 de la
récurrence n'est pas alignée : 2645 px d'écart »), une chaîne de i) forcée à se
replier (« 78 px pour un contenu de 36 »), et la coupe au cadre retirée, qui
ramène le pôle et son chemin invalide (« trois clics posent 1 point »). jsdom
reste vert à bon droit sur les trois : il n'a ni mise en page, ni test de
survol, ni police.
**ET LA FUSION DE `main` L'A RENUMÉROTÉ, avec une collision TRIPLE au banc.**
Deux exercices sont arrivés sur `main` pendant que celui-ci se faisait —
{suite-variation-difference} en 6.13 et la Seconde {python-deux-lignes} — et
le premier s'insère AVANT {suite-vocabulaire} : le vocabulaire passe en 6.14
et la synthèse en 6.15. Les notes déjà obtenues ne bougent pas (elles portent
l'IDENTIFIANT), les renvois écrits `{identifiant}` suivent d'eux-mêmes ; les
numéros ÉCRITS — les trois assertions du banc, les noms de contrôle, les
commentaires de la page — ont été repris à la main le jour même.
**Et les TROIS sections du banc navigateur portaient « 6 tricies
quinquies »** : la mienne, et les DEUX de `main`, qui se l'étaient prise l'une
à l'autre à quelques heures d'écart — `main` était donc déjà rouge sur le
contrôle des numéros de section, qui existe précisément pour cela. La règle
tranche sans rien peser : le numéro revient au premier arrivé
({suite-variation-difference}), la Seconde prend « sexies » et la synthèse,
dernière arrivée, « septies ».

**LE THÈME DES SUITES EST DÉCOUPÉ EN QUATRE PARTIES.** Demande de Turquet
(septembre 2026) : « en terminale, dans le thème des suites, créer les
sous-thèmes suite auxiliaire, démonstration par récurrence, étude de variation
d'une suite, déterminer la limite d'une suite ». Le thème avait quinze
exercices sur une seule page à faire défiler.
**RIEN N'EST INVENTÉ : c'est l'étage des parties de la Seconde et de la
Première, porté** (voir « Puis l'étage des PARTIES est venu » dans
`11-aides-et-interface.md`) — `sous` dans `THEMES`, la liste plate `t.ids`
reconstruite juste après, la numérotation à trois niveaux (6.2.1),
`scr-soustheme`, `openSousTheme()`, `retourTheme()`, `sousThemeOfTest()`,
`carteExo()`, et `retourChoix()` qui rouvre la partie. Le reste du fichier ne
connaît que `t.ids` et n'a pas bougé.
**Le rangement suit le SUJET**, dans l'ordre qu'avaient les exercices :
6.1 Suite auxiliaire — {suite-explicite}, {suite-auxiliaire},
{suite-auxiliaire-2}, {suite-auxiliaire-redaction} ; 6.2 Démonstration par
récurrence — {suites-encadrement} (il prépare l'hérédité), les cinq
« Récurrence — … » ; 6.3 Étude de variation — {suite-variation-recurrence},
{suite-variation-difference}, {suite-vocabulaire}, {suite-synthese-variations} ;
6.4 Déterminer la limite — {suite-tcm-limite}. Deux cas limites tranchés :
{suite-explicite} (type, raison, formule explicite) n'a pas de partie à son nom
et ouvre celle des suites auxiliaires, dont elle est le prérequis ;
{suite-vocabulaire} coche monotonie, bornes ET limite, et va aux variations,
qui en sont la première moitié.
**Ce que le découpage coûte se nomme** : trois contrôles ÉPINGLAIENT un numéro
(6.12, 6.14, 6.15) pour tenir « un exercice inséré avant renumérote ses
voisins ». Ils sont retournés vers les numéros neufs (6.4.1, 6.3.3, 6.3.4),
pas retirés : la propriété reste la même. Le contrôle universel de la
navigation (verifier.js) et le banc navigateur « 8. LE MENU EN DEUX ÉTAGES »
couvrent la Terminale dès qu'elle déclare `menu` dans son profil — c'est fait,
et `soustheme` a rejoint ses `ecransHorsExercice`.

**PUIS LES QUATRE PARTIES ONT ÉTÉ REDÉCOUPÉES.** Demande de Turquet
(septembre 2026) : « suite auxiliaire, récurrence et inégalité, récurrence et
égalité, théorème de convergence monotone. Dans le sous-thème du théorème de
convergence monotone on mettra tous les exercices ayant au moins une question
dessus ; l'exercice sur les expressions de suites arithmétiques et
géométriques sera dans le sous-thème suite auxiliaire ».
6.1 Suite auxiliaire — inchangée, {suite-explicite} en tête ;
6.2 Récurrence et inégalité — {suites-encadrement}, {recurrence-encadrement},
{recurrence-complete}, {recurrence-redaction}, {suite-variation-recurrence},
{suite-variation-difference} (tous démontrent un ENCADREMENT) ;
6.3 Récurrence et égalité — {recurrence-formule}, {recurrence-fractions} (une
FORMULE explicite) ; 6.4 Théorème de convergence monotone —
{suite-vocabulaire}, {suite-tcm-limite}, {suite-synthese-variations}.
**Un exercice ne vit que dans UNE partie** : la liste plate `t.ids` est la
concaténation des parties, un doublon y donnerait deux numéros au même
identifiant. La règle « au moins une question » l'emporte donc : la synthèse
démontre aussi un encadrement, elle va au théorème (sa question h).
{suite-vocabulaire} n'a pas de question qui NOMME le théorème, mais elle fait
lire ses trois mots (monotone, bornée, convergente) et son rappel l'énonce ;
aucune des trois autres parties ne lui convenait — elle ouvre la partie.
Les épingles suivent : {suite-vocabulaire} 6.4.1, {suite-tcm-limite} 6.4.2,
{suite-synthese-variations} 6.4.3 ; et le contrôle du {recurrence-formule}
exigeait « juste après {recurrence-encadrement} » — il exige désormais qu'il
OUVRE la partie « Récurrence et égalité » (6.3.1).

**{suite-algo-seuil} (6.5.1) : LA DERNIÈRE LIGNE DU TABLEAU DOIT RESSEMBLER À
LA LIMITE.** L'exercice tire une suite arithmético-géométrique Uₙ₊₁ = aUₙ + b
(0 < a < 1, donc convergente vers ℓ = b/(1−a)), affiche un tableau qui défile
du rang 0 au rang `SAG_NMAX` (60), et demande de conjecturer ℓ sur ce tableau
AVANT de programmer l'algorithme de seuil qui la retrouve. Le tirage
(`sagEssai`) ne contraignait jusque-là que le rang de franchissement du seuil
— entre 10 et 50 selon la zone (`SAG_ZONES`), pour que la partie b) tombe sur
un rang lisible. Rien ne contraignait la fin du tableau : demande de Turquet
(septembre 2026), « il faut qu'à la fin du tableau de valeurs on soit à moins
d'un centième de la limite ».
Le défaut ne se voyait pas en lisant le tirage, seulement en le calculant :
l'écart au rang n suit une géométrique, Uₙ − ℓ = aⁿ·(U₀ − ℓ), et certaines des
vingt-deux raisons possibles (`SAG_AS`) sont TRÈS proches de 1 — 19/20, 24/25,
49/50. Pour celles-là, même après 60 pas, a⁶⁰ reste loin de zéro (0,98⁶⁰ ≈
0,30) : l'écart de départ, jamais inférieur à 2 (`SAG_ECARTS`), ne s'était pas
résorbé du tout à la dernière ligne visible — l'élève aurait fait défiler le
tableau jusqu'au bout pour lire une valeur qui ne ressemble toujours pas à la
limite qu'il vient de conjecturer.
Le correctif ajoute une SECONDE condition dans la même boucle de tirage
(`sagEssai`, 300 essais) : une fois le rang de seuil trouvé dans sa zone, on
calcule l'écart en fermé au rang `SAG_NMAX` — pas besoin d'itérer 60 pas de
plus, U₀ et a le donnent directement — et on rejette le tirage s'il dépasse un
centième. Simulé sur 20 000 générations (`sagGenerer` rejoué en Node, hors
page) : 0 repli atteint, écart maximal mesuré 0,00994 — la borne tient, sans
jamais tomber sur le filet de secours. Les trois raisons les plus proches de 1
(19/20, 24/25, 49/50) ne sortent alors plus jamais : leur a⁶⁰ dépasse déjà
0,01/2 pour le plus petit écart de départ possible ; 9/10 ne sort plus qu'avec
un écart de départ ≤ 5. Aucune n'a été retirée de `SAG_AS` — la boucle de
tirage les évite d'elle-même, comme elle évite déjà tout tirage hors zone.
Le contrôle vit dans `tests/verifier.js` (`suiteAlgoSeuil`) : il rejoue
`sagGenSession()` et vérifie, par DEUX voies indépendantes — la formule fermée
aⁿ·(U₀−ℓ), et la valeur RÉELLEMENT écrite dans `q.vals[SAG_NMAX]`, celle que
l'élève lit — que les deux disent la même chose et restent sous le centième.

**{etude-convexite} (5.6, devenu 2.2.2 le jour même — voir plus bas) : LA FICHE 5, l'étude menée à la CONVEXITÉ.**
Demande de Turquet (septembre 2026), fiche « FICHE 5 — Étude de fonction et
convexité : étude de f(x) = (2x − 2)e^(−x) ». C'est la fiche du 5.5 et du 4.6
poussée jusqu'à f″, en dix parties dans l'ordre de la feuille : a) les
intersections avec les axes (les cases mêmes du 5.5), b) les limites et
l'asymptote conjecturées sur la courbe (le a) du 4.6), c) f′ démontrée COMME
AU 2.1, d) la racine de f′, le tableau du 5.3 et la valeur de l'extremum,
e) f(x) = k admet une unique solution sur la branche monotone (les mots du
4.1), f) la tangente Δ en a = 0 avec les étapes du 5.2, g) f″ démontrée par
la MÊME chaîne, h) le signe de f″ et la convexité dans un tableau à quatre
lignes, i) le point d'inflexion, j) la courbe et sa tangente. Un seul écran,
102 cases, et la note COMPTE LES CASES comme au 5.5 : une étude de deux pages
ne vaut pas un point.
**Le tirage élargit le 5.5 d'un coefficient** : f(x) = (ax + ab)e^(−x) avec
a ∈ {±1, ±2, ±3} et b ∈ {−3, −2, −1} — la fiche est a = 2, b = −1. Tout
tombe sur des ENTIERS : le zéro de f en −b, la racine de f′ en 1 − b, celle
de f″ en 2 − b, f(0) = ab, f′(0) = a(1 − b), f(2 − b) = 2a·e^(b−2). Et
b ≤ −1 garde le point de tangence 0 DANS la partie concave (a > 0) — la
courbe y est sous Δ, c'est le j). `ecAns()` et `ecTab()` ont été
généralisés d'un signe (`q.a > 0` au lieu de `q.a === 1`) : pour a = ±1 rien
ne change, le contrôle du 5.5 le relit sur ses 14 couples.
**Rien n'est recopié, et le juge du 2.1 a gagné un paramètre.** Le b) du 4.6
lisait ses douze ids en dur ; `asgDerVerdicts(q, D)` reçoit désormais un
PRÉFIXE (`asgDerIds`) et la fonction à dériver (u = D.p·x + D.q, v = e^(−x)),
et `asgDerBlocHTML(pre, nom)` rend la chaîne — le 4.6 l'appelle sans
argument et ne bouge pas ; le 5.6 l'appelle deux fois, pour f′ (« ecv-c »)
puis pour f″ (« ecv-g », avec f′ comme fonction à dériver). Même doctrine
sur les deux chaînes : les deux ordres u/v, les paires libres, la case vide
d'une ligne juste = le facteur 1 omis, le terme entier NOMMÉ. Le reste est
emprunté tel quel : `asgLim`/`lgLimOK` pour les limites, `efTableHTML` pour
le tableau, `asgOkCase`/`asgVal`, `corrCase` et `rfReveal` pour la
correction, `msgCorrCouleurs` pour la phrase. Un SIXIÈME écran partage les
ids ef-* : les six hôtes se vident symétriquement, et le contrôle sème un
fantôme des deux côtés.
**LA FICHE SE TROMPE DEUX FOIS, ET C'EST LA FONCTION QUI EST TENUE.** Elle
demande « f(x) = −1 admet une unique solution sur [2 ; +∞[ » — or f y est
strictement positive (f(2) = 2e^(−2), limite 0) : l'équation a sa solution
sur ]−∞ ; 2], la branche où f monte de −∞ au maximum, et c'est là qu'on la
pose (k = −1 si a > 0, k = 1 si a < 0 : toujours entre la limite et
l'extremum). Elle demande ensuite « f(x) ≥ 4x − 2 sur ]−∞ ; 2] » — or f est
CONCAVE sur ]−∞ ; 3] (f″ ≤ 0), donc SOUS sa tangente : f(x) ≤ 4x − 2, et
l'intervalle naturel de l'argument est celui de la concavité, ]−∞ ; 3]. Le
sens de l'inégalité, « en dessous / au-dessus » et « concave / convexe »
sont trois listes qui doivent dire la même chose, et le contrôle l'exige.
(Deux coquilles de moins : la fiche écrit f′(…) pour f(…) et f(…) pour f′(…)
dans le calcul de la tangente ; la page écrit les bons noms.)
**Le contrôle (`tests/verifier.js`, `etudeConvexite`) REFAIT l'arithmétique**
par ses propres moyens sur les 18 couples — f numérique, dérivées première
et seconde par différences finies, exponentielle de Math : f(−b) = 0, f′
nulle en 1 − b, f″ nulle en 2 − b et changeant de signe, f(0) et f′(0) contre
la ligne réduite de Δ, f(xI) = 2a·e^(b−2), f − Δ du côté annoncé sur TOUT
]−∞ ; xI], k entre la limite et M, la stricte monotonie de la branche, les
limites. Puis la fiche même (a = 2, b = −1) : les « Démontre que » disent la
dérivée, la dérivée seconde, la tangente, « f(x) = −1 », « ≤ … sur ]−∞ ; 3] »
— et le visage a = −2 dit « f(x) = 1 », « ≥ », « minimum » ; les hôtes
fantômes dans les deux sens ; la copie de la fiche passe entière (102/102,
verrouillée, `pts` à 1 et `cases` à 102 dans la réponse enregistrée) ; les
écritures égales (« −2(x−2) », « 2(x−3) », « -inf », « 0,0 », le moins
Unicode), l'ordre u/v inversé dans le g), la ligne développée FAUSSE qui ne
passe pas, le facteur 1 omis ; trois fautes valent 99 et rougissent seules,
le badge d'un select porte « ≤ » ; le terme entier nommé ; la case vide sans
couleur en soutien, remplie en `sol` en entraînement et non comptée (100 sur
102, la phrase des couleurs avec le compte) ; le contexte du modèle en dix
parties avec les saisies et la clause de secret ; le rappel et les questions
suggérées. Le banc NAVIGATEUR (« 6 vicies sedecies », déclaré par
`etudeConvexite` dans le profil) tient ce que jsdom ne voit pas : le bouton ∞
réellement CLIQUÉ, « -2x+4 » TAPÉ dans la case u du g) et relu tel quel, la
copie de la fiche remplie depuis l'attendu de la page puis vérifiée d'un
clic (102 vertes), les flèches du tableau DESSINÉES, la page qui ne déborde
pas — l'écran est le plus long du niveau.
Éprouvé en le cassant six fois, sur une copie du dépôt — l'abscisse du point
d'inflexion décalée, la case vide qui rougit, l'inégalité inversée, l'hôte
fantôme laissé plein, f″ jugée sur f au lieu de f′, le k du TVI hors de la
branche — chacun rougit en nommant son défaut, et le témoin sans sabotage
reste vert. Un piège d'outillage s'y est montré avant la page : une
apostrophe échappée une fois de trop peu dans le code que le contrôle
ÉVALUE (« n\'est » au lieu de « n\\'est » dans le gabarit) le rendait rouge
pour une erreur de syntaxe, et `node --check` sur le fichier ne pouvait pas
la voir — il faut extraire le code évalué et le vérifier lui.

**{convexite-trois-courbes} (2.2.1) : LES TROIS COURBES SONT CELLES D'UNE MÊME
FONCTION, ET LE CONTRÔLE LE VÉRIFIE PAR DIFFÉRENCES FINIES.** Demande de
Turquet (septembre 2026), un PDF joint : « en terminale, dans le sous-thème
convexité, créer un exercice comme le PDF ». La fiche pose deux exercices
jumeaux : trois écrans de calculatrice (Cf, Cf′, Cf″), et un tableau à cinq
lignes à compléter — signe de f″, variation de f′ « avec la valeur du
maximum (ou du minimum) de f′ », signe de f′, variation de f, convexité de f.
L'exercice 2 a deux colonnes (le zéro de f″, puis celui de f′) ; l'exercice
3 n'en a qu'une : f′ garde son signe, f est monotone, seule la convexité
change. L'exercice de la page tire les deux visages, deux fois chacun par
séance, en ordre mélangé (famille A / famille B).
**Le sous-thème n'existait pas** : le thème 2 « Dérivée » était une liste
plate. Il est découpé en deux parties — « Dérivée et variations » (les huit
exercices qu'il avait, dans leur ordre : 2.1 devient 2.1.1, et ainsi de
suite) et « Convexité », qui s'ouvre avec cet exercice (2.2.1). Les notes
portent l'identifiant, rien de ce qui est enregistré ne bouge ; le contrôle
universel des menus (verifier.js, « la page d'une partie ») couvre le thème
dès qu'il déclare `sous`.
**Trois dessins posés côte à côte auraient fini par se contredire** : un
point d'inflexion de Cf qui ne tombe pas sur le zéro de Cf″, un extremum de
Cf′ décalé d'une graduation. Les trois courbes sont donc celles d'UNE
fonction connue en fermé, f(x) = A·s·(x − x₂ − 2kd)·e^{k(x−x₂)/d} + m·x, dont
f′ = A·(sk/d)·(x − x₂ − kd)·e^{k(x−x₂)/d} + m et f″ = A·(s/d²)·(x − x₂)·e^{k(x−x₂)/d}
se calculent à la main : f″ s'annule en x₂ et seulement là ; f′ y admet son
extremum E = m − sA ; f′ s'annule en x₁ = x₂ + kd quand m = 0 (famille A),
jamais quand m = s(A + e) (famille B, E = s·e du signe de m). Le paramètre k
choisit le côté de l'asymptote, s le sens (minimum ou maximum de f′), d la
distance entre les deux nœuds, A l'amplitude — et la valeur E, celle que
l'élève recopie de « l'écran de la calculatrice » sous Cf′, tombe sur un
demi (±1, ±1,5, …), jamais 0. La question ne range que ces paramètres
(`cvxGen`) : le tableau attendu se recalcule par `cvxTab`, les fonctions par
`cvxFn` — la question part en base pour la reprise, sans fonction dedans.
**La fenêtre de chaque cadre se cale sur ce qui compte**, pas sur ce que la
fonction fait aux bords : Cf″ sur ±3 fois sa bosse (A/(d·e)), Cf′ sur son
asymptote, son extremum et 0, Cf sur ses valeurs aux nœuds et à 0 — la
courbe SORT du cadre du côté où elle part vers ±∞, comme sur l'écran d'une
calculatrice, et c'est voulu. L'étiquette Cf se pose dans le coin le plus
loin de tout point tracé. Les deux lectures « X = … Y = … » sous Cf′ et Cf″
imitent le curseur de la fiche : elles DONNENT x₂ et E — la fiche aussi —,
l'élève a encore à lire x₁ sur Cf′, à comprendre quelle colonne est
laquelle, et à enchaîner les cinq lignes. L'énoncé nomme le bon extremum
(« la valeur du minimum de f′ » quand f′ décroît puis croît).
**Le tableau est l'escalier du 5.3** (`efTableHTML`, refait avec des
identifiants cvx-* pour ne rien partager : rien à vider ailleurs), sur DEUX
calques — un escalier pour f′, un pour f —, et la case de la valeur de
l'extremum est posée SUR le nœud de l'escalier de f′ ; elle suit le nœud
quand l'élève change une flèche (`cvxArrowChange`), et son badge de
correction se cale sur elle, comme celui d'un menu de flèche. Les 0 des
lignes de signes sont posés par la page — la convention du 5.3 — au nœud de
f″ dans sa ligne, au nœud de f′ dans la sienne, nulle part en famille B.
Deux intervalles voisins portent souvent le même signe (f″ ne s'annule
qu'une fois sur trois colonnes) : c'est le tableau de la fiche, où chaque
ligne traverse toutes les colonnes.
**Le contrôle ne croit rien de ce que la page range** (verifier.js,
`convexiteTroisCourbes`) : il relit les trois fonctions par DIFFÉRENCES
FINIES — la dérivée numérique de f doit être f′ et celle de f′ doit être f″
sur toute la fenêtre —, retrouve les zéros de f″ et de f′ par changement de
signe sur une grille au centième, et compare chaque case de `cvxTab` à ce
que les courbes montrent, intervalle par intervalle, en trois points ; il
exige deux questions par famille, des nœuds entiers de [−4 ; 4], une valeur
d'extremum lisible, et rejoue les gestes sur deux questions épinglées (la
copie juste et ses 18 ou 12 cases, les 0 posés au bon nœud, « −1 » au moins
typographique comme « -1,5 » au tiret et à la virgule, un signe faux qui ne
rougit que lui, la case vide verte en entraînement comme en soutien, le
soutien qui colore en direct sans verrouiller, la case de la valeur qui
suit son nœud, l'énoncé qui nomme minimum ou maximum, la clause de secret).
**Puis DEUX tableaux, pas un (v354, septembre 2026).** Demande de Turquet : « un
premier tableau pour f′ (x, signe de f′, variations de f, avec les cases des
zéros de f′), puis un deuxième pour f″ (x, signe de f″, variations de f′,
convexité de f, avec la case du zéro de f″) ». `cvxTab` rend désormais `n1`
(zéros de f′ : un en famille A, aucun en B) et `n2` (le zéro de f″), chaque
tableau a ses propres colonnes ; `noeuds` (leur réunion) ne cale plus que la
fenêtre des dessins. Identifiants : `cvx-u0` (zéro de f′), `cvx-x0` (zéro de
f″), les autres inchangés. Copie juste : 13 cases (A) ou 10 (B), au lieu de 18
et 12. Le contrôle relit chaque tableau sur ses propres intervalles.
Vu dans un vrai Chromium avant la mise en ligne : les quatre visages, la
copie juste (1 point, 18 cases), une copie fausse (rouge, badge vert), et
la tablette (les trois cadres se replient en 2 + 1).

**Puis « dans le sous-thème convexité », le même jour : le 5.6 est devenu le
2.2.2, et sa courbe s'est calée sur la bosse.** Trois sessions ont travaillé
la convexité le même matin : l'une a fusionné la fiche 5 en 5.6 (ci-dessus),
une autre a ouvert le sous-thème « Convexité » du thème Dérivée avec
{convexite-trois-courbes} (2.2.1), et la troisième, partie de la consigne
« créer un exercice comme le pdf dans le sous-thème convexité », a repris
`main` pour ne livrer que ce qui manquait : la fiche 5 REJOINT le
sous-thème Convexité, en 2.2.2, après le 2.2.1 — le thème 5 revient à ses
cinq exercices et personne n'y est renuméroté. Les notes portent
l'identifiant, rien de ce qui est enregistré ne bouge, et le contrôle du
2.2.2 exige désormais la place et le numéro.
**Et la CAPTURE de la troisième session a montré ce qu'aucun banc ne mesurait**
: cadrée comme au 5.5 (`ecGraphSVG`, fenêtre calée sur le zéro, l'extremum
et x = 0), la courbe de la fiche même — a = 2, b = −1 — était PLATE. À 0,9 à
gauche du zéro elle plonge déjà à −1,6 pour un maximum de 2e^(−2) ≈ 0,27 :
la bosse tenait sur dix pixels, l'inflexion sur aucun, et la question
« graphiquement » ne se lisait plus. `ecvGraphSVG` cale la fenêtre sur
l'extremum et le point d'inflexion et prolonge l'axe de deux unités après
l'inflexion ; la courbe sort du cadre par le bas à gauche comme sur la
fiche, A reste marqué, et B (0 ; ab) sort du cadre quand il est trop bas —
ses coordonnées se calculent au a). Le contrôle relit le SVG écrit par la
page sur trois couples : la hauteur entre l'extremum et l'inflexion prend
au moins 12 % du cadre, l'inflexion n'est pas collée au bord droit, et le
maximum est bien plus haut que l'inflexion à l'écran. Éprouvé en rendant
`ecGraphSVG` à la place : il rougit en nommant la bosse écrasée.

**{convexite-qcm} (2.2.3) : LES QCM DE LA FICHE, SIX VISAGES, UNE SEULE
AFFIRMATION VRAIE.** Demande de Turquet (septembre 2026), un PDF joint : « en
terminale faire des QCM variés comme sur le PDF ». La fiche pose quatre
cadres — la courbe de f′ et « on peut affirmer que f est … » (exercice 3), le
TABLEAU DE VARIATIONS de f′ avec ses valeurs et un 0 posé au milieu d'une
flèche (exercice 4), la courbe de f′ « dont on admet qu'elle admet un maximum
en −3/2 et coupe l'axe en (−1/2 ; 0) » avec trois questions — extremum de f
et tangente horizontale, convexité et point d'inflexion, signe de f″ et
f″(x) = 0 — (exercice 6), et la courbe de f″ (dernier exercice). Ce sont les
six VISAGES de l'exercice, un par question, une fois chacun par séance en
ordre mélangé : `courbe`, `tableau`, `extremum`, `inflexion`, `seconde`,
`courbe2`. Il ferme la partie Convexité, après le 2.2.2.
**Le 0 d'un tableau de variations se pose SUR la flèche, il ne la coupe pas**
(septembre 2026, version 354, demande de Turquet : « il ne doit y avoir
qu'une seule flèche qui passe par zéro, pas deux flèches disjointes comme
dans le PDF »). `cvqNoeuds` faisait des zéros des nœuds du tableau : une
flèche qui traversait l'axe était dessinée en deux morceaux. Les nœuds sont
désormais les seuls bords et sommets ; `cvqTableHTML` pose le « 0 » au point
de la flèche où f′ s'annule (`top` en pourcentage : le dessin est étiré à la
hauteur de la cellule). Le banc vérifie les nœuds (−3, 1, 3) et le nombre de
flèches tracées (deux, pas trois).
**La fiche pose parfois DEUX affirmations vraies** (question 3 : f″ ≥ 0 à
gauche du maximum ET f″(−3/2) = 0). Ici il n'y en a jamais qu'une — la règle
que Turquet avait posée pour le 2.1.8 (« il ne doit y avoir qu'une seule bonne
réponse ») — et le domaine est [−3 ; 3], pas ℝ : les intervalles de la fiche
qui partent vers −∞ deviennent des intervalles à bornes entières.
**La courbe est la suite de sept valeurs entières du dessin partagé des
dérivées** (afGraphSVG, la spline monotone de lvPath), avec deux règles de
plus que le 2.1.8 pour qu'elle se lise d'un coup d'œil : deux valeurs
voisines ne sont jamais égales (un sommet est net, et c'est le sommet qui
porte la convexité), et ne changent jamais de signe sans passer par un 0
posé sur une graduation ; un zéro n'est jamais un sommet. Un ou deux zéros,
un ou deux sommets. **Le premier tirage, sept valeurs au hasard filtrées, en
acceptait UNE SUR SIX CENTS** — quatre cents essais laissaient une question
sur quatre au repli ; la sonde l'a mesuré avant tout banc. Le tirage pose
d'abord les zéros (celui du 2.1.8), puis les valeurs segment par segment, du
signe du segment : six courbes sur dix passent. Le même dessin sert à f″ :
`afGraphSVG` prend désormais un suffixe d'étiquette (Cf″), sa position n'a
pas bougé.
**Une seule fonction lit la courbe, et c'est celle qui juge l'élève.** La
question porte le visage, la courbe et les quatre affirmations — leur
NATURE (`{t:'conv',c,a,b}`, `{t:'ext',k,x}`, `tan`, `infl`, `noinfl`, `f2s`,
`f2z`, `extP`, `monoP`), jamais leur vérité. `cvqVrai()` relit chacune sur
la courbe : sur la courbe de f′, f est convexe là où f′ croît (aucun sommet
STRICTEMENT à l'intérieur, et la pente du morceau), un extremum de f est un
zéro de f′ qui change de signe, la tangente est horizontale où f′ = 0, le
point d'inflexion est un sommet de f′ ; sur la courbe de f″, convexité et
sens de f′ suivent le signe (aucun zéro strictement dedans — un 0 au bord
laisse f″ ≥ 0 vrai), l'extremum de f′ et l'inflexion sont ses zéros. Ce que
la courbe de f″ ne dit pas — un extremum de f, une tangente — est faux par
défaut : le tirage ne le pose jamais, et le contrôle l'interdit.
`cvqPiege()` retrouve de la même façon le piège d'une affirmation fausse
pour le NOMMER dans le retour : `enjambe` (le point d'inflexion strictement
dans l'intervalle — le « convexe sur ]−∞ ; −1/2[ » de la fiche, l'intervalle
borné au zéro de f′), `sens` (inversé sur un bon morceau, et si la borne est
un zéro de f′ le retour dit que ce zéro dit où f change de SENS, pas de
convexité), `sommet` (le sommet de f′ pris pour un extremum de f — le
« maximum en −3/2 » —, le sommet de f″ pris pour un zéro), `zero` (le zéro
de f′ pris pour un point d'inflexion ou pour un zéro de f″ — le
« f″(−1/2) = 0 » à côté du « f″(−3/2) = 0 »), `genre`. **Le tirage choisit
ses pièges par ces deux fonctions** : chaque visage est une recette de
filtres sur le vivier de TOUTES les affirmations possibles (« une
affirmation `conv` fausse qui enjambe, longue de deux au moins, bornée à un
zéro de f′ si possible »), chaque filtre avec son repli, et une recette
qui reste vide retire la courbe. Ce n'est pas un garde mort : c'est la
construction. **Un filtre s'est pris en défaut à la première sonde** : au
visage `inflexion`, la « courbe sans point d'inflexion » était demandée
VRAIE — elle ne l'est jamais —, la moitié du visage ne sortait pas, et le
repli échouait ; le banc de fumée l'a montré en comptant les familles de la
vraie (0 sur 300).
**Le contrôle (`tests/verifier.js`, `convexiteQcm`) refait tout par une
SECONDE arithmétique** : le sens d'un intervalle lu sur TOUTES ses
différences (jamais sur les sommets), le signe sur toutes ses valeurs, la
vérité de chaque affirmation relue dessus sans jamais appeler cvqVrai ; puis
exactement une vraie par question, quatre affirmations distinctes, les six
visages une fois chacun, la courbe lisible (plateau, changement de signe
sans zéro, zéro au bord ou qui touche l'axe), sur f″ aucune affirmation
infondée, le piège propre à chaque visage, le rang de la vraie qui varie, et
la famille de la vraie qui varie là où le visage en a plusieurs (extremum
ou tangente ; convexité ou inflexion ; f″ ≥ 0 ou f″(x) = 0 ; extremum de f′,
convexité ou sens de f′) ; le repli est repassé par les mêmes gardes sur les
six visages. Puis les gestes, sur quatre questions FIXES : la copie juste
vaut le point et compte SA case (le QCM seul), le sens inversé et
l'intervalle qui enjambe nommés, la copie vide qui demande de choisir, la
liste qui ne se colore jamais en direct, le soutien qui rougit sans
verrouiller, la carte cliquée qui choisit, le tableau de l'exercice 4 qui
pose ses nœuds (−3, −1, 1, 3) et ses valeurs (−2, 0, 3, 1) sans dessiner de
courbe, l'étiquette Cf″, la phrase « on admet que f′ admet un maximum en 1
et que sa courbe coupe l'axe en ( −1 ; 0 ) » lue sur la courbe, la clause de
secret. **Et le contrôle du 2.2.2 a rougi sur une place juste** : il
exigeait que la fiche 5 soit « le dernier de la partie Convexité » — la
règle est le RANG (juste après le 2.2.1), pas la fin de liste, et il le dit
désormais ainsi.

## L'inconnue « x » s'écrit en italique — partout (septembre 2026)

Demande de Turquet, à propos du 2.2.2 : « je veux que l'inconnue x soit
toujours écrite en italique, à retenir pour tous les prochains exercices sur
tous les niveaux. » Le 2.2.2 écrivait « on cherche donc x tel que », « c'est-à-dire
x = » et une option « s'annule en x = 0 » avec un x droit ; corrigés en
`<i>x</i>` (et `𝑥` dans l'`<option>`, qui ne porte pas de balise). Le 5.5, qui
partage ces phrases, a suivi.

La règle est tenue par un contrôle universel du banc navigateur (section 9) :
il lit chaque morceau de texte affiché, repère un « x » isolé et demande à son
parent sa fonte calculée. Il a trouvé quinze exercices antérieurs de la Terminale
au x droit : ils sont déclarés, NOMMÉS, dans `xItalique.dispenses`
(`tests/profils.js`) — une dette écrite qui ne grandit pas, et qui rougit dès
qu'une dispense ne protège plus rien. La Première n'avait aucun cas ; la Seconde, vingt-sept (même déclaration).

**« Italique » veut dire l'écriture ARRONDIE du x (même jour, second message).**
Le premier correctif posait `<i>x</i>` : dans la police du texte (Nunito), cela
donne un x simplement PENCHÉ — pas l'écriture de MathLive, que Turquet montre en
image (« quand je veux dire en italique, c'est l'écriture arrondie du x »).
Règle globale posée dans les trois fichiers : `i{font-family:KaTeX_Math,Georgia,…}`
— un `<i>` autour d'une lettre est une variable —, et les règles Georgia
existantes ont pris KaTeX_Math en tête pour que rien ne diffère dans une même
page. Le contrôle exige désormais l'italique ET une fonte mathématique (KaTeX_Math
ou à empattements, jamais Nunito/Fredoka) : il a trouvé deux étiquettes encore
penchées, corrigées — « y = x » du repère du 6.2.6 (`tspan.svr-m`) et le `.itv-x`
du 2.6 de la Seconde. Les autres `.sv-cf`, `.lv-cf`, `.eqg-cg` (étiquettes de
courbes) restent en Nunito : aucun « x » isolé n'y passe aujourd'hui, le contrôle
les attrapera le jour où l'un y sera écrit.

**Les x droits restants — un FILET plutôt que quarante-six corrections (même jour, 3ᵉ message).**
« Corrige les x droits des exercices restants. » Le relevé (`XDETAIL=fichier`
dans le banc navigateur écrit la balise parente de chaque x droit) montrait que
les chaînes sont partout — `f (x) ≤ 2`, `2x + 3`, étiquettes SVG, options de
liste — et que les énoncés sont tirés au hasard : une correction chaîne par
chaîne laisse toujours un x droit dans un tirage qu'on n'a pas vu, et le
contrôle, lui, rougit au hasard. La correction est donc double : les cas
fréquents sont écrits en `<i>x</i>` dans la source (`</i>(x)` → `</i>(<i>x</i>)`,
étiquettes du 6.2.6, `.sv-cf`, `.tvi-it`…), et le script `#italiquer-x` (fin de
chaque fichier) lit le texte AFFICHÉ après chaque rendu (MutationObserver) et
enveloppe tout x isolé : `<i>` en HTML, `<tspan class="mth">` en SVG, le
caractère 𝑥 dans une `<option>`. Hors champ : le code — reconnu à sa fonte
(chasse fixe), pas à un nom de classe, ce qui a d'abord fait exclure à tort la
phrase « Écris une valeur de x » du 6.1.5. Deux pièges vus : `className` est en
lecture seule sur un élément SVG (il faut `setAttribute('class', …)`), et sous
jsdom, où `getComputedStyle` est très lent sur ces feuilles, le filet se
désactive (le banc jsdom gelait) — seul le vrai navigateur le mesure.
`xItalique.dispenses` est vidé : plus aucune dette nommée.

**Le 4.4 {tvi-nombre-solutions} posait parfois deux fois le même tableau**
(octobre 2026). Il tirait ses cinq tableaux par `plan.map(sh=>genTVINS(sh))`,
sans regarder les précédents : le contrôle universel « aucune séance ne pose
deux fois la même question » l'a attrapé au hasard de ses 1 800 séances, sur
une pull request qui ne touchait pas la Terminale. Chaque tableau passe
désormais par `distincte()`. Le bord STRUCTUREL du contrôle ne lisait que le
motif `test.questions=Array.from({length:` : le motif `….map(…)` lui
échappait.

**Puis le motif a été fermé** (« oui corrige les deux de la terminale »).
Relus un par un, les démarreurs en `.map(` de la Terminale n'étaient pas
tous exposés : six tirent une famille DIFFÉRENTE à chaque place
({limites-redaction}, {tvi-lecture-graphique}, {limites-graphiques} et ses
deux suites, {suite-explicite}) — deux familles ne font jamais la même
question. Deux RÉPÉTAIENT un type par `pick` : {tvi-contre-exemples} et
{signe-second-degre} — ils passent par `distincte()`, comme le 4.4 (APP_VERSION
Terminale 360). Le contrôle a gagné un second bord structurel, sur les trois
niveaux : tout `test.questions = ….map(` sans `distincte` rougit, sauf s'il
est déclaré dans `tests/profils.js` (`tiragesParFamilles`, la RAISON écrite
à côté) — et une déclaration qui ne désigne plus aucun tirage rougit aussi.
Déclarés : les six de la Terminale, {reconnaitre-coefficient} en Seconde et
en Première (aug, dim, pre), et `startEsl` en Première (paires tirées sans
remise). Éprouvé par sabotage sur la logique du contrôle : le 4.4 remis en
`plan.map` rougit en nommant `startTVINS`, une déclaration retirée rougit
en nommant `startSU`, une déclaration inventée rougit comme « morte ».

**Le 1.1 a un jeton « e ».** L'audit de septembre 2026 : sur tablette le pavé
de la page remplace le clavier du système (`inputmode` passé à `none`), et le
pavé n'a aucune lettre — la racine de x − e ou x + e, « e » ou « −e »
(`rootAccept`), était impossible à taper dans 39 % des séances de niveau 1
(P(e) = 2/9 par question, deux questions). `s1E()`, calqué sur `s1Pi()`,
insère « e » dans la case qui a le focus, sinon dans celle de la racine, et
jamais dans une case verrouillée. Éprouvé dans jsdom : le bouton existe dans
`.s1-jetons`, « e » s'insère, `s1RootOK` l'accepte.

**Les « importantes » de l'audit, Terminale (v366).** Cases vides : au 1.1,
1.2, 5.1, 4.1, 6.1.1, 6.1.2, 6.2.1 et 6.2.3, une case laissée vide ne rougit
plus en soutien (la garde de `checkTX`), et au 4.1 chaque borne de
l'encadrement reçoit son verdict. Au 5.1, plus de case « 0 » exigée quand
b = 0 ou f(a) = 0 (« y = x » vaut ses points), et la correction écrit
« y = x », pas « y = 1 x ». Au 1.1 (niveaux 2–3), 1.4, 1.5 et 5.4, la racine
−b/a s'accepte avec le signe déplacé (« 6/2 » pour −6/−2) et « 0/1 » quand
elle vaut 0. Le 4.1 écrit l'intervalle du tirage dans l'énoncé, plus
« sur ℝ », et ses bornes infinies survivent à la pause (plus d'option
« null »). Le 4.3 dit que f n'est pas définie en c et que ]a ; b[ privé de c
n'est pas un intervalle, plus « f n'est pas continue sur son ensemble de
définition ». Le corrigé du 4.2 porte « k compris entre f(a) et f(b) », le
rappel du 4.4 dit qu'une limite non atteinte ne compte pas comme valeur
prise, `RAP_LR` parle de la limite en un réel et de l'asymptote, `RAP_TVI`
des bornes ouvertes ou infinies. Le corrigé type du 6.1.1 dit « on retranche
3 » pour une raison −3.
**Quatre verdicts ne sont plus confiés au seul modèle.** Au 4.4 et au 4.5, la
page connaît la réponse : la note et les couleurs viennent d'un juge local
(`tvgFautes`), l'IA n'est appelée que sur une copie fausse et sa prose est
écartée si elle ne dit pas « faux » ; en panne, la page note seule. Au 2.1.2
et 2.1.5, la dernière ligne de la feuille est pré-jugée par `checkExprFn`
en sept points (`dexp2Juge`) : égale à f′ et factorisée → accepte, lisible
mais différente → refuse, illisible ou développée → abstention et le modèle
décide ; le verdict local prime. Au 6.2.4, `rrJuge` n'accepte plus une
hérédité dès que f(m) et f(M) apparaissent quelque part : il faut les deux
images adjacentes à U(n+1) dans une même chaîne (`rrEncadre`), et une
comparaison non lue rétrograde en abstention, jamais en acceptation — 6 000
copies à image fausse, zéro acceptée. Éprouvé par sondes jsdom avec un
modèle simulé qui se trompe dans les deux sens, en panne, et en soutien.

**Les « mineures » de l'audit, Terminale (lot J, octobre 2026).** Chaque bord
ci-dessous est tenu par le contrôle « Terminale : les constats mineurs de
l'audit (lot J) restent corrigés » (`mineursTerminale`, `tests/verifier.js`),
éprouvé par sabotage, l'ancien code remis.

**La lettre de la fonction n'est pas une autre question (M74).** Au 1.3, la
même courbe revenait sous « g » après « f » dans 2,9 % des séances : la clé de
`distincte()` comptait `fname`. Elle l'ignore désormais (`CLE_HORS`), et la
clé du banc universel aussi — sûr pour la Seconde, dont le seul tirage à
lettre (`startTVG`) prend cinq familles différentes. Le contrôle tire 400
séances du 1.3.

**Une case vide d'une ligne FAUSSE n'est jamais juste (M75).** Au 2.1.1, la
ligne développée lit une case vide comme le coefficient 1 omis ; sur une
ligne fausse, ce 1 tombait sur le terme a quand a = 1, et la case que
l'élève n'avait pas remplie passait au bleu, comptée dans la note. La
lecture « 1 omis » ne vaut plus que pour une ligne juste dans son ensemble ;
sur une ligne fausse, le vide reçoit le sort des autres cases vides de
l'exercice (la lacune déclarée du profil — on n'a pas tranché ici le rouge
des cases vides du 2.1, qui changerait le calcul de la note). Même garde au
2.1.4/2.1.5 (`dqVerdicts`) et au b) du 4.6 (`asgDerVerdicts`), qui avaient la
même ligne.

**Le coefficient 1 de e s'omet, comme au 2.1 (M76).** « f(1) = [ ] e » vide
se lisait 0 au 5.2 ; au 5.5, au 2.2.2 et au 4.6, « m = [ ] e^… » exigeait le
1. Même convention que le 2.1, même garde que M75 : le vide vaut 1 si le
reste de sa ligne est juste (au 5.2, `TX_LIGNES`) ou si l'exposant qui le suit
est juste (`coefUnOmis`, champ `avec` des cases). Les cases signées de la
tangente développée du 5.2 prennent « + » seul pour +1. Le contrôle de la
tangente encodait l'ancien comportement par hasard (sa case vide valait e) :
il prend tx-b-r pour la case vide, et éprouve la nouvelle règle et son bord
opposé.

**Les branchements de {derivees} et l'énoncé de {suites} (M77).**
« Recommencer » sur un identifiant sans démarreur ouvrait {derivees}, qu'aucun
menu ne mène : il ramène au choix des exercices (`retourChoix`). Les deux
exercices d'origine restent dans `TESTS` pour l'étiquette des vieilles notes
et pour le banc (`horsThemes`, `testIdOf`). L'énoncé de {suites} n'écrit plus
« uₙ₊₁ = 2×uₙ + 0 ».

**Le juge d'affichage du 4.2 lit le signe (M78).** `jHasVal` cherchait la
valeur sans regarder le « − » devant : « varie de 5 à −4 » cochait
« de −5 à 4 », « −∞ » cochait « +∞ ». Chaque occurrence est relue avec ce qui
la précède (« - », « moins »), seul 0 n'a pas de signe ; « sur R » ne coche
l'intervalle que s'il est ℝ.

**Les cibles exactes sont exactes (M79).** `numOkExact` : quand la cible
s'écrit en décimal, l'égalité est exacte (l'écriture reste lue avec
tolérance, virgule ou point, « 2,0 ») ; une cible non décimale (1/3) garde le
dixième. Passées à l'exact : les limites finies (`lgLimOK` : 3.2, 3.3 — cases
du tableau comprises —, 3.4, 4.6 et 6.4.1), les équations d'asymptote
(`lgEqOK`), les solutions de f(x) = k du 4.5 (`tvgSolOK`), les équations
y = c et x = c du 3.1 (dhv-ab, dhv-cd, dhv-n1, dhv-n2 — les coordonnées lues
gardent le dixième), les racines du 1.1 (`s1RootOK`, et les cases de la
fraction −b/a), du 1.2 (s2-r1, s2-r2), de la paire n/d (`racineFracOk` : 1.1,
1.4, 1.5, 5.4) et des facteurs du 1.4/1.5 (`spCaseOk`, cases zéro et calc),
et les constantes calculées du 6.1.2 (V₀, b + k, k : « −0,3 » n'est plus
accepté pour −0,25). Gardent le dixième : les lectures sur un dessin (f(a) et
f′(a) au 5.1), les bornes d'un encadrement (6.2), les valeurs des tableaux de
variation (`efParse`, 5.3, 5.5, 4.6), les cases `x.num` du 1.4.

**Une limite infinie est signée, partout (M80).** « ∞ » seul valait +∞ aux
3.2, 3.3, 3.4, 4.6 et 6.4.1, et le 3.5 le refusait. La règle du programme
reste : `lgLimOK` exige le signe, l'attendu envoyé au modèle ne dit plus
« ∞ sans signe vaut +∞ », et le refus se dit (`limAvisSigne` : « une limite
infinie s'écrit avec son signe »). Le contrôle du 6.4.1 posait « inf » pour
+∞ : il pose « +inf », et éprouve que « inf » est refusé avec ce message.

**Le crochet de l'infini (M81).** L'attendu du 4.3 écrivait « k ∉ [−∞ ; 7] » :
le crochet s'ouvre désormais du côté infini (« ]−∞ ; 7] »).

**« f(x) est continue » (M82)** était déjà corrigé (« f est continue », 4.1 et
4.2). Reste « car f (x) est croissante » au 6.2.5 (svr) et au 6.3.x (rc), la
formulation de la demande de Turquet sur l'emplacement de la justification :
non touchée, à trancher.

**Le tableau du logarithme (M83).** Aux 3.3 et 3.4, la famille ln commençait
son tableau à « a » comme si f y prenait une valeur. La borne exclue porte
désormais la double barre, la limite −∞ posée à sa droite, et l'énoncé écrit
« f est définie sur ]a ; +∞[ » (`lgDomaineHTML`).

**Les suites (M84).** Au 6.1.4, la raison en fraction (« V₀ × (11/20)ⁿ ») se
lit comme la décimale (`sarFracA`), aux a), c) et d). Au 6.3.1,
« 8 + (0,75)^(n+1) » — la base parenthésée — est reconnu réduit. Aux 6.4.2 et
6.4.3, « majorée par … » demande UN majorant : tout nombre au-delà de la borne
(au-delà de ℓ₂ au 6.4.3) est accepté, comme au 6.4.1 et au 6.2.3 ; le
contrôle du 6.4.3 posait 42 comme borne fausse, qui est un majorant vrai d'une
suite croissante : il pose un nombre du mauvais côté. Au 6.2.5, « 0 »
n'apparaît plus deux fois dans la liste des limites quand U₀ = 0. Le 6.1.1
(type vide qui rougit) était déjà corrigé : le menu vide arrête la
vérification avec un message.

**« y = 1 x » (M73)** était déjà corrigé dans la correction et la réponse
enregistrée du 5.1 (`txAX`) ; l'attendu envoyé au modèle l'écrivait encore
(« tangente réduite : y = 1 x ») : il passe par `txAX` lui aussi.

**{etude-algo-convexite} (2.2.4) : LA FICHE « PRÉPA DS 2 » — LA COURBE LUE,
f′ EN LITTÉRAL, L'ALGORITHME DE BALAYAGE ET LA CONVEXITÉ.** Demande de Turquet
(octobre 2026), un PDF joint : « créer un exercice comme le PDF, où l'élève
écrira les dérivées comme dans l'exercice 2.1.1 ; on donnera le tableau de
valeurs correspondant à l'algorithme ; la fonction pourra varier avec
différents a et b entiers, et l'exponentielle peut être e^(−x) comme e^x ou
e^(x−1) ; en partie C, a) calculer f″(x), b) en déduire la convexité en
présentant comme dans le 2.2.2 question h ». Il ferme la partie Convexité,
après le 2.2.3. Un seul écran, trois parties, 63 cases (78 ou 80 depuis le c) pas à pas, ci-dessous), et la note COMPTE LES
CASES comme au 2.2.2.
**Le tirage** : f(x) = (ax + b)·e^(kx + c), (k, c) ∈ {(−1, 0), (1, 0),
(1, −1)}, a ∈ {±3, ±4}, b ∈ {±1, …, ±5}. Alors f′ = (kax + a + kb)e^(kx+c),
f″ = (ax + 2ka + b)e^(kx+c) ; α = −b/a, l'extremum en α − k, l'inflexion en
α − 2k — des FRACTIONS, écrites empilées dans le texte et attendues exactes
dans les cases (« 2/3 » ou « 4/6 », jamais « 0,67 »). Le point A est là où
l'exposant s'annule (x₀ = 0, ou 1 pour e^(x−1)) : f(x₀) et f′(x₀) y sont des
entiers, et la lecture graphique est honnête — le dessin est un quadrillage
UNITÉ gradué sur les deux axes, la tangente pointillée. Rejets : α sur le pas
de 0,1 (le balayage ne trancherait plus), |α| > 2, une lecture nulle ou hors
du quadrillage, un extremum de moins de 0,5 (le « au dixième » ne dirait
rien). Il reste 44 fonctions, les trois exponentielles sortent.
**Le A b) se démontre EN LITTÉRAL, et c'est le juge du 2.1.1 qui le juge.**
`asgDerVerdicts` a gagné l'exponentielle (D.k, D.c — par défaut −1 et 0, la
chaîne d'avant inchangée pour le 4.6 et le 2.2.2) et les LETTRES (D.L) : a et
b reçoivent des valeurs sans rapport entre elles ni avec un entier (1,73 et
−0,59), substituées avant la compilation, et la copie est jugée comme une
fonction de x — « −ax + a − b », « a − b − ax » et « −a(x−1) − b » passent,
« −ax + a + b » non. D.T porte les écritures de la correction (« ax + b »).
Les lettres a et b sont sur le clavier A de cet exercice (`kbVarsFor`).
`asgDerBlocHTML` a gagné l'exponentielle écrite après les cases. Le C a)
appelle la même chaîne sur f′, sans lettres.
**L'algorithme de la fiche est réécrit en Python JUSTE** : « (3x+1)*e**(-x) »
n'est pas du Python (3x n'existe pas, e ne s'importe pas) — la page écrit
`from math import exp` et `(3*x+1)*exp(-x)`. Le départ est l'entier s de la
branche monotone juste avant α (α − 1 ≤ s < α), et la condition du while est
le signe que f a en s. Le tableau de valeurs part de s au pas de 0,1, comme
la calculatrice réglée sur l'algorithme ; ses abscisses sont arrondies (une
calculatrice affiche −0,3, Python renvoie −0,29999999999999993) et la case
accepte l'écriture décimale exacte. La valeur renvoyée est toujours une
valeur approchée de α PAR EXCÈS : le balayage avance de gauche à droite.
**Deux fuites évitées, une assumée.** La ligne « Signe de … » du tableau de
la partie C ne recopie pas le facteur de f″ (ce serait la réponse du a) juste
au-dessus) : elle dit « facteur affine de f″ ». Le tableau de variations de
la partie B n'a pas de ligne pour le facteur de f′. La fiche, elle, écrit
f(x) = (3x + 1)e^(−x) en tête de la partie B, ce qui donne a et b du A c) :
c'est la forme de la feuille, gardée — le A c) éprouve le raisonnement.
**Le contrôle (`tests/verifier.js`, `etudeAlgoConvexite`) REFAIT
l'arithmétique** sur toutes les fonctions que le tirage produit —
différences finies pour f′ et f″, limites relues à ±60, stricte monotonie de
la branche, et l'algorithme REJOUÉ en flottants comme Python l'exécute : la
valeur renvoyée, l'encadrement de α et la ligne du tableau de valeurs où f
change de signe disent la même chose. Puis la fiche (a = 3, b = 1) : ce que
la page écrit (la fonction, le while, le départ, le visage e^(x−1)), la copie
d'élève passe entière (63/63, la chaîne littérale TAPÉE comme un élève), les
écritures égales (les deux ordres u/v en littéral, « 4/6 », « 1,6 » au
dixième), huit fautes qui rougissent seules, les cases vides en `sol` en
entraînement et sans couleur en soutien, le contexte du modèle. Le banc
NAVIGATEUR (« 6 quadragies ») TAPE « ax+b » et « −ax+a−b » dans un vrai
MathLive et relit le verdict, puis remplit la copie entière sur e^(−x) et sur
e^(x−1) et la vérifie d'un clic, mesure les flèches dessinées et la page qui
ne déborde pas.
**Puis le c) de la partie A s'est écrit PAS À PAS (v369).** Demande de
Turquet, le lendemain : « écrire Démontrer que f(0) = …, puis f(0) = (a × … +
b) e^… = (… + b) × … = …, de même pour f′(0), puis en déduire b : a + b = …
donc … + b = … donc b = … − … = … ». Le c) donnait deux cases (b, a) sous une
phrase toute faite ; il en a maintenant 17 (x₀ = 0) ou 19 (x₀ = 1), tirées
d'une seule liste, `eavCplan`, que lisent le rendu, le juge et la correction.
Les cases où l'élève écrit une LETTRE (« b », « a − b », « 2a + b », le « a »
de a × 1) sont des champs mathématiques jugés comme la chaîne du b) — les
lettres remplacées par EAV_LETTRES —, les autres des cases à nombres. Au
point x₀ = 0, f(0) = b donne b, puis f′(0) = a ∓ b donne a ; au point x₀ = 1
(e^(x−1)), f′(1) − f(1) = a donne a, puis a + b = f(1) donne b, la ligne même
de la demande. Le contrôle jsdom relit chaque case contre la fonction écrite
en lettres (f et f′ en x₀ par différences finies), exige que la dernière
case de chaque déduction soit a ou b et que le calcul écrit y mène ; le banc
navigateur TAPE « a-b » dans la case de f′(0).
**Puis le b) de la partie B s'est décomposé (v370).** Demande de Turquet :
« f′(x) = (−ax + a − b)e^(−x) = (− … x + … − …)e^(−x) = (… x + …)e^(−x) ». La
case unique de f′ est devenue cinq cases à nombres : a, a et b remplacés dans
la formule de la partie A (le signe de chaque terme écrit par la page, selon
k), puis le coefficient et la constante réduits — la constante avec son
signe, comme à la ligne réduite de la tangente. Le contrôle exige que les
trois premières cases soient a, a, b et que la ligne réduite soit la dérivée
de f (différences finies) ; « −1 » à la place de b, « 3 » à la place de −3
rougissent seuls.

**Puis l'énoncé du 4.3.6 ne coupe plus ses égalités (v707, décembre 2026).**
Selon la fonction tirée, la ligne se coupait entre « f ″(x) » et « = » : 8
énoncés sur 70 à 1280 px, 2 à 390 px, et le contrôle des « = » alignés rougissait
au hasard des tirages. Chaque égalité de l'énoncé est insécable ; mesuré sur les
70 questions possibles, à trois largeurs.

**{convexite-tangente} (4.3.6, v390) : UNE INÉGALITÉ PAR UNE TANGENTE, LA
DÉMONSTRATION À TROUS.** Demande de Turquet (octobre 2026), après une liste
d'idées pour compléter la partie Convexité : « crée l'exercice 7 sur les
tangentes et inégalités ». La septième idée était la rédaction à trous, la
première l'inégalité par la tangente : l'exercice est les deux, c'est-à-dire le
geste du bac « f″ ≥ 0 sur I ⟹ f convexe ⟹ courbe au-dessus de ses tangentes ⟹
f(x) ≥ T(x) », écrit en cinq étapes dont l'élève remplit les trous. f′ et f″
sont DONNÉES (« on admet que… ») : les dériver est le travail du 4.3.2 et du
4.3.4, ici on rédige le raisonnement.
**Le tirage** : quatre familles, une par question, en ordre mélangé —
e^(kx + p) convexe sur ℝ (a = −p/k entier : e^x ≥ x + 1, e^(x−1) ≥ x,
e^(2x) ≥ 2x + 1…) ; x³ + cx avec f″ = 6x, convexe sur [0 ; +∞[ si a > 0,
concave sur ]−∞ ; 0] si a < 0 ; (x + β)e^x convexe sur [−β − 2 ; +∞[ ; et
(x + β)e^(−x) concave sur ]−∞ ; 2 − β], ces deux dernières avec la tangente
en 0. Tout tombe sur des entiers ; la pente de T n'est jamais nulle (la case
« y = [m] x » attendrait 0), et la case de l'ordonnée à l'origine disparaît
quand elle vaut 0, comme au 4.2.2. Deux énoncés : « étudie… puis déduis-en
une inégalité » (rien n'est annoncé) et « démontre que f(x) ≥ … » (le sujet
du bac).
**Le signe de f″ se lit FACTEUR PAR FACTEUR, par des menus de symboles** :
« e^x [> 0] et x + 2 [≥ 0], donc f″(x) = (x + 2)e^x [≥ 0] ». Un menu de
justifications écrites aurait mis des exposants dans des `<option>`, qui
n'acceptent pas de HTML ; les symboles seuls, eux, s'y écrivent.
**Le second membre de la conclusion est un MIROIR** de l'équation de T telle
que l'élève l'écrit (`cvtMiroir`, un `<span>`, pas une case : rien ne s'y
juge, rien ne compte dans la note) : l'écrire en clair aurait donné la
réponse du 3, le redemander aurait fait recopier. Une fois la question
verrouillée, le miroir montre l'équation corrigée — vu sur capture : un
rafraîchissement passé après la correction réécrivait « −1x + 2 » depuis la
saisie.
**Le coefficient 1 de x s'omet** (M76, comme au 4.2.2) : la case vide de la
pente vaut 1 quand la case de l'ordonnée à l'origine, sur la même ligne, est
remplie et juste ; une ligne fausse garde son vide, qui reçoit la correction.
**Le contrôle (`tests/verifier.js`, `convexiteTangente`) relit l'ÉNONCÉ
AFFICHÉ** — f, f′ et f″ traduites en fonctions depuis le HTML — puis refait
tout par différences finies, jamais par `cvtAns` : f′ dérivée de f, f″ de f′,
le signe de f″ sur une grille de I, f(a), f′(a), la pente et l'ordonnée à
l'origine, et l'inégalité attendue VRAIE en chaque point de I ; sur 60
séances et sur CHAQUE jeu de paramètres possible. Puis les gestes : copie
juste, case fausse seule rouge, case vide jamais rouge, omission du 1,
miroir, soutien en direct, clause de secret. Éprouvé par sabotage (f″ de
e^(2x) affichée 2e^(2x), concavité de (x + β)e^(−x) retournée) : les deux
attrapés. Son seuil s'est trompé une fois, à la première exécution : la
dérivée numérique fait 10⁻⁹ d'erreur sur e^(x−1), et une ordonnée à l'origine
nulle se lisait non nulle à 10⁻⁹ près — 10⁻⁶ suffit.
**Le banc navigateur a rougi une fois** sur « aucun indice ne remonte sur la
ligne de sa lettre » : « e^x » et « x³ » posés NUS dans un `.tg-coef` (un
conteneur flex) devenaient des items et perdaient leur exposant. Pour un code
neuf, la correction est celle du rendu natif : l'expression est enveloppée
dans un `<span>`, l'exposant n'est plus enfant direct du flex.
Il devait être le 4.3.5, en v388 : {associer-derivee-seconde} a pris l'un et
l'autre pendant que les contrôles tournaient, et la fusion de main l'a fait
passer en 4.3.6, v389, après lui — puis en v390, la v389 étant prise par la
convergence monotone avant le passage des contrôles.

**Le thème de la Dérivée a rejoint celui de l'Étude de fonction (octobre
2026, v373).** Demande de Turquet : « mettre le thème dérivée dans le thème
étude de fonction ». Le thème 4 · Étude de fonction a désormais quatre
parties : 4.1 *Révision sur la dérivée et les variations* (les huit
exercices de l'ancienne partie Dérivée et variations, puis {etude-quotient},
l'ex-5.4), 4.2 *Équation de tangente* ({equation-tangente} et
{tangente-exp}, ex-5.1 et 5.2), 4.3 *Convexité* (inchangée, ex-2.2) et
4.4 *Étude complète de fonction* ({etude-fonction} et
{etude-exponentielle}). Le thème 2 disparaissant, les suivants remontent
d'un rang : Limites 3 → 2, TVI 4 → 3, Suites 6 → 5. Les notes portent
l'identifiant : rien d'enregistré ne bouge. Les contrôles qui épinglaient un
numéro (2.2.2, 2.2.4, 6.3.1, 6.4.x) et le menu du banc navigateur
(`menu.theme`) ont suivi. Au passage, une phrase affichée à l'élève au
{recurrence-complete} — « Et la suite se rédige comme à l'exercice 6.3 » —
citait un numéro en toutes lettres, déjà faux depuis le découpage des Suites :
elle passe par `numeros('{suites-encadrement}')`.

Le banc navigateur a rougi une fois, à 390 px, sur « un « = » et ce qu'il
annonce restent sur la même ligne » au {tvi-alpha-signe} : la ligne d) posait
« = » nu devant la case `asg-d4`, et selon le tirage la ligne se coupait
juste après le signe — défaut antérieur à la réorganisation, vert à la
passe précédente. Le même motif (`<span class="tg-eq">=</span> '+txInp(…)`)
vivait sur sept lignes de la famille tx/ec/asg/ecv : toutes passent par
`tEq()`.

**La formule ℓ + c × qⁿ démontrée, puis sa LIMITE — le 5.3.3.**
{recurrence-limite} (Terminale, fiche « puissance et récurrence limite »,
demande de Turquet, octobre 2026 : « créer un exercice comme le pdf, en
rédigeant comme le 5.3.1 pour la récurrence ») ferme la partie « Récurrence et
égalité ». La fiche porte deux choses que le 5.3.1 n'avait pas : un
COEFFICIENT devant la puissance (4 + 2 × 0,25ⁿ, 10 − 3 × 0,1ⁿ,
20 − 10 × 0,95ⁿ) et une question b) — « en déduire la limite », la ligne de la
fiche recopiée telle quelle : Uₙ = …… donc lim Uₙ = …… car lim qⁿ = …… avec
…… (−1 < q < 1, une liste). La récurrence suit le squelette du 5.3.1 case pour
case, précédée du « On le démontre par …… » de la fiche (une liste).
**Les juges sont ceux du 5.3.1, appelés tels quels** (rfValEq, rfReveal,
rfClean) : même lecture des expressions, pas la même identité — `kind` 'rl',
`#scr-rl`, RAPPELS.rl, QIA_SUGG.rl. Seule la forme réduite a son propre juge
(rlRedOk) : ℓ ± |c| × q^(n+1), dans les deux ordres, le « × » écrit ou
sous-entendu, la base en décimal OU en fraction — l'énoncé écrit 1/5, l'élève
a le droit d'écrire (1/5)^(n+1). Le « × » est retiré AVANT de comparer la
forme : « 3 × 0,1 » et « 30,1 » s'écrivent alors pareil, mais la valeur est
jugée d'abord et « 30,1^(n+1) » est faux bien avant — le contrôle l'exige.
**Le tirage part de l'arrivée**, comme au 5.3.1 : ℓ et q choisis pour que
b = ℓ(1 − q) soit entier, U₀ = ℓ + c positif. Une séance = une question où q
s'écrit en FRACTION 1/d (empilée par MathLive, comme les exercices 1 à 3 de la
fiche) et une où il s'écrit en DÉCIMAL (0,75 à 0,95, comme l'exercice 4) : deux
familles, jamais deux fois la même question. La chaîne écrit alors
« Uₙ₊₁ = ⅕ Uₙ + 4 = 0,2 × ( … ) + 4 », le passage de la fiche.
**La limite fausse ne fait pas payer la récurrence** : chaque case est jugée
seule, et le contrôle (`recurrenceLimite`, banc principal) le vérifie, avec la
copie des exercices 1 et 3 de la fiche, le coefficient oublié qui rougit, la
case vide sans couleur en soutien et remplie en sol en entraînement, et la
clause de secret du contexte du modèle.
Un piège attrapé au premier passage du banc : la description citait « le
5.3.1 » — un numéro écrit en dur dans un texte vu par l'élève, que le prochain
découpage du menu aurait rendu faux. Elle nomme l'exercice.

**La limite d'une suite par sa suite auxiliaire : {suite-auxiliaire-limite}
(5.1.5, octobre 2026, v376).** Demande de Turquet, sur la fiche « limite,
puissance et suite auxiliaire » : « créer un exercice en terminale comme le
pdf, en rédigeant comme le 5.1.2 pour la suite auxiliaire ». La fiche porte
deux exercices sur la même suite (U₀ = 40, Uₙ₊₁ = 0,8 Uₙ + 7) : Vₙ = Uₙ − 35,
puis Vₙ = 35 − Uₙ — l'ordre retourné, celui où l'on oublie la parenthèse en
remplaçant Uₙ₊₁ derrière un « − ». La séance en fait ses deux questions,
dans cet ordre.
**La rédaction est celle du 5.1.2** : chaque case est un champ MathLive où
l'élève écrit l'expression entière (`V_{n+1} = [U_{n+1} − k] = [aUₙ + b − k]
= [réduite]`), jugée par le moteur de {suite-auxiliaire} (`SA._t` : toute
écriture équivalente passe, évaluée en plusieurs points). Ce que la fiche
ajoute : la factorisation s'écrit en DEUX fractions sur a, séparées par le
signe de la fiche (« − » à la question 1, « + » à la question 2), puis
a(… ∓ …) ; et une partie d) conclut sur la limite — Uₙ, lim Uₙ, lim qⁿ, et la
justification « −1 < q < 1 » qui se CHOISIT dans un menu.
**La paire de la question 2 est sans ordre** : a(−a·Uₙ/a + a·k/a) et
a(a·k/a + (−a·Uₙ)/a) sont justes l'un et l'autre, mais le même terme écrit
deux fois est faux pour la seconde case. À la correction, la case fausse
reçoit le terme que l'élève n'a PAS écrit. À la question 1, le « − » posé par
la page fixe l'ordre.
**Le tirage part de k** (le point fixe) et en dérive b = k(1 − a) : a dans
{0,5 ; 0,6 ; 0,75 ; 0,8 ; 0,9 ; 0,95}, k multiple du pas qui rend b et a·k
entiers, U₀ ≠ k. Le contrôle jsdom refait la chaîne V(n+1) = a·V(n) par sa
propre arithmétique sur 800 tirages, épingle les deux exercices de la fiche
(b = 7, a·k = 28, V₀ = ±5), passe la copie de la fiche avec la paire dans
l'autre ordre, et fait rougir la parenthèse oubliée (35 − 0,8Uₙ + 7) et le
terme doublé. Correction comme au 5.1.2 : une case fausse est remplacée par
la bonne réponse, en vert, et la phrase dit « inscrites en vert ».

**{suite-limite-puissance} (5.6.1) : LA FICHE « LIMITE qⁿ » — « lim Uₙ = ……
avec …… » (octobre 2026, v378).** Demande de Turquet : « créer un exercice
comme le pdf joint. *avec ……* signifie qu'il faut préciser comment est la base
de la puissance, par exemple *avec 2 > 1* ou *avec −1 < 0,5 < 1* ». Une
sixième partie du thème des Suites, *Limite de qⁿ* (ajoutée en FIN de thème :
aucun numéro existant ne bouge).

**Le tirage** : huit questions, une par famille, dans l'ordre de la fiche —
qⁿ seul (a, b), k × qⁿ (c à g), a + k × qⁿ (h), a / (b + qⁿ) avec « car lim qⁿ
= … » (i, n, o), (a + qⁿ) / (b + qⁿ) (j, k), k × (p/r)ⁿ + c, la base en
FRACTION (l, m), puis les deux produits où la fiche remplace le « avec » par
deux limites (« car lim 3ⁿ = … et lim 0,25ⁿ = … », p, q). Bases POSITIVES
comme sur la fiche ; une limite finie tirée DÉCIMALE (dénominateur 1, 2, 4
ou 5 — le 3/5 de la fiche vaut 0,6) et acceptée aussi en fraction. Les huit
passent par `distinctes()`.

**Le « avec » est une case de TEXTE**, pas un champ mathématique : le clavier
de la Terminale n'a ni « < » ni « > », et le lui ajouter touchait toutes ses
formes (tablette, téléphone, limites) que des contrôles comparent. C'est le
choix de {suite-algo-seuil}, dont la condition « u > 0.5 » s'écrit déjà au
clavier du système. Le juge `lqnAvecOK` ÉVALUE l'inégalité au lieu de la
comparer au caractère près : « 1,3 > 1 », « 1 < 1,3 », « −1 < 0,7 < 1 »,
« 1 > 0,7 > −1 », « −1 < 5/7 < 1 » sont justes, et « 0 < 0,7 < 1 » aussi —
vrai, et suffisant pour une base positive (confirmé par Turquet le jour
même : « accepte aussi 0 < 0,7 < 1, c'est bien »). Deux refus : le nombre écrit doit être LA base de la puissance
(« 2 > 1 » ne justifie pas 1,3ⁿ), et l'inégalité doit être STRICTE (q ≥ 1
laisse passer q = 1).

**Les limites passent par `limHTML` / `limLire` / `lgLimOK`**, comme toutes
les cases de limite de la page : même clavier qu'au 3.5, ∞ signé exigé, avis
`limAvisSigne` quand un ∞ nu est écrit. `lqnLimOK` n'ajoute qu'une chose :
une limite finie écrite en fraction (« \frac{3}{5} », rendue « (3)/(5) »)
s'évalue avant d'être jugée. L'exercice est déclaré dans `casesLimite` du
profil, et le menu du banc navigateur passe à six parties.

**Exécuté avant livraison** : une sonde Playwright a fait les huit questions
à 1280 et à 390 px (une sur deux juste, une sur deux avec la limite fausse et
le reste vide) — les cases justes en bleu, la fausse en rouge, les vides
complétées en vert, la note 4/8 et l'écran des résultats au bout, aucune
erreur JavaScript. Elle a montré un défaut au premier essai : la définition
de la suite, centrée dans un conteneur FLEX, faisait retomber ses indices et
exposants nus sur la ligne (« U n = 1,2 n ») — le piège connu de
docs/journal/11. `.lqn-def` est un bloc centré.
Le banc navigateur a rougi une fois, sur « le clavier mathématique est
atteignable sur tout écran à champ mathématique » : `renderLQN` manquait à la
liste des rendus enveloppés en fin de fichier (le point 9 des branchements),
et l'écran n'avait donc pas la rangée « Insérer » ni son bouton ⌨️. Ajouté.

**Puis V₀ s'est écrit avec la VALEUR de U₀ (5.1.5, v379).** Demande de
Turquet : à la première ligne de « V₀ = … », l'élève qui écrit « 40 − 30 »
(U₀ = 40, Vₙ = Uₙ − 30) fait exactement la soustraction du problème, et la
case le rougissait — elle n'acceptait que l'expression en U₀. Elle accepte
désormais une constante qui vaut V₀, écrite avec un signe moins et avec
EXACTEMENT les deux nombres U₀ et k, et eux seuls : « 40 − 30 », « −30 + 40 »,
« (40) − 30 » passent ; « 10 » (le résultat nu, qui est la case d'en
dessous), « 40 − 20 − 10 » et l'ordre retourné « 30 − 40 » restent faux. À la
question 2 (Vₙ = k − Uₙ), c'est « 30 − 40 » qui passe. Exécuté dans
Chromium sur les deux formes, neuf écritures chacune.

**Le 5.1.5 et le 5.3.3 rejoignent la partie « Limite de qⁿ » (octobre 2026,
v380).** Demande de Turquet : « mettre le 5.1.5 et le 5.3.3 dans le thème
5.6 ». {suite-auxiliaire-limite} et {recurrence-limite} finissent tous deux
par la limite d'une suite géométrique : ils deviennent 5.6.2 et 5.6.3, après
{suite-limite-puissance} (5.6.1). Ils étaient en DERNIÈRE place de leur
partie, si bien qu'aucun voisin n'est renuméroté. Les identifiants ne bougent
pas — notes, devoirs et pauses suivent. Le banc principal tient les trois
numéros du 5.6 (contrôle de {recurrence-limite}, section 0).

**Puis la virgule du jeton est tombée dans le « avec » (5.6.1, v381).**
Turquet a montré une capture : « 0<06<1 » rouge après « avec », pour
U = 0,6ⁿ, et demandé d'accepter « 0 < 0.6 < 1 ». Le juge l'acceptait déjà —
« 0<0.6<1 », « 0<0,6<1 », « -1<0.6<1 » tapés au clavier dans Chromium sont
justes. La panne était ailleurs : la case « avec » est une case de TEXTE, et
le jeton « , » de la rangée « Insérer » (`pmInsert`) n'écrivait que dans un
champ MathLive — la virgule partait dans la case de limite d'à côté, et
l'élève voyait son « 0,6 » devenu « 06 ». `pmInsert` écrit désormais dans la
case de texte où l'élève est posé (« , » et « − » tels quels, la fraction en
« / »), et lève « input » pour que la case s'élargisse et que le soutien
corrige en direct. « 06 » reste faux : ce n'est pas 0,6.
Le banc navigateur (6 tricies duodecies) clique le VRAI jeton, l'élève posé
dans « avec » après « 0<0 », et exige « 0<0,6<1 » dans la case, les champs
mathématiques intacts, et le juge d'accord (`casesLimite.jetonTexte`).

**Puis le « avec » est devenu un MENU « car », et 4ⁿ a eu sa limite (5.6.1,
v382).** Demande de Turquet, sur une capture de la question 8 (Uₙ = 4ⁿ ×
(5 + 0,95ⁿ)/(5 + 0,8ⁿ)) : « il manque la limite de 4ⁿ » — la famille
`prodq` demandait les limites des deux puissances de la fraction, jamais
celle du facteur qui donne +∞. Elle en demande désormais trois (`l1` = 4ⁿ,
`l2`, `l3`). Puis : « remplacer les *avec* par *car* », et laisser l'élève
CHOISIR la condition parmi « q > 0 ; q > 1 ; q < 1 ; −1 < q < 1 ; q > −1 ».
La case de texte et son juge `lqnAvecOK` disparaissent : chaque puissance
dont la limite est demandée reçoit, sur la rangée suivante, « car [menu] »
(« car lim 4ⁿ = +∞ / car 4 > 1 ») ; les familles qui ne demandent aucune
limite intermédiaire gardent un seul menu, sous la limite. Les options
s'écrivent avec LA base (« −1 < 0,95 < 1 », « 5/7 > 0 »), et une seule est
juste : la condition du théorème — « 0,95 < 1 » et « 0,95 > 0 » sont vrais,
mais ne suffisent pas. Le menu est sur SA rangée, pas au bout de la limite :
à 390 px, posé au bout, il repliait la rangée. Exécuté dans Chromium à 1280
et 390 px : copie juste en bleu, choix faux en rouge avec la bonne condition
écrite à côté, menus vides complétés en vert, aucune erreur JavaScript.
Le contrôle du jeton « , » dans une case de texte (6 tricies duodecies),
posé la veille sur la case « avec », a perdu son témoin avec elle : il vise
désormais la case « Majorée par … » de {suite-vocabulaire} (5.4.1), case de
texte voisine d'un champ de limite, et le profil nomme ce qu'on tape, ce
qu'on attend et le juge qui relit (`casesLimite.jetonTexte`).

**Puis la parenthèse a pris la hauteur de sa fraction (5.6.1, v425).**
Signalé par Turquet sur une capture : dans « Uₙ = 4 × (2/1)ⁿ − 2 », les
parenthèses étaient deux caractères « ( » agrandis à 1,6 em — moins hautes
que la fraction empilée, et l'exposant ⁿ, un `<sup>` posé après un bloc
centré, tombait à mi-hauteur au lieu du coin haut droit. La famille `frac`
passe par `lqnParenFrac()` : les parenthèses étirables de `saParen()` (déjà
celles de {suite-auxiliaire}), qui suivent la hauteur de la fraction, et
l'exposant dans le même conteneur, aligné en haut. La capture montrait un
second défaut : « 2/1 » — la fraction 1/2 RENVERSÉE. Le tirage ne renverse
plus une fraction de numérateur 1. Exécuté dans Chromium : les deux
parenthèses couvrent numérateur et dénominateur, l'exposant au coin.

**Et le 5.1.3 a suivi, le lendemain (v426).** « Fais pareil pour les autres
exercices de suites si c'est nécessaire. » Une sonde Chromium a ouvert les
23 exercices du thème 5, cinq tirages chacun, et relevé chaque fraction
empilée dont le caractère voisin est une parenthèse en texte : un seul
écran, {suite-auxiliaire-2}, à la ligne « = 0,95 ( □Uₙ/□ □/□ ) », des
parenthèses de 24 px autour de fractions de 84. Elles passent par
`saParen()` dans un groupe `.sa2-pgrp`. La sonde ne voit que la PREMIÈRE
question de chaque séance — elle avait manqué le 5.6.1, dont la fraction
sort à la sixième : une recherche dans le code (« ( » en texte à côté d'un
constructeur de fraction) l'a complétée, sans autre cas. {suite-auxiliaire}
et {suite-auxiliaire-limite} avaient déjà les parenthèses étirables ; la
somme de {suite-somme-majoree} n'a ses parenthèses que DANS un dénominateur,
sur une ligne.

## Associer f, f′ et f″ — six courbes en désordre, trois triplets (4.3.5, v388)

Demande de Turquet, octobre 2026 : « dans le sous-thème convexité, créer un
exercice : associer f, f′ et f″ — six courbes en désordre, trois triplets à
reconstituer. C'est le pendant d'{associer-derivee}. » Identifiant
`associer-derivee-seconde`, genre `afd`, cinquième de la partie Convexité.

**L'écran.** Les courbes de trois fonctions f, g, h sur [−3 ; 3], puis six
courbes numérotées C1…C6 : leurs dérivées et leurs dérivées secondes, en
désordre. Pour chaque fonction, deux menus : le numéro de la courbe de sa
dérivée, celui de sa dérivée seconde. Trois questions par séance, tirées par
`distinctes()`. Les cadres sont ceux de {convexite-trois-courbes}
(`cvxCadreSVG`, qui a gagné un septième paramètre facultatif : l'indice de
l'étiquette, g, h ou un numéro — sans lui, rien ne change) : la courbe sort
du cadre là où elle file vers l'infini, comme sur une calculatrice, et la
fenêtre en y se cale sur les extremums et les points d'inflexion
(`afdFenetre`).

**Le tirage.** Des polynômes de quatre genres — cubique à deux extremums,
cubique monotone, quartique à trois extremums, quartique à un seul —, trois
genres DIFFÉRENTS par question : il y a donc toujours une cubique et une
quartique, et une parabole est tantôt une dérivée, tantôt une dérivée
seconde. Le degré seul ne trie rien. f′ se choisit par ses zéros (entiers),
f s'en déduit par intégration. La question ne range que les coefficients
(`fs`) et l'ordre des six courbes (`ordre`, le code 2i pour la dérivée de la
fonction i, 2i + 1 pour sa dérivée seconde) : la réponse se relit dans
l'ordre, jamais rangée à côté.

**L'unicité se lit, elle ne se décrète pas.** Une courbe g peut passer pour
la dérivée de h tant qu'aucun point ne les contredit À L'ŒIL : g à 12 px au
moins d'un côté de l'axe, h visible dans son cadre et montant ou descendant
avec une pente d'écran d'au moins 0,25 (14°), dans l'autre sens
(`afdDesaccord`). `afdSolutions` compte toutes les répartitions que rien ne
contredit, et le tirage n'est retenu que s'il n'en reste qu'une. Les
premiers seuils (8 px, 0,15) donnaient des tirages « uniques » dont un sur
douze ne l'était plus dès qu'on exigeait un désaccord un peu plus franc :
mesuré hors de la page, sur 200 tirages, puis la marge a été prise dans la
page. Coût : 1,6 tirage par question, 18 ms. Un premier essai de contrôle
avec un critère tout autre (15 à 25 % du maximum sur [−2,5 ; 2,5]) trouvait
TOUT ambigu — une quartique qui file à 40 en x = 3 rend invisible, à cette
mesure, tout ce qui se passe au milieu : un seuil relatif au maximum ne
mesure pas ce que l'œil voit dans un cadre qui coupe la courbe.

**Le pourquoi.** Un menu faux dit, relu sur les courbes, le point où le
choix se contredit : « La courbe 4 ne peut pas être celle de f ′ : vers
x = 1,5, elle est au-dessous de l'axe, alors que f y est croissante. » Pour
une dérivée seconde, la comparaison se fait avec la VRAIE courbe de la
dérivée. Si la courbe choisie ne contredit rien à elle seule, la phrase le
dit : c'est le reste qui ne se répartit plus.

**Le contrôle** (`tests/verifier.js`, `associerDeriveeSeconde`) relit chaque
courbe par différences finies, recompte les 720 ordres des six courbes un
par un avec son propre juge, sur une grille deux fois plus fine que celle de
la page (il voit donc au moins ses désaccords), exige une seule répartition
et que ce soit l'attendue, des degrés 3 et 4 mêlés, trois questions
distinctes, puis les gestes sur la question de repli épinglée : copie juste
(six cases), menu faux seul en rouge avec son pourquoi et la bonne courbe à
côté, menu vide en vert jamais rouge, soutien sans verrou et coloré en
direct, copie vide redemandée, neuf étiquettes, clause de secret.

**Autour du théorème de convergence monotone : 5.4.4, 5.4.5, 5.4.6 et 5.5.2
(octobre 2026, v389).** Demande de Turquet : « donne-moi des idées d'exercices
en Terminale pour compléter le TCM », puis « fais les idées 1, 2, 7 et 10 ».
Quatre exercices ajoutés en FIN de leur partie : aucun numéro existant ne
bouge.

- **{tcm-vrai-faux} (5.4.4) — les pièges du théorème.** Huit affirmations par
  séance, quatre vraies et quatre fausses, tirées SANS REMISE parmi seize
  (« croissante et majorée par M, donc lim = M », « bornée, donc convergente »,
  « Uₙ < M et convergente, donc ℓ < M »…). Deux listes : vraie ou fausse, puis
  UNE liste de justifications, la même pour toutes les affirmations — les
  théorèmes, puis sept contre-exemples : (−1)ⁿ, (−1)ⁿ/(n+1), −n, (−1)ⁿ × n,
  n + 2(−1)ⁿ, M − 1/(n+1), (M − 1) − 1/(n+1). Une liste propre à chaque
  affirmation aurait trahi la réponse par sa longueur. Plusieurs
  contre-exemples réfutent parfois la même affirmation (« majorée, donc
  convergente » tombe devant (−1)ⁿ ET devant −n) : tous sont acceptés.
  **Puis les dix premiers termes (v391).** Demande de Turquet : « il faudrait
  donner les 10 premiers termes en plus dans les contre-exemples proposés ».
  Un tableau sous la liste écrit, pour CHACUN des sept contre-exemples (pas
  seulement le bon : la liste ne doit rien trahir), U₀ à U₉ — fractions
  empilées, déjà irréductibles (M(n+1) − 1 et n + 1 sont premiers entre eux),
  avec le M de la question. Les termes sont des nombres (`tvfCeTermes`), pas
  du texte : le banc principal les recompare aux suites qu'il calcule, pour
  M de 2 à 6, et exige que le tableau suive les contre-exemples de la liste.
  Le « ; » colle à son terme : au téléphone, un « ; … » seul ouvrait la ligne.
  **Puis en décimal (v393).** « Je veux des valeurs décimales au centième près
  et non des fractions » : chaque terme s'écrit arrondi au centième, virgule
  française, zéros de queue retirés (1/3 → 0,33 ; 5/2 → 2,5 ; 1 reste 1), et
  l'en-tête le dit. Les termes restent rangés en fractions exactes
  (`tvfCeTermes`) ; seul l'affichage arrondit (`tvfTermeDec`). Le banc relit
  ce que l'élève lit : un décimal à deux chiffres au plus, à 0,005 de la vraie
  valeur, et plus aucune fraction dans le tableau.
- **{suite-croissante-non-majoree} (5.4.5) — le théorème voisin.**
  Uₙ₊₁ = Uₙ + an + b ou Uₙ₊₁ = Uₙ² + Uₙ + b, les deux familles dans chaque
  séance : a) croissante par le signe de la différence, b) récurrence Uₙ ≥ n,
  c) comparaison, donc +∞, d) pas majorée (sinon le TCM la ferait converger),
  donc divergente. La case « Uₖ₊₁ ≥ k + … » accepte tout v de 1 à b : la
  minoration est vraie et suffit.
- **{suite-somme-majoree} (5.4.6) — la limite existe, mais combien vaut-elle ?**
  Sₙ = Σ 1/kᵖ, p = 2 puis p = 3 : S₁ et S₂, la croissance, la récurrence
  Sₙ ≤ 2 − 1/n par 1/(k+1)ᵖ ≤ 1/(k(k+1)) = 1/k − 1/(k+1), le TCM, et la
  question qui fait l'exercice : le théorème donne l'EXISTENCE, pas la
  valeur (ℓ ≤ 2 seulement). La correction raconte π²/6 et Apéry. « Sₙ ≤ … »
  accepte tout majorant ≥ 2 ; « ℓ ≤ … » attend 2, ce que donne le passage à
  la limite.
- **{suite-algo-approx} (5.5.2) — approcher ℓ à 10⁻ᵖ près.** La suite affine
  du 5.5.1 et son vivier ; ℓ par passage à la limite, puis
  `while abs(u - ℓ) >= 10⁻ᵖ` à compléter (comparaison choisie, ≥ ou > ;
  tolérance écrite 0.001, 10**-3, 10**(-3), 1e-3 ou 1/1000), le rang lu dans
  le tableau, et pourquoi la boucle s'arrête (la suite CONVERGE). Le tirage
  part du rang : entre 5 et 40, et aucun écart à moins de 2·10⁻⁶ de 10⁻ᵖ,
  pour que le tableau arrondi au millionième montre le rang du programme.

**Un seul moteur pour les quatre** (`TCM4`, `tcm4Check`) : chaque exercice
déclare ses cases, son juge, sa correction et sa phrase-clé ; vérification,
soutien en direct, case vide jamais rougie, verrou et suite sont écrits une
fois. Les cases et les listes sont celles du 5.4.2 (`sa2In`, `tclSel`,
`corrCase`). Sur un téléphone, les phrases de ces écrans se replient (une
`.sa2-t` est `nowrap`, et à 390 px « Hérédité : on suppose que Sₖ ≤ 2 − »
sortait de la carte : vu sur la capture de la sonde, corrigé avant livraison).

**Le contrôle (`tests/verifier.js`, `autourDuTcm`) ne croit pas la page sur
parole** : il CALCULE 400 termes de chaque contre-exemple et exige que la liste
acceptée pour chaque affirmation fausse soit exactement celle des suites qui
remplissent ses hypothèses sans sa conclusion, et qu'aucune affirmation dite
vraie ne tombe ; il vérifie Uₙ ≥ n et la croissance sur chaque tirage du 5.4.5,
Sₙ ≤ 2 − 1/n sur 300 termes, EXÉCUTE la boucle du 5.5.2 sur 150 tirages, puis
joue la copie de la correction sur les quatre écrans.

**Exécuté avant livraison** : une sonde Playwright a fait chaque exercice
entier à 1280 et 390 px, une question sur deux juste, l'autre avec une case
fausse et le reste vide — juste en bleu, faux en rouge avec la correction à
côté, vides complétées en vert, écran des résultats au bout, aucune erreur
JavaScript, aucune page qui défile en largeur.
**{convexite-parametre} (4.3.7) : TROUVER UN PARAMÈTRE (octobre 2026, v392).**
Demande de Turquet : « dans le sous-thème convexité, créer un exercice sur
Trouver un paramètre — f(x) = x³ + kx² + 1 admet un point d'inflexion
d'abscisse 2 : trouve k. Ou bien : pour quelles valeurs de a la fonction
(x² + a)eˣ est-elle convexe sur ℝ ? (le discriminant de f″ intervient) ». Il
ferme la partie Convexité, après {associer-derivee-seconde} (4.3.5) et
{convexite-tangente} (4.3.6), nés le même jour sur d'autres branches : aucun
numéro existant ne bouge.

**Le tirage** : cinq questions, une par famille, par `distinctes()` —
mx³ + kx² (+ px) + d (k = −3m·x0 ; p vaut 0 une fois sur trois, comme dans
l'exemple de la demande), x⁴ + kx³ (+ px) + d (k = −2·x0, x0 ≠ 0), (x + k)e^(±x)
(k = −x0 − 2 ou 2 − x0, jamais 0), puis (x² + bx + a)eˣ et (x² + bx + a)e^(−x),
b de −4 à 4. Le discriminant du trinôme de f″ vaut b² + 8 − 4a DANS LES DEUX
CAS : le seuil est a ≥ (b² + 8)/4 — entier pour b pair, 9/4 ou 17/4 pour b
impair, accepté en fraction ou en décimal (`tgParseFrac`).

**La démarche est découpée en cases** (`txInp`, comme au 4.3.2) : f′ et f″
coefficient par coefficient, f″(x0) = 0 écrite, k ; puis un menu « en
changeant de signe / sans changer de signe » — s'annuler ne suffit pas, et
la phrase de la fiche le fait dire. Côté discriminant : f′, f″, Δ = [ ] − [ ]a,
le menu « Δ ≤ 0 » (l'inégalité est LARGE : au seuil, f″ ne s'annule qu'en un
point), puis « a [≥] [seuil] ». Les constantes en bout de parenthèse
s'écrivent avec leur signe. Aucune case ne révèle la précédente : la ligne
« e^x > 0, donc f″ a le signe du trinôme » ne recopie pas le trinôme.

**Le texte entre deux cases tient dans UN `<span>`.** La première capture a
montré « f″( x ) » et « x , » écartés : `.tg-line` est un conteneur flex, et
chaque nœud de texte nu, chaque `<i>`, chaque `<sup>` y devient un élément
séparé par l'écart du flex. `cvpFormHTML` pose tout le texte entre deux cases
par `T()`.

**Le contrôle (`tests/verifier.js`, `convexiteParametre`) REFAIT l'analyse**
sur 120 séances : la fonction de l'énoncé reconstruite depuis la question,
dérivée par différences finies ; f′ et f″ ÉCRITES DANS LES CASES attendues
doivent valoir les dérivées numériques en trois points ; k annule f″ en x0
et f″ y change de signe ; le Δ des cases est B² − 4C du trinôme des cases ;
au seuil f″ reste ≥ 0, juste en dessous elle passe sous 0. Puis l'écran, une
copie par famille : la juste vaut le point, la fausse rougit seule, la vide
ne rougit pas et reçoit la correction en vert. Éprouvé par deux sabotages
(k = −2m·x0, Δ = b² + 4 − 4a) : chacun rougit le contrôle.

**Exécuté avant livraison** : une sonde Playwright a fait les cinq questions
à 1280 et à 390 px (une sur deux juste, une sur deux avec des cases fausses
et des vides) — cases justes en bleu, fausses en rouge avec la correction à
côté, vides complétées en vert, l'écran des résultats au bout, aucune erreur
JavaScript, aucun débordement en largeur.

**« ∞ » sans signe vaut +∞, partout — décision de Turquet (octobre 2026), qui
renverse M80.** Le lot de l'audit avait unifié dans le sens du refus : « ∞ »
nu refusé dans toute case de limite, avec un message (`limAvisSigne`). La
règle retenue est l'autre : un « ∞ » nu, « inf » ou « infini », se lit +∞
dans toute case de limite — lectures graphiques (lg, lg2, lg3), 4.6, suites
(svq, lqn), études de fonctions (asg, eav) —, et −∞ garde son signe. Une
seule fonction le sait, `lgLimOK` (`t==='+∞' || t==='∞'`), et toutes les
cases de limite passent par elle (le contrôle qui relit la SOURCE et exige
que chaque appel à lgLimOK lise une case de limite le tient) ; `limNonSignee` et `limAvisSigne` sont retirées, avec leurs
quatorze appels ; l'attendu envoyé au modèle du 3.5 dit « « ∞ » SANS signe
vaut +∞ et s'accepte comme tel ». Le contrôle du lot J est retourné : « ∞ »,
« inf » et « infini » doivent passer pour +∞, être refusés pour −∞, et
`limAvisSigne` ne doit plus exister ; le 6.4.1 pose « inf » comme seconde
copie juste. Le paragraphe M80 ci-dessus reste : il raconte l'état d'avant,
avec ses raisons.
La chasse adversariale qui a suivi (trois angles, dix-neuf réfutations) a
trouvé ce que le lot J avait fait en silence : `lgAttenduIA`, l'attendu
envoyé au modèle des 3.2, 3.3 et 3.4, disait avant M80 « « ∞ » sans signe
vaut +∞ » et M80 avait RETIRÉ cette phrase — c'était son moyen d'exiger le
signe du modèle. Elle est remise, et le contrôle du lot J exige désormais
que `lgAttenduIA` et `lrAttenduIA` la disent tous deux. Les commentaires qui
racontaient encore « ∞ signé exigé » (3.5, lqn) sont à jour.

**Une case vide ne rougit plus aux trois dérivées du 4.1 — décision de
Turquet (octobre 2026), option b du point M75.** « Vérifier » rougissait toute
case vide des 4.1.1, 4.1.3 et 4.1.4. En entraînement, le vide d'une ligne JUSTE
reste le 1 omis (ok, bleu, compté) ; tout autre vide reçoit sa valeur en sol,
vert, compté non juste — la note ne change pas (le b) du 3.6 : `dexpEtats`,
`dexpReveler`, `msgCorrCouleurs`) ; en soutien il reste neutre, ouvert, nommé.
Trois restes corrigés : le 4.1.3 passait le vide lu 1 contre les termes
restants, les substitutions l'appariaient à u′ = 1, et la correction écrite
par POSITION contredisait la case bleue voisine — le juge rend `sol`, le terme
resté libre (`dexpSolTermes`, `dexpSolPaire`). Tenu par `casesVidesDerivees41`
(la copie révélée rejugée juste), le lot J étendu et le contrôle universel du
navigateur, éprouvés par sabotage ; 4.4.1, 4.1.9 et 5.2.2 restent dispensés.

## Les mots de structure se lisent malgré une faute d'orthographe (Terminale v470, octobre 2026)

« Fais pareil pour la Seconde et la Terminale » (Turquet, octobre 2026), après
la Première (v355-356 : « augementation de 17 % » au 2.5.8, puis la
conclusion que la page ne lit pas confiée au modèle — chronique dans
`10-premiere-pourcentages.md`).

Le défaut existait ici, pire : trois juges cherchent des MOTS à la lettre, et
deux d'entre eux REFUSENT seuls, avant tout modèle.

* {recurrence-redaction} (6.7, `rrJuge`) : « initialis », « heredit »,
  « sup+os », « croissan ». Un « Initalisation » ou un « croisante » donnait
  un ✗ et un refus de la page sur une démonstration juste.
* {suite-auxiliaire-redaction} (`sarJuge`) : « geometri » — « géomtrique »
  refusait la partie c).
* {tvi-redaction} (`evalJustif`) : le modèle juge l'essentiel ; la page n'y
  mesure que des critères facultatifs (le théorème cité, l'intervalle), lus
  désormais avec la même tolérance.

`motsRacines` (à côté de `rrReduit`) relit chaque MOT du texte normalisé : un
mot dont le début est à une lettre d'une racine (deux pour les racines de 9
lettres et plus ; une inversion compte pour une — distance OSA) est réécrit
avec elle. Deux racines à égale distance ne réécrivent rien : « dcroissante »
peut être « croissante » ou « décroissante », « géométrique » et
« arithmétique » sont tenues ensemble. Un mot plus loin mais encore proche
(une lettre de plus, deux pour les longues racines) est rangé dans `doutes` :
le critère n'est ni ✓ ni ✗ — « ? », sans classe de verdict (le contrôle des
encres « 9 bis » ne lit que les classes) —, la page s'abstient si ce sont les
SEULS manques, et `motsDoutesIA` dit au modèle quel mot relire et que
l'orthographe n'est pas jugée. Un mot ABSENT reste un refus de la page.
Une copie juste reçoit la remarque d'orthographe (`motsOrthNote`).

La Seconde n'a rien à changer : ses mots de conclusion se CHOISISSENT (listes
déroulantes des pourcentages, justifications à choisir des vecteurs), et ses
exercices Python lisent déjà le texte avec tolérance (`pyTexteProche`, oui/non
de `pfvJugeC`).

Contrôles : banc principal (la copie complète aux quatre mots mal écrits
acceptée avec sa remarque, « Initsation » confié au modèle, le mot absent
refusé, « géomtrique » lu, « arithmétique » refusé) — éprouvé par sabotage
(la relecture retirée : les deux contrôles rougissent) ; banc navigateur (les
mots retouchés dans les vrais champs MathLive de la copie tapée).

## {suite-bac-evolution} (5.7.1, v495) : un exercice de bac sur une suite arithmético-géométrique

Demande de Turquet (novembre 2026), avec le sujet du bac blanc 1 du 2 décembre
2026 (exercice 2 : une réserve naturelle, 800 animaux, 20 % disparaissent
chaque année, 300 sont introduits) : « en terminale créer un exercice sur les
suites sur le modèle de l'exercice 2 ; il faudra changer complètement le thème,
et on pourra changer la formulation des questions quand cela est possible. Pour
la justification de la formule, on attend simplement que l'élève fasse le lien
entre la multiplication et le pourcentage, et entre la somme et la partie de
l'énoncé qui en parle. On utilisera pour chaque question les exercices déjà
créés qui traitent de la même chose. » Une septième partie du thème 5,
« Exercice de bac » (le profil du banc navigateur passe à `parties: 7`).

**Les questions sont celles du sujet, dans son ordre**, et chacune emprunte la
présentation (et le juge) de l'exercice qui la traite déjà :

* A1 — la relation uₙ₊₁ = q·uₙ + r : deux listes de PHRASES DE L'ÉNONCÉ (la
  perte en pourcentage, l'ajout, la phrase de départ en leurre) — « × q » et
  « + r » se relient chacun à la sienne —, et une liste de coefficients
  (1 − p/100, 1 + p/100, p/100, 100 − p) pour le lien multiplication ↔
  pourcentage. Rien d'autre n'est demandé, comme le veut la consigne ;
* A2 — u₁ et u₂, la ligne de calcul du b) du {suite-variation-recurrence},
  puis l'interprétation sur des cartes, comme au {proba-suite} (la bonne
  phrase, la même décalée d'un rang, et « uₙ = ce qu'on ajoute ») ;
* A3 — l'escalier CLIQUÉ sur les deux rails du {suite-variation-recurrence}
  (`escPtJuste`, `escAbscisse`, les classes `svr-*`), mais cinq points (u₁, u₂,
  u₃ : u₃ se lit à la hauteur du dernier) et un repère gradué de 100 à 500 —
  d'où un dessin propre (`sbeSVG`) plutôt que `escSVG`, dont le quadrillage
  est en unités. La légende est en haut à gauche, comme sur le sujet : posées
  au bout des droites, les étiquettes tombaient sur l'autre droite quand ℓ est
  près du bord (vu sur la première capture). Puis la conjecture, ses deux listes ;
* B1 — la récurrence u₀ ≤ uₙ ≤ uₙ₊₁ ≤ ℓ dans la GRILLE du
  {suite-variation-recurrence} (rangs en indice, valeurs dessous, g appliquée
  aux quatre termes, l'élargissement à cinq) ; la justification devient « g est
  croissante sur ℝ (coefficient directeur [q] > 0) » ;
* B2 — le théorème de convergence monotone et le passage à la limite, les
  lignes du {suite-tcm-limite} (famille affine), « majorée par » acceptant
  tout majorant (la règle du M84) ;
* C1–C2 — vₙ = uₙ − ℓ, la chaîne en champs MathLive du {proba-suite} et ses
  juges (`apsLin` : uₙ est relu comme le aₙ de ce juge par `sbeNormU` ;
  `rfValEq` pour vₙ et uₙ en fonction de n) ; l'indice n s'y referme tout seul,
  comme au 6.2.1 (l'écouteur commun nomme désormais les deux écrans) ;
* C3 — le programme Python à trous du {suite-algo-seuil} et SES juges
  (`sagJusteCond`, `sagJusteU`, `sagJusteN` : toute écriture équivalente, le
  test large ou strict), dans l'ordre du sujet (u puis n) ; la valeur
  renvoyée avec les deux termes qui encadrent le seuil, lus dans le tableau qui
  défile du {proba-suite} (à partir du rang 3 : u₁ et u₂ sont des réponses) —
  une valeur à l'unité suffit si elle dit le bon côté du seuil ; puis
  l'interprétation sur des cartes.

**Huit situations, aucune animale** (`SBE_CTX`) : une médiathèque, un club
d'escalade, des vélos en libre-service, les déchets plastiques d'un lac, un jeu
en ligne (semaines), une chaîne vidéo et une application de covoiturage (mois),
un parc urbain. **Les formulations varient** (`q.v`, tiré à la génération) :
trois pour A1, deux pour A2, A3 b), B1, B2, C1, C2 et C3.

**Les deux sens sortent dans chaque séance** (la leçon du 5.2.5) : u₀ < ℓ, la
suite croît comme dans le sujet ; u₀ > ℓ, elle décroît (ℓ ≤ uₙ₊₁ ≤ uₙ ≤ u₀,
« décroissante et minorée », le seuil par en dessous). Deux exercices par
séance (`dmNbQuestions(2)`), sur deux situations.

**Le tirage** (mesuré hors ligne sur 2 000 tirages, aucun échec) : ℓ multiple
de 100, p parmi 10, 15, 20, 25, 30, 40 % — r = ℓp/100 entier ; u₀ multiple de
100 à au moins 300 de ℓ ; u₁ et u₂ entiers (ils s'interprètent) ; 5 à 9
graduations ; les deux rails écartés d'au moins 34 unités du dessin aux trois
abscisses cliquées (la cible fait 22) ; le seuil à ℓ ∓ d, d « rond », atteint
entre les rangs 5 et 25, à au moins 1 des deux termes qui l'encadrent.

**Essayé dans Chromium** à 1280 et 390 px : la copie faite des corrections de la
page est parfaite (73 cases sur 73) ; une copie vide reçoit toutes ses
corrections en vert ; les cinq points posés par de VRAIS clics sur le dessin
tombent sur le bon rail ; en soutien, une case juste bleuit et se fige, un
point faux rougit, « Effacer le tracé » remet à zéro. Sur un téléphone, la page
ne défile pas en largeur : la grille de la récurrence et les deux champs larges
défilent dans leur cadre (comme au 5.2.5 et au 6.2.1), les longues phrases des
lignes se replient (`#scr-sbe .sa2-ladder .sa2-t`, sous 600 px). Banc des notes
et banc de la pause verts sur l'exercice.

### Le 5.7.1 retouché : escalier aimanté, hérédité pas à pas, partie C comme le 5.1.2 (v500, puis v501 après la fusion de main)

Demandes de Turquet (novembre 2026), après la mise en ligne :

* **« Que les points soient parfaits quand l'élève clique à côté ; les traits
  soit horizontaux soit verticaux. »** L'escalier est AIMANTÉ (`sbePrecedent`,
  `sbeCible`) : depuis le dernier point posé (u₀ sur l'axe au départ), un clic
  sur y = g(x) pose le point à la verticale, un clic sur y = x à l'horizontale ;
  le rail cliqué décide, la position est exacte. Un clic à plus de
  `SBE_AIMANT` (60 unités du dessin) du point visé ne pose rien et le dit.
  Essayé dans Chromium avec des clics décalés de +30 et −25 unités : les cinq
  points tombent exactement.
* **« La démonstration étape par étape, d'abord le fois puis la somme, sans
  utiliser la fonction g. »** L'hérédité annonce chaque étape sur sa ligne puis
  l'écrit : « On multiplie les quatre membres par [q] > 0 : l'ordre est
  [conservé] » (les deux bouts calculés, les termes du milieu choisis), « On
  ajoute [r] à chaque membre », « c'est-à-dire » (uₙ₊₁, uₙ₊₂), puis « et comme
  u₀ ≤ u₁ » l'élargissement. Les annonces ont leur propre ligne de la grille :
  posées au bout des lignes, elles étaient coupées par le cadre (vu sur la
  capture).
* **Partie C, question 1, « comme dans le 5.1.2 »** : le but « vₙ₊₁ = [ ] × vₙ »,
  une étape par ligne avec sa consigne à droite (en fonction de uₙ₊₁, par la
  relation de récurrence, réduire, factoriser par q sur la fraction [ ]/q,
  simplifier, q vₙ), puis v₀ en deux temps (en fonction de u₀, puis sa valeur).
  Les classes `sa-lrow`, `sa-lstat`, `sa-lnote`, `sa-vfrac` du 5.1.2 ; les
  **grandes parenthèses** sont ses parenthèses étirables (`saParen`), un trait
  plus épais (`sbeParen`, `.sbe-pgrp .sbe-paren`). « uₙ₊₁ − ℓ » et « u₀ − ℓ » se
  jugent avec le terme écrit (`sbeLinTerme`) : uₙ à la place de uₙ₊₁ est faux.
* **L'écriture fractionnaire acceptée là où une division peut s'écrire** : les
  cases du passage à la limite (ℓ = 300/0,2), la raison, v₀, et les cases de la
  factorisation sont des champs MathLive lus par `SA._t.checkConst` — le juge
  du 5.1.2 : « \frac{480}{0,3} » vaut 1 600, « \frac{70}{100} » vaut 0,7.

Essayé dans Chromium : copie juste 86 cases sur 86 ; copie vide toute corrigée
en vert ; « uₙ − 900 » refusé là où uₙ₊₁ − 900 est attendu.

### Puis l'escalier est allé jusqu'à u₄, chaque terme reporté sur l'axe (v502)

(Publié sous le numéro 502 que la 7.1.13 venait de prendre, fusionnée quelques minutes plus tôt ; la v503 rend à chacun son numéro.)

Demande de Turquet (novembre 2026) : « quand on a placé u₂ sur la droite, mettre
en bas verticalement sur l'axe des abscisses, en reliant avec des pointillés,
u₁ ; ainsi de suite jusqu'à avoir u₃ en bas, et donc u₄ sur la droite en haut ».
L'escalier compte SEPT points (`SBE_NPTS`) : (u₀ ; u₁), (u₁ ; u₁), (u₁ ; u₂),
(u₂ ; u₂), (u₂ ; u₃), (u₃ ; u₃), (u₃ ; u₄). Chaque point que l'élève pose sur
y = x se reporte AUSSITÔT sur l'axe des abscisses, en pointillés violets, avec
son nom u₁, u₂, u₃ (`.sbe-proj`) ; le septième, sur y = g(x), porte u₄. À la
vérification, les reports justes sont doublés en vert, et les noms que l'élève
n'a pas atteints s'écrivent en vert. Le tirage exige désormais quatre écarts
entre les rails (u₄ − u₃ compris) d'au moins 34 unités du dessin : mesuré sur
2 000 tirages, aucun échec. Essayé dans Chromium : sept clics décalés de 20
unités posent les sept points exacts ; copie juste 88 cases sur 88.

## {etude-fonction-bac} (4.5.1, v517 — v515 et v516 venaient d'être pris par le 7.1.15 et le 6.3.2, fusionnés avant) : un exercice de bac sur l'étude de (ax + b)e^(2x)

Demande de Turquet (novembre 2026), avec le sujet du bac blanc 1 du 2 décembre
2026 (exercice 1 : f(x) = (x − 1)e^(−x) + 2, lecture graphique puis étude
analytique) : « en terminale, pour les fonctions, faire un exercice comme
l'exercice 1 du pdf ; la fonction sera de la forme (ax + b)e^(2x) avec a
positif ; le dessin sera moins écrasé en hauteur que sur le pdf pour bien voir
les variations ; pour chaque question on fera comme les exercices du site qui
traitent du même type de question, en prenant la méthode avec des cases à
remplir plutôt qu'une version rédigée ». Une cinquième partie du thème 4,
« Exercice de bac » — le pendant du 5.7.

**Les questions sont celles du sujet, dans son ordre**, chacune prise à
l'exercice qui la traite déjà :

* A1 — les variations lues (deux listes, deux bornes) et l'abscisse de la
  tangente horizontale ; A2 — le signe de f′ en deux points entiers, par le
  sens de variation « autour » du point ;
* A3 — les limites et l'asymptote, les lignes du b) du {etude-convexite}
  (asgLim, asgSelTyp) ; A4 — l'abscisse du point d'inflexion CONJECTURÉE,
  juste à un quart près (`approx`), et la courbure de part et d'autre ;
* B1 — f′ par la chaîne du {derivee-exp} (asgDerBlocHTML, asgDerVerdicts) avec
  k = 2 : le juge savait déjà dériver e^(kx + c) depuis le 2.2.4, il lui
  manquait d'ÉCRIRE v′ = 2e^(2x) dans la correction (`T.dexp`, une option de
  plus ; sans elle il écrivait « e^(2x) ») ; le signe (e^(2x) > 0, la racine
  en deux cases), le tableau de variations du {etude-algo-convexite} (lg2Geo :
  les limites et le minimum au dixième suivent les flèches choisies), puis le
  minimum EXACT comme au d) du {etude-convexite} ;
* B2 — la tangente en A (abscisse 0), les étapes du f) du {etude-convexite},
  « e^(2 × [ ]) » dans les substitutions ;
* B3 — f″ par la même chaîne appliquée à f′, le tableau du h), le point
  d'inflexion du i) ;
* B4 — f(x) = k admet une unique solution α sur [x₀ ; +∞[ (les mots du {tvi}),
  puis l'encadrement d'amplitude 0,01 en deux temps, au pas de 0,1 puis de
  0,01, lus dans deux tableaux de valeurs de la calculatrice EN LIGNE (onze
  colonnes, défilant dans leur cadre sur un téléphone) ;
* B5 — f solution de y′ = 2y + a e^(2x), la grille du
  {equadiff-verifier-solution} (famille b, ses juges `edvEgal` et sa
  correction `edvCorr`) — la dérivée, déjà démontrée au B1, n'est pas
  redemandée.

**Le tirage** : a ∈ {2, 4, 6} — PAIR, pour que le minimum −(a/2)e^(2x₀) ait un
coefficient entier —, x₀ ∈ {−1/2, 1/2, 1, 3/2} (`EFB_AB`, neuf couples). x₀ = 0
est exclu : A et B seraient le même point et la tangente en A horizontale.
Tout se lit sur la forme : x₀ = −1/2 − b/a, x₁ = x₀ − 1/2, f(x₁) = −a·e^(2x₁),
f(0) = b, f′(0) = a + 2b. k entier, α à plus de 0,0015 d'un centième et les
deux bornes du tableau au centième à plus de 0,002 de k.

**Le dessin n'est pas orthonormé** (`efbGraphSVG`, 400 × 350) : l'échelle
verticale se cale sur le creux (de 1,35 fois le minimum à 1,5 fois sa valeur
absolue, pas « rond » de 0,1 à 10), l'horizontale sur quatre unités et demie
quadrillées au demi — x₀ et x₁ s'y lisent. Vu sur la première capture : sous
l'axe, les graduations « −1,5 », « −1 » étaient barrées par la courbe, qui
longe l'axe par en dessous à gauche de son zéro ; elles montent au-dessus de
l'axe à gauche du zéro, celle du zéro s'écarte à gauche, et pour b = 0 les
graduations négatives de l'axe des ordonnées passent à sa droite. Un liseré
blanc (`paint-order`) a d'abord été essayé : il ne se voyait pas.

**Essayé dans Chromium** sur quatre visages ((2, −2), (4, 0), (2, −4), (6, −6)) :
la copie faite des corrections de la page est parfaite (107 cases sur 107) ;
une copie où une seule case est remplie reçoit ses 106 corrections en vert,
aucune case rouge ; la page ne déborde pas. Le banc navigateur le rejoue
(« 6 quinquagies »).

### Puis l'encadrement de α à la calculatrice, et plus précis accepté (v518)

Demande de Turquet (novembre 2026), après la mise en ligne : « demande à
l'élève de le faire à la calculatrice et accepte tout encadrement plus précis
aussi ». Les deux tableaux de valeurs (au pas de 0,1 puis de 0,01) sont
retirés, et avec eux l'étape au pas de 0,1 : il reste UN encadrement,
« [ ] < α < [ ] », comme dans le sujet, et une ligne d'aide qui dit comment
s'y prendre à la calculatrice. Le juge (`enc`) ne compare plus à une réponse :
une borne est juste si elle est du bon côté de α, à 0,01 au plus de lui, et si
l'amplitude avec l'autre borne écrite ne dépasse pas 0,01 — 1,61 < α < 1,62
comme 1,614 < α < 1,615 ; 1,60 < α < 1,62 (trop large) et 1,62 < α < 1,63 (à
côté) sont faux. La correction écrit l'encadrement au centième. Le banc
navigateur le tient (« 6 quinquagies »).

### Puis la question du TVI juste après les variations (v519)

Demande de Turquet (novembre 2026) : « mettre la question 4 juste après
l'étude de variation de f ». L'unique solution α de f(x) = k et son encadrement
à la calculatrice deviennent la question 2 de la partie B, juste après le
tableau de variations et le minimum dont ils se servent ; la tangente devient
la 3, f″ et la convexité la 4, l'équation différentielle reste la 5. Les cases
et leurs juges n'ont pas changé, seul leur ordre (à l'écran, dans la liste des
cases et dans le contexte envoyé au modèle).

### Puis, une fois sur deux, la partie A sur la courbe de f′ (v533)

Demande de Turquet (novembre 2026), avec la partie A d'un autre sujet (la
courbe de f′ pour f(x) = (x − 1)e^(2x) − 1) : « faire en sorte qu'une fois
sur 2, pour la partie A, on donne le graphique de f′(x) et qu'on ait les mêmes
questions ; ne pas regarder la partie B ; on n'a pas le droit d'avoir le même
exemple que celui de l'image ». Le tirage range `q.gd` (0 ou 1, à pile ou face)
— pas `q.g`, que `cleQuestion()` écarte (`CLE_HORS`). La partie B ne change
pas, et la courbe dessinée est le f′ de SA fonction, (2ax + a + 2b)e^(2x) :
a ∈ {2, 4, 6}, jamais le (2x − 1)e^(2x) de l'image. La suggestion d'un
« … e^(−…) » n'a pas été prise : elle aurait demandé de refaire toute la
partie B (limites, sens de variation, TVI, équation différentielle), que la
demande disait de laisser.

Les trois questions du sujet, en cases (`efb-d1` à `efb-d17`, dans
`efbCases` à la place des `efb-a*`) : 1. le signe de f′ (courbe sous ou
au-dessus de l'axe) sur ]−∞ ; x₀] et [x₀ ; +∞[, les variations de f qui en
découlent, « minimum » en x = x₀ ; 2. f′(x₀) = 0 lu au point P, puis la
tangente à C_f « horizontale » choisie parmi trois ; 3. f′ décroissante puis
croissante, donc f concave puis convexe, l'abscisse du creux de f′ (le point
d'inflexion, x₀ − 1/2) à un quart près, comme l'ancien A4. Les limites ne se
lisent pas sur la courbe de f′ : cette partie A n'en a pas.

Le dessin est celui de f, généralisé (`efbCourbe`) : les deux courbes sont de
la forme (px + r)e^(2x), un creux puis une montée. Deux défauts vus sur la
première capture, corrigés pour la courbe de f′ seulement : son creux tombe
souvent tout près de l'axe des ordonnées, qui barrait ses graduations
(« −2 », « −5 ») — elles passent dans la marge gauche, hors du quadrillage ;
l'étiquette de P, en haut à gauche, touchait la graduation du demi d'avant —
elle passe en bas à droite, où la courbe ne va pas. La hauteur se cale sur le
creux seul (aucun point à montrer en 0).

Banc navigateur (« 6 quinquagies ») : la copie remplie depuis l'attendu est
toute juste sur deux visages de la courbe de f′ (le creux sur l'axe des
ordonnées, a = 2, b = −2 ; puis b = 0), l'étiquette dit C_f′, les cases de
l'autre partie A n'existent pas, et `genEFBCase()` tire la courbe de f′ entre
60 et 140 fois sur 200.

**« + » au pavé des cases qui écrivent un nombre avec son signe (novembre 2026, v532).**
Suite du « je n'ai pas le signe + » du 6.3 de la Première (`docs/journal/22-premiere-etude-fonction.md`) :
le pavé ancré n'offre que « − » d'office. Six cases de la Terminale demandaient
pourtant leur nombre « avec son signe » sans nommer « + » dans
`data-pave-plus` : la constante de la tangente (`ecv-f14`, `efb-f14`), celle
de la dérivée factorisée du 4.3.4 (`eav-bd5`), celles de la convexité
(`cvp-a3`, `cvp-a1`, `cvp-a2` derrière l'indication), et le nombre qui change
de membre dans le 2e système de l'appartenance (`erp-…-fkb`) — alors que ses
jumelles `edp` (`IS`) et `ebc` l'avaient. `txInp(id,'','+')`. Contrôle
universel : banc navigateur, section 9, « une case qui écrit un nombre avec
son signe offre la touche « + » au pavé des tablettes ». Éprouvé par sabotage :
le « + » retiré de `ecv-f14`, le contrôle relève cette case et elle seule. Le
même sabotage sur `erp-…-fkb` ne se voit PAS : la case n'a ni nom propre ni
indication « avec son signe », et sa correction ne s'écrit pas « +… » dans la
case — un bord que le contrôle ne tient pas.

**Le 4.1.7 tire ses quatre questions par `distinctes()`** (Terminale v637,
décembre 2026). `afqBuildQuestions()` empilait quatre `afqGen()` sans rien
comparer : le contrôle universel « aucune séance ne pose deux fois la même
question » l'a pris en défaut sur une PR qui ne touchait pas cet exercice
(même courbe de f′, mêmes propositions, deux fois dans une séance sur 3800
tirées). Le vivier est petit (une ou deux racines entières entre −2 et 2) :
c'est le tirage, pas la chance, qui doit l'écarter.

## Le thème 10, « Devoir de vacances » (10.1 à 10.7, v659 — la v658 venait d’être prise par le Grand oral, fusionné avant) : un exercice par exercice du document

Demande de Turquet (décembre 2026), avec le document « Devoir de vacances
2026-2027 » : « fais-moi un exercice dans le site par exercice de ce document,
avec des étapes qui se décomposent avec des cases, en prenant les modèles des
exercices de Terminale qui traitent des mêmes questions avec des étapes ».
Un thème 10 à plat, sept exercices dans l'ordre du document (ses exercices 1 à
6, puis le 10) : {vacances-suite}, {vacances-exp-croissante},
{vacances-exp-suite}, {vacances-urne}, {vacances-vaccin}, {vacances-ln-produit},
{vacances-ln-quotient}.

**Les valeurs du document, pas un tirage** : c'est le devoir des élèves. Une
séance = un exercice (une seule question : la règle de `distinctes()` n'a rien
à mesurer). La question ne range que son kind ; `dvcConstruire()` refait
l'écran et ses cases (`dvc-0`, `dvc-1`… dans l'ordre de construction, toujours
le même : la pause les retrouve).

**Un moteur, sept identités** : kinds `dv1` … `dv7`, un seul écran `scr-dvc`,
un rappel et des questions d'aide par kind. Les questions se décomposent comme
l'exercice qui les traite déjà : termes calculés en ligne, récurrence annoncée
étape par étape (le {suite-bac-evolution}), suite auxiliaire une ligne par
étape avec sa consigne à droite, dérivée par u, u′, v, v′, TVI en quatre
conditions, tableaux de signes et de variations à listes, arbre pondéré à
cases, loi binomiale et seuil par ln, résolutions en grille aux « = »
alignés (`dvcRes`).

**Les juges** (`dvcVerdicts`) : une case de nombre est un champ MathLive lu par
`lndLire`/`lndEval` ; « calcul = résultat ≈ arrondi » est juste si chaque
maillon vaut la réponse (à 10⁻⁹, ou à la tolérance de la case pour un
arrondi). Une case d'expression se calcule en quatre valeurs de ses lettres
(`DVC_ENV` : x, n, k, q, a, b ; le X majuscule de l'exercice 6 est relu x).
Un 1 devant une lettre peut rester vide (`vide1`, à la vérification
seulement) ; deux solutions « x = … ou x = … » forment un ensemble (`set`) ; une
fraction à deux cases se juge par son quotient (`grp`).

**Un écart au document, assumé** : l'exercice 3 demande « 0 ⩽ uₙ ⩽ uₙ₊₁ ⩽ 1 »,
or u₁ = e^(−1/2) ≈ 0,61 < u₀ = 1 — la suite décroît. L'exercice démontre
0 ⩽ uₙ₊₁ ⩽ uₙ ⩽ 1 (une aide le signale), et la question c) en tire la
décroissance. Les questions 2) de l'exercice 3 citaient des questions absentes
du document (parité, limites) : elles sont posées en étapes avant le tableau.

Essayé dans Chromium : sur chacun des sept, la copie faite des corrections de
la page est parfaite (46, 45, 44, 45, 36, 51, 28 cases) ; une copie fausse est
corrigée en vert, aucune erreur de page.

### Puis les limites sont devenues des conjectures, et le devoir est monté en tête des devoirs à la maison (v662 — la v661 venait d’être prise par la fin du décor de Noël)

Demande de Turquet (décembre 2026) : « pour les limites de fonction, ce ne sont
que des conjectures, donc supprimer les justifications de limites ; changer
l'énoncé si on demande de justifier une limite en demandant une conjecture ».
Aux 10.2, 10.3, 10.6 et 10.7, chaque limite de fonction se lit « il semble
que lim f(x) = … » sur une liste, sans étape (ni « en divisant par eˣ », ni
produit, ni croissances comparées). Le 10.6 demandait « Calculer les limites » :
il demande de les conjecturer, sur la courbe de f tracée dans la question ; le
10.7 « Déterminer » : de même, sur son graphique ; le 10.3 gagne la courbe de f
dans son énoncé. Les asymptotes « semblent » ; le TVI du 10.2 reprend les
limites conjecturées. Les limites de SUITES (10.1, 10.3) restent démontrées.

« Mettre le devoir à la maison des vacances aussi dans les devoirs à la maison,
au-dessus de la liste » : la page des devoirs à la maison (et elle seule, pas
les fiches) commence par une carte « Devoir de vacances 2026-2027 »
(`dmVacancesHTML`), écrite par la page et non par la base : les sept exercices
du thème 10, chacun ouvert comme depuis le menu (`openTest`, hors devoir), avec
la meilleure note de l'élève sur l'exercice. Rien n'entre au carnet du
professeur : pour cela, il faudrait un vrai devoir créé dans l'espace professeur.

Puis (même jour) « pour les dérivées de fonction, prendre modèle sur le 4.1.1 et le
4.1.4 » : les cinq dérivées du devoir (10.2 : f′ et f″, 10.3, 10.6, 10.7) sont posées
comme au {derivee-exp} (produit) et au {derivee-exp-quotient} (quotient) —
`dvcDerivee` : « On pose » u, v, u′, v′ (un produit dans l'ordre qu'on veut), la
formule, la ligne « (□)×(□) ± (□)×(□) » (sur v², une case, pour un quotient),
juste si elle VAUT f′, sinon chaque paire contre ses deux facteurs ; puis les
lignes de réduction de l'exercice. Essayé dans Chromium : copie juste, u et v
échangés, un facteur faux (seul rougit).

Et « pour la formule de 1re sur les sommes de puissances, proposer un numérateur
et un dénominateur dans la réponse » : au 10.1, 4) a., 1 + q + … + qⁿ s'écrit
dans une fraction à deux cases, jugée par son quotient (`fq`) —
(qⁿ⁺¹ − 1)/(q − 1) vaut (1 − qⁿ⁺¹)/(1 − q) ; une case fausse rougit seule.

Et « présenter les récurrences de la forme … ⩽ u ⩽ u ⩽ … comme dans le 5.2.5 » :
la seule du devoir (10.3, 0 ⩽ uₙ₊₁ ⩽ uₙ ⩽ 1) prend la grille du
{suite-variation-recurrence} — initialisation et hérédité aux rangs écrits en
indice (`B.i`, une case de texte jugée sur ses écritures admises), valeurs sous
les termes, puis la démonstration : les deux termes choisis, f appliquée aux
quatre, « car f est croissante sur [0 ; 1] », la chaîne à cinq termes
0 ⩽ uₙ₊₂ ⩽ uₙ₊₁ ⩽ e^(−1/2) ⩽ 1. La récurrence uₙ ⩽ n + 3 du 10.1 n'a pas cette
forme : elle garde ses étapes.

### Puis le devoir de vacances s'est créé en un clic dans l'espace professeur (v663)

« Crée le devoir de vacances dans l'espace professeur pour le carnet » : les
devoirs vivent dans la base (`parametres.valeurs.devoirs`), qu'aucune session ni
aucun banc ne touche. L'onglet des devoirs à la maison du professeur offre donc
un bouton « 🏖️ Créer le devoir de vacances » (`creerDevoirVacances`) : un devoir
ordinaire, par le chemin de « ＋ Nouveau devoir » (`persistDevoirs`, donc
`enProfesseur`), titré « Devoir de vacances 2026-2027 », garni des sept exercices
du thème 10 en soutien et en entraînement. Le bouton disparaît dès qu'un devoir
non archivé contient {vacances-suite} (`dmVacancesDevoir`) ; la carte de la page
de l'élève aussi : le vrai devoir prend sa place, ses notes vont au carnet.

### Puis de nouvelles données à chaque séance, la même difficulté (v663)

« Changer les exercices du devoir maison avec de nouvelles données, mais avec
exactement la même difficulté si c'est possible. » Chaque exercice garde ses
questions, ses étapes et ses cases, et tire ses nombres (`dvcTirer`, rangés
dans `q.p` ; l'écran se reconstruit par `dvcA(kind, p)`) dans une famille qui
garde les propriétés du document — les valeurs du document sont exclues :

* 10.1 : uₙ₊₁ = q uₙ + (1/K) n + 1 avec q = (K − 1)/K, K de 2 à 5, u₀ de 1 à K − 1 ;
  la récurrence uₙ ⩽ n + K, uₙ₊₁ − uₙ = (1/K)(n + K − uₙ), vₙ = uₙ − n de raison q,
  Σ qᵏ = K(1 − qⁿ⁺¹), Sₙ = u₀K(1 − qⁿ⁺¹) + n(n + 1)/2 ;
* 10.2 : f(x) = a eˣ/(eˣ + 1), a de 3 à 6 : asymptotes y = 0 et y = a, f(x) = a − 0,1
  par le TVI, f(x) = a/2 en 0, tangente de coefficient a/4, f″ = a eˣ(1 − eˣ)/(eˣ + 1)³ ;
* 10.3 : f(x) = x e^(−x²/(2m²)), m de 2 à 4, u₀ = m : le maximum en m, l'encadrement
  0 ⩽ uₙ₊₁ ⩽ uₙ ⩽ m, la limite 0. Le seul écart de difficulté assumé : la dérivée
  porte un coefficient 1/m² (−x/m² · e^(…)) que le document n'avait pas ;
* 10.4 : w boules blanches (2, 4 ou 5), 10 − w noires dans la partie A, 4 à 6 parties ;
  partie B : E = (−k² + 10wk − 9w²)/(k + w)², Δ = 64w², racines w et 9w ;
* 10.5 : des pourcentages ronds (30 à 60 % de vaccinés…), P_G(V) arrondie à 10⁻³
  quand elle ne tombe pas juste ; p = P(G) arrondie au centième, n = 100 ou 200, k = np ;
* 10.6 : (a + ln x)(b − ln x) avec a < b entiers, l'équation f(x) = ab (solutions 1 et
  e^(b − a)), le maximum ((a + b)/2)² en e^((b − a)/2) ;
* 10.7 : B(1 ; c), C(0 ; c), c = 1, 3 ou 4 : a = b = c.

Essayé : pour CHAQUE jeu de données de chaque famille (et pour 40 tirages du
10.5), la copie écrite avec les corrections de la page est parfaite, sans
« NaN » ni « undefined » à l'écran. Une séance d'avant ce tirage (sa question ne
range que son kind) reprend sur les données du document (`DVC_DOC`).

### Puis le 10.2 a gagné les tableaux du 4.4.2 et le produit en croix écrit (v677 — les v674 à v676 étaient prises par les PR ouvertes avant)

Trois demandes de Turquet (décembre 2026), sur le 10.2 :

* « Pour le 4 a, faire un tableau de signe et de variation comme dans
  l'exercice 4.4.2 question c. » `dvcVarTab(B, o)` dessine LA MÊME table que
  `efTableHTML` (`lv-vartbl2`, largeurs `EF_WN`/`EF_WS`/`EF_H`) : une ligne de
  signe par facteur de f′(x) — a eˣ, (eˣ + 1)² —, puis f′(x), puis la ligne
  des variations, où la flèche se choisit dans une liste au milieu de son
  intervalle et se DESSINE (`dvcFlechesTout`, la géométrie d'`efArrowChange`).
  Ses cases sont celles du devoir (`B.s`), jugées, corrigées et reprises par
  lui : les ids `ef-*` restent à l'écran du 4.4.2, et `efArrowChange` n'est pas
  touché. La flèche suit sa liste au rendu, à la reprise (`dvcAjusterTout`), au
  changement et après la correction. `B.s` prend un quatrième argument
  (classes, attributs, texte de l'option vide).
* « Dans la 5 a, écrire le produit en croix … × … = … × … sans cases, “avec le
  produit en croix” ; puis … = … en cases, “en développant” ; puis … eˣ = … en
  cases ; puis continuer ; les = alignés. » La grille `dvcRes` garde les « = »
  en colonne ; le produit en croix s'écrit sur la fraction réduite a/2 = n/d
  (a eˣ × d = n × (eˣ + 1)), les deux membres développés sont des cases
  d'expression (toute écriture équivalente), puis le coefficient de eˣ et le
  second membre (n eˣ = n), eˣ = 1, x = 0.
* « Pour le 6 b, un tableau de signe complet pour f″, tous ses facteurs un
  par ligne, présenté comme celui de f′. » `dvcVarTab` avec `conv` : la
  dernière ligne dit la convexité (convexe / concave, une liste par
  intervalle) au lieu des flèches ; la racine 0 est une case de la ligne des x,
  comme au 4.4.2 ; lignes a eˣ, 1 − eˣ (0 en 0), (eˣ + 1)³, f″(x) (0 en 0).

Exécuté dans Chromium : les trois questions, une copie fausse (le signe rougit,
la correction verte, la flèche juste bleue et dessinée) ; bancs de la pause et
des notes verts sur le 10.2. Le banc du signe restreint au 10.2 dit « hors
champ » sur `main` comme sur la branche — la porte ne s'y applique pas.

### Puis le 10.3 a gagné le tableau du 4.4.2, sans parité, sans limites, sans valeurs (v682)

Demande de Turquet (décembre 2026) : « dans le 10.3, 1) b), faire un tableau de
signe et de variation comme dans l'exercice 4.4.2 ; on mettra les facteurs de
f′(x) dans ce tableau ; supprimer le passage avec la fonction impaire et ne pas
conjecturer les limites, donc ne pas les placer dans le tableau, comme la valeur
des extremums. »

* 1) a. dérive sur ℝ (et non plus sur [0 ; +∞[) : sans la parité, c'est le seul
  moyen d'avoir les variations partout ;
* 1) b. : e^(…) > 0, puis 1 − x²/m² = 0 ⟺ x² = m² ⟺ x = −m ou x = m (`dvcRes`,
  les deux solutions dans l'ordre qu'on veut), puis `dvcVarTab` comme au 10.2 :
  −m et m en cases, une ligne de signe par facteur, celle de f′(x), les flèches ;
* l'ancienne question 2) (parité, limites, f(m) et f(−m), tableau complet) est
  retirée ; la 3) sur la suite devient la 2). Rappel, question d'aide et
  description ne parlent plus de parité ni de croissances comparées.

LE BROUILLON D'AVANT : les cases sont numérotées dans l'ordre (dvc-0, dvc-1…).
Retirer 21 cases et en mettre 18 aurait décalé toutes celles de la suite : une
séance mise en pause avant la v682 aurait repris ses saisies dans les mauvaises
cases. Les cases de la 1) b. partent donc de 100 et `B.k` reprend à k0 + 21. Un
premier essai les faisait partir de 60 : la suite va jusqu'à 69, dix
identifiants étaient en double, et la copie juste rougissait (14 cases).

LES FLÈCHES FAUSSES : avec trois flèches, leurs corrections vertes s'empilaient
au milieu du tableau (le 10.2 n'en avait qu'une, rien ne se voyait). `checkDVC`
cale chacune à côté de sa liste, comme le 4.4.2.

Exécuté dans Chromium : m = 2, 3 et 4, copie juste parfaite (67 cases, 67
identifiants distincts), copie fausse corrigée ; bancs de la pause et des notes
verts sur le 10.3.

### Et le 10.6, « Variations », a suivi

« Faire la même chose pour le 10.6 question variations » (Turquet, même jour). Le
3) c. prend `dvcVarTab` : la valeur où f′ s'annule en case, une ligne pour
b − a − 2 ln x, une pour x, celle de f′(x), les deux flèches ; ni limites, ni
maximum dans le tableau. La valeur exacte du maximum reste calculée dans la phrase
du dessous : le TVI de la 5) a. s'en sert. La question 2) (limites conjecturées
sur la courbe) est une autre question, et le TVI s'appuie sur elle : elle reste.
Même précaution qu'au 10.3 pour les brouillons (cases dvc-100…, `B.k = k0 + 7`).

### Puis son tableau de signes du 1) b. (v696)

« Faire le tableau de signe de la question 1 b comme celui du 3 c du même exercice »
(Turquet, 22 décembre 2026). `dvcVarTab` sans `o.fleches` rend un tableau de signes
seul : e⁻ᵃ et eᵇ en cases sur la ligne de x (la page les écrivait), une ligne pour
a + ln x, une pour b − ln x, celle de f(x). Cases dvc-200…, `B.k = kb + 9` : un
brouillon d'avant retrouve ses autres réponses, le tableau seul est à refaire.

### Puis le 10.7, « Variations »

Même demande, même jour. Le 3) résout d'abord −c ln x = 0, puis `dvcVarTab` : une
ligne pour −c ln x, une pour x², celle de f′(x), les flèches ; ni limites ni
maximum dedans. Les limites conjecturées de la question 2) restent : les
asymptotes du 2) c. en découlent.

### Puis le 10.5 a calculé P(X > k) sans complémentaire (v683)

Demande de Turquet (décembre 2026), sur la question 4) de la partie B :
« remplacer la résolution par P(X>20) = P(X ⩾ …) … », « sans faire de
complémentaire ». La ligne « 1 − P(X ⩽ □) ≈ 1 − □ ≈ □ » devient
P(X > k) = P(X ⩾ □) ≈ □ : la borne k + 1, puis la valeur à 10⁻³ près. L'aide
et le rappel de cours suivent. Les cases du devoir portent des identifiants
numérotés dans l'ordre : `B.k++` saute celui de la case retirée, pour qu'un
exercice mis en pause avant la v683 retrouve ses réponses de la question 5) en
face des bonnes cases.

Puis l'aide a donné la méthode TI (v695, « ajouter la méthode TI dans l'aide de
la question 4 ») : 1 − binomFRép(n ; p ; k), touches 2nde var — une TI ne
calcule pas P(X ⩾ …) directement. La ligne à compléter reste sans complémentaire.

### Puis la ligne de justification du 4 a est partie (v687 — les v678 à v686 étaient prises par les PR ouvertes)

« Supprime cette ligne dans le 10.2 » : « Pour tout réel x : a eˣ [> 0] et
(eˣ + 1)² [> 0], donc f′(x) [> 0]. » Le tableau de signes qui la suit dit la
même chose, facteur par facteur ; la question 4 a garde le tableau et la
conclusion « La fonction f est donc strictement croissante sur ℝ ».

### Puis les inéquations évidentes ont quitté le devant des tableaux (v690)

Turquet : « ne pas résoudre les inéquations évidentes comme e^x > 0 […], l'élève
mettra des + dans le tableau ». Retirés : au 10.2, 4) a., la ligne « a eˣ > 0 et
(eˣ + 1)² > 0, donc f′(x) > 0 » (trois listes) et, 6) b., « a eˣ > 0 et (eˣ + 1)³ > 0 :
f″(x) a le signe de 1 − eˣ » ; au 10.3, 1) b., « e^(…) > 0, donc f′(x) a le signe
de… » (une liste). Restent les résolutions qui servent (1 − eˣ ⩾ 0, 1 − x²/m² = 0).
Au 10.2, `B.k += 3` garde aux cases suivantes leurs numéros : un brouillon mis en
pause avant la v687 se reprend sans décalage (la v687 avait retiré la ligne du 4) a.
sans réserver ces trois numéros) ; au 10.3, les cases partent de 101 pour la
même raison (la v682, en ligne, y avait sa liste en 100).

« Retire aussi ces lignes au 10.6 et 10.7 » (Turquet, même jour, v693) : partent le
« x > 0, donc f′(x) a le signe de… » du 10.6, 3) b., et le « x² > 0 et c > 0, donc
f′(x) a le signe de [liste] » du 10.7, 1) d. — la règle vaut aussi pour une ligne
que la page écrit elle-même. Au 10.7, `B.k++` garde leurs numéros aux cases de la
question 2).

### Puis le calcul d'une image montre la fonction, une case à la place de chaque x (v691)

Demande de Turquet (décembre 2026), sur le 10.2 et les autres exercices du
devoir : « quand on calcule une image, écrire l'expression de la fonction en
laissant une case à remplir pour les x, et on continue comme c'est déjà le
cas ». `B.x(v)` pose cette case ; le calcul et ses cases d'avant suivent :

* 10.2, 5) b. : f(0) = a e^□/(e^□ + 1), f′(0) = a e^□/(e^□ + 1)² ;
* 10.3, 2) a. : u₁ = f(m) = □ e^(−□²/(2m²)) ;
* 10.6, 3) c. : f(x₀) = (a + ln □)(b − ln □), en trois lignes aux « = »
  alignés ; 4) : f(1) et f′(1) = (b − a − 2 ln □)/□ ;
* 10.7, 1) c. : f(1) = (a + b ln □)/□, f′(1) = ((b − a) − b ln □)/□².

Au 10.1 le terme précédent était déjà une case ; les 10.4 et 10.5 ne calculent
aucune image ; f(1) lu sur le graphique (10.7, 1 a) reste une lecture.

Ces cases portent des numéros à part (`dvc-200…`) : un brouillon mis en pause
avant ce changement retrouve chaque saisie dans SA case. L'exposant à case
monte (`dvcExx`, `.dvc-supx`) : à la hauteur ordinaire, « e□ » se lisait comme
un produit. Exécuté dans Chromium sur chaque jeu de données des quatre
exercices : la copie faite des corrections est parfaite, un 7 dans chaque
nouvelle case rougit seul, la correction verte à côté.

« À retenir pour les futures créations d'exercices » (Turquet, le même jour) : la
règle est dans l'index de `CLAUDE.md`, pour tout exercice nouveau.

### Puis le 10.7, question 3), a résolu une inéquation avant son tableau (v697)

Turquet : « dans la question 3 du 10.7 il faut résoudre une inéquation avant le
tableau pour justifier le signe ; à retenir pour la création des prochains
exercices ». L'équation −c ln x = 0 ne donnait que la racine. Elle devient
−c ln x ⩾ 0 ⟺ ln x [⩽] [0] ⟺ x [⩽] [1] : le sens est une liste à chaque ligne
(diviser par −c le retourne), la note dit l'opération sans dire que le sens
change. Les deux nombres gardent leurs cases (dvc-100, dvc-101), les deux listes
prennent dvc-150 et dvc-151 : un brouillon d'avant se reprend sans décalage. Le
rappel de cours gagne la règle du sens. C'est l'autre moitié de la règle des
inéquations évidentes : on ne résout que ce qui change de signe, mais on le résout.

### Puis le 10.7, 1) c., n'a plus écrit le résultat des deux images (v711)

Turquet (23 décembre 2026) : « rajouter des étapes pour le calcul de l'image f(1),
ne pas donner la réponse a ; pour f′(1), ne pas donner la réponse b − a, puis
afficher plus loin b − a = …, donc b = … ». La page écrivait « = a » et
« = b − a » : l'élève n'avait plus qu'à recopier c. Chaque image tient
maintenant en trois lignes aux « = » alignés : la fonction avec ses cases à la
place de x, ln 1 remplacé par sa valeur, puis le résultat en a et b. Ensuite
« Or f(1) = c, donc a = □ » et « Or f′(1) = 0, donc b − a = □, donc b = □ ».
Les sept cases ajoutées sont numérotées à part (`B.neuf`, dvc-300…) : un
brouillon d'avant garde ses réponses. Exécuté dans Chromium pour c = 1, 3 et 4 :
la copie faite des corrections est parfaite, un 7 dans chaque nouvelle case
rougit seul.

### Puis les questions se sont écrites plus grand et en gras (v698)

Turquet : « dans tous les exercices, les questions avec une taille de police plus
grande et en gras ». `dvcConstruire` pose `.dvc-qt` (1,35 rem, graisse 800) sur
toute consigne NUMÉROTÉE des sept exercices ; une consigne sans numéro (les
données des parties A et B du 10.5) n'est pas une question et reste en texte
courant.

### Et les probabilités du 10.4 et du 10.5 se sont rédigées comme au 6.4.3 (v698)

Turquet, le même jour : « pour justifier que c'est une loi binomiale, faire comme
pour le 6.4.3 », un bouton TI « quand on doit utiliser la calculatrice », et « les
résolutions comme le 6.4.3 quand c'est possible ».

- **La loi** : les trois phrases à trous (`dvcLoiBin`), mots écrits par l'élève et
  jugés par `lbiJugeMot` / `lbiJugeCompte` (fautes de frappe tolérées). Le
  radical « victo » et non « victoire » : à quatre caractères près, « vaccinées » passait.
- **« 🧮 Aide TI »** (`ti:'eq'|'le'|'ge'` sur la question, textes `LBI_TI`) : 10.4 A 2) b. ;
  10.5 B 3), 4) et 5).
- **Les calculs** : P(□ ∩ □) = □ × □ = □, P(□) = □ + □ = □, P_□(□) en fraction,
  lettres en cases ; facteurs et lettres dans les deux ordres (`pr`) ; signe et borne
  jugés ensemble (`evt`, palette ≤ = ≥) ; E avec une étape (`lbiJugeCalc`) ; le seuil
  par les deux méthodes. Le 4) du 10.5 reste P(X > k) = P(X ⩾ □), sans complémentaire.
- **Les brouillons en pause** : les cases ajoutées sont numérotées à partir de dvc-300
  (`B.neuf`), les cases gardées conservent leur numéro, celles retirées sont sautées.
- La partie B du 10.4 (loi du gain en fonction de k) et les arbres n'ont pas bougé.

### Un numéro de case servait deux fois au 10.6 (v696, corrigé en v698)

Le tableau du 1) b. (v696) numérotait ses cases à partir de dvc-200, là où `B.x`
(v691) numérote les siennes : dvc-202 à dvc-206 existaient en double, le juge ne
lisait que les premières et l'exercice ne pouvait plus être juste. Aucun banc ne
l'a vu : une copie juste n'est pas écrite pour chaque exercice. Le tableau part de
dvc-400. Les plages du devoir : 100 et 150 (cases déplacées), 200 (`B.x`), 300
(`B.neuf`), 400 (ce tableau).

### Au 10.1, 4) c., chaque somme est au-dessus de la case qui la remplace (v702)

Turquet, sur une capture de tablette : « il faudrait que l'élève comprenne mieux
à quelle expression du dessus correspondent les deux cases, avec des flèches et
des accolades, en alignant le signe + ». La question tient dans une grille
(`.dvc-corr`) : la grande somme seule sur sa ligne, puis □ × Σ qᵏ et Σ k en deux
colonnes, une accolade à la largeur de chaque terme et une flèche vers sa case
(`dvcCorr`), « formule du b. » et « formule du a. » à côté (gardés par Turquet,
qui a vu la maquette avant la mise en ligne). Les « + » et les « = » sont en
colonne. Les trois cases gardent leur numéro et leur juge. Une première case
fausse élargit sa colonne pour loger la correction, l'accolade suit. Sur un
téléphone debout la grille est plus large que l'écran : elle glisse.

## Une copie VIDE verrouillait le 4.4.1, le 4.1.9 et le 5.2.2 (v699, décembre 2026)

Signalé par Turquet sur le 4.4.1 ({etude-fonction}) : en entraînement, « Vérifier »
sur une copie vide peignait TOUTES les cases en rouge, puis la page s'arrêtait
sur « Complète au moins une case avant de vérifier »… alors que chaque case
venait d'être désactivée (`el.disabled = ok || !isSoutien()`, faux en
entraînement). Plus aucune case où écrire, « Vérifier » rejouait le même
refus : l'élève était enfermé. `checkEF`, `checkEQ` (4.1.9) et `checkRC`
(5.2.2) avaient le même ordre — le verdict posé case par case, le refus de la
copie vide APRÈS. Ces trois exercices étaient justement les derniers dispensés
du contrôle « aucune case laissée vide ne rougit à la vérification »
(`casesVides.sans`) : la dispense cachait le défaut.

Correctif : la copie vide est refusée AVANT tout verdict (rien peint, rien
verrouillé), et la dispense est vidée — le contrôle universel les couvre.
Exécuté dans Chromium : avant, 13 cases sur 13 rouges et verrouillées au
4.4.1 (et toutes au 4.1.9 et au 5.2.2) ; après, aucune — sauf les deux
miroirs du dénominateur du 4.1.9, en lecture seule par construction — et une
case remplie mène bien à « Question suivante ».

Puis la règle est devenue universelle (même jour, à la demande de Turquet) :
**une vérification refusée ne verrouille aucune case**. Le contrôle (banc
navigateur, section 9) se greffe sur la copie vide de « une case vide ne
rougit jamais » : il marque les cases déjà verrouillées avant le clic
(miroirs, recopies), puis, si la page a refusé la copie — aucune correction
écrite (`.sol`, `.mf-cor`) ni bouton pour avancer —, exige qu'aucune autre
case ne soit désactivée ou en lecture seule. Son bord opposé : un contrôle
qui n'a vu aucun refus le dit.
Éprouvé par sabotage : l'ancien `checkEF` remis dans la page, la même mesure
trouve 13 cases verrouillées après le refus ; avec le correctif, aucune.

À sa première exécution, le contrôle a relevé 17 exercices de la Terminale
(108 refus mesurés). Douze étaient une fausse alerte du contrôle lui-même :
MathLive pose sur une case un attribut `read-only` VIDE quand la page écrit
`readOnly = false`, et la case reste parfaitement écrivable (vérifié en y
tapant « 7 » après le refus, au 5.2.6, au 10.1, au 5.6.1, au 8.1.1). Une case
MathLive se lit donc à sa propriété `readOnly`, jamais à l'attribut. Les cinq
autres étaient le défaut du 4.4.1, en cases texte : 1.1 (`checkS1`), 4.2.1
(`checkTG`), 4.2.2 (`checkTX`), 4.4.2 (`checkEC`) et 5.1.3 (`checkSA2`)
désactivaient leurs cases puis refusaient la copie. Leur refus rend
maintenant les cases (`disabled = false`), comme le faisaient déjà les 5.7.1,
6.2.1, 8.1.1 et 10.x ; `checkS2`, de la même forme que `checkS1`, aussi. La
Seconde et la Première : aucun refus qui verrouille.

### Le 10.1 (devoir de vacances, exercice 1) : trois présentations devenues règles universelles (décembre 2026)

Turquet, sur le 10.1, a demandé coup sur coup : le 2) c. réécrit en trois lignes
(uₙ ⩽ n + K, donc n + K − uₙ ⩾ 0 ; comme uₙ₊₁ − uₙ = 1/K (n + K − uₙ),
uₙ₊₁ − uₙ ⩾ 0 ; donc croissante, conjecture validée) ; le 3) a. aux « = »
alignés, ses deux premières lignes à propositions (vₙ₊₁ = [uₙ₊₁] − [(n + 1)],
puis [q uₙ + 1/K n + 1] [− n − 1]), les suivantes en cases où un 1 devant une
lettre peut rester vide et « − » seul vaut −1 ; l'exposant de (3/4)ⁿ collé en
haut de sa parenthèse « dans tout l'exercice » ; la récurrence du 2) a. « comme
dans le 7.5.1 » — il n'y a pas de 7.5.1 en Terminale : c'est le 5.7.1
{suite-bac-evolution}, que le devoir cite déjà comme modèle. Puis : « à retenir
pour les futures créations d'exercice », et « oui, fais-en des règles avec un
contrôle universel ».

**La grille des « = »** : `dvcEqL(g, d, note)` dans un `.dvc-eqg` (membre de
gauche calé à droite | « = » | membre de droite). Elle sert aussi le 2) b. et le
4) b., les deux autres égalités du 10.1 qui se poursuivaient à la ligne.

**L'exposant** : `dvcPuiss(base, e)`. Posé à part dans une rangée flex, le
`<sup>` tombait au milieu de la ligne. Premier correctif, un `<sup>` enfant direct
d'un `inline-flex` aligné en haut : le banc l'a rougi (« aucun indice ne remonte
sur la ligne de sa lettre » — un sub/sup nu dans un flex perd son
`vertical-align`). C'est donc une ENVELOPPE `.dvc-puiss-e` qui monte
(`align-self:flex-start`), le `<sup>` dedans, en `vertical-align:baseline`.

**La récurrence** : la grille `.svr-grille.svr-grec` du 5.7.1 (rang en indice
par `B.i`, valeurs dessous, « c'est [vrai] »), puis la démonstration dans
`.svr-gdemo`, chaque étape annoncée sur sa ligne.

**Les trois contrôles universels** (banc navigateur, section 9, mode
entraînement, à côté des parenthèses) :
- « les « = » d'une égalité qui se poursuit à la ligne sont alignés » : un « = »
  sans rien de visible à sa gauche sur sa ligne, dont la ligne juste au-dessus
  (à moins de 3,2 hauteurs, aucune ligne sans « = » entre les deux) porte un
  « = », doit tomber à 4 px de l'un d'eux. Hors champ : exposants, indices,
  cases, listes, SVG, rappels, corrections écrites (`.sol`, `.mf-cor`).
- « l'exposant d'une parenthèse haute est collé en haut de celle-ci » : le
  premier texte qui suit une `.par-case` « ) » est-il dans un `<sup>` ? Alors son
  bas est dans la moitié haute de la parenthèse, à moins de 8 px d'elle.
- « une récurrence à cases se pose dans la grille du 5.7.1 (.svr-grille) » : un
  « Initialisation » en gras sur une ligne qui porte des cases (hors rappel,
  aide, énoncé).
Les exercices antérieurs se déclarent dans `tests/profils.js`
(`egalitesAlignees`, `exposantParenthese`, `recurrenceGrille`, `.anterieurs`) ;
un antérieur qui ne montre plus le défaut est signalé sans rougir (énoncés
tirés). `PRESDETAIL=fichier.json` vide les mesures exercice par exercice.

Un piège du conteneur, vu en lançant le banc : la version de Playwright du dépôt
ne trouve pas le Chromium de `/opt/pw-browsers` (rangé sous `chrome-linux64`, que
`chercherChromium()` ne cherche pas) — `CHROMIUM=/opt/pw-browsers/chromium`.

À la première exécution dans l'action, le contrôle de l'exposant a trouvé un vrai
défaut, arrivé avec `main` le même jour : au 10.2, f′(0) = 6e^□/(e^□ + 1)², le
« 2 » posé après la `.par-case` à mi-hauteur de la parenthèse. Corrigé par
`dvcPuiss` (v699). Le banc navigateur de la Seconde, bloqué deux fois dans le
conteneur de la session, est passé vert dans l'action : aucun exercice à déclarer
pour ce niveau, ni pour la Première.

### Au 10.6, 3) c., √e s'écrit e^0,5 et l'élève écrit 0,5 (v710)

Turquet : « écrire f(√e) = f(e^0,5) = et laisser l'élève compléter les cases avec
e^0,5, puis 0,5 à l'étape suivante ». La ligne « = (a + ½)(b − ½) » était écrite
par la page : elle a maintenant deux cases, où l'élève met la valeur de
ln(e^0,5). Même forme pour e^(3/2) = e^1,5 ; pour e, rien à récrire, les cases
attendent e puis 1. Les corrections sont écrites en décimal (e^0,5, 0,5) ; √e,
e^(1/2) et 1/2 restent justes, le juge compare les valeurs. Les deux cases
nouvelles passent par `B.neuf` (dvc-300…) : les autres gardent leur numéro.

### Au 10.1, 3) a., plus de case devant uₙ quand le nombre est 1 (v714)

Turquet : « quand on a factorisé, inutile de mettre une case devant uₙ si c'est le
nombre 1 ». La ligne « = q(□uₙ □n) » devient « = q(uₙ □n) ». Le numéro de la case
retirée est sauté (`B.k++`) : un brouillon mis en pause retrouve ses réponses.

La case de rang en indice de ce devoir a changé de clavier le même jour : voir
`docs/journal/15-clavier-et-tablette.md`, « un seul clavier sur tablette ».

### Un bouton 💡 par case, dans les sept exercices du devoir de vacances (v717)

Turquet, décembre 2026 : « mettre un bouton indice pour chaque case, qui dépend de
ce qu'a mis l'élève ; on mettra en rouge si la case est fausse ; on ne donnera que
l'idée d'une étape à faire, ou on expliquera les différentes étapes pour trouver la
réponse de la case ». Une maquette d'abord, puis : « oui, fais-le pour les sept
exercices, sans toucher à la note ».

* **Ce que l'élève voit.** Case vide : « Une étape à faire », une seule idée, aucune
  couleur (une case vide ne rougit jamais). Case fausse : elle rougit, et le cadre
  nomme l'erreur quand il la reconnaît (le rang écrit à la place de la valeur, le
  « + 1 » oublié, le signe, l'arrondi, la réponse déjà dans la case jumelle), l'idée
  sinon. Case juste : elle bleuit. « Voir les étapes » déplie le chemin. Jamais la
  réponse. Dès qu'il écrit dans la case, le cadre et le rouge partent.
* **Les textes** sont dans `DVCI[kind](P)` : une liste par question, un indice par
  case DANS L'ORDRE DE L'ÉCRAN — `[idée, étapes, erreurs reconnues]`. Ajouter une
  case à un exercice `dvN` oblige donc à ajouter son indice à la même place ; le
  banc compare les deux longueurs sur trente tirages. Le verdict vient de
  `dvcVerdicts`, le juge de la page : aucun second juge.
* **Les boutons vivent dans une couche posée par-dessus** (`.dvci`), pas dans les
  lignes. Envelopper chaque case aurait cassé la correction (`.mf-cor` s'écrit juste
  après la case), les grilles de « = » et les fractions. `dvciPlacer()` choisit le
  coin qui ne couvre ni une autre case ni un exposant : à la première version, le
  bouton cachait le « n » de 0,52ⁿ au 10.4.
* **Le cadre dans une grille** prend une largeur et une marge droite opposée : il est
  plus large que sa grille sans l'élargir (en `width:0;min-width:100%`, il tenait
  dans 130 px au 10.7, 1) c.).
* **La note n'en sait rien.** `details.indices` range le nombre de cases où un indice
  a été ouvert ; le professeur le lit dans le détail d'un élève (« 💡 5 indices »).
* Pas de bouton sur la copie papier (`REJEU`) ni une fois la question corrigée.

Contrôle : section « 11 tertricies » du banc navigateur, sur ordinateur et sur
téléphone — les 420 cases environ, vides, fausses puis justes.
