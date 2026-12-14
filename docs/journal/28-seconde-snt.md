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

## {graphe-distances} : le chemin se dessine sur le graphe (Seconde, 10.1.2, v765, novembre 2026)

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

## Le sous-thème « Données structurées » : historique et généralités (Seconde, 10.2.1, novembre 2026)

**D'où il vient.** Demande de Turquet, sur la fiche PDF « Thème II : Données
structurées — Chapitre 1 : historique, généralités » (deux pages élève, deux
pages corrigées) : « faire un exercice dans le thème SNT, qui reprend le PDF en
entier sans la correction. L'élève aura accès à la vidéo en cliquant sur un
cadre prévu pour l'afficher ; il complète ses réponses avec un champ de saisie
adapté ; quand il valide sa feuille, une note sur 20. Moins de 90 % des cases
remplies avec des réponses qui correspondent à peu près à la correction : dire
qu'il doit compléter un peu plus de cases correctement, en montrant les cases
les plus mauvaises, sans donner la correction. 90 % ou plus : proposer une
correction des éléments qui lui manquent, qu'il pourra lire puis modifier dans
l'exercice, revalider et renoter, ainsi de suite. »

| | kind | identifiant | ce que fait l'élève |
|---|---|---|---|
| 10.2.1 | `snh` | `snt-historique-donnees` | la fiche entière : 7 dates × (événement, synthèse), 6 définitions, 7 cadres grisés |

**La fiche entière, et rien de la correction.** Le tableau des repères (1725,
1956, 1970, 1979, 1984, 1997, 2009) garde ses sept dessins, recadrés de la
page 1 du PDF à 300 dpi : `dessins/secondes/snt-historique-<année>.webp`. Les
deux schémas du b) sont refaits en HTML (une table de pays, deux tables de
voyages, l'accolade) : leurs cadres grisés sont des LISTES des termes du a)
(« champ de saisie adapté » : un terme à choisir, pas une phrase à écrire). Les
deux vidéos sont des cadres à cliquer (`snhVideo`) qui deviennent un lecteur
intégré — la première est le lien « Lienmini.fr/3389-103 » du PDF, une page
de app.videas.fr qui s'intègre ; la seconde, la vidéo YouTube d'Inria, en
youtube-nocookie —, avec un lien « ouvrir dans un nouvel onglet » à côté.
Le lecteur ne se charge qu'au clic : la page n'appelle aucun tiers tant que
l'élève ne le demande pas.

**Une feuille, pas des questions.** Une seule « question » (`test.questions`
d'un élément), 27 cases, « Valider ma feuille » autant de fois qu'on veut :
`test.locked` ne se pose qu'à « Terminer et enregistrer ma note ». Les
saisies sont rangées dans `test.snhRep` à chaque frappe (les `<textarea>`
ne passent pas par `captureBoxes`), si bien que la pause les rend.

**Le juge est LOCAL, par idées.** Aucun modèle : la même feuille doit
recevoir la même note à chaque validation, et les bancs doivent pouvoir
l'exécuter. Chaque réponse écrite de la correction est découpée en IDÉES ;
une idée est une liste de débuts de mots équivalents (« perfor », « ruban »,
« trou »…), cherchés au début d'un mot, sur un texte sans accents, sans
majuscules, sans ponctuation (`snhNorm`). Une case est juste quand elle
porte au moins 60 % de ses idées (`SNH_TEXTE_SEUIL` : les deux d'une case à
deux idées, deux sur trois sinon). La note : une case juste vaut 1, une case
fausse la moitié de la part d'idées qu'elle a trouvées, le tout ramené sur 20
et arrondi au demi-point. Les listes des cadres sont justes ou fausses ; le
cadre du haut et ceux des deux tables de voyages acceptent « Table de
données » comme « Collection et sa table de données ».

**Le seuil de 90 %** se compte en cases justes : 25 sur 27
(`SNH_CORRECTION_SEUIL`). En dessous : la note, les cases fausses en rouge,
les vides entourées d'ambre (une case vide ne rougit jamais), et les cinq
cases à reprendre en priorité, fausses d'abord, chacune un lien qui y mène —
aucune correction. Au-dessus : la note, et « Voir la correction de ce qui me
manque », qui écrit en vert, sous chaque case non juste, la phrase du
corrigé ; l'élève la lit, corrige sa case, revalide. Une frappe dans une case
lui retire sa couleur.

**La note enregistrée** est la dernière note sur 20 : `test.score` /
`test.maxScore = 20`, d'où le pourcentage, et l'écran de fin la montre sur 10
comme partout (une feuille à 18,5 / 20 s'y lit 9,3 / 10).

### Puis la feuille a pris la forme du PDF (v769, novembre 2026)

Relecture de Turquet sur la page en ligne, le PDF à côté :

- **Les QR codes** sont à côté de chaque vidéo, comme sur la fiche
  (`dessins/secondes/snt-qr-histoire.webp`, `snt-qr-structure.webp`). Ceux du
  PDF ne se décodent pas une fois découpés (motif stylisé) : ils ont été
  REGÉNÉRÉS pour les deux mêmes adresses, puis relus par un décodeur avant
  d'entrer dans le dépôt.
- **Événement et synthèse sont expliqués** au-dessus du tableau, avec un
  exemple pris HORS du tableau (1971, le premier courriel) : un exemple tiré
  de la fiche aurait donné une réponse. Chaque case porte une indication en
  filigrane (« Qui ? Quoi ? », « Ce que c'est, ce que cela a changé »).
- **Le schéma des pays** est UN seul tableau : les listes et leurs flèches
  vivent dans une première colonne sans bordure, chacune DANS la rangée
  qu'elle désigne — la flèche ne peut plus tomber à côté de sa ligne. La
  ligne des descripteurs et celle de l'objet sont entourées par leurs
  propres bordures (4 px de couleur : en bordures fusionnées, la plus épaisse
  l'emporte sur les 2 px noirs, le cadre est donc continu) ; la valeur
  « France » par une ombre intérieure, sans quoi son bord haut se disputait
  le trait bleu. La liste du haut est une rangée du même tableau, centrée sur
  ses quatre colonnes.
- **L'accolade** est un SVG en position absolue dans la cellule de grille de
  la rangée des tableaux : en flux, sa hauteur propre (200 du viewBox)
  agrandissait la rangée au lieu de la suivre.
- **Un piège de mise en page** : une liste à `max-width:100%` compte pour
  ZÉRO dans la largeur minimale d'une cellule de tableau — la cellule se
  resserrait et la flèche passait sous la liste. Les listes des schémas ont
  une largeur en `em`. Et `justify-content:safe center` : un centrage simple
  dans une boîte qui défile coupe le début du tableau sur téléphone.

## Formats de fichiers et métadonnées (Seconde, 10.2.2, décembre 2026)

**D'où il vient.** Demande de Turquet, sur la fiche PDF « Thème II : données
structurées — Chapitre 1 : format de fichier et métadonnées » (deux pages
élève, deux corrigées) : « fais un exercice comme le 10.2.1 avec le PDF
joint. Il y aura un bouton indice à côté des champs de réponses qui peut
donner l'accès à une recherche internet. L'élève ne peut pas coller du texte
dans les champs de saisie de cet exercice. Pour les descripteurs, le bouton
indice rappellera avec des mots simples la définition d'un descripteur avec un
exemple. Pour les questions 3 et 4, on donnera des indices quand l'élève se
trompera dans le tableau ou dans les répertoires. Pour la question 2 b),
vérifier que l'adresse internet permette de répondre aux questions, sinon en
trouver une autre. La vidéo sera incrustée dans l'exercice comme dans le
10.2.1. »

| | kind | identifiant | ce que fait l'élève |
|---|---|---|---|
| 10.2.2 | `snf` | `snt-formats-metadonnees` | la fiche entière : 4 extensions, descripteurs et valeurs, la table 4 × 3, un CSV et un JSON à écrire, 5 + 4 métadonnées, les 3 métadonnées d'un fichier de data.gouv.fr |

**Le moteur du 10.2.1, tel quel** : une feuille, « Valider ma feuille » à
volonté, une note sur 20 par un juge local, la correction de ce qui manque à
90 % de réponses justes (40 sur 44), « Terminer et enregistrer ma note ». Les
classes `.snh-*` servent aux deux ; `.snf-*` n'ajoute que ce qui est neuf. Les
saisies vivent dans `test.snfRep` (la reprise les rend). La note est
PONDÉRÉE : une case de la table compte 0,5, chaque autre réponse 1 ; le CSV
compte cinq réponses (la ligne des descripteurs, une par aliment), le JSON
cinq (l'enveloppe, un objet par aliment) — une ligne ou un objet à deux
valeurs justes sur trois vaut la moitié.

**Les groupes sont SANS ORDRE** : descripteurs, valeurs du nom, métadonnées
d'un courriel et d'une photo — chaque case prend le premier attendu libre
qu'elle porte (`snfEnsemble`), la correction donne à chaque case fausse un
attendu manquant. La table lit l'ordre de ses colonnes sur sa ligne de titres,
et l'ordre de ses lignes sur les noms : l'élève qui écrit « adresse » en
première colonne n'est pas compté faux.

**Les indices d'erreur** (questions 3 et 4) sont écrits par le juge, sous la
table et sous chaque répertoire, à chaque validation et quel que soit le
score — JAMAIS la valeur attendue : « une valeur est dans la mauvaise
colonne », « un numéro de téléphone a 10 chiffres, tu en as écrit 9 », « il
faut 3 valeurs séparées par des « ; » », « les accolades ne vont pas par
paires : tu en as ouvert 5 et fermé 4 », « entre deux objets, il faut une
virgule », « entre un descripteur et sa valeur, il faut deux-points ». Le
JSON passe par un analyseur TOLÉRANT (`snfJetons`) : un `JSON.parse` aurait
refusé la notation de la fiche elle-même (apostrophes simples, objets entre
`{ }` sans crochets) et n'aurait rien su dire de la faute. Il accepte les
apostrophes et guillemets de toutes sortes (le clavier d'une tablette écrit
’), les crochets `[ ]` du JSON strict, un nombre sans guillemets ; le CSV
accepte « ; » ou « , », guillemets ou non, « Calories pour 100g ».

**Le bouton « 💡 Indice »** est à côté de chaque question (un par extension,
un par question, un par répertoire, un par métadonnée du b)) : un texte en
mots simples, et un lien « 🔎 Chercher sur Internet » vers Qwant (Google depuis la v788), la requête
écrite. Celui des descripteurs donne la définition et un exemple pris HORS de
la fiche (un tableau de notes : prénom, matière, note). Ceux de l'auteur et de
la date ouvrent, au besoin, la fenêtre « Propriétés » de la fiche
(`snt-meta-proprietes.webp`) — pour l'élève sur tablette qui ne peut pas
faire un clic droit ; elle reste repliée derrière un `<details>`.

**Le collage est refusé** dans toutes les cases de l'écran (`snfSansCollage` :
`paste`, `drop` et `beforeinput` d'insertion par collage, en capture sur
l'hôte) ; un message dit pourquoi sous la case, puis s'efface. L'aide par IA
reçoit la consigne de ne pas donner de réponse à recopier.

**L'adresse du b), vérifiée le 5 décembre 2026.** Celle de la fiche
(`data.gouv.fr/fr/datasets/frequentation-et-films-en-salle/`) redirige vers
« Fréquentation des salles de cinéma »
(`data.gouv.fr/datasets/frequentation-des-salles-de-cinema`), que la page
cite directement. Le fichier qu'on y télécharge (un .xlsx du CNC) a été ouvert :
`dc:creator` CNC, `dcterms:created` 2000-11-02 — les deux réponses de la fiche
tiennent. Sa TAILLE, non : 374 Ko sur la fiche, 436 623 octets (426 Ko) en
décembre 2026 — le CNC le met à jour chaque année. Le juge accepte une
fourchette (`SNF_TAILLE_MIN` 330 Ko, `SNF_TAILLE_MAX` 540 Ko), l'unité
exigée, octets et Mo convertis ; l'indice prévient que la taille change.
**À revoir si le fichier grossit au-delà** : relire `docProps/core.xml` du
fichier et la taille servie.

**La vidéo** (Le Monde, « Comment les métadonnées permettent de vous
surveiller (expliqué en patates) », Dailymotion `x2u0rj1`, 4 min 55,
`allow_embed` vrai selon l'API de Dailymotion) se joue dans le cadre à cliquer
du 10.2.1 (`snhVideoHTML`, lecteur `dailymotion.com/embed/video/…`), avec son
QR code REGÉNÉRÉ (`snt-qr-metadonnees.webp`, relu par le décodeur d'OpenCV) et
le lien vers Dailymotion. Les deux dessins du a) sont découpés de la page 2
(élève, traits vides) à 300 dpi : `snt-meta-courriel.webp`,
`snt-meta-photo.webp`, les cases posées de part et d'autre comme au bout des
traits (une grille ; sur téléphone, sous le dessin).

### Puis l'indice des répertoires a LU le répertoire (v785, décembre 2026)

Demande de Turquet : « pour les répertoires, je veux que le bouton indice
donne des explications sur l'étape à faire, ou sur ce qu'il manque dans le
répertoire, ou ce qui est mal présenté dans le répertoire ». L'indice du CSV
et celui du JSON ne sont plus un texte fixe : à chaque clic, `snfGuideCsv` /
`snfGuideJson` relisent la case et rendent trois parties —
**❌ ce qui ne va pas** (trois points au plus), **➡️ l'étape suivante** (UNE
seule : la prochaine chose à écrire, là où l'élève s'est arrêté) et
**✏️ la présentation** (ce qui ne coûte rien à la note mais se lit mal). Le
texte fixe d'avant reste, replié, sous « Rappel : comment s'écrit un
répertoire … ». Le bouton ne replie plus la boîte : recliqué, il la met à
jour (« Fermer l'indice » la replie).

- **CSV** : la ligne des descripteurs (absente, sans « ; », pas dans l'ordre,
  un titre faux), puis aliment par aliment (pas un aliment, deux fois le
  même, une ligne sans « ; », trop ou trop peu de valeurs, les bonnes valeurs
  dans le mauvais ordre, une valeur fausse), un « ; » en fin de ligne, une
  apostrophe non refermée ; l'étape suivante nomme l'aliment à écrire.
  Présentation : les deux séparateurs mêlés, les apostrophes absentes, les
  aliments hors de l'ordre du tableau.
- **JSON** : l'analyseur ACCEPTE un objet inachevé — c'est là que l'élève en
  est. Il suit la profondeur des accolades : rien d'écrit → « ouvre le
  répertoire par { » ; le répertoire ouvert → « ouvre l'objet de la Gaufre » ;
  un objet ouvert → le couple qui manque (`'Nutrinote' : '…'`), la virgule
  avant lui, le deux-points ou la valeur attendus, puis « ferme-le par } » ;
  un objet fermé → la virgule et l'objet de l'aliment suivant ; les quatre
  écrits → « ferme le répertoire ». Les fautes : l'enveloppe absente, une }
  de trop, une { dans un objet, du texte hors des accolades, la virgule
  oubliée entre deux objets, une apostrophe absente ou non refermée
  (`snfJetons` marque désormais `ouvert`), un descripteur inconnu, une
  valeur fausse, un couple manquant dans un objet fermé, un objet en double,
  le répertoire fermé avant le dernier aliment. Présentation : deux couples
  sur une ligne, les couples hors de l'ordre des colonnes, une virgule après
  le dernier objet.

L'indice ne donne aucune valeur qui ne soit déjà dans l'énoncé : il nomme
l'aliment, le descripteur, et renvoie au tableau pour la valeur. Éprouvé dans
Chromium sur dix-huit états (du vide au complet, en passant par chaque faute) ;
l'essai y a trouvé que la première ligne d'aliment était SAUTÉE (une
condition `k===0` héritée d'un `slice` qui l'avait déjà retirée) — l'indice
redemandait la Gaufre déjà écrite, et le juge ne signalait pas un premier
aliment inconnu. Les deux sont corrigés.

### Puis la vidéo du 10.2.2 a quitté son cadre, et l'indice est passé à Google (v788, décembre 2026)

Signalement de Turquet (Firefox) : le cadre de la vidéo affichait « Forbidden »
sur fond noir. L'ancienne adresse `dailymotion.com/embed/video/x2u0rj1`
redirige vers `geo.dailymotion.com/player.html?video=x2u0rj1`, qui répond
**403** sauf si le référent est `lemonde.fr` ou `dailymotion.com` — mesuré au
`curl -e` : `turquet78.github.io` est refusé, et une autre vidéo de
Dailymotion l'est aussi (le lecteur générique ne sert plus les sites non
autorisés ; il faudrait un « Player ID » d'un compte Dailymotion). L'API dit
pourtant `allow_embed: true` : c'est elle qui avait trompé la première mise en
place. Le cadre joue désormais la copie YouTube (« Les métadonnées expliquées
en patates », chaîne Daligo, `f7dxkQmp3ns`, en youtube-nocookie) — ce n'est
pas la chaîne du Monde, Turquet l'a choisie en connaissance de cause. Le QR
code, regénéré, ouvre `youtu.be/f7dxkQmp3ns` (relu par le décodeur d’OpenCV). Si `SNF_VIDEO` redevient vide,
`snhVideoHTML` fait du cadre un LIEN vers la page de la vidéo, dans un nouvel
onglet (`.snh-video-onglet`) : la porte de secours d'une vidéo qui refuse les
cadres.

Même signalement : la recherche Qwant de l'indice demandait plusieurs essais
avant de partir (sa page anti-robots). `snfCherche` ouvre Google
(`google.com/search?hl=fr&q=…`), comme Turquet l'a proposé.

### Puis la partie 2 est passée en BONUS, et la date a accepté ce que l'élève trouve en ligne (v812, décembre 2026)

Deux demandes de Turquet, le 8 décembre 2026 :

- « la dernière question, donner la date, ne correspond pas à ce que les
  élèves trouvent sur Internet ». Relu ce jour-là sur data.gouv.fr : la page
  n'affiche qu'une date, « mis à jour le 13 mai 2026 » ; l'API donne la mise
  en ligne du jeu et de son fichier le 7 octobre 2014 ; le 02/11/2000 de la
  fiche (« Contenu créé » du .xlsx) ne se lit qu'en ouvrant les propriétés du
  fichier téléchargé. Les trois sont justes (`SNF_DATES`) ; seule la date du
  téléchargement reste refusée, avec son indice. **À revoir** à la prochaine
  mise à jour annuelle du CNC : la date affichée changera.
- « pour la fiche n7, mettre les questions de la vidéo en bonus ainsi que la
  fin de la feuille après » : toute la partie 2 (métadonnées d'un courriel,
  d'une photo, puis le fichier de data.gouv.fr) est en bonus (`snfEstBonus`).
  La note sur 20 et le seuil de 90 % de la correction ne comptent que la
  partie 1 ; chaque réponse bonus juste ajoute `SNF_BONUS_PT` = 0,5 point,
  la note plafonnée à 20 et arrondie au demi-point (0,25 aurait été
  affiché « 0,3 » par `pmFmtNote`). Une case bonus vide ne s'entoure pas
  d'ambre et porte `.hors-note` : « Valider ma feuille » ne demande pas de
  confirmation pour elle. Le titre de la partie porte une pastille « BONUS »
  et une phrase dit la règle. La correction de ce qui manque montre aussi
  les réponses bonus. Exécuté dans Chromium : feuille vide (0 / 20, 24 cases
  ambrées, aucune de la partie 2), trois bonus justes (1,5 / 20), la
  partie 1 remplie et les bonus vides validée sans confirmation.

## Le cloud (Seconde, 10.2.3, décembre 2026)

**D'où il vient.** Demande de Turquet, sur la fiche PDF « Thème II : données
structurées — Chapitre 3 : le cloud » (deux pages élève, deux corrigées) :
« créer une activité dans SNT données structurées en seconde à l'aide du PDF,
en prenant modèle sur les autres activités de SNT ; il y aura un bouton indice
pour aider les élèves. La correction proposée n'est pas exhaustive. »

| | kind | identifiant | ce que fait l'élève |
|---|---|---|---|
| 10.2.3 | `snc` | `snt-cloud` | six réponses rédigées d'après deux vidéos, la société et le nom du cloud de 4 logos, 3 tailles et 12 coûts annuels, puis 6 tranches (4 bornes, le cloud et le coût) |

**Le moteur du 10.2.2** : une feuille, « Valider ma feuille » à volonté, une
note sur 20 par un juge local, la correction de ce qui manque à 90 % de
réponses justes (41 sur 45), un « 💡 Indice » par question avec la recherche
Google de `snfCherche`, le collage refusé (`snfSansCollage`), les classes
`.snh-*` et `.snf-*` ; `.snc-*` n'ajoute que les logos et les tableaux. Les
saisies vivent dans `test.sncRep`. La note est PONDÉRÉE : une réponse rédigée
compte 2 (une part d'idées trouvées vaut la moitié de cette part, comme au
10.2.1), un nom ou un cloud 1, une taille, un coût ou une borne 0,5.

**Les réponses rédigées** se jugent par idées (`snhIdees`, seuil 60 %). La
correction de la fiche « n'est pas exhaustive » : les idées acceptent aussi
ce que disent les vidéos et une recherche — la sauvegarde si l'appareil est
perdu, la place libérée, la panne d'Internet, la fermeture du service, l'eau
et l'électricité du refroidissement, la fabrication du matériel —, et la
correction montrée en vert les ajoute à celle de la fiche. Les sous-titres des
deux vidéos n'ont pas pu être lus depuis le conteneur (YouTube demande une
connexion) : les idées ne s'appuient donc pas mot à mot sur elles. **À revoir**
après un visionnage, si une réponse juste d'élève est refusée.

**Les noms du 3 a)** se rangent au PLUS PROCHE des quatre (`sncProche`, la
distance d'édition bornée à 4 et à la moitié du nom) : une tolérance seule
aurait pris « Google » pour « Apple ». À distance égale, le nom le plus long
gagne (« icloud drive » est iCloud, pas Google Drive). Amazon Drive a fermé
fin 2023 : « Amazon Photos » est accepté, et l'indice le dit. Les logos sont
découpés de la page 1 du PDF à 300 dpi (`snt-cloud-logo-*.webp`) ; au b), ils
remplacent le nom du cloud, qui aurait donné la réponse du a).

**Les coûts** sont des cases de calcul (`data-pave-plus="× ÷ + ( ) ="`) :
« 2 × 12 = 24 € » est juste si CHAQUE maillon vaut 24 (`sncMontant` : €, « par
mois », « /an » retirés, « gratuit » vaut 0). Les indices écrits sous le
tableau du b) nomment l'erreur sans la valeur : le prix d'un mois non
multiplié par 12, l'espace offert qui suffit (ou ne suffit pas), un calcul qui
ne donne pas son résultat. Au c), la borne basse de chaque tranche recopie la
borne haute de la précédente (`sncBornes`) ; « 1 To », « 1000 » et « 1024 »
valent la borne de 1 To. Les prix restent ceux de la fiche, et la page le dit.

**Les vidéos** (BFM Tech `aSRp1NdkT8Y`, RTS `iiHxCX76bYU`) acceptent d'être
intégrées (oEmbed de YouTube, décembre 2026) : le cadre du 10.2.1 en
youtube-nocookie, et deux QR codes REGÉNÉRÉS (`snt-qr-cloud.webp`,
`snt-qr-datacenter.webp`), relus par le décodeur d'OpenCV.

**Puis un indice par ligne du tableau du c)** (Turquet, décembre 2026 : « je
n'arrive pas à comprendre comment remplir le tableau, peut-être mettre des
indices pour chaque case ») — une copie montrait 15, 100, 500, 1000 en bornes.
Ces indices par ligne (v840) n'ont vécu qu'un jour : voir le paragraphe
suivant.

**Puis un indice par COÛT au b), et des PROPOSITIONS au c)** (Turquet, le
même jour, v841). Au b), chaque coût a son 💡 (`bc-<élève>-<cloud>`) qui montre
la case du tableau du a) qui le donne, telle qu'elle y est écrite — l'espace
offert s'il suffit, sinon la plus petite offre qui suffit (`SNC_OFFRES`,
`sncOffre`) : « 100 Go : 20 €/an » pour Alain chez Amazon ; l'indice n'a pas de
recherche Google. Au c), les indices par ligne sont retirés : chaque case est
une liste (`sncChoix`, `.snh-sel` du 10.2.1) — les bornes (15 Go, 50 Go,
100 Go, 500 Go, 1 To, 2 To), les clouds (« tous », puis les quatre noms), les
coûts écrits avec leur formule quand le prix est mensuel (« 2 × 12 = 24 € »,
demande de Turquet). Le juge n'a pas changé : chaque proposition passe par
`sncTaille`, `sncProche` et `sncMontantOk` comme une saisie, et une copie juste
du c) choisie dans les listes est jugée juste partout (vérifié dans Chromium).
Prix assumé : les noms des clouds sont lisibles dans la liste du c), alors
que le a) les demande d'après les logos.
