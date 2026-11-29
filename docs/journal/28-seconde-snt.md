# Seconde — thème 10, SNT

## Le sous-thème « Réseaux sociaux » : les graphes (Seconde, 10.1.1 à 10.1.4, novembre 2026)

**D'où il vient.** Demande de Turquet, sur le carnet Capytale « Graphes et
réseaux sociaux » (Seconde SNT) : « en seconde créer un thème SNT avec un
sous-thème réseaux sociaux, et faire une activité qui ressemble aux exercices
de Python ou de maths ». Un thème neuf, le 10 (« SNT »), ajouté EN DERNIER :
rien n'est renuméroté. Un sous-thème, « Réseaux sociaux », pour que les
prochains (Internet, le Web, la photo numérique…) se rangent à côté.

Le carnet a cinq parties ; quatre deviennent des exercices :

| | kind | identifiant | ce que fait l'élève |
|---|---|---|---|
| 10.1.1 | `gtp` | `graphe-topologie` | quatre graphes A, B, C, D : étoile, anneau, arbre ou maillée ? (question 2 du carnet) |
| 10.1.2 | `gds` | `graphe-distances` | l'ordre, puis le tableau des distances d'un graphe de 6 sommets (questions 3 et 4) |
| 10.1.3 | `gex` | `graphe-excentricite` | l'excentricité de chaque sommet, le centre, le rayon, le bord, le diamètre (questions 5 à 9) |
| 10.1.4 | `gam` | `graphe-amis` | sept amis décrits par des phrases ; graphe sur la feuille, puis excentricités, centre, rayon, bord, diamètre (questions 10 à 13) |

Restent hors de la page : la vidéo de Milgram (une phrase dans le rappel du
10.1.4 la remplace), l'application graphonline (question 14 : le 10.1.4 montre
le graphe une fois la question corrigée, ce qui tient lieu de contrôle), et
les familles florentines (question 15 : un graphe fixe de 15 sommets, dont on
n'a pas l'image du carnet — à faire si Turquet le demande, sur le même moteur).

**Le moteur.** Celui des équations 9.7 à 9.12 (`EQX` : rendu, vérification,
suite, démarrage), sans une ligne de plus : chaque kind déclare ses cases, son
rendu, son tirage et son juge. Quatre identités (écran, kind, identifiant,
note, rappel).

**Le tirage.** Les sommets se posent sur des rangées d'un réseau triangulaire
(`GRF_FORMES` : 3 + 3, 1 + 2 + 3, 2 + 3 + 2, 3 + 4…), légèrement bousculés ;
les arêtes possibles sont celles du réseau, qui ne se croisent jamais. Un arbre
couvrant tiré au hasard (le graphe est connexe), puis une à trois arêtes de
plus. On garde un graphe de diamètre 3 à 5 dont le rayon est plus petit que le
diamètre : sinon centre et bord sont le graphe entier, et la question ne
demande rien. Les numéros (ou les prénoms) sont mélangés ensuite, pour ne pas
suivre les rangées. Les topologies : l'étoile et l'anneau sur un cercle,
l'arbre par niveaux (deux niveaux au moins : une étoile est aussi un arbre, le
carnet les distingue), la maillée sur le réseau avec au moins n + 2 arêtes.
ON RANGE LES POSITIONS ET LES ARÊTES, JAMAIS LES RÉPONSES : distances et
excentricités se recalculent par un parcours en largeur (`grfDist`).

**Le juge.** Une case par réponse. Le tableau des distances ne demande que le
triangle du bas ; le haut est un reflet (`eqxMir`) qui se recopie tout seul —
la distance de 2 à 5 est celle de 5 à 2. Le centre et le bord sont des
ENSEMBLES : « 2 ; 5 », « 5 et 2 », « 2,5 » sont la même réponse
(`grfLitEnsemble`) ; au 10.1.4, un prénom ou son initiale, accents et
majuscules indifférents (les sept prénoms ont sept initiales différentes,
A à G — trois prénoms possibles par lettre, `GAM_NOMS`). Le message d'erreur
donne un plus court chemin (distance), le sommet le plus éloigné
(excentricité), ou la liste des excentricités (centre, rayon, bord, diamètre).

**Le graphe des amis se montre APRÈS la correction**, jamais avant : il est la
correction du dessin que l'élève fait sur sa feuille. En soutien, une case
rouge garde la question ouverte et le graphe caché (`maj`, qui attend
`test.locked`).

**Les phrases du 10.1.4** se tirent des arêtes, dans l'ordre des prénoms :
« Les amis d'Alice sont … » pour la première personne (toutes ses amitiés y
sont), puis « X et Y sont aussi amis. » ou « Parmi les amis de X, il y a
aussi … » — jamais « Les amis de X sont » pour une autre, qui mentirait sur
les amitiés déjà dites.

**Les tables de multiplication** ne servent à rien ici : les quatre
identifiants sont dans `TABLES_SANS` et dans `tablesAide.sans`.

## {graphe-distances} : le chemin se dessine sur le graphe (Seconde, 10.1.2, v755, novembre 2026)

**D'où il vient.** Demande de Turquet : « dans le 10.1.2, quand la case est
fausse, afficher en rouge la case et le chemin possible avec ce nombre en
rouge, et dire que ce n'est pas le plus court des chemins reliant le n° … au
n° … ; quand c'est bon, afficher en vert le chemin le plus court ».

**Ce que montre la figure.** Une case de distance JUGÉE montre son chemin
sur le graphe, dans une couche posée entre les arêtes et les sommets
(`grfSvg(…, {id})` : `<g id="gds-fig-ch">`, chaque sommet dans un
`<g class="grf-s">` qui porte ses coordonnées) :
- case juste (`ok`) ou corrigée (`sol`) : un plus court chemin, en VERT, et
  « Le plus court chemin reliant le n° i au n° j : … , en k arêtes » ;
- case fausse (`bad`) : un chemin SANS DÉTOUR de exactement le nombre écrit
  (`grfCheminDeLongueur`, parcours en profondeur), en ROUGE, et « … relie le
  n° i au n° j en k arêtes, mais ce n'est pas le plus court des chemins
  reliant le n° i au n° j ». Quand aucun chemin de cette longueur n'existe —
  un nombre trop petit, ou trop grand pour un chemin qui ne repasse pas par
  le même sommet — la phrase le dit, et rien n'est tracé.
Le n° i est la ligne du tableau, le n° j la colonne.

**Quand.** Au survol ou au focus d'une case jugée (les cases désactivées
après une vérification en entraînement reçoivent bien le survol, vérifié
dans Chromium) ; sinon, à chaque relecture (`maj`), la première case fausse.
C'est le second cas qui sert en SOUTIEN : une case ne rougit qu'une fois
quittée (`gardeAutres`), et le curseur est alors déjà dans la case
suivante, encore vide. Une case pas encore jugée ne montre rien : le chemin
ne souffle pas la réponse avant la vérification.

**Les couleurs** du chemin sont posées en attributs SVG (`GRF_VERT`,
`GRF_ROUGE`), jamais par une classe `ok`/`sol`/`bad` : le vert est ici celui
du « plus court chemin » demandé, pas l'encre des corrections, et le contrôle
des encres de verdict (« 9 bis ») n'a pas à le lire.
