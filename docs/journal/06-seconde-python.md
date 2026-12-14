# Seconde — algorithmique et Python

Chronique du projet — pourquoi cette règle existe, ce qu'elle a coûté,
par quel sabotage elle a été éprouvée. Les règles qui valent à chaque
tour vivent dans `CLAUDE.md` ; ce fichier garde le détail et les preuves.

---

**Un programme Python se PRÉDIT avant de s'EXÉCUTER — et il s'exécute dans
la page, sans rien charger.** {python-affichage} (Seconde, thème 5
« Algorithmique et Python », demande de Turquet, septembre 2026 : « est-il
possible de créer un exercice qui donne le programme Python comme dans le
PDF et qui affiche le résultat quand on l'exécute ? », puis « prédire
d'abord, puis le bouton exécuter se débloque ») est repris de l'exercice 9
du carnet : trois variables, un print, et « Le programme affiche le texte …
puis … qui est la valeur de la variable … ». L'ordre du carnet — a)
exécuter, b) qu'affiche-t-il ? — est RENVERSÉ : sur un notebook le
professeur est à côté ; ici, un bouton cliquable avant la réponse
transformerait la question en recopie. « Exécuter » ne se débloque qu'une
fois la réponse VÉRIFIÉE — la chaîne de portes de {placer-image}, tenue par
l'ÉTAT du bouton et non par une consigne —, et « Question suivante » attend
l'exécution : voir le programme tourner est le a) de la fiche, pas une
option. En soutien, une copie fausse le laisse verrouillé : la sortie EST la
réponse.
**Trois chemins mesurés pour « exécuter », et le plus petit l'a emporté** :
Pyodide (un vrai CPython en WASM, 9,6 + 2,2 Mo — neuf fois la page),
Brython (1,1 Mo depuis un CDN), ou un interpréteur MAISON du sous-ensemble
d'une première séance — affectations, nombres, textes, + − × / // % **,
print à plusieurs arguments, str/int/float — en cent lignes et zéro réseau.
Les deux premiers sont une dépendance de plus dont la panne rend
« Exécuter » MORT sans une erreur, sur le réseau d'un lycée ; le troisième
est éprouvé : 0 écart avec CPython 3.11 sur 1 600 programmes tirés.
**Le risque propre est l'interpréteur qui MENT, et il ne se relit pas** :
sur 27 cas limites choisis exprès, le premier prototype divergeait 7 fois —
`round()` (Python arrondit AU PAIR : round(2.5) vaut 2), l'écriture des
flottants extrêmes (1e16 et 0.00001 basculent en exponentielle à d'autres
seuils qu'en JavaScript), la priorité de « ** » (2 ** 3 ** 2 vaut 512,
−2 ** 2 vaut −4). L'élève aurait prédit juste, la page aurait affiché sa
propre erreur et l'aurait compté faux — le pire défaut du projet, par la
porte d'un exécuteur. TROIS POSITIONS, la doctrine du juge : ce que
l'interpréteur sait faire, il le fait comme CPython (l'écriture des
flottants réécrite aux seuils de Python — 100.0 s'affiche 100.0, 4 / 2
s'affiche 2.0) ; ce qu'il ne sait pas faire — round, un entier au-delà de
2^53 — il le REFUSE en nommant, plutôt que de répondre à côté ; et le
tirage n'emploie ni **, ni round, ni /. **Le banc compare la page à un VRAI
python3**, tirage après tirage (240 programmes) et sur les cas limites
épinglés avec la sortie de CPython 3.11 — la seconde méthode qui n'a rien
en commun avec la première. python3 est sur ubuntu-latest ; sans lui,
l'intégration continue ROUGIT (« la sortie n'a été comparée à RIEN ») et
une machine de développement le dit en « non applicable » — le motif de
base.js, pris du bon côté.
**La sortie affichée et la correction sortent de la MÊME fonction** : le
bouton, le juge (`pyAns`) et le message lisent tous `pyRun(q.src)` ; la
question ne porte que le programme, le visage tiré et l'ordre des
propositions — le contrôle refuse tout autre champ.
**Les quatre visages sortaient chacun UNE fois par séance, en ordre
mélangé** : entier, décimal (Python l'écrit avec un point), texte (il
s'affiche sans ses guillemets), variable RÉAFFECTÉE — c'est la DERNIÈRE
valeur qui compte, et l'ancienne est proposée. Le quatrième a été RETIRÉ
le mois suivant (paragraphe ci-dessous). Les propositions ne
diffèrent que par ce qui fait l'erreur (la leçon d'{intervalles-inegalite})
: le texte AVEC ses guillemets, le NOM de la variable à la place de sa
valeur, la valeur d'une AUTRE variable. Tout se choisit dans des listes —
à chasse fixe, ce sont des morceaux de code —, jamais tapé. Aucune
correction au fil des clics, et c'est déclaré (`soutienEnDirect.sans`) : à
quatre propositions, il suffirait d'essayer.
**Le thème 5 vient EN DERNIER, et c'est ce qui rend l'ajout sûr** : un
thème ajouté à la fin ne renumérote rien, et le contrôle exige que le
pourcentage reste 3.1. **Et le rappel de cours ne cite AUCUN décimal** : le
contrôle des numéros en dur lit tout « chiffres.chiffres » d'un rappel
comme un numéro d'exercice, et « 15.5 » l'aurait fait rougir — la règle du
point s'y dit en mots.
Deux bancs, la répartition habituelle : jsdom tient la fiche épinglée, la
place au menu, le tirage (400 séances), la copie juste CLIQUÉE, la copie
fausse, le soutien, les branchements et CPython ; le NAVIGATEUR (« 6 vicies
decies », déclaré par `pythonAffichage` dans `tests/profils.js`) mesure ce
que jsdom ne voit pas — le code et la console RENDUS à chasse fixe, un VRAI
clic sur le bouton verrouillé qui ne fait rien, les trois listes choisies
pour de vrai, la console au RECTANGLE, et le soutien. Les contrôles
universels des deux bancs ont couvert l'exercice au premier passage sans
rien déclarer, exactement ce pour quoi ils existent. Seize sabotages au banc jsdom, chacun rougissant en nommant son défaut — les
deux mensonges de l’interpréteur (« 2 » pour 2.0, « ** » associé à gauche),
`round` imité au lieu d’être refusé, « Exécuter » cliquable d’emblée, le
soutien qui débloque sur une copie fausse, « Question suivante » avant
l’exécution, la réaffectation perdue, le piège des guillemets retiré des
propositions, la case vide rougie, la copie juste à un point, la séance à
trois questions, le thème disparu, le décimal dans le rappel, la correction
au fil des clics, le bouton des tables revenu, la sortie rangée à côté du
programme. Et un dix-septième que seul le NAVIGATEUR voit : la chasse fixe
retirée du code et de la console — jsdom, qui ne lit pas une police, reste
vert à bon droit, et le navigateur nomme l’encre (« Nunito, system-ui… »).
La campagne a restauré la page depuis une copie propre hors dépôt à chaque
tour, et le sabotage du navigateur s’est joué dans une copie de travail
séparée, pendant que la page propre passait son propre banc.

**Puis la variable RÉAFFECTÉE a quitté le tirage : une variable ne s'affecte
qu'UNE fois par programme.** Demande de Turquet (septembre 2026) : « en
seconde dans l'exercice 5.1 je ne veux pas qu'il y ait deux fois la même
variable dans les égalités, par exemple age = 14 puis age = 15 ». C'était le
quatrième visage — la réaffectation, avec l'ancienne valeur proposée en
piège. Il est retiré des trois endroits qui le portaient, parce que n'en
tenir qu'un ne tient rien : le TIRAGE (`PY_VISAGES` n'a plus que l'entier,
le décimal et le texte, et `pyTirage` n'insère plus de seconde affectation),
le MESSAGE de correction (la phrase « c'est sa DERNIÈRE valeur qui
s'affiche » n'a plus d'occasion) et les AIDES — la règle ④ du rappel, la
question à l'IA « que se passe-t-il si la variable change de valeur avant
le print ? » et la clause du contexte : un rappel qui enseigne un cas que
l'élève ne rencontrera jamais est la leçon du 2.2.8 (« un rappel qui montre
un tirage impossible »), et la question à l'IA est remplacée par l'écriture
du nombre à virgule, qui EST un des trois visages.
**La séance garde ses QUATRE questions** (`PY_NB`, deux sources) : les trois
visages sortent chacun au moins une fois, la quatrième question reprend l'un
d'eux au hasard, ordre mélangé — le motif de {pourcentage-synthese}
(« chacun au moins une fois, mélangés »). Raccourcir la séance n'était pas
demandé, et l'interpréteur, lui, sait toujours réaffecter (`x = x + 1` reste
un cas limite épinglé contre CPython) : ce qui change est ce que le tirage
POSE, pas ce que la page sait exécuter.
**Le contrôle EXIGE la propriété sur chaque tirage plutôt que de la
supposer** : il relit chaque ligne d'affectation du programme et rougit en
nommant la variable affectée deux fois — une réaffectation revenue par une
autre porte ne casserait rien, et personne ne la verrait avant un élève. Le
bord OPPOSÉ compte autant : les trois visages doivent encore sortir tous, et
le rappel ne doit plus enseigner la réaffectation. Trois sabotages, chacun
rougissant en nommant son défaut — la seconde affectation remise dans le
tirage (« la variable « points » est affectée deux fois »), le visage texte
perdu, la règle ④ remise dans le rappel.

**Les trois types de variables s'EXPLIQUENT sur l'écran, puis se TESTENT —
et c'est Python qui a le dernier mot.** {python-types} (Seconde, 5.2,
demande de Turquet, septembre 2026 : « créer un exercice qui explique les 3
types de variables et qui teste les élèves ») est repris de la page « Types
de variables » du cours : 15 est un `int` (un entier relatif), 15.5 un
`float` (un nombre à virgule, écrit avec un point), "15H30" un `str` (une
chaîne de caractères — il y a le H, qui n'est pas un chiffre) et "Thomas"
aussi (ce n'est pas un nombre). Les trois cadres du cours sont SUR l'écran,
à chaque question — l'exercice explique avant de tester, c'est la demande —,
puis un programme de trois affectations, et le type de chacune à choisir
parmi int / float / str. Puis « Exécuter », qui ne se débloque qu'après la
vérification (la chaîne de portes de {python-affichage}) : le programme
porte un `print(type(…))` par variable, et c'est l'interpréteur de la page
qui répond `<class 'int'>` — il a appris `type()` pour l'occasion, écrit
comme CPython l'écrit, et refuse en nommant toute opération sur un type.
**LE TYPE ATTENDU N'EST JAMAIS RANGÉ À CÔTÉ DE LA QUESTION** : il est lu dans
l'état final de `pyRun`, la fonction MÊME qui exécute le programme sous le
bouton, si bien que la correction ne peut pas contredire la console. La
question ne porte que le programme et le visage, et le contrôle refuse tout
autre champ.
**Quatre visages, chacun une fois par séance, en ordre mélangé, et deux
d'entre eux sont des CONTRASTES** — le même nombre sous deux écritures,
c'est le contraste qui enseigne : le trio du COURS (le jeu de
{python-affichage} : un entier, un décimal, un texte) ; les GUILLEMETS
("2026" contre 2026 — ce sont les guillemets qui décident, pas les
chiffres) ; le POINT (15.0 contre 15 — un point fait un float, même à partie
décimale nulle) ; le MÉLANGE ("15H30", une lettre parmi des chiffres, et
−3, négatif mais entier). Le nombre de types par question VARIE d'un visage
à l'autre — un élève qui aurait appris « un de chaque » se tromperait, et le
contrôle exige cette variation — et les noms des variables des pièges ne
disent rien de leur type. Le message de la correction nomme ce qui décide —
les guillemets, le point, le signe — et la bonne réponse se montre en vert à
côté de la case rouge, en entraînement seulement ; aucune correction au fil
des clics (`soutienEnDirect.sans`) : à trois propositions, il suffirait
d'essayer.
**Un nombre dans une balise `code` n'est pas un numéro d'exercice.** Le
rappel de cours doit montrer 15.5 et 15.0 — un rappel sur les types sans un
seul décimal n'enseignerait pas le float —, et le contrôle des numéros en
dur lisait « 15.5 » comme le numéro d'un exercice. Il retire désormais le
contenu des balises `<code>` AVANT de chercher : du code est du code, pas de
la prose, et une référence à un exercice ne s'écrit jamais dans une balise
code. Le bord opposé est tenu par sabotage : « (voir l'exercice 5.1) » écrit
dans la PROSE du même rappel rougit toujours.
Deux bancs, la répartition habituelle : jsdom tient la page du cours
épinglée, la place au menu (5.2, rien d'autre ne bouge), le tirage (400
séances), la copie juste cliquée, la copie fausse sur le visage des
guillemets et sa raison, le soutien, les branchements, et `type()` comparé à
un vrai CPython sur 172 programmes ; le NAVIGATEUR (« 6 vicies undecies »,
déclaré par `pythonTypes` dans `tests/profils.js`) mesure ce que jsdom ne
voit pas — les trois cadres RENDUS côte à côte, au rectangle, puis empilés
sur toute la largeur d'un téléphone, le code et la console à chasse fixe, le
vrai clic sur le bouton verrouillé, les trois listes choisies pour de vrai et
les trois `<class '…'>` à l'écran. Dix-sept sabotages au banc jsdom, chacun rougissant en nommant son
défaut — `type()` retiré de l’interpréteur, `<class int>` sans les
apostrophes de CPython, « Exécuter » cliquable d’emblée, le soutien qui
débloque sur une copie fausse, « Question suivante » avant l’exécution, la
case vide rougie, le contraste des guillemets perdu, le `.0` du point perdu,
un type de chaque à toutes les questions, le type rangé dans la question, les
cadres retirés de l’écran, la copie juste à un point, l’exercice hors du
thème, la correction au fil des clics, le bouton des tables revenu, le numéro
d’exercice dans la prose du rappel, le message qui ne nomme plus les
guillemets — et un dix-huitième que seul le NAVIGATEUR voit : les trois cadres
cachés par une règle CSS (`display:none`). jsdom lit le DOM, où les cadres
existent, et reste vert à bon droit ; le navigateur les mesure au rectangle et
nomme le vide (« 0x0 / 0x0 / 0x0 »). La campagne a restauré la page depuis une
copie propre hors dépôt à chaque tour, et le sabotage du navigateur s’est joué
dans une copie de travail séparée, pendant que la page propre passait son
propre banc.

**Afficher une variable, c'est la première ligne de Python que l'élève ÉCRIT —
et le juge l'EXÉCUTE au lieu de la comparer.** {python-afficher-variable}
(Seconde, 5.3, demande de Turquet, septembre 2026 : « expliquer comment on
affiche une variable en python, puis l'élève doit compléter un programme qui
commence par note = 12 pour qu'il affiche la valeur de cette variable ; il
peut exécuter ce programme ; il faut vérifier le résultat et en mode soutien
expliquer où se trouve l'erreur ») ferme le thème 5 : le 5.1 fait LIRE un
programme, le 5.2 fait CLASSER des variables, celui-ci fait ÉCRIRE. Le cours —
comment on affiche une variable — est SUR l'écran, avant le programme, sur une
variable qui ne sort jamais du tirage (« nombre ») : l'élève transpose, il ne
recopie pas. La première ligne (« note = 12 ») est écrite par la page ; l'élève
écrit la suite dans une zone à chasse fixe, à la taille de la ligne qu'elle
prolonge.
**LA PREMIÈRE QUESTION EST CELLE DE LA DEMANDE — note = 12, toujours —**, puis
les trois types du 5.2 chacun une fois, en ordre mélangé : un décimal
s'affiche avec son point, un texte s'affiche SANS ses guillemets — et c'est
lui qui tend le piège print("prenom"). Le contrôle exige les deux : la
demande en tête, et les types mélangés derrière.
**LE JUGE NE COMPARE JAMAIS À UNE LIGNE ATTENDUE : il exécute la copie** avec
`pyRun`, l'interpréteur même du bouton « Exécuter » — la console et la
correction ne peuvent donc pas se contredire — et exige que la sortie soit la
valeur de la variable, et elle seule. Puis LA SECONDE MÉTHODE, celle qui
distingue « afficher 12 » d'« afficher la variable » : il change la valeur de
la première ligne (note = 47) et rejoue la copie — un programme qui affiche la
VARIABLE la suit, print(12) ne la suit pas, et le message le dit avec ce
nombre-là. print(note), print( note ), x = note puis print(x), print(str(note))
passent ; print(12), print("12"), print("note"), print("la note est", note),
deux print, le nom écrit tout seul sont refusés — chacun pour SA raison. Toute
écriture juste est acceptée, la leçon d'{ecrire-solutions} : refuser une
écriture juste serait le pire défaut du projet, par la porte d'un exécuteur.
**ET IL DIT OÙ.** Chaque refus porte le LIEU de l'erreur — la ligne (la ligne 1
est celle que la page écrit, la première de l'élève est donc la ligne 2) et le
mot — et sa RAISON, jamais la réponse : c'est ce que le soutien affiche
(« Erreur repérée à la ligne 2, dans le mot « Print ». Python ne connaît pas
« Print » : le mot s'écrit print, tout en minuscules. »), et l'entraînement y
ajoute la ligne attendue en vert à côté (badge `mf-cor`). Les diagnostics de
FORME passent avant l'exécution — Print, print sans parenthèses, la parenthèse
jamais refermée ou de trop, le guillemet seul, les guillemets typographiques,
la première ligne RÉÉCRITE (une variable ne s'affecte qu'une fois par
programme : la règle du 5.1, retournée vers l'élève) — parce que
l'interpréteur les nommerait moins bien ; puis l'interpréteur, rejoué ligne à
ligne pour trouver celle qui l'arrête, nomme Note pour note (« Python
distingue les majuscules des minuscules »), une variable inconnue, un mot que
Python ne connaît pas ; puis la SORTIE se lit — le mot au lieu de la valeur,
du texte autour, deux lignes, rien. Le contrôle épingle dix-sept copies avec
leur raison ET leur ligne, et exige que le message ne contienne jamais
print(note) — sauf pour CITER la ligne de l'élève, qui a le droit de la
contenir : le premier jet du contrôle prenait cette citation pour la réponse.
**« EXÉCUTER » EST LIBRE, ET C'EST L'INVERSE DU 5.1** : là-bas le bouton se
débloque après la réponse parce que la sortie EST la réponse ; ici c'est le
programme de l'ÉLÈVE qu'il fait tourner, et il ne peut rien révéler qu'il
n'ait écrit — voir ce que fait sa ligne (« note » pour print("note"), « Erreur :
la variable « Note » n'existe pas ») est la façon même d'apprendre à
programmer, en soutien surtout. La console se vide à la frappe suivante : une
sortie périmée sous un programme modifié mentirait. « Question suivante »
n'attend pas l'exécution : « il peut exécuter », dit la demande.
**L'INTERPRÉTEUR A APPRIS DEUX CHOSES, comparées à CPython** : une ligne qui
n'est qu'une EXPRESSION (« note » tout seul) s'évalue et n'affiche RIEN, comme
dans un script — c'est ce que le cours fait VOIR en exécutant, là où le
5.1 refusait la ligne ; et « print note » reçoit l'erreur de CPython
(« il manque les parenthèses après print »). Une seule divergence, nommée dans
le code : un « print » NU, qui vaut la fonction en CPython et n'affiche rien,
reçoit ici la même erreur — mieux vaut une erreur qu'un silence sur une ligne
inutile. Le banc compare au vrai python3 ce que le juge accepte ET ce qu'il
refuse : 600 programmes tirés (print(nom), print(valeur), print("nom"), le nom
seul, une variable inconnue) et vingt-et-une copies épinglées — même sortie,
ou plantage des deux côtés.
**La copie VIDE n'est pas vérifiée** : rien n'est peint, rien n'est verrouillé,
le message redemande la ligne (la règle de {placer-image}). Aucune correction
au fil de la frappe (`soutienEnDirect.sans`) : une ligne de code à moitié
tapée est toujours fausse. La zone est une `pts-case` : la note affichée la
compte (« 1 case juste sur 1 »), et la copie voyage dans la question (`q.rep`)
— `captureBoxes` ne connaît pas les textarea, c'est la question que la pause
photographie, et le rendu la remet. Le banc NAVIGATEUR (« 6 vicies
duodecies », déclaré par `pythonAfficherVariable` dans `tests/profils.js`)
tient ce que jsdom ne voit pas : la zone rendue à chasse fixe et à la taille
de la ligne qu'elle prolonge, une VRAIE frappe au clavier, un vrai clic sur
« Exécuter » et la console qui suit, l'encre RÉSOLUE des verdicts et la
correction verte dans une boîte visible, la page qui ne déborde pas sur un
téléphone, puis le soutien qui nomme la ligne et le mot sans écrire la réponse.

**Le nom d'une variable se juge, et l'incorrect se JUSTIFIE.**
{python-noms-variables} (Seconde, 5.4, demande de Turquet, septembre 2026 —
« un exercice qui rappelle ce que l'on peut mettre pour le nom d'une variable
en Python et faire un exercice comme le 4 ; il faudra compléter une
justification si c'est faux ») suit {python-afficher-variable} au menu, repris de la
fiche « Noms de variables en Python » : le RAPPEL porte ses quatre règles
dans son ordre et avec ses exemples (lettres, chiffres et `_` seulement ; pas
de chiffre en tête ; majuscules et minuscules distinguées ; pas d'accent), et
l'exercice pose des noms — `prix achat`, `prix_achat`, `2ndeG`, `SecondeG`,
`Seconde:G`, `dix-huit`… — dont l'élève dit pour chacun s'il est correct ou
incorrect, et, s'il est incorrect, POURQUOI, en choisissant la règle dans une
liste. Trois questions de six noms, de deux à quatre incorrects par question.
**LA JUSTIFICATION EST UNE PORTE, tenue par l'ÉTAT de la case** (le motif de
{placer-image}) : la liste des raisons est visible mais grisée et fermée tant
que le nom n'est pas déclaré incorrect, s'ouvre dès qu'il l'est, se referme
et se vide si l'élève revient sur « correct ». Le navigateur le mesure sous un
VRAI choix : Playwright refuse de choisir dans une liste fermée, et c'est le
bord qu'on tient. Après une reprise de pause les valeurs reviennent APRÈS le
rendu : `pvnPortes()` rouvre un instant plus tard les justifications des noms
déjà déclarés incorrects — sans quoi l'élève reprenait devant une liste morte.
**LA BONNE RÉPONSE N'EST JAMAIS RANGÉE À CÔTÉ DE LA QUESTION** : celle-ci ne
porte que les noms et l'ordre des raisons ; `pvnDefauts(nom)` — la fonction
qui corrige — relit le nom lui-même, et le contrôle refait la correction par
une SECONDE méthode (l'expression régulière d'un identifiant, et des tests de
caractères qui n'ont rien en commun avec ceux de la page) sur toute la banque.
**UN NOM INCORRECT N'A QU'UN SEUL DÉFAUT, et c'est la banque qui le
garantit** : « 2ème » — un chiffre en tête ET un accent — aurait deux bonnes
justifications dont une seule comptée, une lecture juste comptée fausse. Les
accents ont LEUR règle, la 4 de la fiche, et non la règle 1 : « é » est une
lettre, la raison « caractère interdit » nomme les symboles (espace, -, :, =).
**LES RAISONS NE DIFFÈRENT QUE PAR CE QUI FAIT L'ERREUR** (la leçon
d'{intervalles-inegalite}) : trois vraies règles, et trois PIÈGES qui ne
justifient jamais rien — « il contient une majuscule », « il contient un
chiffre », « il contient le caractère _ » —, les erreurs réelles de l'élève
qui confond « contient » et « commence par », et le message y RÉPOND en
nommant la règle. L'ordre des raisons est tiré par question et le même sur ses
rangées : à forme égale, le rang de la bonne varie. Chaque séance montre les
trois défauts ET les trois pièges parmi les noms corrects (un avec majuscule,
un avec chiffre, un avec `_`) — la composition même de la fiche.
**CHAQUE CASE SE JUGE SEULE** : le verdict d'un nom, et sa justification s'il
est incorrect — un nom correct n'en a pas à compter, sa liste reste sans
couleur. Un nom incorrect déclaré « correct » perd ses deux cases : sa
justification, restée fermée, reçoit la correction en vert, mais elle n'est
pas une case OUBLIÉE et le message ne la compte pas parmi les manquantes
(`induit`) — le premier jet du contrôle s'y est pris, en exigeant « 2 cases
manquantes » sur une page qui disait juste. La case vide ne rougit jamais.
Aucune correction au fil des clics, et c'est déclaré (`soutienEnDirect.sans`)
: à deux propositions, il suffirait d'essayer ; en soutien la case juste se
verrouille en bleu, la fausse rougit sans badge, et la porte se rouvre quand
l'élève corrige son verdict. Le rappel est en HTML pur — rien n'y empile — et
n'écrit aucun « chiffre.chiffre » (le contrôle des numéros en dur lirait un
numéro d'exercice). Deux bancs, la répartition habituelle : jsdom tient la
fiche épinglée, la place au menu, la banque, le tirage (400 séances), la
porte, la copie juste et la copie fausse cliquées, le soutien et les
branchements ; le NAVIGATEUR (« 6 vicies terdecies », déclaré par
`pythonNoms` dans `tests/profils.js`) mesure les rangées d'un seul tenant à
1400 px, le nom rendu à chasse fixe avec ses espaces, la liste fermée qui
refuse un vrai choix, l'encre RENDUE du verdict, et le soutien. Treize
sabotages au banc jsdom, chacun rougissant en nommant son défaut — le juge
qui ignore les accents, « 2ème » glissé dans la banque, la porte ouverte au
rendu, le soutien qui touche la justification fermée, la séance sans ses
trois défauts, le piège de la majuscule tu, la justification fermée comptée
manquante, la règle 3 perdue, le bouton des tables revenu, l'ordre des
raisons figé, le verdict vide rougi, la porte qui ne se rouvre plus après une
reprise, l'exercice sorti du thème 5.

**Nommer une variable, c'est la fiche « Exercice 5 » — et il n'y a pas UNE
bonne réponse, ce qui décide de tout.** {python-nom-variable} (Seconde, 5.5,
demande de Turquet, septembre 2026 : « en seconde créer un exercice comme le
pdf ») suit {python-noms-variables} au menu : quatre grandeurs — le nombre de filles de
Seconde, le tarif d'un repas, l'aire d'une figure, la note à un devoir — et
pour chacune un nom de variable à proposer, dans la cellule du carnet (« La
variable représentant "…" peut être nommée par : … »). nb_filles, nbFilles,
filles et effectif_filles sont tous justes.
**Le juge ne tient donc que ce qui se PROUVE — la FORME du nom — et chaque
règle est ANNONCÉE à l'écran avant que l'élève n'écrive** (la doctrine des
trois positions, prise du côté du refus prouvable ; un critère mesuré sans
avoir été demandé donnerait tort à une copie honnête) : lettres, chiffres et
tiret bas seulement — pas d'espace (la remarque de la fiche), pas de tiret,
pas d'apostrophe —, ne commence pas par un chiffre, n'est ni un mot réservé de
Python ni le nom d'une fonction du cours (print, type, int…), au moins 2
caractères — un nom d'une lettre ne dit pas ce qu'il stocke —, au plus 20
(« pas trop long »). **La longueur minimale a été RETIRÉE** (paragraphe
ci-dessous) : ce paragraphe raconte le juge de son époque. Deux grandeurs d'une même question ne portent pas le
MÊME nom — ce serait une seule variable —, et c'est la règle des paires : la
seconde occurrence est fausse, la première reste défendable ; « Note » et
« note » sont deux noms, comme en Python. La PERTINENCE du nom n'est pas
prouvable : elle est expliquée (le rappel, le contexte du modèle), jamais
notée. Chaque refus se NOMME avec la saisie de l'élève (« le caractère « - »
n'est pas autorisé dans « nb-filles » »), et la correction écrit UN nom
possible en vert, en disant que ce n'est qu'un exemple.
**Les refus sont de DEUX familles, et le banc les départage par un vrai
CPython** : l'espace, le chiffre en tête, le caractère étranger et le mot
réservé sont des refus de Python — sur chacun, `nom = 1` doit lever une
SyntaxError ; la fonction du cours, la lettre seule et le nom trop long sont
des règles de l'EXERCICE, et le banc exige que Python, lui, les ACCEPTE :
c'est ce qui en fait des règles annoncées et non des faits de syntaxe.
L'alphabet du juge est celui de l'INTERPRÉTEUR de la page (pyLex : lettres
latines, accents compris, chiffres, tiret bas), parce que la page ÉCRIT
ensuite le programme avec les noms de l'élève — « nb_filles = 14 » puis
« print("le nombre de filles de Seconde :", nb_filles) » — et « Exécuter »
ne se débloque qu'après la vérification, la chaîne de portes de
{python-affichage} : Python accepte les noms, et l'élève le voit. Le nom faux
ou vide y est remplacé par l'exemple de la correction : un programme qui
reprendrait « nb filles » ne s'exécuterait pas.
**La séance : trois questions de quatre grandeurs, les quatre de la fiche
TOUJOURS dans la séance**, mélangées aux huit autres tirées dans le vivier —
la fiche entière, sans que la première question soit toujours elle ; la
question ne porte que les INDICES des grandeurs (on range l'indice, jamais
l'objet), et le contrôle refuse tout autre champ. Le soutien corrige en
DIRECT — la forme, sans badge, jamais sur une case vide, sous le garde de la
saisie qui retient la couleur tant que la case a le curseur — et la copie
fausse vérifiée ne verrouille rien et ne montre pas le programme.
Deux bancs, la répartition habituelle : jsdom tient la fiche épinglée
(« nb filles » refusé pour l'espace), la place au menu, le tirage (400
séances), le juge cas par cas, le doublon, la copie juste tapée et le
programme aux noms de l'ÉLÈVE, la copie fausse, le soutien, les branchements
et CPython ; le NAVIGATEUR (« 6 vicies quaterdecies », déclaré par
`pythonNomVariable` dans `tests/profils.js`) mesure ce que jsdom ne voit
pas — la cellule du carnet RENDUE, chaque phrase et sa case sur UNE ligne à
chasse fixe et à la même taille, la frappe dans de vraies cases, l'encre bleue
du verdict, le programme et la console rendus, la phrase qui se REPLIE sur un
téléphone au lieu de sortir de l'écran, et l'espace qui rougit à la SORTIE de
la case, jamais pendant la frappe. Les contrôles universels des deux bancs ont
couvert l'exercice au premier passage sans rien déclarer. Deux essais du
contrôle ont d'abord rougi sur une page JUSTE : la recherche de l'exemple
attrapait « aire = » dans « mon3_aire = » — on cherche en tête de ligne —, et
le témoin CPython faisait `print(print)` après avoir renommé print. Un essai
faux se reconnaît à ce qu'il rougit sur du code juste.
**Et un défaut de mise en page ne s'est vu qu'au banc navigateur, à sa
première exécution** : la phrase la plus longue du carnet fait 82 caractères à
chasse fixe (830 px), et dans les 960 px de la cellule Python la case tombait
SOUS sa phrase — une réponse qu'on cherche à la ligne suivante. La cellule de
cet écran est élargie à 1160 px ; sur un téléphone la phrase se replie, et
c'est mesuré aussi. Quatorze sabotages au banc jsdom, chacun rougissant en
nommant son défaut — l'espace accepté, le doublon accepté, le mot réservé, le
tiret et « print » acceptés (les deux premiers nommés aussi par CPython), le
programme écrit avec les exemples au lieu des noms de l'élève, la case vide
rougie, la fiche perdue ou toujours en première question, le soutien
débranché, le badge qui fuit en soutien, « Question suivante » avant
l'exécution, l'exercice sorti de sa place au menu. La campagne a joué dans
une copie séparée du dépôt pendant que le banc navigateur mesurait la page
propre.

**Puis la longueur minimale est tombée : une lettre est un nom.** Signalé par
Turquet sur une capture (septembre 2026) : ses quatre réponses — `v` pour la
vitesse, `l` pour la longueur, `r` pour le rayon, `abs` pour une valeur
absolue — rougissaient toutes les quatre, « il faut accepter les variables que
j'ai placées dans les cases aussi ». Deux règles distinctes les refusaient, et
**une seule est tombée** : la longueur minimale (`PNV_MIN`, retirée). La liste
des fonctions de Python reste, `abs` avec elle — le rappel ④ la couvre
(« Pas un mot de Python : for, if, print, type… »), et c'est une décision à
prendre à part.
**LE GARDE TENAIT SA PROPRIÉTÉ À L'ENVERS, et c'est ce qui l'a fait tomber.** Il
prétendait tenir le ① du rappel (« un nom dit ce qu'il stocke — pas x, qui ne
dit rien ») en COMPTANT des caractères : il refusait donc `v` et `r`, les
notations MÊMES du cours de maths, et acceptait `xy`, qui ne dit rien. Un garde
qui refuse du juste et accepte du faux ne tient pas ce qu'il annonce — et la
doctrine de l'exercice le disait déjà en toutes lettres, une ligne plus bas :
« la PERTINENCE du nom n'est pas prouvable : elle est expliquée, jamais notée ».
La longueur minimale était la seule chose qui la notait, à moitié.
**CE QU'ON PERD EST NOMMÉ, parce que c'est réel** : `a`, `b`, `c`, `d` valent
désormais 12/12 sur la séance entière. C'est le prix du refus de noter ce qu'on
ne prouve pas, et l'explication prend le relais — le rappel ① dit la
préférence (« en informatique on préfère un nom qui se lit ») et le contexte du
modèle l'autorise à la conseiller. Rien d'autre ne bouge : `v = 90` puis son
print s'exécutent dans l'interpréteur de la page comme dans un vrai CPython, le
doublon interdit toujours deux `v` dans la même question, et les notes déjà
enregistrées ne bougent pas — elles portent l'identifiant.
**QUATRE ENDROITS BOUGENT ENSEMBLE, sinon l'écran ment** : le juge, le rappel ①,
le commentaire de doctrine et le contexte envoyé au modèle. Et le rappel ① DIT
maintenant qu'une lettre est ACCEPTÉE — sans cette moitié, l'écran promettrait
un refus que le juge ne prononce plus, et le modèle, lui, répondrait à l'élève
que son `v` est faux. Les deux ont leur contrôle.
**Le banc est RETOURNÉ, pas retiré** : les refus épinglés `x` et `n` passent dans
la liste des ACCEPTÉS (avec `v`, `l`, `r`), le nom du contrôle le dit, et la
partition CPython perd le code `court` — sa seconde famille (fonction, long)
garde quatre candidats, donc son garde « le contrôle ne mesure rien » a encore
quelque chose à compter. Un piège d'outillage s'y est montré à l'écriture, le
piège documenté de l'antislash : le premier jet du bord « le contexte n'annonce
plus de longueur minimale » s'écrivait en expression régulière, et son `\d`
traverse le gabarit de `verifier.js` PUIS l'évaluation dans la page — il y
serait devenu un `d`, et le contrôle aurait mesuré zéro en restant vert. C'est
une recherche de chaîne, sans un seul antislash.

**Puis l'élève a ÉCRIT son premier print — et c'est la SORTIE qui le juge.**
{python-print} (Seconde, 5.6, demande de Turquet, septembre 2026 : « un
exercice qui explique le fonctionnement de print avec un texte entre "", puis
demander à l'élève d'écrire un programme qui affiche "je suis en seconde" ; il
peut l'exécuter ; le programme doit ensuite vérifier la solution ; en mode
soutien, expliquer ce qui ne va pas dans le programme ») ferme le thème 5 —
{python-afficher-variable}, {python-noms-variables} et {python-nom-variable},
arrivés sur `main` le même jour par trois autres branches, ont pris le 5.3, le
5.4 et le 5.5, et la fusion a donné 5.6 à celui-ci, en dernier :
c'est le chemin INVERSE de {python-affichage} — là on LIT un print, ici on
l'ÉCRIT, dans une zone de texte libre, le premier programme entier tapé sur
la page. Le cours est SUR l'écran (le motif de {python-types}) : trois
cadres — print et ses parenthèses, le texte entre guillemets qui s'affiche
SANS eux, les guillemets DROITS du clavier. Une séance = trois programmes : la
phrase de la demande d'abord, TOUJOURS, puis deux phrases tirées pour refaire
le geste plutôt que le recopier — c'est un arbitrage nommé, la demande ne
parlait que d'une phrase, et un exercice d'une seule question aurait noté 0
ou 10.
**« EXÉCUTER » EST LIBRE, et c'est ce qui le distingue des deux autres** : au
5.1 et au 5.2 le bouton attend la vérification parce que la sortie EST la
réponse ; ici la sortie est l'OUTIL — l'élève exécute, lit ce qui s'affiche ou
l'erreur que Python lui rend, corrige, réexécute, comme sur un vrai notebook.
**LE JUGE EST LA SORTIE, JAMAIS L'ÉCRITURE** : `pypDiag` lit `pyRun(prog)` —
la fonction MÊME qui répond sous le bouton — et compare ce qui s'affiche à la
phrase demandée. `print("je suis", "en seconde")`, `print('…')` ou `x = "…"`
puis `print(x)` sont donc justes : on demande un programme qui AFFICHE la
phrase, pas une écriture. Comparer au programme modèle aurait compté faux un
élève qui a raison, le pire défaut du projet ; le modèle ne sert qu'à la
correction en vert, en entraînement. Les espaces aux deux bouts de la ligne
sont ignorées — invisibles à l'écran — ; la casse, les accents, une ligne de
trop, des guillemets affichés comptent, et se DISENT.
**LE DIAGNOSTIC NE PRONONCE QUE DES FAITS PROUVABLES**, dans les mots de
l'élève : print en majuscules ou mal orthographié (à deux lettres près),
parenthèses absentes ou dépareillées, guillemets absents, non fermés,
dépareillés ou TYPOGRAPHIQUES (« » et “ ” — le piège d'un clavier français),
puis, si le programme tourne, ce que sa sortie a de différent. Il lit le
TEXTE du programme d'abord, les chaînes bien formées RETIRÉES — sans quoi
l'apostrophe de « c'est » passerait pour un guillemet dépareillé, et le
contrôle tient ce bord — et l'erreur de l'interpréteur ensuite, traduite, pour
ce que l'analyse n'explique pas. En SOUTIEN c'est ce diagnostic qui s'affiche
et rien d'autre : jamais le programme modèle, l'élève corrige et revérifie,
et la frappe efface le rouge d'avant. En ENTRAÎNEMENT la question se
verrouille à 0 ou 1, et un programme qui convient s'écrit en vert (`sol`).
Une zone VIDE ne rougit jamais : en entraînement elle reçoit le modèle en
`sol`, en soutien rien.
**Le point-virgule est la divergence ASSUMÉE avec CPython** : `print("…");`
passe en Python, l'interpréteur de la page le refuse (« caractère inattendu »)
et le diagnostic le dit en toutes lettres plutôt que d'imiter. Le contrôle
l'épingle comme tel, et compare à un vrai python3 dix-huit programmes qu'un
élève écrit — même sortie pour les justes, REFUS des deux côtés pour les
faux : un interpréteur qui accepterait ce que Python refuse ferait mentir le
diagnostic.
**Le programme est une RÉPONSE et voyage dans la QUESTION** : `pts-case` (la
leçon des barres de {simplifier-barres}) pour que la note affichée le compte
« 1 case juste sur 1 », et `q.prog` parce que `captureBoxes` ne connaît que
les input, select et math-field — une zone de texte y serait perdue à la
pause. La zone refuse la correction automatique du clavier (`autocapitalize`,
`autocorrect`, `spellcheck`) : sur tablette, « print » deviendrait « Print »
sous les doigts — l'erreur même que le diagnostic nomme, fabriquée par la
page. Aucune correction au fil de la frappe (`soutienEnDirect.sans`) : juger un
programme qu'on n'a pas fini d'écrire dirait « faux » sur `print("`.
Deux bancs, la répartition habituelle : jsdom tient la demande épinglée (la
phrase, les écritures que le juge DOIT accepter), la place au menu, le
tirage, le diagnostic cas par cas, la copie juste TAPÉE (le bouton libre, la
console, la note), les copies fausse et vide, le soutien, les branchements et
CPython ; le NAVIGATEUR (« 6 tricies bis », déclaré par `pythonPrint`
dans `tests/profils.js`) TAPE au clavier dans la vraie zone, clique le vrai
bouton, lit l'erreur en ROUGE dans la console puis la phrase après correction,
mesure le bleu de la copie juste et le rouge du soutien à l'encre RENDUE, la
zone à chasse fixe et large comme la console, les cadres empilés sur un
téléphone — et joue le trajet d'un élève qui se trompe deux fois avant de
réussir.
**Dix-neuf sabotages, dix-huit rougissant en nommant leur défaut** — seize au
banc jsdom (la casse ignorée, le juge qui compare au modèle, la réponse sans
`pts-case`, « Exécuter » verrouillé, le programme qui ne voyage plus, le
soutien qui révèle, la zone vide rougie, la phrase changée, les chaînes non
retirées, les tables revenues, la correction automatique laissée, l'exercice
hors du thème, la majuscule tue, la clause de secret perdue, le soutien qui
juge à la frappe, le point-virgule imité), trois au navigateur. **Deux ont
appris quelque chose.** Le bleu de la copie juste se mesurait d'abord à la
DOMINANTE : le bord de REPOS de la zone est déjà un bleu clair, et une règle
`.ok` qui ne peignait plus rien passait au vert en parlant d'autre chose — un
verdict se compare à la VARIABLE de la convention (`--blue`, `--red`), la
leçon de la phrase des couleurs du 6.3, et le sabotage rejoué rougit en
nommant l'encre (« rgb(187, 208, 247) »). Et le dix-neuvième est resté VERT
à bon droit : la chasse fixe retirée de la feuille de styles ne change rien,
parce qu'une zone de texte est à chasse fixe par défaut dans le navigateur —
la propriété est tenue, par la feuille du NAVIGATEUR, la règle écrite n'est
qu'une ceinture. Un dernier a frappé le VOISIN : `checkPYP` contient
`checkPY`, et le contrôle du 5.1 rougissait sous le nom du 5.1 pour un
défaut du 5.3 — son ancre est devenue « checkPY( ».

**Puis l'élève a ÉCRIT sa première ligne de code : afficher un texte suivi
d'une variable.** {python-completer} (Seconde, 5.7, demande de Turquet,
septembre 2026 : « un exercice Python où on explique comment afficher du
texte suivi d'une variable ; on donne un programme qui commence par
note = 12 et l'élève doit compléter le programme pour qu'il affiche le texte
"la note est :" suivi de la valeur de la variable ; l'élève peut ensuite
exécuter le programme puis on doit vérifier le résultat ; en mode soutien le
programme doit être capable d'expliquer où se trouve l'erreur ») suit
{python-print} au menu et FERME le thème 5. Quatre exercices Python sont
arrivés sur `main` le même jour par d'autres branches :
{python-afficher-variable} (#255), qui fait afficher la VALEUR seule — celui-ci
fait écrire le TEXTE suivi de la variable, l'étape d'après —, puis
{python-noms-variables} (#252), {python-nom-variable} (#254) et
{python-print} (#256), qui fait écrire un print de TEXTE seul. Son préfixe est `pyx`
et non `pyc`, que #255 porte déjà : deux exercices sous un même préfixe se
seraient marché dessus (kind, écran, rappel, questions), sans qu'aucune
erreur ne le dise — la leçon du 6.10.
**Et la fusion elle-même a laissé un piège que seul le banc a vu** : deux
exercices ajoutés au MÊME endroit font des hunks « les deux côtés ont
ajouté », et les lignes COMMUNES qui suivent un hunk — la `</section>` de
l'écran, la fin d'une fonction, la ligne `RAPPELS` — n'appartiennent qu'à UN
des deux blocs une fois qu'on garde les deux. L'écran de #255 n'était plus
refermé, les écrans suivants vivaient DEDANS, et son verdict comptait « 17
cases » sur une copie d'une case ; une fonction de #255 restait ouverte, et
`RAPPELS` était déclaré deux fois. Aucun marqueur de conflit ne le disait :
c'est `npm test` qui a nommé les trois, et la zone a été reconstruite depuis
les blocs COMPLETS de chaque côté plutôt que hunk par hunk. La seconde fusion du
même jour (#252 entre-temps) a été faite AINSI d'emblée — le fichier de `main`
plus mes blocs à des ancres nommées — et l'extraction du bloc CSS s'est
arrêtée sur un commentaire INTERNE : sept règles perdues, dont la ligne verte
sous la case et la console rouge. jsdom restait vert ; seul le banc NAVIGATEUR
les a nommées, à l'encre rendue. Un bloc s'extrait entre deux ancres qu'on
VÉRIFIE, jamais « jusqu'au prochain commentaire ». **Et la troisième fusion du même
jour a montré le bord d'à côté** : une entrée posée juste après la ligne
`pythonNomVariable: {` de `tests/profils.js` est tombée DANS cet objet, qui
tient sur dix lignes — `P.pythonCompleter` valait alors `undefined`, et mes
onze contrôles se sont affichés « non applicable » au lieu de rougir. C'est
exactement ce pour quoi cette mention existe : **un contrôle qui n'a rien à
mesurer le DIT**, et c'est ce qui l'a fait voir. Une ancre d'insertion se
choisit par la STRUCTURE (avant le bloc suivant, jamais après la ligne qui
OUVRE le voisin), et le compte des contrôles — 343 puis 354 — le confirme. Le 5.1 fait PRÉDIRE un print, le 5.2 fait
RECONNAÎTRE un type ; ici il faut PRODUIRE la ligne — dans une case de code
à chasse fixe, sous la ligne 1 écrite par la page. Le cours est SUR l'écran,
avant le programme (le motif des trois cadres du 5.2), et son exemple n'est
aucune des questions.
**LA CHAÎNE DES PORTES EST CELLE DE LA DEMANDE : écrire, EXÉCUTER, puis
vérifier.** « Vérifier » ne s'ouvre qu'une fois la ligne exécutée telle
qu'elle est écrite, et se referme sur une ligne modifiée — la console se vide
avec lui, sans quoi elle montrerait la sortie d'une ligne qui n'est plus celle
écrite. L'élève voit ce que SA ligne affiche, le compare à ce qui est demandé
(l'écran le dit : « c'est-à-dire : la note est : 12 »), et demande le verdict
ensuite. C'est le geste du carnet, tenu par l'ÉTAT du bouton et non par une
consigne (la leçon de {placer-image}) ; Entrée dans la case exécute. Et
« Vérifier » exécute LUI-MÊME une ligne qui ne l'aurait pas été : la console
montre toujours ce que le juge a lu.
**LA SORTIE AFFICHÉE ET LA CORRECTION SORTENT DE LA MÊME FONCTION** : le
bouton, le juge (`pyxJuge`) et le diagnostic lisent tous `pyRun` sur le
programme de l'élève — l'interpréteur du 5.1, comparé à un vrai CPython par
le banc, ici sur 974 programmes : les témoins ET huit lignes d'élève par
question, justes et fausses, refus pour refus. Le témoin est ÉCRIT depuis la
question (`pyxAns`), jamais rangé à côté : elle ne porte que le nom, la
valeur, le texte et le visage, et le contrôle refuse tout autre champ.
**Le verdict compare la SORTIE — et exige la variable EMPLOYÉE.** Toute
écriture qui affiche la même chose est juste : les guillemets simples,
`"la note est :" + " " + str(note)`, un commentaire au bout. Mais
`print("la note est :", 12)` affiche la bonne chose sans rien apprendre — la
valeur est recopiée à la main —, et le message le dit : c'est un fait
prouvable sur la ligne (aucun jeton `note` hors guillemets), pas une opinion.
**LE DIAGNOSTIC NOMME OÙ EST L'ERREUR, en soutien comme en entraînement.**
Il ne prononce que des faits PROUVABLES sur la ligne, dans un ordre qui
compte : le guillemet ouvert et jamais fermé d'abord — sans lui, tout ce qui
suit passerait pour du texte nu — ; le texte posé SANS guillemets (Python le
prend pour des noms de variables, et c'est l'erreur la plus fréquente) ;
`Print` en majuscule ; « afficher » à la place de print ; la parenthèse
ouvrante manquante ; la parenthèse jamais fermée, COMPTÉE hors guillemets
(l'interpréteur ne dit que « SyntaxError ligne 2 » sur ce cas-là — le
premier jet du diagnostic l'a appris au premier banc) ; la variable en
majuscule, ou inconnue ; la virgule manquante entre le texte et la variable ;
le « + » entre un texte et un nombre. Puis, sur une ligne qui s'exécute : la
variable entre guillemets (c'est son NOM qui s'affiche), l'ordre inversé,
l'espace en trop ou manquante, le « : » oublié, la majuscule dans le texte,
un calcul à la place de la variable, trois choses au lieu de deux, une ligne
qui n'affiche rien. Ce qu'il ne sait pas nommer, il le MONTRE : « ton
programme affiche X au lieu de Y ». Vingt-cinq lignes fausses sont ÉPINGLÉES
au contrôle, chacune avec le mot que son diagnostic doit porter — un
diagnostic qui dirait autre chose que l'erreur serait pire que « faux ».
**En entraînement la ligne juste s'écrit en VERT SOUS la case** (un badge en
ligne, à droite, sortirait de l'écran sur un téléphone) et la question se
verrouille ; **en soutien, jamais** : la case rougit, le message dit « Où est
l'erreur ? », l'élève corrige — le rouge s'en va dès la première frappe, le
bouton se referme, il ré-exécute et revérifie. La ligne VIDE n'est jamais
peinte : elle est redemandée. La première question est celle de la demande,
ÉPINGLÉE (note = 12, « la note est : ») ; les trois suivantes tirent les
trois visages du 5.1 — un entier, un décimal, un texte — dans ses jeux de
variables (`PY_JEUX`, partagé, pas recopié), en ordre mélangé. Aucune
correction au fil de la frappe (`soutienEnDirect.sans`) : une ligne de code
se juge écrite, pas lettre par lettre. Une case par question, `pyxCases` pour
la coupe d'un devoir.
**Un défaut ne s'est vu que sur la capture** : la ligne juste en vert se
posait À DROITE de la case au lieu de dessous — la rangée du programme est
un flex, et un badge `display:block` y reste un élément de la rangée. Elle
occupe désormais toute la rangée (`flex:0 0 100%`) et tombe sous la case ;
le banc navigateur mesure les deux rectangles, parce que jsdom n'a pas de
mise en page.
Le banc NAVIGATEUR (« 6 tricies ter », déclaré par `pythonCompleter`
dans `tests/profils.js`) tient ce que jsdom ne voit pas : le cours rendu, la
ligne 1 et la case à chasse fixe et à la MÊME taille, un VRAI clic sur
« Vérifier » fermé qui ne juge rien, la ligne fausse TAPÉE au clavier et sa
ligne juste en VERT SOUS la case, la ligne juste de la question suivante
tapée puis exécutée par Entrée, l'encre RENDUE du verdict, l'erreur de Python
en rouge dans la console, la page qui ne déborde pas sur un téléphone, puis
le soutien joué de bout en bout. Les contrôles universels des deux bancs ont
couvert l'exercice au premier passage sans rien déclarer. Douze sabotages au
banc jsdom, chacun rougissant en nommant son défaut — et la campagne a
elle-même payé la règle « une campagne de sabotage se joue seule sur la
machine » : lancée pendant que le banc NAVIGATEUR tournait encore, elle lui
a fait mesurer la page sabotée (« le soutien verrouille une copie fausse »),
et ses deux rouges accusaient une page juste. Rejoué seul, il est vert.

**Puis le cours a pris son PROPRE écran, avec un exemple qui S'EXÉCUTE.**
Demande de Turquet (septembre 2026) : « dans l'exercice 5.7 en seconde je
souhaite que le cours soit affiché avec un programme à exécuter d'un exemple
du cours ; l'élève clique quand il pense avoir compris ; et on voit après
l'énoncé du programme à compléter comme c'est déjà le cas ; et on continue sur
l'énoncé suivant du programme à compléter. » Le cours était POSÉ en tête de
chacune des quatre questions — lu ou non, et redit trois fois de trop — et son
exemple n'était qu'une phrase qui donnait sa propre réponse (« … affiche nous
sommes en 2026 »). Il OUVRE maintenant la séance, sur son écran à lui, et cet
exemple est un vrai programme que l'élève fait TOURNER ; les quatre questions
s'enchaînent ensuite, chacune avec son seul énoncé.
**LE COURS QUITTE L'ÉCRAN DE LA QUESTION, et c'est le « après » de la
demande** — il reste à un clic, par « 📘 Rappel de cours », que l'écran porte
déjà. Le garder en tête de chaque question aurait fait de la porte une
décoration : on aurait cliqué « J'ai compris » sur un cours qu'on relit juste
en dessous.
**LA PORTE EST TENUE PAR L'ÉTAT DU BOUTON** (la leçon de {placer-image}) :
« J'ai compris » ne s'ouvre qu'une fois l'exemple EXÉCUTÉ. C'est un arbitrage
assumé — la demande dit QUAND l'élève clique, elle ne dit pas qu'il peut sauter
l'exemple, et un exemple qu'on n'exécute pas rend l'écran à ce qu'il était
avant la demande ; c'est déjà la règle du 5.1, où « voir le programme tourner
est le a) de la fiche, pas une option ». Le garde vit sur le BOUTON et nulle
part ailleurs : `pyxCompris()` n'en porte pas — un second garde, que le premier
rend inatteignable, serait un garde-fou mort de plus.
**LA SORTIE DE L'EXEMPLE VIENT DE `pyRun`**, la fonction même qui exécutera la
ligne de l'élève, jamais une chaîne écrite à côté : un cours qui annoncerait
autre chose que ce que l'interpréteur affiche enseignerait le faux. Le cours ne
DIT donc plus ce que l'exemple affiche, il le MONTRE — et le contrôle tient les
deux bords, la phrase retirée du cours ET la sortie lue dans la source. Le
rappel (RAP_PYX), lui, garde sa phrase entière : il se lit hors de l'écran, où
il n'y a aucun programme à lancer. Et l'exemple n'est AUCUNE des questions :
« annee » n'est dans aucun jeu de `PY_JEUX`, et le contrôle l'exige plutôt que
de le supposer. Son programme entre en plus dans la comparaison à un vrai
CPython : il tourne chez l'élève, sa sortie se compare comme les autres.
**Le bord qu'aucun écran ne dirait est celui du devoir sur PAPIER** : la photo
de l'énoncé et la reprise d'une pause passent toutes deux par
`afficherEcranDe`, qui appelle `renderPYX` — donc la QUESTION. Un cours rendu
là serait photographié sur la feuille du professeur à la place de l'exercice,
et rien ne le dirait.
**Et le contrôle UNIVERSEL a dû apprendre la porte** : la visite du banc
navigateur qui ouvre TOUS les exercices dans les deux modes franchissait déjà
les écrans de départ (« Commencer », le choix de niveau) ; elle exécute
maintenant l'exemple, puis franchit « J'ai compris » — sans quoi elle aurait
mesuré un écran de cours en croyant mesurer un exercice, et le bouton d'aide,
les accolades, le gabarit non interprété et le cadre pleine largeur n'auraient
plus rien dit du 5.7. Elle ne clique que des boutons ACTIFS désormais, et vise
le bouton de l'EXEMPLE et lui seul — celui de l'exercice dit « le programme »,
pas « l'exemple ».
**Onze sabotages, chacun rougissant en nommant son défaut** — neuf au banc
jsdom (le cours qui ne s'ouvre plus, la porte ouverte d'emblée, la porte qui
reste fermée après l'exécution, le cours resté en tête de la question,
l'exemple quitté de l'écran, sa sortie écrite à la main, sa variable prise à
une question, le cours qui redit ce que l'exemple affiche, `afficherEcranDe`
qui rend le cours), deux que seul le NAVIGATEUR voit (le cours caché par une
règle CSS, la chasse fixe retirée des lignes de programme). **Et deux d'entre
eux ont d'abord montré un défaut du CONTRÔLE, pas de la page** : privé de
l'écran du cours, il LEVAIT sur une console absente au lieu de nommer quoi que
ce soit — un contrôle qui lève ne nomme rien, il dit maintenant ce qui manque
et s'arrête ; et le sabotage de la variable ne changeait que la PREMIÈRE ligne
de l'exemple, si bien que le programme tombait en erreur et que le contrôle
parlait d'autre chose. Rejoué sur un programme valide, il nomme la variable.

**Puis l'ÉNONCÉ a suivi l'écran, et un coup de pouce est venu.** Demande de
Turquet (septembre 2026) : « je veux que le 1er énoncé soit par exemple : lis
le cours et exécute le programme pour comprendre ; et les énoncés suivants
sont : complète le programme pour qu'il affiche "la note de simon est :" suivi
du contenu de la variable note. Rajouter aussi un coup de pouce comme dans
5.8. » L'écran portait UN énoncé écrit dans le HTML, le même sur les deux
écrans : il annonçait la ligne à compléter devant un cours qu'on n'avait pas
encore lu, et il redisait la demande sous une étiquette du programme qui la
disait déjà.
**L'ÉNONCÉ EST ÉCRIT PAR LE RENDU, ET PAR LUI SEUL** : le `<p class="mp-instr">`
de l'écran est VIDE, `pyxRenderCours()` y pose la phrase du cours et
`renderPYX()` celle de la question. Un texte laissé dans le HTML « au cas
où » aurait été une SECONDE source — celle qui dérive sans que rien ne le
dise : le sabotage « le rendu ne pose plus l'énoncé du cours » serait resté
VERT, couvert par le texte statique, et c'est ce premier jet qui l'a montré.
**L'ÉNONCÉ DE LA QUESTION NOMME LES NOMBRES DE SA QUESTION** — son texte et sa
variable, lus dans `q` —, et **le bord qui compte est l'énoncé FIGÉ**, le plus
sournois : « la note est : » écrit en dur nommerait un texte que la question
ne porte pas, sans qu'aucune correction ne bronche — la leçon du numéro
d'exercice de `show()`, transposée. Le contrôle rend donc DEUX questions
ÉPINGLÉES (« la note de Simon est : » / note, puis « le prix est : » / total,
la seconde ayant sa variable ABSENTE de son texte, sans quoi le texte seul
satisferait les deux mesures) et relit les deux pastilles `<code>`.
**ET LA DEMANDE N'EST DITE QU'UNE FOIS** : l'étiquette au-dessus du programme
ne garde que ce qu'il doit afficher (« Ton programme doit afficher : … »), et
le contrôle COMPTE les occurrences de « complèt » sur l'écran — exactement
une. Deux phrases qui disent la même chose finissent par n'en dire plus
qu'une à moitié.
**UN SEUL COUP DE POUCE, et c'est un arbitrage nommé** : le 5.8 en a DEUX
parce que son programme porte une ligne MODÈLE à imiter — le premier dit de la
regarder ; le 5.7 n'en a pas, et un second coup de pouce n'aurait plus eu que
la réponse à donner. Il dit la FORME (`print("texte", variable)`, les
guillemets, la virgule, le nom sans guillemets) et jamais la ligne attendue :
le contrôle exige que `pyxAns(q).ligne` ne s'y trouve pas.
**LE CADRE DES COUPS DE POUCE EST PARTAGÉ, PAS RECOPIÉ** (`pyPoucesHTML`) :
un seul endroit écrit le repli et ses classes, chaque exercice n'écrit que ses
mots — deux fabriques auraient fini par diverger, et deux exercices voisins se
seraient dessinés différemment sous les yeux de l'élève. Les classes gardent le
préfixe `pyd-` de l'exercice où le cadre est né, comme le 5.8 garde les classes
`pyx-` du programme : la convention de `pyx-prog`, prise dans l'autre sens.
Douze sabotages au banc jsdom, chacun rougissant en nommant son défaut —
l'énoncé du cours retiré, l'énoncé du cours qui parle déjà de compléter,
l'énoncé de la question retiré, l'énoncé FIGÉ, la variable qui n'est plus
nommée, l'étiquette qui redit la demande, l'écran qui ne montre plus la sortie
attendue, le coup de pouce disparu, déplié d'emblée, muet sur la forme, qui
écrit la ligne, et le 5.8 sorti de la fabrique partagée.
**Et le banc NAVIGATEUR tient ce que jsdom ne voit pas** : l'énoncé rendu dans
sa BOÎTE sous UNE seule étiquette « Énoncé » — le contrôle universel « 6 » ne
visite pas cet exercice, et un énoncé vidé garderait son élément dans le DOM —,
les deux écrans qui ne disent pas la même chose, et le coup de pouce qui
S'OUVRE au clic : jsdom lit un attribut, pas un geste. Deux sabotages de plus,
chacun rougissant en nommant son défaut et laissant jsdom VERT à bon droit —
l'énoncé caché par une règle CSS (« boite: false », le texte toujours dans le
DOM) et le clic du coup de pouce avalé par un `preventDefault`. Ce dernier
rougit AUSSI chez {python-deux-lignes} : c'est la preuve que le cadre est
partagé et non recopié.
**ET LE BANC S'EST PRIS EN DÉFAUT AVANT LA PAGE** : son clic FORCÉ sur
« J'ai compris » fermé tombait sur les commandes du bas, en position FIXE —
il ouvrait la modale de signalement, qui interceptait ensuite tout, et le banc
accusait la page. L'élève, lui, fait défiler : la réserve du bas (84 px) lui
rend le bouton, mesuré. Le banc CENTRE donc le bouton avant de cliquer — le
piège déjà payé sur la grille de {construire-fonction}, et la règle « une
mesure qui accuse la page se mesure elle-même d'abord ».

**Un texte presque bon est un texte bon.** Décision de Turquet (septembre
2026) : « en seconde pour les algorithmes qui affichent un texte, accepter les
textes qui sont presque bons. Dans le texte des espaces en trop ou en moins ne
sont pas pénalisés, un ou 2 caractères faux ou en trop ne sont pas
pénalisés. » Les deux exercices qui font AFFICHER un texte — {python-print},
où l'élève écrit le print entier, et {python-completer}, où il écrit le texte
suivi de la valeur d'une variable — comptaient faux « je suis en séconde », ou
« la note est » sans les deux points : ce qu'ils évaluent est print, les
guillemets et la virgule, pas la dactylographie.
**UN SEUL ENDROIT, ET IL NE CONNAÎT AUCUN EXERCICE** : `pyTexteProche` compare
ce que le programme AFFICHE à ce qu'on demande, et les deux juges l'appellent.
Deux tolérances auraient fini par diverger, et le même texte aurait été
accepté d'un côté et refusé de l'autre, sous les yeux de l'élève.
**DEUX GARDES, ET N'EN TENIR QU'UN NE TIENT RIEN.**
· **Les CHIFFRES comptent toujours.** « la note est : 13 » n'est pas « la note
  est : 12 » à un caractère près : c'est une autre note. Sans ce garde,
  `print("la note est :", note + 1)` passerait, et l'exercice enseignerait
  l'inverse de ce qu'il dit. Il est VIVANT : le sabotage qui le retire fait
  accepter deux lignes fausses du contrôle.
· **Un caractère par tranche de quatre, deux au plus.** Le plus court texte
  des deux exercices affiche « age : 16 » — six caractères une fois les
  espaces retirées : deux fautes n'y seraient plus une faute de frappe mais un
  autre texte. Et ce plus court texte est MESURÉ sur les deux tirages plutôt
  que supposé (`toleranceTexte.plusCourt` dans `tests/profils.js`, deux
  sources) : un texte de deux lettres ajouté demain rougit en se nommant.
Les espaces, elles, ne comptent JAMAIS — c'est la demande, et elle va plus
loin qu'une espace de trop : « la note est:12 » est accepté. Un retour à la
ligne n'est pas une espace : deux print restent deux lignes, et c'est un autre
défaut.
**ET LA VALEUR N'EST JAMAIS PRESQUE BONNE** : au 5.7 elle doit se lire dans la
sortie telle que Python l'écrit. Les espaces ne comptant plus,
`print("la note est :", note // 10, note % 10)` affiche « la note est : 1 2 »
et passerait sans ce garde-là — le sabotage qui le retire le nomme.
**ET LA PAGE DIT CE QU'ELLE A TOLÉRÉ.** Sans cette moitié, l'élève croirait
avoir écrit le texte exact : le « Bravo » nomme l'écart (« attention aux
majuscules », « il y a une espace en trop ou en moins », « les guillemets ne
s'affichent pas ») et redonne le texte demandé. Les messages qui nommaient ces
défauts n'ont donc pas disparu — ils ont CHANGÉ DE CÔTÉ, du refus vers
l'acceptation —, et les branches du diagnostic qu'ils occupaient sont
RETIRÉES : devenues inatteignables, aucun sabotage ne pouvait plus les faire
rougir. Les contrôles qui les épinglaient ont été retournés, pas supprimés :
la même copie, le même mot, du côté des copies acceptées. Ce qui reste au
diagnostic est ce qui reste faux — la casse d'un bout à l'autre
(« JE SUIS EN SECONDE »), et un texte qui n'est plus celui-là.
**{python-afficher-variable} RESTE DEHORS, et c'est un arbitrage nommé** : sa
sortie EST la valeur de la variable — il n'y a aucun texte à mal taper, et un
caractère de tolérance y accepterait une autre valeur. Le contrôle tient ce
bord : une espace de plus après la valeur y est refusée. Un sabotage l'a
montré en restant VERT à bon droit — la tolérance posée sur sa seule
comparaison de sortie ne change rien, sa SECONDE méthode (la première ligne
change de valeur, l'affichage doit suivre) tenant le bord toute seule ; la
fuite complète, elle, rougit.
**Aucun contrôle du NAVIGATEUR, et le dire vaut mieux que le taire** : la
tolérance est une affaire de chaînes, et le message qui nomme l'écart se lit
dans le DOM — jsdom le voit, un vrai Chromium n'en dirait pas plus. Treize
sabotages, douze rougissant en nommant leur défaut.

**La suite du 5.7 : un modèle DÉJÀ écrit, et deux lignes à compléter.**
{python-deux-lignes} (Seconde, 5.8, demande de Turquet, septembre 2026 : « en
seconde créer un exercice comme le pdf ») est l'exercice 9 (suite et fin) du
carnet, et il ferme le thème 5 — ajouté en dernier, il ne renumérote rien.
Trois variables sont affectées, UNE ligne d'affichage est déjà écrite, et
l'élève complète le programme pour qu'il affiche deux autres textes suivis de
deux autres variables. « Vérifier en l'exécutant », dit la fiche, et la chaîne
des portes du 5.7 le tient : écrire, EXÉCUTER, puis vérifier — « Vérifier » ne
s'ouvre qu'une fois le programme exécuté tel qu'il est écrit, et se referme
dès qu'une ligne change.
**CE QU'IL AJOUTE AU 5.7 EST LE MODÈLE, et c'est tout le sujet** : là-bas il
n'y a qu'UNE variable et aucun modèle — la page explique, l'élève applique.
Ici le programme porte TROIS variables qui se ressemblent (note1, note2,
prenom) et une ligne d'affichage déjà écrite : l'élève TRANSPOSE, et le seul
vrai risque est de recopier cette ligne sans changer la variable. C'est la
première chose que le diagnostic NOMME (« tu as recopié la ligne déjà écrite :
elle affiche la valeur de note1 »), la seconde étant la variable voisine prise
à la place (« ta ligne affiche la valeur de note1, alors qu'on demande celle
de note2 »). Sans ces deux branches, le juge du 5.7 aurait répondu à côté : le
texte étant juste, il aurait comparé « la 2ème note vaut » à lui-même.
**TOUT EST REPRIS, RIEN N'EST RECOPIÉ** : le jeu de variables est `PY_JEUX` —
partagé avec {python-affichage} et {python-completer}, et dont la première
entrée EST celle du carnet (note1, note2, prenom) —, l'interpréteur est
`pyRun`, la tolérance des textes `pyTexteProche` et `pyEcart`, et les
diagnostics sont `pyxDiagErreur` et `pyxDiagSortie`, les fonctions MÊMES du
5.7, à qui l'on passe la ligne à juger et sa cible. Le programme se dessine
avec les classes du 5.7 (`pyx-prog`, `pyx-ligne`, `pyx-in`) : deux feuilles de
styles auraient fini par diverger, et deux exercices voisins se seraient
dessinés différemment sous les yeux de l'élève. `pyxDiagErreur` a seulement
appris la LISTE des variables du programme (`q.noms`) — « les variables sont
note1, note2 et prenom » au lieu de « la seule variable est celle de la ligne
1 » — et appelée sans elle, le cas du 5.7, elle ne change pas d'un mot.
**L'ORDRE DES DEUX LIGNES EST LIBRE**, et il le faut : rien à l'écran ne dit
quelle case porte laquelle, et un programme qui affiche les deux choses
demandées est juste — refuser une écriture juste serait le pire défaut du
projet. C'est la règle des paires d'{antecedent-nombre} : chaque ligne se juge
sur ce qu'elle PROMET — afficher l'un des deux affichages attendus — et la
liste les prend une fois chacune ; la même ligne écrite deux fois est
défendable une fois, fausse la seconde, et le message le dit.
**CHAQUE LIGNE SE JUGE SEULE** : deux cases dans la note, six pour la séance.
Une ligne fausse ne fait pas rougir sa voisine, et la ligne juste s'écrit en
VERT sous la fausse SEULEMENT — en entraînement, jamais en soutien, où l'élève
corrige et revérifie. **Une ligne VIDE n'est jamais peinte** : la vérification
la redemande, sans rien colorer ni verrouiller — rouge veut dire FAUX, jamais
« pas fini » (la règle de {placer-image}).
**LA SÉANCE** : la fiche du carnet en tête, ÉPINGLÉE (note1 = 15,
note2 = 15.5, prenom = "Louane", le modèle sur note1), puis les DEUX autres
visages en modèle, chacun une fois, sur deux jeux distincts. Chaque visage
sert donc de modèle une fois et s'écrit deux fois — un entier, un décimal
(Python l'écrit avec un point) et un texte (il s'affiche sans ses guillemets).
Le compte n'est pas un réglage : c'est la structure de la séance, et
`tests/profils.js` en est la seconde source.
**LES DEUX COUPS DE POUCE sont ceux du carnet**, repliés : ils disent la
MÉTHODE — la forme de la ligne, le nom de la variable sans guillemets — et
jamais la réponse, que l'énoncé porte déjà. Le contrôle l'exige : aucune des
deux lignes attendues ne s'y écrit.
**LE RISQUE SILENCIEUX EST LA CONFUSION DES DEUX LIGNES** : si deux affichages
attendus se ressemblaient à un caractère près, la tolérance des textes ferait
passer l'un pour l'autre et la règle des paires perdrait son sens. Le tirage
ne porte AUCUN garde là-dessus — sondé, la propriété tient d'elle-même sur
1 200 questions, et un garde qui n'écarte jamais rien ferait croire qu'on
vérifie quelque chose —, et c'est le CONTRÔLE qui l'exige, tirage après
tirage, sur les deux lignes entre elles ET sur la ligne du modèle.
Deux bancs, la répartition habituelle : jsdom tient la fiche épinglée (si elle
ne passe pas au juge, c'est le juge qui a tort), la place au menu, le tirage
(400 séances), le juge sur des écritures JUSTES variées et sur vingt-quatre
lignes FAUSSES — chacune avec le mot que son diagnostic doit porter —, les
portes, la ligne vide, le soutien, les branchements, et compare l'interpréteur
à un vrai CPython sur 822 programmes ; le NAVIGATEUR (« 6 tricies sexies »,
déclaré par `pythonDeuxLignes` dans `tests/profils.js`) mesure ce que jsdom ne
voit pas — la consigne à puces et les coups de pouce RENDUS, repliés puis
OUVERTS au clic, les quatre lignes écrites du programme et les deux cases à
chasse fixe et à la MÊME taille, un VRAI clic sur « Vérifier » fermé qui ne
juge rien, les deux lignes TAPÉES au clavier dans l'ordre inverse des puces,
l'encre RENDUE des deux verdicts sur la même question — l'une bleue, l'autre
rouge, ce que seule une couleur rendue montre —, la ligne verte SOUS la case
fausse, et la page qui ne déborde pas sur un téléphone.
**ET UN DÉFAUT NE S'EST VU QUE SUR LA CAPTURE, à la largeur d'un téléphone** :
la ligne du MODÈLE fait 300 px à chasse fixe quand le cadre du programme en
offre 285, et sa fin — « note1) » — était simplement COUPÉE, sans rien qui le
dise (mesuré : 312 px de contenu dans 285, la page ne débordant pas). Le 5.7 ne
pouvait pas le montrer : sa ligne 1, « note = 12 », tient partout. Une ligne de
code ne se replie JAMAIS — un calcul coupé en deux se lit de travers — donc
elle DÉFILE, chacune dans sa propre bande (`.pyx-l1{overflow-x:auto}`). **Et sa
base de flex vaut ZÉRO, pas « auto »** : à `auto`, la ligne trop longue passe
SOUS son numéro avant même de rétrécir — dans une rangée flex le repli arrive
avant le rétrécissement —, et c'est la capture refaite qui l'a montré. Le banc
NAVIGATEUR tient les deux bords (aucune ligne ne déborde du cadre, celle qui
n'y tient pas peut défiler) et il les mesure sur la QUESTION 1, la fiche
épinglée, dont la ligne modèle est longue par construction : mesuré sur un
tirage au hasard, « la ligne qui ne tient pas » n'existerait pas toujours et le
contrôle serait INTERMITTENT.
**Vingt-trois sabotages, chacun rougissant en nommant son défaut** — dix-neuf
au banc jsdom (l'ordre imposé, le doublon accepté, la variable employée qui
n'est plus exigée, chacune des trois branches du diagnostic débranchée, la
liste des variables perdue, la fiche qui n'ouvre plus la séance, les visages
modèles au hasard, la ligne vide peinte, la ligne juste qui fuit en soutien,
« Vérifier » cliquable d'emblée, les deux cases jugées ENSEMBLE, l'exercice
sorti du thème 5, le rappel qui n'enseigne plus la variable à choisir, le
bouton des tables revenu, le soutien qui juge à la frappe, le contexte sans
clause de secret, un coup de pouce qui écrit la réponse) et quatre que seul le
NAVIGATEUR voit — la chasse fixe retirée des cases (il nomme l'encre :
« Arial »), la ligne verte rangée À DROITE au lieu de dessous, les coups de
pouce dépliés d'emblée, et la ligne écrite qui ne défile plus —, jsdom restant
vert à bon droit sur ces quatre-là. Un sabotage a montré un trou du CONTRÔLE
avant la page : « la ligne juste fuit en soutien » faisait LEVER le contrôle
sur un bouton disparu (« Cannot read properties of null ») au lieu de nommer
quoi que ce soit — un contrôle qui plante ne dit rien du défaut visé, et il
garde son bouton désormais.

**Le print est écrit en entier, et seuls les NOMS des variables manquent.**
{python-placer-variables} (Seconde, 5.9, demande de Turquet, septembre 2026 :
« créer un exercice comme le pdf ») est l'exercice 10 du carnet, et il FERME
le thème 5 — ajouté en dernier, il ne renumérote rien. « On considère la
variable prenom="Mathéo" et la variable note=14. Compléter LOGIQUEMENT avec
les noms des variables note et prenom le programme ci-dessous et l'exécuter. »
Le programme est donné entier, print compris ; l'élève ne tape que les noms,
dans les trous de `print("la note de ", …, " est de ", …, "sur 20")`.
**CE QU'IL AJOUTE AUX AUTRES EST LA LECTURE** : le 5.1 fait PRÉDIRE ce qu'un
print affiche, le 5.7 et le 5.8 font ÉCRIRE la ligne entière ; ici la ligne est
écrite, et ce qui se travaille n'est plus la forme de print — les guillemets,
la virgule, les parenthèses — mais le TEXTE juste avant une case, qui dit
laquelle des variables on attend là.
**LE RISQUE PROPRE EST L'INTERVERSION, ET ELLE EST SILENCIEUSE** : deux
variables échangées donnent un programme qui s'exécute SANS la moindre erreur
et qui affiche « la note de  14  est de  Mathéo sur 20 ». Rien ne rougit côté
Python — c'est la PHRASE qui n'a plus de sens, et c'est exactement pourquoi la
fiche demande de l'exécuter. La chaîne des portes est donc celle de la fiche
(compléter, EXÉCUTER, puis vérifier — le motif du 5.7), et exécuter ne révèle
rien que l'élève n'ait posé : il LIT la phrase que ses variables produisent.
**LE DIAGNOSTIC NE DONNE JAMAIS LA RÉPONSE, et c'est ce qui le sépare de celui
du 5.8** : là-bas la consigne nomme déjà la variable de chaque ligne, ici elle
EST la réponse. L'interversion se nomme donc par son fait prouvable — « à cet
endroit il affiche « 14 », juste après « la note de » » — et jamais par la
variable attendue ; les autres refus, qui portent sur l'ÉCRITURE et non sur le
choix, disent tout : la valeur recopiée à la main, le nom entre guillemets, la
majuscule, la variable inconnue, le calcul, la virgule dans la case. Le contrôle
exige ce bord sur chaque tirage, SAUF là où le texte de l'énoncé nomme
lui-même la variable (« ans, taille : » annonce taille) — c'est l'énoncé qui le
veut, et le taire aurait fait rougir une page juste.
**TOUT EST REPRIS, RIEN N'EST RECOPIÉ** : les variables et leurs valeurs
viennent de PY_JEUX — le jeu partagé avec le 5.1, le 5.7 et le 5.8 —,
l'interpréteur est pyRun, la coloration pyColorie, l'écriture des valeurs
pyRep, le cadre et les numéros du programme ceux du 5.7 (pyx-prog, pyx-ligne,
pyx-num). Les PHRASES, elles, sont propres à l'exercice : les libellés de
PY_JEUX nomment une variable isolée, quand il faut ici une phrase dont chaque
morceau annonce le trou qui le suit. Deux par jeu au moins, et elles ne
commencent pas par la même variable — sans quoi l'élève apprendrait le rang au
lieu de lire (sonde sur 1800 questions tirées : un texte en premier 53 fois sur
100, un nombre 47).
**LES TEXTES DE LA FICHE SONT REPRIS AU CARACTÈRE PRÈS, espaces comprises** :
« la note de » et « est de » y portent leurs espaces de frappe, si bien que
Python affiche DEUX espaces là où le carnet en a écrit une de trop. C'est ce
que le carnet donne, c'est ce que l'élève tape chez lui, et la page doit montrer
ce que Python fait vraiment ; les phrases du tirage, elles, sont écrites
proprement — l'espace que print met entre deux arguments suffit. Un arbitrage
nommé, pas un oubli.
**LE JUGE COMPARE LA VALEUR AFFICHÉE, ET EXIGE UNE VARIABLE** : chaque case est
exécutée SEULE — les affectations, puis print(ce que la case porte) — et sa
valeur doit être celle qu'on attend à cet endroit ; le jeton doit être un NOM
nu, sans quoi « 14 » recopié à la main afficherait la bonne chose sans rien
apprendre (la leçon du 5.7). Juger sur la VALEUR et non sur le nom est ce qui
rend le verdict honnête : deux variables de même valeur seraient toutes deux
défendables, et la page les accepterait toutes deux.
**ET C'EST LE CONTRÔLE QUI EXIGE QUE LE TIRAGE LES GARDE DISTINCTES** : un garde
n'y écarterait JAMAIS rien — un entier, un décimal à décimale non nulle et un
texte ne s'écrivent jamais pareil (0 sur 2400 questions mesurées) — et un
garde-fou qui n'écarte rien fait croire qu'on vérifie quelque chose. Le banc
exige de même, tirage après tirage, qu'un texte précède chaque trou et que
chaque variable du programme paraisse exactement une fois dans la phrase : sans
le premier, rien ne dirait quelle variable on attend ; sans le second, l'énoncé
parlerait d'une variable qu'il n'a pas.
Une case VIDE n'est jamais peinte : la vérification la redemande, sans rien
colorer ni verrouiller (la règle de {placer-image}) — et le programme incomplet,
lui, ne s'exécute pas : la console montre l'erreur de Python et l'indication dit
combien de cases manquent. Aucune correction au fil de la frappe
(`soutienEnDirect.sans`) : un nom se juge écrit, pas lettre par lettre — « not »
serait déclaré faux le temps de taper « note ».
Deux bancs, la répartition habituelle : jsdom tient la fiche épinglée — si elle
ne passe pas au juge, c'est le juge qui a tort —, le tirage (400 séances), le
juge et son diagnostic cas par cas, les portes, la case vide, le soutien, les
branchements, et compare l'interpréteur à un vrai python3 sur 807 programmes,
l'INTERVERSION comprise : un programme que CPython accepte doit être accepté par
la page, et c'est là tout le piège. Le NAVIGATEUR (« 6 tricies octies », déclaré
par `pythonPlacerVariables` dans `tests/profils.js`) mesure ce que jsdom ne voit
pas — la ligne de print RENDUE d'un seul tenant, ses cases à la chasse et à la
taille du code qui les entoure, un VRAI clic sur « Vérifier » fermé qui ne juge
rien, les noms TAPÉS au clavier (Entrée exécute), la console qui montre la phrase
intervertie sans la moindre erreur, l'encre RENDUE des deux verdicts sur la même
question (l'une bleue, l'autre rouge : c'est la règle « chaque case se juge
seule », et seule une couleur rendue la montre), la bonne variable en VERT à côté
de la case fausse, et le téléphone, où la ligne DÉFILE au lieu d'être coupée. Les
contrôles universels des deux bancs ont couvert l'exercice au premier passage
sans rien déclarer.

**ET LA CASE A LA PLACE DU NOM LE PLUS LONG — la leçon du 5.5, reprise avant
qu'elle ne coûte quoi que ce soit** : sa largeur se pose en « ch », et la page
étant en `box-sizing:border-box` ces ch comprendraient le rembourrage et la
bordure. Mesuré dans un vrai Chromium : 81 px de place pour un nom de 60,4 px
en `content-box` (20,6 px de marge), 65 px en border-box (4,6 px). La page ne
coupait donc RIEN — le sabotage du box-sizing reste vert et dit vrai —, mais
elle ne tenait que par ces 4,6 px : en content-box, les ch redeviennent la
place du TEXTE. Le banc navigateur mesure le nom au CANEVAS, dans la police
EFFECTIVE de la case (la mesure du 6.3), et AFFICHE la marge la plus serrée à
chaque exécution : une police ou un nom plus long la verront fondre avant de
la faire rougir.

**Vingt-cinq sabotages, vingt-trois rougissant en nommant leur défaut** —
dix-neuf au banc jsdom (le juge qui n'exige plus la bonne valeur, celui qui n'exige plus
une VARIABLE, le diagnostic qui donne la réponse, un texte de la fiche changé,
la case vide peinte, la bonne variable qui fuit en soutien, « Vérifier »
cliquable d'emblée, les trois jeux tirés avec remise, la fiche qui n'ouvre plus
la séance, deux variables de même valeur, un trou sans texte devant lui, une
phrase qui perd une variable, le contexte sans clause de secret, l'exercice
sorti du thème, le bouton des tables revenu, le soutien qui juge à la frappe, le
rappel qui n'enseigne plus l'interversion, une case qui cesse d'être comptée,
les cases jugées ENSEMBLE) et quatre que seul le NAVIGATEUR voit — la chasse
fixe retirée des cases, la ligne de print qui se REPLIE au lieu de défiler, la
bonne variable posée SOUS la case au lieu d'à côté, et la cellule rétrécie, où
la ligne ne tient plus à 1400 px —, jsdom restant vert à bon droit sur ces
quatre-là.
**LES DEUX VERTS DISENT VRAI, et chacun apprend quelque chose.** Le box-sizing
de la case, ci-dessus : la page ne coupait rien, elle ne tenait qu'à 4,6 px près.
Et le profil qui cesse de déclarer l'exercice ne fait pas rougir le banc jsdom,
il le fait s'afficher « non applicable » — c'est la convention du projet (« un
contrôle qui ne s'applique pas se déclare, il ne se retire pas »), la ligne est
IMPRIMÉE à chaque exécution, et les contrôles universels couvrent l'exercice
quoi qu'il arrive.
**Quatre leçons de campagne, toutes déjà écrites ailleurs et toutes repayées
ici.** Quatre sabotages se sont posés sur des lignes que le 5.8 porte AU
CARACTÈRE PRÈS — la garde des cases vides, la branche du soutien, la ligne de
`pyvMaj`, la peinture des verdicts : un sabotage se pose sur une ancre PROPRE à
sa cible, et le mot « case » (le 5.8 dit « ligne ») suffit à la rendre unique.
Un cinquième était écrit avec des apostrophes TYPOGRAPHIQUES : il posait un
texte littéral au lieu d'interpoler la variable, et ne mesurait rien. Un sixième
était IMPOSSIBLE — il retirait de `checkPYV` un garde que rien n'atteint, quand
le contrôle mesure le BRANCHEMENT dans `liveCheckCurrent` ; rejoué là, il
rougit.
**Et le dernier a frappé le VOISIN, exactement comme le 5.6 en son temps** :
`checkPYV` contient `checkPY`, et le contrôle du 5.1 — dont l'ancre était le
nom NU — rougissait sous SON nom pour un défaut du 5.9. Son ancre vise
désormais l'APPEL, parenthèse comprise. Un contrôle qui s'affiche sous le nom
d'un autre est pire qu'un contrôle sans nom.
**Changer les valeurs, et tout ce qui se calcule SUIT.** {python-changer-valeurs}
(Seconde, 5.11, demande de Turquet, septembre 2026 — « en seconde faire un
exercice comme le pdf ») est l'exercice 12 du carnet : `a = 6`, `b = 5`,
`somme = a + b`, `produit = a * b`, deux `print`, et ses deux consignes —
« a) Exécuter le programme ci-dessous. b) Changer les valeurs des variables
a et b et exécuter à nouveau. » **Il a FERMÉ le thème 5, et ce bord a été
RETOURNÉ plutôt que retiré** — le QUATRIÈME à l'être, après le 5.8, le 5.9 et
le 5.10 : {python-operations} le suit depuis septembre 2026, et il vit
désormais en 5.11, entre {python-tableau-valeurs} et lui.
**CE QU'IL FAIT TRAVAILLER EST LA VARIABLE CALCULÉE, et aucun exercice du
thème ne la posait** : partout ailleurs une variable reçoit un LITTÉRAL
(`note = 12`, `prenom = "Louane"`). Ici `somme = a + b` range le RÉSULTAT du
calcul, pas le calcul — et tout ce qui en découle suit quand a et b changent.
C'est ce que le b) du carnet fait voir, et c'est la moitié la plus importante
de l'exercice.
**L'ORDRE DU CARNET EST RENVERSÉ, comme au 5.1** : sur un notebook le
professeur est à côté ; ici, un bouton cliquable avant la réponse
transformerait la question en recopie. L'élève PRÉDIT ce que le programme va
afficher — la somme et le produit, dans deux cases —, puis « Exécuter » se
débloque et il voit. « Question suivante » attend l'exécution : voir le
programme tourner est le a) de la fiche, pas une option ; et en soutien une
copie fausse le laisse verrouillé, la sortie ÉTANT la réponse.
**DEUX VISAGES, LES DEUX TEMPS DE LA FICHE** : « donne » (le a) — a et b sont
ÉCRITS par la page ; « change » (le b) — les deux premières lignes portent des
CASES, pré-remplies avec les valeurs d'origine, et c'est l'élève qui les
change, comme on modifie une ligne dans un notebook. La séance ouvre sur la
fiche du carnet épinglée (visage « donne », a = 6 et b = 5), les suivantes
sont en « change » : l'ordre du carnet, et PCV_NB en est la structure, pas un
réglage — `tests/profils.js` en est la seconde source.
**LA CONSIGNE « CHANGE LES VALEURS » EST TENUE PAR L'ÉTAT DU BOUTON** (le
motif de {placer-image}) : « Vérifier » ne juge RIEN tant que les deux cases
ne portent pas un entier, ou tant qu'aucune des deux valeurs n'a bougé — et le
message dit lequel des deux manque, sans rien peindre : rouge veut dire FAUX,
jamais « pas fini ». Les valeurs de a et b ne sont PAS des réponses et ne
comptent dans aucune note : la fiche dit « changer », elle ne dit pas
« changer en 12 ».
**LE RISQUE PROPRE EST SILENCIEUX** : la phrase de prédiction reprend le texte
des `print` AVEC LES VALEURS COURANTES, et elle se réécrit à chaque frappe.
Figée, elle ferait prédire sur des valeurs que le programme ne porte plus —
une lecture juste comptée fausse, le pire défaut du projet : la leçon du
numéro d'exercice de `show()`, transposée. Le banc jsdom l'exige, et le banc
navigateur la mesure sous un VRAI clavier.
**Et le contrôle de la phrase cherchait un NOMBRE comme on cherche un
MORCEAU DE TEXTE** : vider la case de a devait faire disparaître a de la
phrase, et l'on vérifiait que « 1 » n'y était plus — or « … et 12 » le
contient. Un tirage sur quelques-uns (a d'un chiffre, b qui l'écrit) rougissait
une page juste, et l'action GitHub l'a montré sur une pull request qui ne
touchait pas à cet exercice (septembre 2026). Le contrôle exige désormais le
nombre ENTIER, non collé à un autre chiffre ; le tirage forcé a = 1, b = 12
rougit avec l'ancienne lecture et passe avec la nouvelle. **Un contrôle
intermittent est un contrôle qui parle d'autre chose** — la leçon du barème,
retombée ici.
**LA VALEUR ATTENDUE N'EST JAMAIS RANGÉE À CÔTÉ DE LA QUESTION** : elle est
lue dans `pyRun(pcvProg(…)).env` — la fonction MÊME qui exécute le programme
sous le bouton —, si bien que la correction ne peut pas contredire la console.
La question ne porte que les noms, les valeurs de départ et le visage ; le
contrôle refuse tout autre champ. Et **la valeur n'est jamais presque bonne**
— la doctrine de `pyTexteProche` prise du côté des nombres : les espaces ne
comptent pas, un chiffre de trop est FAUX.
**LES ZÉROS DE TÊTE SONT REFUSÉS, et c'est une divergence évitée plutôt que
subie** : `007` est une erreur de syntaxe en Python 3, quand l'interpréteur de
la page, lui, l'accepterait — le banc, qui compare à un vrai CPython, l'aurait
nommée. Une valeur est donc un entier de quatre chiffres au plus, signe
compris : le produit le plus grand reste très en deçà de ce que l'interpréteur
sait faire, et un négatif ou un zéro restent du Python valide, que l'exercice
accepte.
**LE BOUTON DES TABLES EST LÀ, et c'est le seul exercice Python qui l'ait** :
`produit = a * b` est un calcul de table, et le bouton n'est proposé que là où
il SERT. Les sept autres sont dans `TABLES_SANS` ; celui-ci n'y entre pas, et
les deux sources le disent.
**Aucune correction au fil de la frappe** (`soutienEnDirect.sans`) : colorer
la prédiction pendant qu'on la tape la transformerait en tâtonnement — l'élève
corrigerait jusqu'au bleu sans jamais prédire, et prédire EST l'exercice.
C'est l'argument du 5.1 (« à quatre propositions, il suffirait d'essayer »),
transposé à une case qu'on tape.
Deux bancs, la répartition habituelle : jsdom tient la fiche épinglée (si elle
ne passe pas au juge, c'est le juge qui a tort), la lecture d'une valeur, le
tirage et ses deux visages, les trois portes, la phrase qui suit, la case vide
jamais peinte, le soutien, les branchements, et compare l'interpréteur à un
vrai CPython ; le NAVIGATEUR (« 6 tricies decies », déclaré par
`pythonChangerValeurs` dans `tests/profils.js`) mesure ce que jsdom ne voit
pas — les six lignes du programme RENDUES à chasse fixe avec les cases de
valeur à la MÊME taille que le code, la case de prédiction à la taille des
nombres de sa phrase (le contrôle universel ne mesure que les `math-field`, et
celles-ci sont des `input`), un VRAI clic sur « Exécuter » verrouillé qui ne
fait rien, les valeurs TAPÉES au clavier et la phrase qui les suit sous les
doigts, l'encre RENDUE des verdicts, la console, et la page qui ne déborde pas
sur un téléphone.
**Vingt-trois sabotages au banc jsdom et trois au navigateur**, vingt-cinq
rougissant en nommant leur défaut. **Deux sont d'abord restés VERTS, et aucun
des deux n'était un contrôle mort** : « la correction au fil de la frappe »
posait sa copie avec une case VIDE, or une case vide arrête la vérification
avant toute peinture — le sabotage ne pouvait pas atteindre ce qu'il visait,
et la copie du contrôle est ENTIÈRE depuis ; et « la phrase ne se replie plus
sur un téléphone » disait vrai — à 390 px la phrase la plus longue tient sans
repli, le `flex-wrap` est une ceinture et non un garde-fou éprouvé. Le dire
vaut mieux que de le taire.
**DEUX DÉFAUTS ONT ÉTÉ TROUVÉS EN RELECTURE, qu'aucun banc n'aurait
nommés** : la description de la carte passe par `esc(numeros(desc))`, donc les
balises `<code>` que j'y avais écrites se seraient affichées EN TOUTES LETTRES
à l'élève — le contrôle universel des gabarits ne vise que `${…}` et les
`{identifiant}` connus ; et le signe moins TYPOGRAPHIQUE, celui qu'affiche le
pavé des tablettes, était refusé par le juge, ce qui aurait compté fausse une
réponse juste.
**ET TROIS FUSIONS DE `main` L'ONT RENUMÉROTÉ, avec les trois collisions
que le projet connaît.** {python-placer-variables} puis
{python-tableau-valeurs} sont arrivés sur `main` pendant la préparation de la
branche et ont pris le 5.9 et le 5.10 : celui-ci ferme le thème en **5.11**, et
la section du banc navigateur est descendue de « nonies » à « **decies** », le
numéro revenant chaque fois au premier arrivé. **`APP_VERSION` est la collision
la plus silencieuse des trois** : elle a monté à 179, puis 180, puis **181**
quand la bulle « Comprendre mon erreur » l'a posée à 180 de son côté — or deux
écritures du MÊME nombre ne font aucun conflit textuel, et rien ne le dit. Les
trois numéros se relisent donc À LA MAIN à chaque fusion : celui de l'exercice,
celui de la section du banc, et celui de la version.
**Et les deux pièges de la fusion « les deux côtés ont ajouté » sont retombés
tels quels** : la ligne `RAPPELS` s'est retrouvée
DÉCLARÉE DEUX FOIS et l'écran de {python-placer-variables} n'était plus
REFERMÉ — ses trois lignes de fermeture étaient communes aux deux blocs, et
« garder les deux » ne les a gardées qu'une fois. Aucun marqueur de conflit ne
le disait ; c'est `npm test` qui a nommé les deux. **Un troisième s'y est
ajouté, et c'est le piège d'ETQ_W** : `RAP_PCV` s'est retrouvé APRÈS le
`RAPPELS` qui le lit — une constante ne se hisse pas, et la page entière
mourait au chargement. **Et mon propre remplacement a frappé le VOISIN** : le
libellé « il FERME le thème 5 » est le même, au caractère près, dans le
contrôle de {python-placer-variables} — un remplacement se pose sur une ancre
PROPRE à sa cible, la leçon d'{antecedents-droite}, retombée dans un fichier
de banc. Le bord du 5.9 a été RETOURNÉ, pas retiré : il ne ferme plus le
thème, il vit après {python-deux-lignes} — et celui du 5.10 l'a été à son tour
à la fusion suivante.

**Un libellé qui promet un CALCUL ment sur la variable qu'il annonce.**
Signalé par Turquet (septembre 2026) sur le 5.9 : « je ne comprends pas
pourquoi il y a "sa moyenne" dans la phrase ». Le jeu des notes écrivait
« la 1ère note de Maëlys est 16 et sa moyenne est 18.4 sur 20 » — or `note2`
est la 2ème note, et 18,4 n'est la moyenne de rien : la page affirmait une
fausseté arithmétique dans un cours de mathématiques.
**LA SONDE A MESURÉ AVANT TOUT CORRECTIF, ET ELLE A ÉLARGI LE SIGNALEMENT** :
le mensonge vivait dans QUATRE exercices, par le même libellé de `PY_JEUX` —
400 questions sur 400 au 5.9 (ses DEUX phrases du jeu des notes), 92 sur 400
séances au 5.1 (« la moyenne est : 16.8 » sous un « note1 = 13 » affiché deux
lignes plus haut), 64 au 5.7 et 134 au 5.8. Un défaut vu dans un coin se
corrige PARTOUT.
**AU 5.9 IL EST PIRE QU'AILLEURS, et c'est ce que le signalement dit** : le
texte devant la case EST la question — « et sa moyenne est » réclame une
grandeur qu'AUCUNE variable ne porte, et l'élève qui raisonne juste ne peut pas
répondre. Les deux phrases du jeu disent maintenant « et sa 2ème note est » et
« 1ère note : … 2ème note : », et le libellé partagé « la deuxième note est : ».
**LES NOMS NE BOUGENT PAS, et c'est un arbitrage nommé** : renommer `note2` en
`moyenne` aurait rendu la phrase vraie et DÉTRUIT le piège du 5.8, dont tout le
sujet est de transposer une ligne modèle entre trois variables qui SE
RESSEMBLENT (note1, note2, prenom). On corrige les LIBELLÉS, jamais les
variables — les notes déjà obtenues ne bougent pas non plus, elles portent
l'identifiant.
**DEUX BORDS AU CONTRÔLE, ET N'EN TENIR QU'UN NE TIENT RIEN** : aucun libellé
des quatre exercices ne nomme une grandeur CALCULÉE (moyenne, somme, total,
produit, différence, écart) ; et aucun programme tiré ne porte d'opérateur —
c'est ce second bord qui DONNE SA RAISON au premier et l'empêche d'être une
liste noire : ces programmes affectent puis affichent, donc toute valeur montrée
est une valeur DONNÉE, jamais dérivée d'une autre. Le jour où un tirage
calculerait vraiment, il rougirait, et la règle serait à revoir plutôt qu'à
contourner. Le contrôle COMPTE ce qu'il relit — 44 libellés, 600 programmes —
et le DIT s'il n'a rien à mesurer : une collecte devenue muette le rendrait vert
sur un mensonge.
**Aucun contrôle du NAVIGATEUR, et le dire vaut mieux que de le taire** : un
libellé est une chaîne, et la phrase se lit dans le DOM — jsdom la voit, un vrai
Chromium n'en dirait pas plus. Six sabotages, chacun rougissant en nommant son
défaut : le libellé de `PY_JEUX` remis (« PY_JEUX[0] note2 promet un calcul que
le programme ne fait pas »), chacune des DEUX phrases du 5.9 remise (il nomme
`PYV_PHRASES[0][0]` puis `[0][1]` — n'en tenir qu'une ne tiendrait rien), un
programme qui calcule (le bord opposé, qui nomme l'opérateur ET le programme),
et les deux gardes « le contrôle ne mesure rien » — la collecte des phrases
débranchée (23 libellés au lieu de 44) et une source de programmes débranchée
(480 au lieu de 600).
**ET LA FUSION A LAISSÉ DEUX PAGES SOUS LE MÊME NUMÉRO — la collision qu'un
`git merge` ne signale pas.** Pendant que cette branche se faisait,
{python-changer-valeurs} est arrivé sur `main` en **v181** ; la branche, partie
d'un `main` à 180, avait bumpé vers 181 elle aussi. Les deux côtés écrivant la
MÊME valeur sur la MÊME ligne, git n'a vu aucun conflit : la fusion est passée
sans un mot, et 181 a désigné deux pages de Seconde différentes — exactement ce
que la règle 4 interdit (« ce numéro permet de savoir d'un coup d'œil quelle
version est ouverte »). La règle des collisions du projet tranche sans rien
peser : le premier arrivé garde, le second prend le suivant — cette page passe
en **182**.
**ET C'EST LA VÉRIFICATION DE LA PUBLICATION QUI L'A NOMMÉE, pas un banc** :
`APP_VERSION` lu sur la page en ligne disait déjà 181 AVANT que GitHub Pages
n'ait reconstruit, si bien qu'il ne prouvait RIEN — c'est en cherchant le
LIBELLÉ corrigé que la publication s'est constatée, et la contradiction (181
avec les anciens libellés) qui a mis la collision au jour. **On ne vérifie pas
une mise en ligne sur un numéro qu'on vient de poser** : on la vérifie sur ce
que la modification a CHANGÉ. Un numéro qui n'a pas bougé passe pour une page
qui n'a pas bougé, et l'inverse est tout aussi vrai.

**Les quatre opérations dans un programme : on exécute, on CHANGE a et b, puis
on complète.** {python-operations} (Seconde, 5.12, demande de Turquet, septembre
2026 : « faire un exercice en seconde comme les 2 images ») ferme le thème 5 —
ajouté en dernier, il ne renumérote rien. C'est l'exercice 12 du carnet et sa
suite, en quatre temps : a) exécuter un programme qui calcule la SOMME et le
PRODUIT de deux variables ; b) CHANGER les valeurs de a et de b et exécuter à
nouveau ; c) le compléter pour qu'il affiche EN PLUS la différence et le
quotient de a par b ; d) le tester en changeant les valeurs.
**CE QU'IL AJOUTE AUX DEUX EXERCICES D'AVANT EST TOUT LE SUJET** : le 5.7 et le
5.8 font écrire des lignes d'AFFICHAGE sur des variables déjà affectées ; ici la
variable naît d'un CALCUL — `difference = a - b` —, et c'est la première fois
que l'élève écrit une opération dans un programme. D'où DEUX familles de cases :
l'EXPRESSION à droite du signe égal (la page écrit le nom, comme le carnet, qui
n'y laisse que des points de suspension) et la LIGNE D'AFFICHAGE entière, sur le
modèle des deux déjà écrites.
**LE COURS EST LE a) ET LE b) DE LA FICHE, SUR SON PROPRE ÉCRAN** (le motif du
5.7) : le programme de la première image, dont a et b sont deux CASES.
« J'ai compris » ne s'ouvre qu'après DEUX exécutions à valeurs DIFFÉRENTES — le
b) est tenu par l'ÉTAT du bouton et non par une consigne qu'on peut ne pas lire
(la leçon de {placer-image}). Exécuter une fois ne montre rien : c'est le
CHANGEMENT qui fait voir que le programme calcule au lieu de recopier. Une
valeur qui n'est pas un nombre reçoit l'erreur de Python, comme dans un vrai
carnet, et ne compte pas pour un essai.
**LE JUGE NE COMPARE JAMAIS À UNE ÉCRITURE : il EXÉCUTE.** Une expression est
juste si la variable prend la bonne valeur — `a - b`, `a-b`, `(a-b)`,
`0 + a - b` passent toutes. Refuser une écriture juste serait le pire défaut du
projet, par la porte d'un exécuteur.
**ET LA SECONDE MÉTHODE EST LE d) DE LA FICHE** : on rejoue le calcul avec un
AUTRE couple (a, b) et on exige qu'il SUIVE. `difference = 8` donne la bonne
valeur une fois et ne suit pas ; `print("La différence de",10,"et",2,…)` non
plus. C'est la doctrine de {python-afficher-variable}, et c'est exactement ce
que le d) demande à l'élève de faire — **la page le lui MONTRE d'ailleurs une
fois sa copie juste**, son programme rejoué sous d'autres valeurs. Le second
couple est CHERCHÉ et non supposé : il faut que les QUATRE valeurs changent,
sans quoi le rejeu n'écarterait rien (avec a = 10 et b = 2, le couple 9 / 3
garde la somme 12), et le contrôle l'exige tirage après tirage.
**CHAQUE CASE SE JUGE SEULE** : une ligne d'affichage est jugée sur les calculs
TÉMOINS, jamais sur ceux de l'élève — sans quoi une expression fausse ferait
rougir l'affichage qui la lit, et l'élève paierait deux fois la même erreur. Les
deux lignes d'affichage suivent la règle des paires d'{antecedent-nombre}
(`pydApparier`, la fonction MÊME de {python-deux-lignes}) : rien à l'écran ne dit
quelle case porte laquelle, l'ordre est donc libre. Les deux EXPRESSIONS, elles,
sont ancrées à leur nom, que la page écrit devant la case.
**LE PROGRAMME DU JUGE D'UNE EXPRESSION S'ARRÊTE À LA LIGNE JUGÉE**, et la sonde
l'a montré avant le premier contrôle : `difference = somme` levait une NameError
sur une variable qui existe pourtant trois lignes plus haut, et le diagnostic
accusait une majuscule (« la variable s'appelle « somme », pas « somme » »). Les
calculs qui PRÉCÈDENT sont là, ceux qui suivent non — c'est ce que Python voit à
cet endroit — et le diagnostic nomme alors la vraie erreur : le calcul donne la
somme. La même sonde a montré un second défaut : `"a - b"` entre guillemets
recevait « ton calcul ne suit pas quand a et b changent » alors qu'il ne donne
même pas la bonne valeur ; ce message-là ne se prononce plus que sur une valeur
JUSTE, et le texte entre guillemets a sa branche.
**LE TIRAGE GARANTIT QUE a EST UN MULTIPLE DE b**, et ce n'est pas une
coquetterie : le quotient tombe alors juste et Python l'écrit quand même avec un
point — `5.0` — ce qui EST la leçon du visage décimal du {python-affichage} ;
sans cette garantie, `7 / 3` afficherait 2.3333333333333335 et la question ne
parlerait plus que de flottants. La fiche du carnet respecte d'elle-même la
règle (a = 10, b = 2), et elle est ÉPINGLÉE en première question. Les deux
autres questions écrivent les deux opérations restantes, si bien que chacune des
quatre est écrite au moins une fois dans la séance et sert de modèle au moins
une fois ; les trois paires restent deux à deux distinctes, et les trois couples
(a, b) aussi. Sonde : 400 séances, 58 couples distincts, aucun tirage sans
second couple.
**TOUT EST REPRIS, RIEN N'EST RECOPIÉ** : l'interpréteur est `pyRun`, la
tolérance des textes `pyTexteProche` et `pyEcart`, les erreurs d'une ligne
`pyxDiagErreur` (à qui l'on passe la liste des variables du programme, le
paramètre que le 5.8 lui avait appris), la règle des paires `pydApparier`, le
cadre des coups de pouce `pyPoucesHTML`, et le programme se dessine avec les
classes du 5.7 (`pyx-prog`, `pyx-ligne`, `pyx-num`, `pyx-l1`, `pyx-in`) : trois
feuilles de styles auraient fini par diverger, et trois exercices voisins se
seraient dessinés différemment sous les yeux de l'élève.
**ET C'EST LÀ QUE LE BANC NAVIGATEUR A TROUVÉ UN DÉFAUT QUE jsdom NE POUVAIT PAS
VOIR** : la règle qui pose la bonne écriture en vert SOUS la case — celle que le
5.7 avait gagnée sur une capture — nomme ses hôtes un par un
(`#pyxHost`, `#pydHost`), et l'écran neuf n'y était pas : le badge se rangeait à
DROITE de la case, d'où il sort de l'écran sur un téléphone. Une liste de
sélecteurs tenue à la main dérive, et c'est le RECTANGLE rendu qui l'a dit.
**Deux contrôles d'à côté ont bougé, et aucun n'a été retiré.** Celui des
fractions plates des rappels rougissait sur `a / b` : **une barre de division
dans une balise `code` est du CODE, pas une fraction** — c'est l'opérateur que
l'élève tape, et l'empiler serait lui montrer autre chose que ce qu'il écrira.
Il retire donc les balises `code` avant de chercher, exactement comme le
contrôle des numéros en dur le fait depuis {python-types} ; une vraie fraction
posée dans la PROSE rougit toujours. Et le bord du 5.8 (« il FERME le thème 5 »)
a été RETOURNÉ, pas retiré : il vit maintenant entre {python-completer} et
{python-operations} — un bord retiré ne dit plus rien, un bord retourné dit la
règle du jour.
**Et la fusion de `main` a présenté les TROIS collisions que ce fichier nomme,
ensemble** : {python-placer-variables} est arrivé en 5.9 pendant la préparation
de la branche — celui-ci ferme le thème en 5.10 ; `APP_VERSION` y était déjà à
178, le numéro que cette branche écrivait aussi (deux écritures du MÊME nombre
ne font aucun conflit textuel, git garde la valeur et rien ne le dirait) → 179 ;
et le numéro de section du banc navigateur « 6 tricies octies » était pris → le
mien prend « nonies », le numéro revenant au premier arrivé. Le bord « il FERME
le thème 5 » de {python-placer-variables} a été RETOURNÉ à son tour, comme celui
du 5.8 l'avait été avant lui. La zone n'a PAS été recousue hunk par hunk : on
repart du fichier de `main` et on y REPOSE ses blocs COMPLETS, à des ancres
vérifiées une par une — c'est ce qui a montré que la ligne `const RAPPELS` est
COMMUNE aux deux blocs et qu'un « garder les deux » l'aurait déclarée DEUX fois.
Et mon propre remplacement a frappé le VOISIN : le libellé « il FERME le thème 5,
numéroté 5.9 » est le même, au caractère près, dans le contrôle de
{python-placer-variables} — une ancre se choisit PROPRE à sa cible, ici le corps
qui lit `RAPPELS.pop`.
**Puis une SECONDE fusion a présenté les TROIS MÊMES collisions, et la règle a
tranché sans qu'on ait à réfléchir** : {python-tableau-valeurs} est arrivé en
5.10 — celui-ci ferme donc le thème en **5.11** —, `APP_VERSION` était passée à
180 → 181, et « 6 tricies nonies » était pris → « decies », le numéro revenant
au premier arrivé. Le bord « il FERME le thème 5 » de {python-tableau-valeurs} a
été RETOURNÉ à son tour — il est le TROISIÈME à l'être, après le 5.8 et le 5.9 :
un bord retiré ne dit plus rien, un bord retourné dit la règle du jour. Et
l'ancre a frappé le VOISIN une seconde fois, au même endroit : « il FERME le
thème 5, numéroté 5.10 après {python-placer-variables} » était le même libellé,
au caractère près, dans les DEUX contrôles — l'assertion du script l'a refusé
(« trouvé 2 fois, attendu 1 ») au lieu de saboter le voisin, et le remplacement
se pose désormais dans la TRANCHE de chaque contrôle, bornée par sa propre
`function`. Deux branches qui ajoutent un exercice au même thème le même jour
produisent cette collision à CHAQUE fois : ce n'est pas un accident, c'est ce
qu'il faut relire au moment de refusionner `main`.
**Puis une TROISIÈME fusion, et la règle n'a plus rien coûté** :
{python-changer-valeurs} est arrivé en 5.11 — celui-ci ferme donc le thème en
**5.12** —, `APP_VERSION` était passée à 181 → 182, et « 6 tricies decies »
était pris → « undecies ». Le bord « il FERME le thème 5 » de
{python-changer-valeurs} a été RETOURNÉ à son tour, le QUATRIÈME. **Et la
CINQUIÈME collision du même jour n'est pas une collision de plus, c'est la
même** : deux exercices écrits sur le même carnet, le 12, arrivés par deux
branches — le nôtre le prolonge (c) et d)), l'autre s'arrête à son b). Les deux
gardent leur place, et les deux lignes du carnet se lisent à la suite dans le
menu. La leçon qui reste est celle des blocs COMPLETS : à la troisième fusion,
les huit conflits de `secondes.html` se sont résolus sans une seule recouture
hunk par hunk — le `const RAPPELS` commun aux deux blocs, la ligne
`return {nombre:'', contexte:c};` commune aux deux contextes et la liste des
rendus enveloppés étaient exactement là où les deux fusions précédentes les
avaient laissées.
**Deux bancs, la répartition habituelle.** jsdom tient les deux programmes des
images épinglés (s'ils ne passent pas au juge, c'est le juge qui a tort), le
juge cas par cas — quinze calculs faux et quatorze lignes d'affichage fausses,
chacun avec le mot que son diagnostic doit porter —, la seconde méthode, le
tirage sur 400 séances, les portes, la case vide, le soutien, le contexte du
modèle, et il compare l'interpréteur à un vrai CPython sur 671 programmes. Le
NAVIGATEUR (« 6 tricies undecies », déclaré par `pythonOperations` dans
`tests/profils.js`) mesure ce que jsdom ne voit pas : les deux cases de valeur
du cours sur la ligne de leur nom, une VRAIE frappe dans a et b puis un vrai
clic qui ouvre la porte, les coups de pouce qui S'OUVRENT au clic, les six
lignes écrites et les quatre cases à chasse fixe et à la MÊME taille, la case
COURTE du calcul posée sur la ligne de son nom, un VRAI clic sur « Vérifier »
fermé qui ne juge rien, l'encre RENDUE des verdicts sur la même question — une
rouge et trois bleues, ce que seule une couleur rendue montre —, le rejeu mesuré
au RECTANGLE, et la page qui ne déborde pas sur un téléphone.
**Vingt et un sabotages, chacun rougissant en nommant son défaut** — dix-huit au
banc jsdom (le second couple qui reprend une valeur, chacune des deux secondes
méthodes débranchée, la variable employée qui n'est plus exigée, la règle des
paires débranchée, a qui n'est plus multiple de b, les quatre opérations perdues,
la fiche qui n'ouvre plus la séance, la porte ouverte après une exécution, une
exécution en erreur comptée pour un essai, « Vérifier » cliquable d'emblée, la
case vide peinte, le soutien qui révèle, le rejeu retiré, un affichage jugé sur
les calculs de l'élève, l'exercice sorti du thème 5, la clause de secret perdue,
le diagnostic de la division entière retiré) et trois que seul le NAVIGATEUR
voit. **Deux d'entre eux ont d'abord échoué à se poser** : la ligne de la règle
des paires et celle de la case vide sont écrites au caractère près dans
{python-deux-lignes} — un sabotage se pose sur une ancre PROPRE à sa cible (la
leçon d'{antecedents-droite}), et reposé sur une ancre unique chacun rougit.
**Et le premier essai du contrôle navigateur a rougi sur du code juste** : il
comparait les bords GAUCHES de la case et du badge, alors que la case d'un
calcul est décalée par le nom que la page écrit devant elle. Corrigé pour
mesurer le vrai bord — SOUS la case, jamais à DROITE —, il a alors nommé le
défaut RÉEL de la page.
**Et un troisième est d'abord resté VERT parce qu'il ne pouvait pas ATTEINDRE
sa cible** : donner à la case du calcul une base flex de 100 % ne la fait pas
passer à la ligne — la taille hypothétique d'un élément flex est CLAMPÉE par son
`max-width` avant que le repli ne se décide, et la case en a un. Posé sur
l'étiquette, qui n'en a pas, il rougit en nommant les deux écrans (le cours et
la question). Avant de conclure qu'un contrôle ne mesure rien, il faut vérifier
que le sabotage pouvait seulement l'atteindre.

**Le double, le triple et le carré : trois calculs, trois affichages, et a qui
CHANGE.** {python-double-triple-carre} (Seconde, 5.13, demande de Turquet,
septembre 2026 : « créer un exercice comme l'image ») est l'exercice 13 du
carnet. **Il a FERMÉ le thème 5, et ce bord a été RETOURNÉ dès le lendemain** —
le SIXIÈME à l'être, après le 5.8, le 5.9, le 5.10, le 5.11 et le 5.12 :
{python-pas-a-pas} le suit depuis, et celui-ci vit en 5.13, entre
{python-operations} et lui. Un bord retiré ne dit plus rien ; un bord retourné
dit la règle du jour.
Le programme commence par `a = 8` ; l'élève écrit les trois calculs
(`double = …`, `triple = …`, `carre = …`) puis les trois lignes d'affichage
sur le modèle `print("Le double de", a, "est égal à ", double)`, exécute, et
vérifie. Puis le b) du carnet : « Tester votre programme plusieurs fois en
changeant la valeur de la variable a. »

**CE QU'IL AJOUTE AUX DOUZE AUTRES EST LA VARIABLE QUI SERT DEUX FOIS** : au
5.11 une variable calculée dépend de deux autres et les SUIT ; ici c'est la
MÊME variable a qui nourrit trois calculs, et le b) le fait voir — un élève
qui écrit `double = 16` obtient la bonne sortie une fois et rien de juste
ensuite. C'est aussi la première fois qu'il écrit TROIS lignes d'affichage à
la suite.

**LE JUGE NE COMPARE JAMAIS À UNE ÉCRITURE : IL EXÉCUTE** — et sa SECONDE
MÉTHODE est le b) DE LA FICHE, fait par la page. Un calcul est juste si la
variable prend la bonne valeur pour le a de l'énoncé ET pour un AUTRE a
(`pdcAutre`) : `a + a`, `2 * a`, `a * 2`, `0 + 2 * a` passent tous ; `16`
recopié à la main tombe juste une fois et se voit refusé à la seconde, avec
la phrase qui le dit (« ton calcul tombe juste pour a = 8, mais plus quand a
change »). C'est la doctrine de {python-afficher-variable} et du 5.12,
reprise : ce qu'on demande est un CALCUL, pas un résultat.

**L'ORDRE DES TROIS LIGNES D'AFFICHAGE EST LIBRE** — rien à l'écran ne dit
quelle case porte laquelle — et c'est la règle des paires
d'{antecedent-nombre}, portée à TROIS par `pydApparier`, la fonction MÊME du
5.8 : chaque ligne se juge sur ce qu'elle PROMET (afficher l'un des trois
affichages attendus) et la liste les prend une fois chacune ; la même ligne
écrite deux fois est défendable une fois, fausse la seconde. Les
EXPRESSIONS, elles, sont ancrées à leur nom, que la page écrit devant la
case.

**LE GARDE DU TIRAGE PROTÈGE LE DIAGNOSTIC, ET NON LE VERDICT — mesuré
plutôt que supposé.** Les trois valeurs sont deux à deux distinctes, donc
a = 2 (double et carré valent 4) et a = 3 (triple et carré valent 9) sont
écartés. Le premier jet du contrôle justifiait ce garde par le VERDICT, et
la sonde l'a renvoyé : sur ces valeurs, un `carre = 2 * a` est quand même
REFUSÉ — la seconde méthode le rejoue sous un autre a. Ce qui casse est la
PHRASE : à a = 3, « double = a * a » se voit répondre « ton calcul donne le
TRIPLE » alors que l'élève a écrit le carré, et la page lui apprend une
fausseté sur sa propre ligne. **Un diagnostic qui dit autre chose que
l'erreur est pire que « faux »** (la leçon du 5.7). Relevé sur les bornes :
70 diagnostics nomment ce que l'élève a écrit, et les 2 seuls qui se
trompent sont exactement a = 2 et a = 3. Le contrôle EXIGE les deux bords —
le garde vivant, et le mensonge sur les valeurs écartées.

**TOUT EST REPRIS, RIEN N'EST RECOPIÉ** : l'interpréteur est `pyRun`, les
diagnostics d'une ligne `pyxDiagErreur` et `pyxDiagSortie`, la tolérance des
textes `pyTexteProche` et `pyEcart`, la règle des paires `pydApparier`, le
cadre des coups de pouce `pyPoucesHTML`, les variables `PY_JEUX` ; le
programme se dessine avec les classes du 5.7 (`pyx-prog`, `pyx-ligne`,
`pyx-num`, `pyx-in`) et la case COURTE du calcul reprend `.pop-lbl` et
`.pop-ex` du 5.12 — quatre feuilles de styles auraient fini par diverger.
Ne vit ici que le b) (`.pdc-b`).

**LA CHAÎNE DES PORTES EST CELLE DU CARNET : écrire, EXÉCUTER, vérifier,
puis TESTER.** « Vérifier » ne s'ouvre qu'une fois le programme exécuté tel
qu'il est écrit et se referme sur une ligne modifiée (le motif du 5.7) ; et
« Question suivante » attend le b) — deux valeurs de a AUTRES que celle de
l'énoncé, exécutées sans erreur. **Le b) ne s'ouvre que sur une copie
JUSTE** : on ne teste pas un programme qui ne marche pas, et sur une copie
fausse « Question suivante » reste libre. Une valeur qui n'est pas un nombre
reçoit l'erreur de Python, comme dans un vrai carnet, et ne compte pas pour
un essai.

Une case VIDE n'est jamais peinte — la vérification la redemande, sans rien
colorer ni verrouiller ; chaque case se juge SEULE (six cases sur la fiche,
quatre sur les autres questions, une des trois quantités étant alors DONNÉE
par la page) ; la bonne écriture s'affiche en VERT SOUS la case fausse, en
entraînement seulement ; en soutien le message dit « Où est l'erreur ? » et
l'élève revérifie. Aucune correction au fil de la frappe
(`soutienEnDirect.sans`) : une ligne de code se juge écrite, pas lettre par
lettre.

**Deux bancs, la répartition habituelle.** jsdom tient la fiche du carnet
ÉPINGLÉE (si elle ne passe pas au juge, c'est le juge qui a tort), le garde
du tirage et le mensonge du diagnostic sur les valeurs qu'il écarte, la
seconde méthode, les deux juges cas par cas, la règle des paires sur les
trois lignes, la place au menu, le tirage sur 400 séances, la copie juste,
la copie fausse, la case vide, le soutien, les branchements, et il compare
l'interpréteur à un vrai CPython — la divergence ASSUMÉE du « ^ » comprise.
Le NAVIGATEUR (« 6 tricies terdecies », déclaré par
`pythonDoubleTripleCarre` dans `tests/profils.js`) mesure ce que jsdom ne
voit pas : les six lignes TAPÉES au clavier, la case COURTE du calcul sur la
ligne de son nom, un VRAI clic sur « Vérifier » fermé qui ne juge rien,
l'encre RENDUE des verdicts — une rouge et cinq bleues sur la même question,
ce que seule une couleur rendue montre —, la ligne verte SOUS la case fausse
et jamais à droite, le panneau du b) mesuré au RECTANGLE, une VRAIE frappe
dans a suivie d'Entrée, et la page qui ne déborde pas sur un téléphone.

**ET LE PREMIER JET DU CONTRÔLE NAVIGATEUR A ACCUSÉ LA PAGE À TORT** : il
exigeait que la console rende autant de lignes que l'élève en a écrites — or
sur les questions autres que la fiche l'élève n'en écrit que DEUX, la page
écrivant la troisième, et le programme en affiche trois quoi qu'il arrive.
La mesure instrumentée l'a nommé en une exécution (`sorties2` à deux entrées
devant une console à trois lignes) : c'est « une mesure qui accuse la page
se mesure elle-même d'abord », retombée telle quelle. Le contrôle en est
sorti PLUS fort — il exige désormais que les TROIS sorties suivent a, celle
que la page a écrite comprise, et que le b) ne soit inséré qu'une fois.

**Et le bord « il FERME le thème 5 » de {python-operations} a été RETOURNÉ
plutôt que retiré** — le CINQUIÈME à l'être, après le 5.8, le 5.9, le 5.10 et
le 5.11 : il ne ferme plus le thème, il vit entre {python-changer-valeurs} et
{python-double-triple-carre}. Un bord retiré ne dit plus rien, un bord
retourné dit la règle du jour.

**Dix-sept sabotages, chacun rougissant en nommant son défaut** — quinze au
banc jsdom (la seconde méthode débranchée, la règle des paires, le garde du
tirage, la case vide peinte, le soutien qui révèle, « Vérifier » cliquable
d'emblée, « Question suivante » ouverte sans le b), le b) ouvert sur une copie
fausse, le « ^ » imité, l'exercice sorti du thème 5, le bouton des tables
revenu, la clause de secret perdue, la séance raccourcie, la fiche qui n'ouvre
plus la séance, la variable EMPLOYÉE) et deux que seul le NAVIGATEUR voit.
**ET LE QUINZIÈME EST D'ABORD RESTÉ VERT, en nommant un trou du CONTRÔLE** :
retirer `pyxUtilise` — l'exigence que la ligne d'affichage emploie la
VARIABLE — ne faisait rougir personne, parce que le banc n'éprouvait que la
valeur RECOPIÉE à la main (`…, 16`), que la seconde méthode écarte déjà en la
rejouant sous un autre a. C'est la valeur RECALCULÉE (`…, 2 * a`) qui départage :
elle SUIT quand a change, et seul `pyxUtilise` la refuse. Le cas ajouté, le
sabotage rougit en nommant sa ligne — et le garde n'était donc pas mort. **Avant
de conclure qu'un contrôle ne mesure rien, il faut vérifier que le sabotage
pouvait seulement l'atteindre.**

**ET LA FUSION DE `main` A REPRÉSENTÉ LA COLLISION DES NUMÉROS DE SECTION,
celle qu'aucune branche ne peut voir seule** : « 6 tricies duodecies » avait
été pris par la case de limite de la Terminale pendant que celle-ci se
faisait, et les deux bancs étaient verts à bon droit — chaque branche n'avait
qu'UN de ces numéros. C'est le contrôle de la section « 0 », qui lit la source
du banc, qui l'a nommée à la première exécution d'après la fusion. La règle
tranche sans rien peser : le numéro revient au premier arrivé, et cette
section prend « 6 tricies terdecies ». Les deux autres collisions de la
famille n'avaient rien à dire cette fois — `main` ne touchait ni au thème 5 ni
à `APP_VERSION` de la Seconde — mais elles se relisent à chaque fusion, comme
celle-ci.

**Une variable est une CASE de la mémoire, et ça ne se voit qu'en exécutant pas
à pas.** {python-pas-a-pas} (Seconde, 5.14, demande de Turquet, septembre
2026 : « en seconde faire un exercice comme le pdf joint ») est la fiche
« variable pas à pas » — « Exécuter le programme ci-dessous en mode pas à
pas », le programme `a = 10 ; b = 2 ; c = b`, puis l'exécution ligne par ligne,
chaque ligne suivie du tableau des cases MÉMOIRE de l'ordinateur et d'un
« appuyez pour passer à l'étape suivante », et enfin les phrases à compléter
(« a = 10 signifie que le nombre 10 va dans la case mémoire appelée … »). Il
ferme le thème 5, en 5.14 — ajouté en dernier, il ne renumérote rien.
**CE QU'IL AJOUTE AU THÈME est la marche qui manquait** : le 5.1 fait PRÉDIRE
ce qu'un programme affiche, le 5.2 fait RECONNAÎTRE un type, et les dix autres
font ÉCRIRE du code. Aucun ne montre ce qu'une variable EST — une case qui
porte un nom et garde une valeur —, et c'est précisément ce qu'on ne voit
jamais en exécutant un programme d'un bloc.
**LA FICHE MONTRE L'EXÉCUTION, ICI C'EST L'ÉLÈVE QUI LA PRODUIT.** Sur le
papier les trois tableaux de mémoire sont DONNÉS et seules les phrases finales
sont à compléter ; une page qui se contenterait de les afficher ne demanderait
rien. L'élève avance donc ligne par ligne et REMPLIT la rangée que la ligne
ajoute : la case qui reçoit la valeur, et ce qu'elle contient. Ce sont
exactement les deux blancs des phrases de la fiche — « va dans la case mémoire
appelée … » et « le nombre dans la case b qui est … » —, posés là où ils se
lisent : dans le tableau de la mémoire. **Les phrases finales ne sont pas
reposées à part**, et c'est un arbitrage : elles disent en mots ce que les deux
cases de chaque rangée disent déjà, et les redemander ferait taper trois fois
la même réponse. Leur VOCABULAIRE, lui, est celui de l'écran — « case
mémoire », « ce qu'elle contient » — parce que c'est le mot de la fiche que
l'élève doit retenir.
**LA VÉRIFICATION EST PAR LIGNE, et c'est ce qui rend chaque case honnête.**
Une fois la ligne jugée, la page pose la rangée VRAIE : la copie de la ligne
suivante lit donc la mémoire telle qu'elle EST, jamais celle que l'élève
croyait. Sans cela, un élève qui s'est trompé sur b paierait DEUX fois la même
erreur — sur b, puis sur le c qui le recopie —, ce que le 5.12 nomme déjà
(« une ligne d'affichage est jugée sur les calculs TÉMOINS, jamais sur ceux de
l'élève »). La porte de la ligne suivante est tenue par l'ÉTAT du bouton (le
motif de {placer-image}) : « Passer à la ligne suivante » n'existe qu'une fois
la ligne jugée. En SOUTIEN elle attend une rangée TOUTE juste — on n'exécute
pas la ligne d'après quand on s'est trompé sur celle-ci —, et rien n'est
révélé : l'élève reprend et revérifie.
**TROIS VISAGES, CHACUN UNE FOIS PAR SÉANCE, et le premier est la fiche** : la
copie prend la case JUSTE au-dessus (`c = b`, les valeurs 10 et 2 du papier) ;
elle va chercher la PREMIÈRE case, deux lignes plus haut — l'erreur visée est
de recopier la case la plus proche ; ou c'est une copie de COPIE, où il faut
suivre deux sauts et où la valeur d'origine se retrouve dans trois cases. Les
deux derniers sont en ordre mélangé ; sans eux, la copie serait toujours le
même geste.
**AUCUNE RÉAFFECTATION, et ce n'est pas un oubli** : « une variable ne
s'affecte qu'UNE fois par programme » est la règle du 5.1 (demande de Turquet,
septembre 2026), que le diagnostic du 5.3 retourne déjà vers l'élève, et la
fiche n'en porte pas non plus. **Aucun calcul non plus** : {python-operations}
enseigne la variable qui reçoit le RÉSULTAT d'un calcul, et deux leçons dans un
même exercice rendent la faute illisible (la leçon de {multiplier-fractions}).
Une case reçoit un NOMBRE ou le CONTENU d'une autre case — rien d'autre, comme
sur la fiche — et le contrôle exige les deux propriétés sur chaque tirage.
**LA VALEUR N'EST JAMAIS RANGÉE À CÔTÉ DE LA QUESTION** : elle est lue dans
`pyRun(papProg(q, k)).env` — l'interpréteur MÊME du 5.1, arrêté après la ligne
k —, si bien que la correction ne peut pas contredire le programme affiché. La
question ne porte que les LIGNES, le visage et l'ORDRE des propositions (on
range l'ordre, jamais la réponse) ; le contrôle refuse tout autre champ.
**LE NOM DE LA CASE SE CHOISIT, SA VALEUR SE TAPE.** Une saisie libre du nom
recalerait sur la casse — « A » nomme une AUTRE case en Python, et ce sont le
5.2 et le 5.4 qui évaluent cela, pas celui-ci —, donc c'est une liste. Elle
offre TOUTES les variables du programme, dans un ordre TIRÉ par question et
conservé : rangées dans l'ordre des lignes, la bonne tomberait au rang de
l'étape et l'élève apprendrait le rang (la leçon d'{intervalles-inegalite}). La
valeur, elle, n'est jamais presque bonne : on compare exactement, les espaces
retirées, et « − » comme « – » valent le tiret du clavier.
**ET UN DÉFAUT NE S'EST VU QUE SUR LA CAPTURE, comme toujours** : la rangée
d'une ligne QUITTÉE gardait la saisie fausse de l'élève en rouge, avec la
correction en vert à côté — la convention commune de `corrCase`. Dans un
tableau qui s'appelle « la mémoire de l'ordinateur », cela faisait DEUX nombres
pour une même case : `b` y contenait 77 et 2 à la fois, et la copie « c = b »
de la ligne suivante n'avait plus de source sûre. C'est la famille du défaut
que le projet nomme « l'écran dit autre chose que la note », par la porte du
tableau. **La rangée qu'on vient de juger garde la convention** — c'est le
moment où l'élève regarde son verdict — **et celles qu'on a QUITTÉES portent la
valeur VRAIE** : la case juste garde son bleu, la fausse reçoit la valeur et le
VERT de la correction, la convention des révélations de la Terminale. En
soutien la question ne se pose pas : on ne quitte pas une rangée fausse. Le
banc était VERT sur ce défaut — c'est un bord de plus, pas un contrôle
resserré —, et le jsdom comme le navigateur le tiennent désormais des deux
côtés.
**UNE RANGÉE À MOITIÉ REMPLIE EST REDEMANDÉE, jamais peinte** : rouge veut dire
FAUX, jamais « pas fini » (la règle de {placer-image}). Les deux cases d'une
rangée disent UNE seule chose — « cette ligne met telle valeur dans telle
case » —, et une moitié n'en dit rien. **La règle `.sol` est née avec la
famille** — la leçon de `.itv-sel.sol`, de `.lv-in.sol` et de `.s1-in.sol`,
tenue avant le signalement cette fois — et elle est VIVANTE : c'est l'encre
d'une rangée quittée que l'élève avait fausse. Chaque case se juge SEULE, la note
affichée compte les 2 × lignes réponses de la question (`ptsEcran` voit les
listes et les champs des rangées déjà posées, qui restent à l'écran plutôt que
d'être remplacées par du texte), et le poids exact de la question se lit par la
convention `papCases` — la coupe d'un devoir tombe donc sur la voie EXACTE.
**Aucune correction au fil des clics, et c'est déclaré**
(`soutienEnDirect.sans`) : la case du nom est une liste de trois ou quatre
propositions, et la colorer au choix la ferait essayer jusqu'au bleu. **Le
bouton des tables n'y est pas** : on ne multiplie rien, on lit une valeur et on
la recopie.
**Deux bancs, la répartition habituelle.** jsdom tient la fiche épinglée (si
elle ne passe pas au juge, c'est le juge qui a tort), le tirage et ses trois
visages sur 400 séances, le juge cas par cas, la vérification par ligne et sa
porte, la rangée à moitié remplie, le soutien, la reprise après une pause et
les branchements — et il REFAIT l'état de la mémoire par une SECONDE
arithmétique qui n'a rien en commun avec l'interpréteur (un dictionnaire tenu à
la main, sans lexer ni évaluateur), puis compare l'interpréteur à un vrai
CPython en faisant suivre chaque tranche d'un `print` de la case remplie — sans
ce print, deux sorties VIDES se compareraient et le contrôle ne mesurerait
rien. Le NAVIGATEUR (« 6 tricies quaterdecies », déclaré par `pythonPasAPas` dans
`tests/profils.js`) mesure ce que jsdom ne voit pas : les DEUX colonnes rendues
côte à côte — la disposition de la fiche —, le repère ▶ sur la ligne qu'on
exécute et le ✓ sur celles qui sont passées, le tableau qui GRANDIT d'une
rangée à chaque étape pendant que la rangée d'avant reste posée et peinte, les
deux cases à la chasse et à la taille du code qu'elles lisent, un VRAI choix
dans la liste suivi d'une VRAIE frappe, l'encre RENDUE des deux verdicts sur la
MÊME rangée — l'une bleue, l'autre rouge, ce que seule une couleur rendue
montre —, la bonne case en VERT SOUS la case fausse (dans une cellule de
tableau, un badge en ligne sortirait de sa cellule — la leçon de
{python-tableau-valeurs}), et le téléphone, où les deux colonnes S'EMPILENT.
**UN GARDE-FOU MORT y a été écrit, puis retiré** : `papNet` normalisait le
signe moins typographique, celui du pavé des tablettes — or les valeurs tirées
sont des entiers POSITIFS, et la touche « − » du pavé insère le TIRET du
clavier. Rien dans l'application ne pouvait donc en poser un ici. C'est le
CONTRÔLE qui exige désormais la propriété (toute valeur écrite est un entier
positif de deux chiffres au plus), et le sabotage qui glisse un négatif dans le
tirage rougit en le nommant : le jour où un négatif entrerait vraiment, refuser
le signe du pavé compterait fausse une réponse juste, et ce bord le dit AVANT.
**Et le bord « il FERME le thème 5 » de {python-double-triple-carre} a été
RETOURNÉ, pas retiré** — le SIXIÈME à l'être, après le 5.8, le 5.9, le 5.10, le
5.11 et le 5.12 : il vit entre {python-operations} et celui-ci. Un bord retiré
ne dit plus rien ; un bord retourné dit la règle du jour.
**ET LA FUSION A PRÉSENTÉ LES TROIS COLLISIONS DU PROJET, ENSEMBLE** :
{python-double-triple-carre} est arrivé sur `main` pendant que la branche
attendait le « mets en ligne », et il a pris le **5.13**, l'`APP_VERSION`
**183** et le numéro de section du banc navigateur « **6 tricies terdecies** »
— les trois que cette branche écrivait aussi. La règle tranche sans rien
peser, et elle a tranché trois fois : le premier arrivé garde, le second prend
le suivant — 5.14, v184, « 6 tricies quaterdecies ». Celle d'`APP_VERSION` est
la plus silencieuse des trois, deux écritures du MÊME nombre ne faisant aucun
conflit textuel ; c'est `npm run test:version` qui la nomme, en comparant à
`main` au moment où il tourne, et celle des sections est nommée par le
contrôle de la section « 0 », qui lit la source du banc. La zone n'a PAS été
recousue hunk par hunk : on repart du fichier de `main` et on y REPOSE ses
blocs COMPLETS, à des ancres vérifiées une par une — quatorze dans
`secondes.html`, chacune trouvée UNE fois, et c'est ce qui a montré que la
ligne `const RAPPELS` est COMMUNE aux deux blocs et qu'un « garder les deux »
l'aurait déclarée DEUX fois.
**PUIS UNE QUATRIÈME FUSION A DÉCOUPÉ LA CHRONIQUE ELLE-MÊME, et la doctrine
y a survécu sans une ligne de plus** : `main` a sorti onze mille lignes de
`CLAUDE.md` vers `docs/journal/`, c'est-à-dire exactement la zone où ce
paragraphe vivait. `git` ne pouvait rien en dire — un côté ajoute un
paragraphe, l'autre déplace le fichier entier : le conflit porte sur onze
mille lignes, et le résoudre hunk par hunk aurait remis la chronique dans
`CLAUDE.md`. On repart donc du fichier de `main` — `CLAUDE.md` réduit à la
RÈGLE — et on REPOSE les deux blocs dans `docs/journal/06-seconde-python.md`,
à deux ancres vérifiées une par une : le bord du 5.13 retourné, et ce
paragraphe. C'est la même doctrine qu'un fichier de page, appliquée à un
fichier de doctrine. **Et un renvoi y est devenu faux sans que rien ne le
dise** : « ce que ce fichier nomme « l'écran dit autre chose que la note » »
désignait le monolithe, où la phrase citée vivait quelques milliers de lignes
plus haut ; elle vit maintenant dans `09-devoirs-et-notes.md`, et le renvoi
dit « le projet » — un renvoi qui désigne le mauvais fichier est pire qu'un
renvoi absent, et aucun banc ne le voit.
**ET UNE CINQUIÈME FUSION A REPRIS LA COLLISION D'`APP_VERSION`, ENCORE** :
pendant que cette branche attendait toujours son « mets en ligne », une
troisième branche (la bulle « Comprendre mon erreur » étendue aux cases à
cocher) a fusionné — et elle portait elle-même la trace d'une collision sur ce
même numéro, réglée avant elle. `main` est ainsi passé de 184 à **185** sans
que cette branche-ci n'en sache rien : deux écritures du même nombre ne font
toujours aucun conflit textuel, et seul `npm run test:version`, comparé à
`main` au moment où il tourne, aurait pu le dire. Le vrai conflit, lui, est
resté sur la seule ligne qui écrit le nombre en dur — `const APP_VERSION` —
et **cette branche prend 186**, la règle ne changeant pas d'un mot pour
autant se répéter : le premier arrivé garde, le second prend le suivant. Rien
d'autre du fichier n'entrait en collision.

**PUIS LE DESSIN EN TÊTE, un an après** (demande de Turquet, octobre 2026 :
« placer cette image en seconde dans l'exercice 6.2.1 au début ») : le
serpent qui dit « Pour l'instant tout va bien ! », détouré, en WebP (10 Ko,
`PAP_IMG`, une URL `data:` — la page reste un fichier unique, comme pour
`PKG_IMG` et `PDU_IMG`), ouvre la carte de {python-pas-a-pas} : au-dessus des
définitions et de la consigne, à 150 px (`.pap-fig`, `.pap-img`, 45 % de la
largeur au plus sur un téléphone). **Il est posé UNE fois par écran**
(`papDessin`, rempli par `renderPAP` seulement s'il est vide) : le rendu se
rejoue à chaque ligne du programme, et reposer une image `data:` à chaque
rendu la fait clignoter. Banc jsdom (`pythonPasAPas`, « 11 bis ») : la carte
s'ouvre sur le dessin, WebP embarqué, texte de remplacement, au-dessus de
`papAvant`, et un second `renderPAP` ne le repose pas. La visite universelle
du banc navigateur (section 9) voit la page rendue. Version 305 — puis 307 :
pendant les bancs, `main` a reçu le 6.2.3 (le serpent au champagne, #512) et
le 6.3.6 (#513, qui a pris la 305), et le 6.3.2 (#522, la 306) attendait sa
fusion ; la branche reprend `main`, garde les deux blocs CSS voisins
(`.pap-fig` à côté de `.ppc-fig`) et saute à 307, strictement au-dessus de ce
que `main` porte et de ce qui l'attend. Puis une seconde reprise de `main`, une heure
plus tard (#514, #516, #521 fusionnés, `main` à 306) : seule la ligne de
version était en conflit, 307 restait strictement au-dessus — jusqu'à ce que
#522 (le 6.3.2) prenne la 307 à son tour : troisième reprise de `main`, et la
page passe à **309**, deux crans au-dessus, pour laisser une marche aux
branches voisines qui montent toutes d'un cran à la fois. La marche a servi : #511 (le
6.2.8) a pris la 308 dans l'heure, quatrième reprise de `main`, 309 tient.
Puis #520 et #526 ont pris la 309 : cinquième reprise, la page passe à **311**.
Puis #528 et #529 (`main` à 310) : sixième reprise, 311 tient.
Puis #518 a pris la 311 : septième reprise, la page passe à **315** — quatre
crans de marge, puisque chaque branche voisine ne monte que d'un cran. Puis #527
(`main` à 313) : huitième reprise, 315 tient. Puis #525 a sauté à 320 : neuvième
reprise, la page passe à **325**.

**Puis la MÊME marche, une question en moins : la valeur seule.**
{python-valeur-case} (Seconde, 5.15, demande de Turquet, septembre 2026 :
« il doit exécuter le programme pas à pas, dans le tableau à côté le nom de la
case mémoire apparaît et l'élève doit donner la valeur de cette case mémoire.
Quand c'est fait, on passe à la ligne suivante. ainsi de suite. à la fin il
faut vérifier que les cases mémoire ont les bonnes valeurs. ») ferme le
thème 5 — ajouté en dernier, il ne renumérote rien.
**CE QU'IL AJOUTE N'EST PAS UN DOUBLON, C'EST UNE MARCHE.** Le 5.14 demande
DEUX choses à chaque ligne — quelle case, et quelle valeur —, et un élève qui
se trompe de case ne sait plus si c'est la copie qu'il n'a pas comprise ou la
lecture du signe égal : deux leçons dans une même faute la rendent illisible,
la leçon de {multiplier-fractions}. Ici la case est DONNÉE, écrite par la page
dans la rangée que la ligne ajoute ; il ne reste que la valeur, c'est-à-dire
la seule chose que « pas à pas » enseigne — une case garde ce qu'on y a rangé,
et un NOM à droite du signe égal veut dire « ce que cette case contient ». On
le fait AVANT le 5.14, ou à sa place quand les deux questions à la fois sont
trop.
**LA FIN VÉRIFIE LA MÉMOIRE ENTIÈRE, parce que c'est la demande** : une fois
la dernière ligne jugée, la page écrit ce que chaque case contient à
l'arrivée, lu dans l'état FINAL de l'interpréteur et jamais dans ce que
l'élève a tapé. **Aucune phrase à compléter** — la fiche papier en pose, le
5.14 a déjà tranché cela (elles disent en mots ce que les cases disent en
chiffres), et la redemander ici ferait écrire trois fois la même réponse.
**LE MOTEUR EST CELUI DU 5.14, L'IDENTITÉ NE L'EST PAS** — la règle du projet,
« deux exercices peuvent partager un moteur, mais pas leur identité ». Sont
PARTAGÉS le tirage des programmes et ses trois visages (`PAP_FICHE`,
`PAP_JEUX`, `papGen`, `papValeurs`), la lecture de la mémoire (`papProg`,
`papEtat`, `papAns` — donc `pyRun`, l'interpréteur MÊME du 5.1), la
comparaison des valeurs (`papNet`), la question « cette ligne recopie-t-elle
une case ? » (`papCopie`) et le cadre du programme avec son repère ▶
(`papProgHTML`) ; la feuille de styles aussi (`pap-cols`, `pap-mem`,
`pap-val` et ses trois encres) — une cinquième aurait fini par diverger, et
deux exercices voisins se seraient dessinés différemment sous les yeux de
l'élève. Sont PROPRES son identifiant, son kind (`pvm`), son écran, son
rappel de cours, ses questions à l'IA, son contexte, son tirage, son tableau,
son juge, sa reprise et son poids (`pvmCases`) : tout ce par quoi une note,
une pause ou un signalement DÉSIGNE un exercice. **Le rappel, en particulier,
n'est PAS celui du 5.14** — celui-là enseigne à trouver la case à gauche du
signe égal, ce qu'on ne demande plus ici : un rappel partagé aurait fait lire
à l'élève la consigne d'un exercice qu'il n'a pas sous les yeux, et un
contrôle l'interdit.
**UNE SEULE CASE PAR LIGNE, et c'est ce qui change tout le reste.** La rangée
à moitié remplie du 5.14 n'existe pas : une case vide est simplement
redemandée, jamais peinte — rouge veut dire FAUX, jamais « pas fini » (la
règle de {placer-image}), et trois espaces valent une case vide. La porte de
la ligne suivante reste tenue par l'ÉTAT du bouton : « Passer à la ligne
suivante » n'existe qu'une fois la ligne jugée, et en SOUTIEN qu'une fois la
ligne JUSTE, sans que rien ne soit révélé. La rangée QUITTÉE porte la mémoire
VRAIE — bleue si l'élève l'avait juste, verte (`sol`) s'il l'avait fausse —,
la leçon que la capture du 5.14 avait coûtée : dans un tableau qui s'appelle
« la mémoire de l'ordinateur », deux nombres pour une même case privent la
copie de la ligne suivante de toute source sûre.
**Deux bancs, la répartition habituelle.** jsdom tient le tirage et ses trois
visages sur 300 séances (et le fait que la question ne porte QUE le visage et
les lignes — pas d'ordre de propositions, puisqu'il n'y a plus de liste), le
barème d'UNE réponse par ligne, la vérification par ligne et sa porte, le
bilan de la fin, la case vide, le soutien, la rangée quittée, la reprise après
une pause et les branchements. Le NAVIGATEUR (« 6 tricies quindecies »,
déclaré par `pythonValeurCase` dans `tests/profils.js`) mesure ce que jsdom ne
voit pas : les deux colonnes rendues côte à côte, **le nom de la case ÉCRIT et
AUCUNE liste dans l'écran — c'est la différence même entre les deux exercices,
et seule une page rendue montre qu'il n'en traîne pas une**, la case unique à
la chasse et à la taille du code qu'elle lit, une VRAIE frappe au clavier,
l'encre RENDUE du verdict, le tableau qui grandit d'une rangée à chaque étape,
le bilan écrit à la fin du programme, et le téléphone où les deux colonnes
s'empilent.
**Et le bord « il FERME le thème 5 » du 5.14 a été RETOURNÉ, pas retiré** — le
septième à l'être, après le 5.8, le 5.9, le 5.10, le 5.11, le 5.12 et le
5.13 : le 5.14 vit désormais entre {python-double-triple-carre} et celui-ci.
Un bord retiré ne dit plus rien ; un bord retourné dit la règle du jour.
**Ce qu'un sabotage éprouve**, et les deux qui ont servi : retirer le bilan de
la fin (le banc rougit en disant « aucun bilan de la memoire a la fin du
programme ») et peindre en rouge une case laissée vide (il rougit dans les
DEUX modes, « 1 case(s) peinte(s) sur une rangee vide »). Restent à portée du
même geste : rendre le nom de la case choisissable — le navigateur compte les
`select` de l'écran —, partager le rappel du 5.14, et laisser la rangée
quittée garder la saisie fausse de l'élève.

**Puis la marche suivante : quand une ligne CALCULE.**
{python-pas-a-pas-calcul} (Seconde, 5.16, inspiré du PDF fourni par Turquet,
septembre 2026 : le programme « a = 10 ; b = 2 ; c = a+b », exécuté ligne par
ligne avec le tableau des cases mémoire à droite) est la troisième marche du
pas à pas. Le 5.14 apprend à repérer LA CASE, le 5.15 à retenir LA VALEUR
d'une recopie — jamais de calcul dans l'un ni l'autre, par décision assumée
(la leçon de {multiplier-fractions} : deux leçons dans une même faute la
rendent illisible). Ici l'élève lit une ligne qui CALCULE, et non plus
seulement une qui recopie : le carnet passe de « une case garde ce qu'on y a
rangé » à « une case peut CONTENIR le résultat d'un calcul sur d'autres
cases ».
**CE QU'IL AJOUTE N'EST PAS UN TROISIÈME DOUBLON, C'EST LA MARCHE QUE LES
DEUX AUTRES PRÉPARENT.** Le 5.15 a déjà réduit la question à UNE seule
réponse par ligne (la case est DONNÉE). Le 5.16 REPREND cette disposition
telle quelle et change seulement ce qu'une ligne PEUT être : un littéral
(`a = 10`), une recopie (comme au 5.15), ou désormais un CALCUL (`c = a+b`,
`z = x-y`) qui lit ce que d'AUTRES cases contiennent. Un élève qui sait déjà
lire une recopie n'a qu'UNE chose de plus à apprendre : que la mémoire, pas
l'énoncé, nourrit le calcul.
**LE MOTEUR EST CELUI DU 5.14 ET DU 5.15, L'IDENTITÉ NE L'EST PAS** — la
règle du projet, répétée une troisième fois dans ce thème. Sont PARTAGÉS la
lecture de la mémoire (`papProg`, `papEtat`, `papAns` — donc `pyRun`,
l'interpréteur MÊME du 5.1, qui sait déjà calculer : {python-operations} s'en
sert pour ça, et rien n'est réécrit ici), la comparaison des valeurs
(`papNet`), le cadre du programme avec son repère ▶ (`papProgHTML`) et le jeu
de lettres des questions tirées (`PAP_JEUX`) ; la feuille de styles aussi
(`pap-cols`, `pap-mem`, `pap-val` et ses trois encres). Sont PROPRES son
identifiant, son kind (`ppc`), son écran, son rappel de cours, ses questions
à l'IA, son contexte, sa FICHE (`PPC_FICHE` : a = 10, b = 2, c = a+b — PAS
celle du 5.14/5.15, qui recopie plutôt que calculer), son tirage (`ppcGen`,
`ppcBuildQuestions`), son juge (`checkPPC`), sa reprise (`ppcReposer`) et son
poids (`ppcCases`).
**`papCopie` NE POUVAIT PAS SERVIR TEL QUEL, et c'est le piège du moteur
partagé pris à revers.** Elle ne distingue qu'un littéral (« commence par un
chiffre ») d'autre chose, et pour le 5.14/5.15 « autre chose » ne pouvait être
qu'une recopie — une seule alternative, jamais fausse. Une ligne de calcul
(`a+b`) ne commence pas non plus par un chiffre : `papCopie` l'aurait donc
prise pour une recopie, avec le message qui va avec (« va LIRE ce qu'elle
contient ») — un message qui MENT sur une ligne qui doit CALCULER.
`ppcNature(expr)` distingue les TROIS natures — littéral, recopie, calcul —
et `ppcExplique(q, k)` porte le bon message pour chacune. C'est le bord que
partager un moteur sans relire ce qu'il suppose aurait fait manquer : le
5.14/5.15 n'avait jamais eu qu'une alternative à trancher, le 5.16 en a trois.
**TROIS VISAGES, épinglés dans l'ordre où la marche se lit** : la FICHE
elle-même (a = 10, b = 2, c = a+b — une addition de deux littéraux) ;
« soustraction » (deux littéraux, puis leur différence — le PLUS GRAND tiré
en premier, pour ne JAMAIS produire de résultat négatif : le clavier tactile
de ce niveau n'entre que le tiret du clavier sur la touche « − », et la
Seconde n'affiche jamais de signe moins dans cette famille, la même réserve
que le 5.14/5.15 avait posée sur ses valeurs) ; « copie-addition » (deux
littéraux, une RECOPIE du second, puis une ADDITION qui LIT la case recopiée
— et non le littéral d'origine : la valeur additionnée doit être retrouvée
dans la mémoire, pas relue sur la ligne d'avant). C'est cette dernière rangée
qui tient, dans une SEULE question, le bord « certaines lignes recopient,
d'autres calculent ». Aucune multiplication ni division : les valeurs tirent
entre 2 et 99, et un produit de deux tels nombres sortirait du calcul de tête
que la Seconde manipule — ce serait la leçon du 5.9, pas celle-ci.
**LA MÊME DISPOSITION QUE LE 5.15, ET LES MÊMES BORDS TENUS** : la case est
DONNÉE, l'élève ne tape que la VALEUR ; la vérification est PAR LIGNE, la
porte de la suivante tenue par l'ÉTAT du bouton ; une case vide est
redemandée, jamais peinte ; la rangée qu'on vient de juger garde la
convention commune (`corrCase`), celle qu'on QUITTE porte la mémoire VRAIE —
bleue si l'élève l'avait juste, verte (`sol`) s'il l'avait fausse ou vide —
même pour une case de CALCUL, où la valeur vraie sort de `pyRun` et jamais
d'une réévaluation de ce que l'élève a tapé ; la fin vérifie la mémoire
ENTIÈRE, avec le total VRAI même quand une ligne a été manquée. Aucune
correction au fil des clics (`soutienEnDirect.sans`), aucun bouton des tables
(`TABLES_SANS`, `tests/profils.js`) : les calculs restent des additions et
soustractions à un chiffre, rien à consulter.
**Il FERME le thème 5, en 5.16 — ajouté en dernier, il ne renumérote rien —
et le bord « il ferme le thème 5, en 5.15 » de {python-valeur-case} a été
RETOURNÉ, pas retiré** : le huitième à l'être, après le 5.8, le 5.9, le 5.10,
le 5.11, le 5.12, le 5.13 et le 5.14. Le 5.15 vit désormais entre
{python-pas-a-pas} et celui-ci. Le contrôle jsdom qui portait ce bord (dans
la section 8 de {python-valeur-case}, « la place au menu et les branchements
») a été retouché EN PLACE plutôt que dupliqué : il vérifie maintenant que le
thème se ferme sur `python-pas-a-pas-calcul`, que {python-valeur-case} reste
juste AVANT le fermeur, et que {python-pas-a-pas} reste juste avant lui — un
bord retiré ne dit plus rien, un bord retourné dit la règle du jour.
**Deux bancs, une répartition VOLONTAIREMENT ASYMÉTRIQUE, et le dire vaut
mieux que de le taire.** Contrairement au 5.14 et au 5.15, {python-pas-a-
pas-calcul} n'a PAS de fonction jsdom dédiée qui rejoue le tirage par une
SECONDE arithmétique indépendante — pour les lignes littérales et les
recopies cette seconde méthode est triviale (recopier la même valeur), mais
pour la ligne de CALCUL elle demanderait de réimplémenter l'addition et la
soustraction hors de `pyRun`, un chantier à part, remis à plus tard (demande
de Turquet : « c'est un autre sujet »). `tests/profils.js` le DÉCLARE dans
« lacunes » plutôt que de le taire, et sa déclaration `pythonPasAPasCalcul`
est volontairement RÉDUITE : ni `nb` ni `bareme`, qui ne serviraient qu'à
cette fonction absente — un champ que personne ne lit est une liste morte
qu'on croit vivante.
Le banc NAVIGATEUR (« 6 tricies sedecies »), lui, couvre l'exercice en
EXÉCUTION RÉELLE, sur la fiche ÉPINGLÉE à valeurs CONNUES (10, 2, 12) — nul
besoin d'arithmétique indépendante quand la fiche est fixe. Il ouvre
l'exercice, vérifie que le nom de la case est ÉCRIT (aucune liste, comme au
5.15) et qu'aucun bilan ne paraît avant la fin, tape au clavier les deux
lignes littérales et vérifie la note, puis tape une réponse FAUSSE sur la
ligne de calcul (« 102 », l'erreur d'un élève qui concatène 10 et 2 au lieu
d'additionner) et vérifie que la case rougit, que la correction s'écrit en
VERT avec la vraie valeur (12), que le MESSAGE nomme un CALCUL — et non une
recopie, la distinction que `ppcNature`/`ppcExplique` existent pour tenir —,
et que le BILAN de fin porte la valeur VRAIE de chaque case même quand
l'élève s'est trompé sur l'une d'elles. Les contrôles UNIVERSELS des deux
bancs (section 9 du banc principal, section 9 bis des couleurs de
vérification) couvrent le reste — taille des cases, case vide jamais rouge,
`.ok` jamais `.good`, bouton d'aide IA, pas d'accolades affichées, pas de
repli de rangée, clavier atteignable, couleurs juste-bleu/correction-verte —
sans qu'il ait fallu les déclarer : c'est précisément ce pour quoi elles
existent.

**Puis la marche encore suivante : quand un CALCUL en lit un AUTRE.**
{python-pas-a-pas-chaine} (Seconde, 5.17, demande de Turquet, septembre
2026 : « en essayant d'utiliser le moins de tokens possible sans toucher à la
qualité du résultat, fait un exercice de seconde en t'appuyant sur le modèle
du 5.15 comme le pdf joint ») porte le 4e PDF de la série : « a = 10 ; b = 2 ;
c = a+b ; d = c+a ». Le 5.16 apprend qu'une ligne peut CALCULER au lieu de
recopier ; ici, la ligne 4 calcule AVEC une case (c) qui est elle-même le
résultat d'un calcul, et non un littéral ni une simple recopie. Le carnet
passe de « une case peut contenir le résultat d'un calcul » à « une case
CALCULÉE peut à son tour nourrir un calcul » — la mémoire se relit, jamais
l'expression qui l'a produite.

**LE MOTEUR EST CELUI DU 5.14/5.15/5.16, L'IDENTITÉ NE L'EST PAS** — la règle
du projet, répétée une quatrième fois dans ce thème. Sont PARTAGÉS papProg,
papEtat, papAns (donc pyRun), papNet, papProgHTML, PAP_JEUX, la feuille de
styles du moteur (pap-cols, pap-mem, pap-val) — et surtout **ppcNature et
ppcExplique, réutilisées SANS Y TOUCHER**. Le brief demandait de le vérifier
plutôt que de le supposer : `ppcNature('c+a')` ne commence pas par un chiffre
et porte un `+`, elle rend donc déjà `'calcul'`, que la case citée (c) soit
elle-même un littéral ou le fruit d'un calcul — la fonction ne regarde que
la FORME de l'expression, jamais la provenance de la valeur qu'elle lira. Le
message de `ppcExplique` (« prends ce que CONTIENT chaque case citée ») dit
déjà la bonne chose sans un mot de plus. Zéro ligne du moteur n'a donc bougé.
Sont PROPRES son identifiant, son kind (`ppd`), son écran, son rappel
(RAP_PPD), ses questions à l'IA, son contexte, sa FICHE (PPD_FICHE, les
quatre lignes du PDF au caractère près), son tirage (`ppdGen`,
`ppdBuildQuestions`), son juge (`checkPPD`), sa reprise (`ppdReposer`) et son
poids (`ppdCases`).

**TROIS VISAGES** : la FICHE (a=10, b=2, c=a+b, d=c+a) ; « chaine-addition »
(deux littéraux tirés, c = a+b, puis d = c+a — la même forme que la fiche,
des lettres et des valeurs différentes) ; « chaine-soustraction » (le plus
grand littéral tiré en premier, c = a−b, puis d = c+a — jamais de résultat
négatif, la réserve déjà posée par le 5.14/5.15/5.16 sur la touche « − » du
pavé tactile). Les deux tirées sont en ordre mélangé. **MÊME DISPOSITION,
MÊMES BORDS QUE LE 5.15/5.16** : la case est DONNÉE, l'élève ne tape que la
VALEUR ; vérification PAR LIGNE, porte tenue par l'ÉTAT du bouton ; case vide
redemandée, jamais peinte ; la rangée qu'on VIENT de juger garde `corrCase`,
celle qu'on QUITTE porte la mémoire VRAIE (`ok` bleu si juste, `sol` vert
sinon) ; la fin vérifie la mémoire ENTIÈRE. Aucune correction au fil des
clics, aucun bouton des tables (`TABLES_SANS` **et** `tests/profils.js` —
deux sources, et la seconde a d'abord été oubliée : voir plus bas).

**DEUX BANCS, et CETTE FOIS une fonction jsdom dédiée.** Contrairement au
5.16, {python-pas-a-pas-chaine} a sa fonction propre dans `verifier.js`
(`pythonPasAPasChaine`) : elle ne reconstruit PAS l'arithmétique par une
seconde méthode indépendante — le chantier resté ouvert par le 5.16 — mais
tient les INVARIANTS du tirage sur 300 séances (aucune valeur négative,
chaque littéral distinct, les lignes 3 et 4 classées `calcul` par `ppcNature`,
et la ligne 4 qui cite bien le NOM posé par la ligne 3 — la chaîne même que
l'exercice enseigne), plus la copie juste ligne par ligne, la porte, le
bilan, la case vide, le soutien, la rangée quittée, la reprise et les
branchements. Ce qui distingue cette fonction de celles du 5.14/5.15 : elle
ne rejoue pas la valeur des visages TIRÉS par un second calcul indépendant —
seule la fiche, à valeurs connues, est comparée à `tests/profils.js` au
caractère près. Le banc NAVIGATEUR (« 6 tricies septdecies ») couvre le
reste en exécution RÉELLE sur la fiche épinglée (10, 2, 12, 22) : les deux
colonnes rendues, le repère ▶ qui avance et le tableau qui GRANDIT à chaque
étape, puis une réponse FAUSSE sur la ligne 4 — celle qui lit la case
CALCULÉE — dont le message doit nommer un CALCUL, jamais une recopie, et dont
le bilan final doit garder les quatre valeurs VRAIES malgré l'erreur.

**LE BOUTON DES TABLES A DEUX SOURCES, et une a été oubliée au premier
passage.** La page décide d'après `TABLES_SANS` (son propre tableau) ; le
banc navigateur juge d'après `tests/profils.js` (`tablesAide.sans`), une
liste ÉCRITE À LA MAIN, indépendante de la page — lire la liste de la page et
la comparer à elle-même n'aurait rien prouvé. Le premier passage n'a ajouté
l'exercice qu'à `TABLES_SANS` : le banc a rougi en le nommant exactement
(« sans bouton alors qu'il devrait l'avoir : python-pas-a-pas-chaine »), la
preuve que les deux sources sont réellement indépendantes plutôt qu'une
façade. L'ajouter à `tablesAide.sans` a suffi.

**Et le bord « il FERME le thème 5, en 5.16 » de {python-pas-a-pas-calcul} a
été RETOURNÉ, pas retiré** — le NEUVIÈME à l'être, après le 5.8, le 5.9, le
5.10, le 5.11, le 5.12, le 5.13, le 5.14 et le 5.15 : {python-pas-a-pas-calcul}
vit désormais entre {python-valeur-case} et celui-ci. Le contrôle jsdom qui
portait ce bord (dans la section 8 de {python-valeur-case}, retouchée déjà une
fois pour le 5.16) a été retouché EN PLACE une seconde fois : {python-valeur-
case} n'est plus « juste avant le fermeur » — {python-pas-a-pas-calcul} s'est
glissé entre les deux — mais sa place reste STABLE, entre {python-pas-a-pas}
et {python-pas-a-pas-calcul}, et c'est ce que le contrôle vérifie désormais
par l'INDEX plutôt que par la fin du thème. Le nouveau fermeur porte son
PROPRE contrôle de position (section 8 de sa fonction dédiée), qui vérifie
qu'il ferme bien le thème 5, juste après {python-pas-a-pas-calcul}.

**Ce qu'un sabotage éprouve** : une case QUITTÉE qui garderait la saisie
fausse de l'élève au lieu de la mémoire vraie (le bloc 6 rougit en le
nommant) ; un test qui appellerait `document.getElementById("ppd-val-2")`
sans avoir d'abord rempli les lignes 0 et 1 se serait heurté lui-même à une
case absente — la même leçon que « une rangée à moitié remplie n'existe pas
tant que les précédentes ne sont pas jugées » vue à l'envers, côté banc
cette fois.

**Puis la marche suivante : quand une ligne MULTIPLIE — et le PDF lui-même a dû
être corrigé.** {python-pas-a-pas-multiplication} (Seconde, 5.19, inspiré du
PDF « variable_pas_a_pas_7 » fourni par Turquet, septembre 2026 : le programme
« k = 10 ; l = 2 ; m = 2l ; l = m-k », exécuté pas à pas « comme la version
n° 1 », avec la consigne de recommencer avec d'autres valeurs de k et l si la
réponse ne correspond pas) est la quatrième marche du calcul, après la
recopie (5.15), l'addition/soustraction (5.16) et la chaîne de calculs
(5.17, {python-pas-a-pas-chaine}) : {python-pas-a-pas-calcul} avait déjà
réservé ce terrain — « éventuellement * du brief reste ouvert pour un jeu
futur aux valeurs bornées plus bas » — et c'est ce jeu-là. Elle arrive sur
`main` par DEUX fusions séparées, coup sur coup : {python-pas-a-pas-chaine}
(5.17) a pris le numéro 5.17, le numéro de section « 6 tricies septdecies »
et `APP_VERSION` 189 pendant que cette branche attendait son « mets en
ligne » — la même famille de collisions que CLAUDE.md documente pour les
sections du banc, réglée de la même façon : le premier arrivé garde, le
second prend le suivant (d'abord 5.18, « 6 tricies duodevicies », v190).
**PUIS UNE SECONDE COLLISION, sur ce même numéro 5.18** : une TROISIÈME
session, {python-echange-variables}, avait réclamé 5.18 en parallèle et
fusionné la première dans `main` — la règle a tranché une seconde fois de la
même façon, et cet exercice a dû reprendre un cran : 5.19, « 6 tricies
undevicies » (le numéral « duodevicies » étant pris), `APP_VERSION` v191.

**LE PDF, PRIS AU PIED DE LA LETTRE, ENFREINT DEUX RÈGLES DÉJÀ ÉTABLIES DANS
CE THÈME, et il a fallu choisir entre suivre le papier et suivre la
doctrine.** « l » y est réaffectée (l = 2 PUIS l = m-k), alors qu'une
variable ne s'affecte qu'une fois par programme depuis le 5.1 — une règle que
{python-pas-a-pas} (5.14) avait déjà retournée vers le pas à pas lui-même. Et
m-k = 4-10 = -6 est négatif, alors que cette famille n'affiche jamais de signe
moins : le clavier tactile de ce niveau n'entre que le tiret du clavier sur la
touche « − », la même réserve posée par le 5.14 sur ses valeurs et par le 5.16
sur sa soustraction. La FICHE épinglée garde donc le programme du papier au
plus près — même k = 10, même l = 2, même doublement — mais range la
différence dans une QUATRIÈME case (n) plutôt que de réaffecter l, et calcule
k-m (10-4 = 6) plutôt que m-k, pour rester positive : k = 10, l = 2, m = l*2,
n = k-m. Le PDF disait déjà, en substance, ce que la fiche fait : « recommencer
avec d'autres valeurs de k et l » est exactement ce qu'une case vide ou fausse
provoque déjà dans cette famille — rien à ajouter de ce côté-là.

**LA MULTIPLICATION S'ÉCRIT « l*2 », JAMAIS « 2*l » — un piège de moteur
partagé, pas de mathématiques.** `ppcNature(expr)`, la fonction du 5.16 qui
distingue littéral / recopie / calcul, ne regarde que le PREMIER caractère
pour repérer un littéral (`/^[0-9]/`) : une expression commençant par un
chiffre suivi d'une case, comme « 2*l », serait prise pour un littéral, et le
message qui l'accompagnerait mentirait (« range tel quel » pour une ligne qui
CALCULE). Écrire la case EN PREMIER lève l'ambiguïté sans toucher à
`ppcNature`, et c'est cohérent avec le carnet : une variable qu'on multiplie
s'écrit `variable * facteur`, comme le 5.13 écrit déjà `n * n * n`.

**LE MOTEUR EST CELUI DU 5.14, DU 5.15, DU 5.16 ET DU 5.17, L'IDENTITÉ NE
L'EST PAS** — la règle du projet, répétée encore dans ce thème. `ppcNature`
et `ppcExplique`, nées avec le 5.16, sont réutilisées TELLES QUELLES — déjà
réutilisées SANS Y TOUCHER par {python-pas-a-pas-chaine} (5.17), la même
décision prise indépendamment des deux côtés de la même fusion. Elles
étaient déjà entièrement génériques — aucune des deux ne nomme une opération
précise —, et ce TROISIÈME exercice qui les réutilise à son tour est
exactement ce que « partager un moteur » veut dire, comme `papProg` l'est
déjà par QUATRE exercices avant celui-ci ({python-pas-a-pas},
{python-valeur-case}, {python-pas-a-pas-calcul}, {python-pas-a-pas-chaine}).
Sont PROPRES son identifiant, son kind (`ppm`), son
écran, son rappel, ses questions à l'IA, son contexte, sa FICHE (adaptée
ci-dessus), son tirage (`ppmGen`, `ppmBuildQuestions`), son juge (`checkPPM`),
sa reprise (`ppmReposer`) et son poids (`ppmCases`).

**TROIS VISAGES, épinglés dans l'ordre où la marche se lit** : la FICHE
elle-même (k = 10, l = 2, m = l*2, n = k-m — un doublement puis une
soustraction) ; « triple » (deux littéraux, une ligne qui MULTIPLIE PAR 3 —
contraste assumé avec le doublement de la fiche, le vocabulaire même de
{python-double-triple-carre} —, puis une soustraction du plus grand littéral
tiré POUR NE JAMAIS produire de résultat négatif, la même réserve que le 5.16
sur sa soustraction) ; « copie-double » (une recopie, puis une ligne qui
MULTIPLIE PAR 2 la case RECOPIÉE, jamais le littéral d'origine — la valeur
doublée doit être retrouvée dans la mémoire, la leçon de la « copie-addition »
du 5.16 prise à l'endroit multiplicatif). Les deux derniers sont en ordre
mélangé ; sans cela, le calcul serait toujours la même opération au même rang.

**LA MÊME DISPOSITION QUE LE 5.15 ET LE 5.16, ET LES MÊMES BORDS TENUS** : la
case est DONNÉE, l'élève ne tape que la VALEUR ; la vérification est PAR
LIGNE, la porte de la suivante tenue par l'ÉTAT du bouton ; une case vide est
redemandée, jamais peinte ; la rangée qu'on vient de juger garde la
convention commune (`corrCase`), celle qu'on QUITTE porte la mémoire VRAIE —
bleue si l'élève l'avait juste, verte (`sol`) s'il l'avait fausse ou vide —
même pour une case de MULTIPLICATION, où la valeur vraie sort de `pyRun` et
jamais d'une réévaluation de ce que l'élève a tapé ; la fin vérifie la
mémoire ENTIÈRE, avec le total VRAI même quand une ligne a été manquée.
Aucune correction au fil des clics (`soutienEnDirect.sans`).

**LE BOUTON DES TABLES N'EST PAS DANS `TABLES_SANS` CETTE FOIS, contrairement
au 5.14, au 5.15, au 5.16 et au 5.17** : cet exercice MULTIPLIE pour de vrai
(le double, le triple d'une case), et le bouton peut SERVIR — c'est le bord
OPPOSÉ de « le bouton des tables n'est proposé que là où il sert » (voir
`docs/journal/11-aides-et-interface.md`).

**Il FERME le thème 5, en 5.19 — et le bord « il ferme le thème 5 » de
{python-echange-variables} (5.18) a été RETOURNÉ à son tour, pas retiré** :
le onzième retournement dans ce thème, après le 5.8, le 5.9, le 5.10, le
5.11, le 5.12, le 5.13, le 5.14, le 5.15, {python-pas-a-pas-chaine} (5.17)
et {python-echange-variables} (5.18) lui-même. {python-pas-a-pas-calcul}
(5.16), {python-pas-a-pas-chaine} (5.17) et {python-echange-variables} (5.18)
vivent désormais entre {python-valeur-case} et celui-ci — et
{python-valeur-case} lui-même n'est donc plus « juste avant le fermeur » : le
contrôle jsdom qui portait ce bord (section 8 de {python-valeur-case}) lit la
position RELATIVEMENT à l'exercice (`th.ids[i+1]==='python-pas-a-pas-calcul'`),
comme {python-pas-a-pas} le fait déjà pour {python-valeur-case}, plutôt que
relativement à la fin du tableau — qui bouge à chaque ajout, et n'a donc pas
eu à bouger ici non plus.

**Un piège de banc, propre à ce moteur : une rangée jugée FAUSSE en
ENTRAÎNEMENT se VERROUILLE, elle ne se corrige pas.** Le premier jet du banc
navigateur tapait une réponse fausse sur la ligne de multiplication, vérifiait
le message et la correction en vert — puis essayait de RETAPER la bonne
valeur dans la même case, en entraînement. `corrCase` désactive toujours la
case une fois jugée (`el.disabled=true`), juste ou fausse ; seule la branche
SOUTIEN de `checkPPM` (`if(!ok && isSoutien())`) laisse une case fausse
modifiable, avec un bouton « Revérifier ». Le banc s'est arrêté sur
« page.click: Timeout … element is not enabled » — un défaut de BANC, pas de
page : la page fait exactement ce que le 5.15 et le 5.16 font déjà en
entraînement. Corrigé en passant directement à la ligne suivante après la
réponse fausse, sans retenter la case verrouillée ; le bilan de fin reste
juste quoi qu'il arrive, puisqu'il sort de `pyRun` sur le PROGRAMME, jamais de
la saisie de l'élève.

**Deux bancs, une répartition VOLONTAIREMENT ASYMÉTRIQUE, comme au 5.16, et
pour la même raison — contrairement au 5.17, qui a repris ce chantier pour sa
propre marche.** {python-pas-a-pas-multiplication} n'a PAS de fonction jsdom
dédiée qui rejoue le tirage par une SECONDE arithmétique indépendante : pour
les lignes littérales et les recopies cette seconde méthode est triviale,
mais pour les lignes de MULTIPLICATION et de soustraction elle demanderait de
réimplémenter ces deux opérations hors de `pyRun`, le même chantier que le
5.16 avait remis à plus tard et que le 5.17 a refermé pour SON invariant à
lui (aucune valeur négative, littéraux distincts, la nature des lignes),
mais pas pour la multiplication. `tests/profils.js` le DÉCLARE dans
« lacunes » plutôt que de le taire, et sa déclaration
`pythonPasAPasMultiplication` est volontairement RÉDUITE, comme celle du
5.16 : ni « nb » ni « bareme », qui ne serviraient qu'à cette fonction
absente.
Le banc NAVIGATEUR (« 6 tricies undevicies » — « 6 tricies septdecies »
ayant été pris par {python-pas-a-pas-chaine}, puis « 6 tricies duodevicies »
par {python-echange-variables}, sur `main` pendant que cette branche était en
cours, la même collision réglée de la même façon deux fois de suite) couvre
l'exercice en
EXÉCUTION RÉELLE, sur la fiche ÉPINGLÉE à valeurs CONNUES (10, 2, 4, 6) : il
ouvre l'exercice, vérifie que le nom de la case est ÉCRIT (aucune liste) et
qu'aucun bilan ne paraît avant la fin, tape les deux lignes littérales et
vérifie la note, tape une réponse FAUSSE sur la ligne de multiplication
(« 22 », l'erreur d'un élève qui concatène 2 et 2 au lieu de les multiplier)
et vérifie que la case rougit, que la correction s'écrit en VERT avec la
vraie valeur (4), que le MESSAGE nomme un CALCUL, passe à la ligne suivante
sans retenter la case verrouillée, tape la dernière ligne (la soustraction),
et vérifie que le BILAN de fin porte la valeur VRAIE de chaque case — y
compris celle qui a été multipliée — même quand l'élève s'est trompé dessus.
Les contrôles UNIVERSELS des deux bancs (section 9 du banc principal, section
9 bis des couleurs de vérification) couvrent le reste — taille des cases,
case vide jamais rouge, `.ok` jamais `.good`, bouton d'aide IA, pas
d'accolades affichées, pas de repli de rangée, clavier atteignable, couleurs
juste-bleu/correction-verte — sans qu'il ait fallu les déclarer.

**PUIS TURQUET A OUVERT LE FICHIER : « je ne vois pas cet exercice », « celui
que je veux correspond au PDF du début ».** Tout ce qui précède décrit la
PREMIÈRE version de {python-pas-a-pas-multiplication}, mise en ligne puis
corrigée le jour même (septembre 2026) : elle avait gardé le PROGRAMME du
PDF « variable_pas_a_pas_7 » mais pas sa CONSIGNE. Le PDF, relu au mot près,
demande « Deviner la valeur de la variable l à la fin de l'exécution », PUIS
« exécuter le programme pas à pas comme dans la version pas à pas n°1 » pour
vérifier, et si la prédiction ne correspond pas, « recommencer avec des
valeurs de k et l différentes ». La première version sautait la prédiction
entièrement — elle demandait de rejouer chaque ligne comme au 5.14, jamais de
deviner d'abord — ce qui explique le malentendu : l'exercice EXISTAIT bien
sur le site, mais ne ressemblait pas à ce que le PDF décrit.
**LA MÊME LECTURE AVAIT AUSSI FAIT ÉVITER DEUX CHOSES QUI N'ÉTAIENT PAS DES
IMPÉRATIFS TECHNIQUES.** La fiche adaptée range la différence dans une
QUATRIÈME case plutôt que de réaffecter `l`, « pour respecter qu'une variable
ne s'affecte qu'une fois » — mais {python-echange-variables} (5.18) réaffecte
déjà des cases dans ce même thème : ce n'était plus une règle de la FAMILLE,
seulement de ses trois premiers membres. Et elle calculait `k-m` plutôt que
`m-k` « pour rester positive » — mais `papNet` ne normalise le signe moins
que parce qu'aucun exercice n'en avait jamais eu besoin, pas parce qu'il en
serait incapable : il suffit que le signe traverse le clavier intact. Deviner
la valeur de `l` n'a de sens QUE PARCE QUE `l` est réécrite et que le
résultat (m-k = 4-10 = -6 sur la fiche) peut être négatif — retirer ces deux
traits avait retiré la prédiction elle-même.
**LA CORRECTION AJOUTE DEUX PHASES (`test.ppmPhase`), PAS UNE MARCHE DE
PLUS.** Phase « deviner » : le programme entier s'affiche SANS repère ▶ ni ✓
(`papProgHTML(q,-1)`, rien n'est encore exécuté), une seule case demande la
valeur finale de `l`. Phase « verifier » : exactement la disposition du 5.14,
avec un bandeau permanent rappelant la prédiction et si elle était juste —
reconstruit à CHAQUE rendu depuis `test.ppmGuessVal`/`ppmGuessOk`
(`ppmGuessHTML`), jamais peint une fois par un effet de bord qui disparaîtrait
au premier changement de ligne. Une prédiction FAUSSE mène quand même au pas
à pas complet (la vérification a lieu dans tous les cas), puis à
`ppmRecommencer()` plutôt qu'à la question suivante : un NOUVEAU tirage de
k et l, le MÊME programme, et retour à la phase « deviner ». Cette fonction
retire d'abord les points gagnés aux LIGNES de la tentative jetée et l'entrée
qu'elle venait de pousser dans `test.answers` — sans quoi une prédiction
fausse suivie d'une bonne compterait deux fois les points des lignes pour une
seule question. Seule la tentative qui gagne (prédiction juste ET les quatre
lignes justes) est donc comptée, exactement une fois par question, comme
partout ailleurs dans l'application.
**UN SIGNE MOINS PEUT DÉSORMAIS S'ÉCRIRE ICI** : la case de prédiction et la
dernière ligne (celle qui réécrit `l`) n'imposent plus `inputmode="numeric"`,
qui masquerait la touche « - » sur certains claviers tactiles — la réserve
même qui avait fait éviter le signe moins dans la première version. Les
autres lignes, toujours positives, le gardent.
**Le banc navigateur a dû être réécrit entièrement** pour mesurer les deux
phases plutôt qu'une seule marche de calcul : une prédiction vide redemandée,
une prédiction fausse peinte en rouge avec la vraie valeur en vert, le pas à
pas complet, le bouton « Recommencer », le score qui revient à 0 une fois la
tentative jetée, un second tirage ALÉATOIRE dont le banc lit k et l sur la
page pour calculer sa propre prédiction juste (il ne peut pas la deviner à
l'avance), et la question suivante atteinte avec le score complet. `TESTS`,
le rappel de cours et les questions à l'IA ont été réécrits dans le même
mouvement — l'identifiant, lui, n'a pas bougé (« les identifiants ne se
renomment jamais »).

**PUIS LE DESSIN DE LA FICHE EST VENU EN TÊTE** (APP_VERSION 305, demande de
Turquet, octobre 2026 : « placer cette image en seconde dans l'exercice 6.2.6
au début ») : le serpent fatigué, la langue pendante, devant son ordinateur
portable — l'illustration de la fiche « variable_pas_a_pas_7 ». Même traitement
que le serpent du 6.5.3 : la capture détourée (le blanc relié au bord devient
transparent, le blanc des yeux reste), recadrée, en WebP (8 Ko, `PPM_IMG`),
posée dans `#ppmFig` par `renderPPM` à chaque question — entre le rappel de
cours (`#ppmAvant`, première question seulement) et la consigne « Devine
d'abord… », donc avant le programme. Purement décoratif : rien ne s'y lit, le
juge, le contexte envoyé au modèle et le rappel ne le connaissent pas. Le banc
navigateur (« 6 tricies undevicies », 1 bis) mesure qu'il est RENDU — une
largeur à l'écran et une largeur naturelle, pas seulement un `alt` sur une
image cassée — et qu'il est bien après le rappel et avant la consigne et le
programme.

**Le nom d'une variable se juge, et l'incorrect se JUSTIFIE.**
{python-noms-variables} (Seconde, 5.4, demande de Turquet, septembre 2026 —
« un exercice qui rappelle ce que l'on peut mettre pour le nom d'une variable
en Python et faire un exercice comme le 4 ; il faudra compléter une
justification si c'est faux ») suit {python-afficher-variable} au menu, repris de la
fiche « Noms de variables en Python » : le RAPPEL porte ses quatre règles
dans son ordre et avec ses exemples (lettres, chiffres et `_` seulement ; pas
de chiffre en tête ; majuscules et minuscules distinguées ; pas d'accent), et
l'exercice pose des noms — `prix achat`, `prix_achat`, `2ndeG`, `SecondeG`,
`Seconde:G`, `dix-huit`… — dont l'élève dit pour chacun s'il est correct ou
incorrect, et, s'il est incorrect, POURQUOI, en choisissant la règle dans une
liste. Trois questions de six noms, de deux à quatre incorrects par question.
**LA JUSTIFICATION EST UNE PORTE, tenue par l'ÉTAT de la case** (le motif de
{placer-image}) : la liste des raisons est visible mais grisée et fermée tant
que le nom n'est pas déclaré incorrect, s'ouvre dès qu'il l'est, se referme
et se vide si l'élève revient sur « correct ». Le navigateur le mesure sous un
VRAI choix : Playwright refuse de choisir dans une liste fermée, et c'est le
bord qu'on tient. Après une reprise de pause les valeurs reviennent APRÈS le
rendu : `pvnPortes()` rouvre un instant plus tard les justifications des noms
déjà déclarés incorrects — sans quoi l'élève reprenait devant une liste morte.
**LA BONNE RÉPONSE N'EST JAMAIS RANGÉE À CÔTÉ DE LA QUESTION** : celle-ci ne
porte que les noms et l'ordre des raisons ; `pvnDefauts(nom)` — la fonction
qui corrige — relit le nom lui-même, et le contrôle refait la correction par
une SECONDE méthode (l'expression régulière d'un identifiant, et des tests de
caractères qui n'ont rien en commun avec ceux de la page) sur toute la banque.
**UN NOM INCORRECT N'A QU'UN SEUL DÉFAUT, et c'est la banque qui le
garantit** : « 2ème » — un chiffre en tête ET un accent — aurait deux bonnes
justifications dont une seule comptée, une lecture juste comptée fausse. Les
accents ont LEUR règle, la 4 de la fiche, et non la règle 1 : « é » est une
lettre, la raison « caractère interdit » nomme les symboles (espace, -, :, =).
**LES RAISONS NE DIFFÈRENT QUE PAR CE QUI FAIT L'ERREUR** (la leçon
d'{intervalles-inegalite}) : trois vraies règles, et trois PIÈGES qui ne
justifient jamais rien — « il contient une majuscule », « il contient un
chiffre », « il contient le caractère _ » —, les erreurs réelles de l'élève
qui confond « contient » et « commence par », et le message y RÉPOND en
nommant la règle. L'ordre des raisons est tiré par question et le même sur ses
rangées : à forme égale, le rang de la bonne varie. Chaque séance montre les
trois défauts ET les trois pièges parmi les noms corrects (un avec majuscule,
un avec chiffre, un avec `_`) — la composition même de la fiche.
**CHAQUE CASE SE JUGE SEULE** : le verdict d'un nom, et sa justification s'il
est incorrect — un nom correct n'en a pas à compter, sa liste reste sans
couleur. Un nom incorrect déclaré « correct » perd ses deux cases : sa
justification, restée fermée, reçoit la correction en vert, mais elle n'est
pas une case OUBLIÉE et le message ne la compte pas parmi les manquantes
(`induit`) — le premier jet du contrôle s'y est pris, en exigeant « 2 cases
manquantes » sur une page qui disait juste. La case vide ne rougit jamais.
Aucune correction au fil des clics, et c'est déclaré (`soutienEnDirect.sans`)
: à deux propositions, il suffirait d'essayer ; en soutien la case juste se
verrouille en bleu, la fausse rougit sans badge, et la porte se rouvre quand
l'élève corrige son verdict. Le rappel est en HTML pur — rien n'y empile — et
n'écrit aucun « chiffre.chiffre » (le contrôle des numéros en dur lirait un
numéro d'exercice). Deux bancs, la répartition habituelle : jsdom tient la
fiche épinglée, la place au menu, la banque, le tirage (400 séances), la
porte, la copie juste et la copie fausse cliquées, le soutien et les
branchements ; le NAVIGATEUR (« 6 vicies terdecies », déclaré par
`pythonNoms` dans `tests/profils.js`) mesure les rangées d'un seul tenant à
1400 px, le nom rendu à chasse fixe avec ses espaces, la liste fermée qui
refuse un vrai choix, l'encre RENDUE du verdict, et le soutien. Treize
sabotages au banc jsdom, chacun rougissant en nommant son défaut — le juge
qui ignore les accents, « 2ème » glissé dans la banque, la porte ouverte au
rendu, le soutien qui touche la justification fermée, la séance sans ses
trois défauts, le piège de la majuscule tu, la justification fermée comptée
manquante, la règle 3 perdue, le bouton des tables revenu, l'ordre des
raisons figé, le verdict vide rougi, la porte qui ne se rouvre plus après une
reprise, l'exercice sorti du thème 5.

**Python devient un OUTIL : le tableau de valeurs se remplit en EXÉCUTANT.**
{python-tableau-valeurs} (Seconde, 5.10, demande de Turquet, septembre 2026 :
« faire un exercice comme le pdf, puis qui demande de compléter un tableau de
valeurs, avec x en 1ère ligne et des nombres décimaux avec 1 chiffre après la
virgule et un chiffre devant la virgule ; le calcul du programme en 2e ligne,
ici 2x+3 ; dire à l'élève de compléter le tableau en modifiant x dans le
programme du dessus et en l'exécutant ») vit en fin de thème 5 — ajouté en
dernier, il n'a rien renuméroté ; {python-operations} l'a suivi le jour même, et
son bord « il FERME le thème 5 » a été RETOURNÉ plutôt que retiré, comme celui du
5.8 et celui du 5.9 avant lui. **Et la fusion de `main` l'a renuméroté** :
{python-placer-variables} est arrivé en 5.9 pendant la préparation de la
branche, `APP_VERSION` y était déjà à 178, et le numéro de section du banc
« 6 tricies octies » était pris — les trois collisions que ce fichier nomme,
réglées de la même façon : le premier arrivé garde, le second prend le suivant
(5.10, v179, « 6 tricies nonies »). Le bord « il FERME le thème 5 » du 5.9 a
été RETOURNÉ plutôt que retiré, comme celui du 5.8 avant lui. C'est l'exercice 11 du carnet (« a) Exécuter le nouveau
programme ci-dessous ») prolongé par le tableau de valeurs.
**CE QU'IL AJOUTE AUX HUIT AUTRES** : le 5.1 fait PRÉDIRE ce qu'un programme
affiche, le 5.6, le 5.7 et le 5.8 le font ÉCRIRE ; ici on s'en SERT. Le
programme est donné, entier et juste ; l'élève n'en change qu'UNE chose — la
valeur de x — et lit le résultat. C'est le premier exercice où Python est un
OUTIL et non le sujet.
**LA DEMANDE EST TENUE PAR L'ÉTAT DES CASES, PAS PAR UNE CONSIGNE QU'ON PEUT NE
PAS LIRE** (le motif de {placer-image}) : une colonne du tableau ne s'ouvre que
lorsque le programme a été EXÉCUTÉ avec SA valeur de x, et elle reste ouverte
ensuite. « Modifier x dans le programme et l'exécuter » n'est donc pas une
phrase à croire : c'est le seul chemin vers la case. L'état sous le tableau dit
ce qu'il reste à faire, en écriture PYTHON — jamais les résultats.
**LE RISQUE PROPRE EST SILENCIEUX, ET IL EST ÉNORME** : a×x+b se calcule en
VIRGULE FLOTTANTE, et Python affiche alors « -3.5999999999999996 » là où la
valeur exacte est −3,6. L'élève recopierait ce que la machine affiche — ce que
la consigne lui demande — et serait compté faux, le pire défaut du projet.
**Le garde est VIVANT, et mesuré plutôt que supposé** : sur les 12 960 triplets
(a, b, x) possibles, **4 156 — un sur trois — s'affichent ainsi**. Le tirage
n'admet que les valeurs dont la sortie de `pyRun` est l'écriture décimale
EXACTE, et le contrôle refait la propriété sur chaque tirage par sa propre
arithmétique — en DIXIÈMES entiers, là où la page passe par l'interpréteur. Les
deux sorties sales sont ÉPINGLÉES au contrôle avec celles de CPython : le
risque est prouvé chez Python lui-même, pas supposé.
**ET LE PREMIER REPLI, INVENTÉ À LA MAIN, PORTAIT EXACTEMENT CE DÉFAUT** — deux
sorties sales sur cinq (« -0.20000000000000018 » pour x = 1.2). La règle « un
repli RÉEL, relevé sur le générateur » existe précisément pour ça, et c'est la
sonde qui l'a nommé avant le premier banc ; celui qui est figé repasse par les
gardes mêmes, et le contrôle l'exige.
**LA SORTIE AFFICHÉE ET LA CORRECTION SORTENT DE LA MÊME FONCTION** : le bouton
« Exécuter », le juge (`ptvJuste`) et la correction lisent tous
`pyRun(ptvProg(q, x))`. La question ne porte que le calcul (a, b), la valeur de
départ et les abscisses en DIXIÈMES — on range l'entier, jamais l'écriture — et
le contrôle refuse tout autre champ.
**LE JUGE EST LARGE SUR L'ÉCRITURE ET EXACT SUR LA VALEUR** : la console écrit
« 4.0 » (un flottant garde son point, la leçon du 5.2) et le tableau est
français, donc « 4 », « 4.0 » et « 4,0 » valent tous le point — refuser une
écriture juste serait le pire défaut du projet ; en revanche la VALEUR est
comparée exactement, en entiers, jamais en virgule flottante.
**LA VIRGULE EST LE PIÈGE DE L'EXERCICE, et il s'enseigne** : le tableau écrit
« 0,5 » et le programme veut « 0.5 ». Une virgule tapée dans la case de x ne
reçoit pas la SyntaxError brute de l'interpréteur mais la phrase qui nomme la
règle — c'est le « un float s'écrit avec un point » du 5.2, rencontré là où il
coûte quelque chose. Et la comparaison qui ouvre une colonne est EXACTE :
« 0.2+0.1 » n'ouvre rien, parce que sa sortie ne serait pas celle que le garde
du tirage a validée.
**LA SÉANCE** : le programme de la demande en tête, ÉPINGLÉ (x = 2,
fonction = 2*x+3), puis un « + » et un « − » — 3*x-1 est la forme du carnet —
en ordre mélangé, les trois coefficients distincts. Ce dernier point est une
mesure, pas une précaution : un tirage libre donnait deux fois le même « a »
une séance sur deux, et trois programmes qui commencent tous par « 2*x » se
lisent comme un seul. La valeur de DÉPART est un entier et jamais une colonne
du tableau — elle donne d'ailleurs un `int` (« 7 ») là où une abscisse décimale
donne un `float` (« 4.0 »), ce qui est le a) de la fiche.
Chaque case se juge SEULE, la case vide ne rougit jamais (une colonne encore
fermée est vide elle aussi, et le message dit alors le geste qui l'ouvre), la
valeur juste s'écrit en VERT sous la case fausse — jamais en soutien, où
l'élève reprend et revérifie. Aucune correction au fil de la frappe
(`soutienEnDirect.sans`) : la valeur cherchée est DÉJÀ à l'écran, dans la
console, et « 4 » tapé avant « .5 » se déclarerait faux au milieu d'un nombre
juste.
Deux bancs, la répartition habituelle : jsdom tient le programme épinglé, le
GARDE refait par une seconde arithmétique (400 séances), le repli, le juge cas
par cas, les portes des colonnes, la copie juste, la copie fausse, le soutien,
la reprise après une pause et les branchements, et compare l'interpréteur à un
vrai python3 ; le NAVIGATEUR (« 6 tricies octies », déclaré par
`pythonTableauValeurs` dans `tests/profils.js`) mesure ce que jsdom ne voit
pas — la case de x posée DANS la ligne 1 à la chasse et à la taille du code, le
tableau rendu, les colonnes fermées qui SE VOIENT fermées (grisées, en
pointillés), une VRAIE frappe au clavier puis un VRAI clic sur « Exécuter »,
l'encre RENDUE des trois verdicts comparée aux VARIABLES de la convention (le
piège du 5.6 : l'encre de repos d'une case est déjà un bleu nuit, et une règle
`.ok` qui ne peindrait plus rien passerait pour du bleu à la dominante), et le
tableau qui DÉFILE dans sa boîte sur un téléphone au lieu de faire déborder la
page. Les contrôles universels des deux bancs ont couvert l'exercice au premier
passage sans rien déclarer.
**Vingt-deux sabotages, chacun rougissant en nommant son défaut** — mais SIX
n'y sont arrivés qu'au second essai, et chacun a appris quelque chose.
· **Un TROU DU CONTRÔLE, réel** : les abscisses collées restaient vertes parce
  que le banc lisait `PTV_ECART` DANS la page et le comparait à lui-même — la
  doctrine des deux sources, oubliée sur cette seule ligne. L'écart minimal est
  déclaré dans `tests/profils.js`, et le banc exige en plus que la page porte
  CET écart : la divergence se nomme.
· **Deux sabotages IMPOSSIBLES**, qui mesuraient autre chose. « Une valeur
  approchée ouvre une colonne » était éprouvé par « 0.2+0.1 », qui ne vaut 0,3
  que si 0,3 est une colonne du tirage — la valeur voisine se construit
  désormais sur une abscisse RÉELLE de la question. Et « l'énoncé est figé sur
  2x + 3 » était mesuré sur la question de la FICHE, dont le calcul EST 2x + 3 :
  le banc rend maintenant une seconde question épinglée à un autre calcul, en
  DERNIER — ce bord remplace le tirage, et tout ce qui précède en dépend.
· **Trois ancres PARTAGÉES** : `if(!allOk && isSoutien()){` vit seize fois dans
  le fichier, la ligne des cases vides deux fois — un sabotage se pose sur une
  ancre PROPRE à sa cible, la leçon d'{antecedents-droite}, retombée telle
  quelle.
**Et la fusion a repayé le piège des deux exercices ajoutés au MÊME endroit** :
quatorze hunks « les deux côtés ont ajouté », dont les lignes communes
n'appartiennent qu'à un des deux blocs. La zone n'a pas été recousue hunk par
hunk : on repart du fichier de `main` et on y REPOSE ses blocs COMPLETS, à des
ancres vérifiées une par une — la méthode que le 5.8 avait déjà éprouvée.

**Puis la marche s'est arrêtée sur une RAISON, pas sur une quatrième valeur :
pourquoi échanger deux variables demande une troisième.**
{python-echange-variables} (Seconde, 5.18 — 5.17 à l'origine, demande de
Turquet, septembre 2026, PDF « variable pas à pas 5 » : « Exécuter le
programme ci-dessous en mode pas à pas. Et compléter les cases mémoire
correspondantes », le programme `a = 10 ; b = 2 ; c = a ; a = b ; b = c`,
puis « Expliquer ce qui s'est passé pour les cases a et b entre le début et
la fin du programme » — « l'IA acceptera toute explication à peu près
correcte comme "ça inverse", "ça permute", "ça échange", "l'ordre change"…
même avec des fautes d'orthographe ») ferme le thème 5 à son tour.
**UNE COLLISION DE NUMÉRO L'A FAIT PASSER DE 5.17 À 5.18** : ouvert en pull
request pendant que {python-pas-a-pas-chaine} — développé indépendamment,
sur une autre session — fusionnait dans `main` sous le MÊME numéro 5.17,
chacun croyant fermer le thème 5 en dernier. `APP_VERSION` est entré en
collision de la même façon (188→189 des deux côtés), tout comme le numéro de
section du banc navigateur (« 6 tricies septendecies » ici, « 6 tricies
septdecies » côté `main` — deux orthographes du 17e, la preuve que la
collision ne se limite pas au numéro d'exercice). La règle du projet a
tranché sans ambiguïté (voir CLAUDE.md, « premier arrivé, premier servi ») :
{python-pas-a-pas-chaine}, fusionné en premier dans `main`, garde 5.17 ; cet
exercice prend 5.18, `APP_VERSION` prend 189→190, et le banc navigateur
prend « 6 tricies duodevicies » (18e). **CALQUÉ EXPLICITEMENT SUR
{python-valeur-case} (5.15)**, la
demande le dit : la MÊME disposition — la case DONNÉE, l'élève n'écrit que la
VALEUR, la fin vérifie la mémoire ENTIÈRE — pour un programme différent.
**CE QU'IL AJOUTE N'EST NI UNE QUATRIÈME VALEUR TIRÉE NI UN QUATRIÈME
VISAGE : c'est la première fois que ce programme RÉAFFECTE une case déjà
remplie.** Les trois marches précédentes (5.14, 5.15, 5.16) n'emploient
chacune un nom qu'UNE fois par programme — une règle assumée, éprouvée en
5.1 (« une variable ne s'affecte qu'une fois par programme »). Ici `a` et `b`
sont réécrits (`a = b`, `b = c`), et c'est PRÉCISÉMENT la leçon : sans case
tierce, `a = b` PUIS `b = a` perdrait la valeur d'origine de `a` dès la
première ligne — la fiche « Noms de variables » n'avait jamais eu l'occasion
de le montrer, et c'est ce que l'algorithme classique de permutation par
variable auxiliaire enseigne. Le moteur du pas à pas PORTE cette
réaffectation sans qu'une ligne bouge : `papMemHTML` pose une RANGÉE PAR
LIGNE, jamais par nom de case, si bien qu'une case réécrite y occupe deux
rangées successives avec sa valeur de l'instant — exactement ce qu'un tableau
« mémoire de l'ordinateur » doit montrer.
**LE MOTEUR EST CELUI DU 5.14/5.15/5.16, L'IDENTITÉ NE L'EST PAS** — la
règle du projet, répétée une cinquième fois dans ce thème. Sont PARTAGÉS la
lecture de la mémoire (`papProg`, `papEtat`, `papAns` — donc `pyRun`,
l'interpréteur du 5.1), la comparaison des valeurs (`papNet`), la question
« cette ligne recopie-t-elle une case ? » (`papCopie`, qui n'a besoin
d'AUCUNE modification : une réaffectation qui recopie reste une recopie) et
le cadre du programme avec son repère ▶ (`papProgHTML`) ; la feuille de
styles aussi (`pap-cols`, `pap-mem`, `pap-val` et ses trois encres). Sont
PROPRES son identifiant, son kind (`pev`), son écran, son rappel, ses
questions à l'IA, son contexte, sa FICHE (`PEV_FICHE` : le programme du PDF,
au caractère près), son tirage (`pevGen`, `pevBuildQuestions` — deux visages
tirés, les jeux de lettres de `PAP_JEUX` et deux valeurs distinctes de
`papValeurs`), son juge par ligne (`checkPEV`) et son poids (`pevCases`).

**PUIS UNE QUESTION OUVERTE, une fois le pas à pas terminé — nouveau dans
cette famille.** « Explique ce qui s'est passé pour les cases a et b entre le
début et la fin du programme » n'a pas UNE bonne réponse à comparer : c'est
une IDÉE à reconnaître dans une phrase en langage naturel, tolérante à la
formulation ET à l'orthographe — la demande le dit en toutes lettres.
**CE N'EST PAS UN VERDICT ARITHMÉTIQUE, et c'est le bord qui décide de tout**
(la doctrine de `docs/journal/08-verdicts-et-juges.md`, « un verdict
arithmétique ne se confie pas à un modèle » — le modèle a un jour compté
fausse une soustraction de fractions pourtant juste). Cette interdiction
protège un CALCUL qu'un juge local peut trancher en entiers exacts ; ici il
n'y a rien à calculer, seulement une idée à reconnaître dans une prose libre
— et c'est très exactement le terrain sur lequel un modèle de langage est
meilleur juge qu'une expression régulière. Aucun juge local n'est donc écrit
: le modèle EST le juge, la position que la doctrine réserve à ce qu'un
calcul ne sait pas trancher, jamais rétractée. L'appel passe par l'action
`verif`, DÉJÀ générique dans la fonction Edge (question / attendu / réponse
— la même que {somme-fractions-libre} et {multiplier-fractions-libre}
emploient) : aucune fonction Edge n'est modifiée, et `pevAttenduIA` écrit la
RÈGLE DE DÉCISION avec les vraies valeurs de la question tirée, jamais une
phrase générique — le modèle applique, il ne devine pas.
**LA CHAÎNE DES PORTES A UN MAILLON DE PLUS.** Les cinq lignes se vérifient
UNE À UNE comme au 5.15 : case vide jamais peinte, porte de la ligne suivante
tenue par l'ÉTAT du bouton, en soutien une ligne fausse ne laisse pas passer
à la suivante. Le BILAN de la mémoire entière ne paraît qu'à la dernière
ligne jugée — ALORS SEULEMENT la question ouverte apparaît, jamais avant :
un élève ne peut pas expliquer un échange qu'il n'a pas encore tracé. Le
verrou de la question ENTIÈRE (`test.locked`) n'arrive donc plus après la
dernière ligne, comme au 5.15/5.16, mais après ce SECOND jugement — et
« Question suivante » suit la même règle qu'un exercice rédigé
({definitions-ensembles}) : verrouillée quand l'explication est juste, ou
après UN SEUL essai en entraînement ; en soutien, une explication fausse ne
conclut rien, l'élève reprend et revérifie, sans jamais recevoir la phrase
attendue.
**LES PHRASES DU VERDICT SUIVENT LA RÈGLE DU PROJET** : vertes quand
l'explication est acceptée, rouges quand elle ne l'est pas (`docs/journal/
08-verdicts-et-juges.md`) — la même classe `mp-feedback good/bad` que partout
ailleurs, sans encre neutre à retenir.
Deux bancs, la répartition habituelle : jsdom tient la fiche épinglée, ses
cinq rangées, la vérification par ligne et sa porte, le bilan de la fin, la
case vide jamais peinte, la rangée quittée qui porte la mémoire vraie même
quand `a` ou `b` est réécrit, la porte de la question ouverte (elle
n'apparaît pas avant la fin du pas à pas, ne se verrouille pas sur un
verdict faux en soutien, se verrouille après un seul essai en entraînement),
le contenu envoyé au modèle (`pevEnonceIA`, `pevAttenduIA` — le programme,
la règle de décision AVEC les vraies valeurs, jamais une phrase générique),
la reprise après une pause et les branchements ; le NAVIGATEUR
(« 6 tricies duodevicies », déclaré par `pythonEchangeVariables` dans
`tests/profils.js`) mesure ce que jsdom ne peut pas mesurer honnêtement — un
VRAI appel réseau STUBBÉ plutôt qu'un double local, puisqu'AUCUNE seconde
méthode ne pourrait rejouer un jugement de langage naturel : il ouvre la
fiche épinglée, tape les cinq valeurs au clavier, vérifie que la question
ouverte ne paraît qu'à la fin et nomme les deux bonnes cases, puis stubbe
l'action `verif` deux fois — un verdict FAUX d'abord (la case ne se
verrouille pas, « Question suivante » n'apparaît pas, le retour est rouge),
un verdict JUSTE ensuite (la note grimpe, la question se verrouille, « 
Question suivante » paraît, le retour est vert) — et relit à chaque fois ce
qui est VRAIMENT parti au modèle (le programme, la règle nommant
l'échange, la réponse tapée).
**Ni « nb » ni « bareme » dans sa déclaration de `tests/profils.js`, et c'est
volontaire, comme au 5.16** — mais pour une raison DIFFÉRENTE, et le dire
vaut mieux que de le taire. Le 5.16 manque d'une seconde arithmétique parce
que réimplémenter un calcul hors de `pyRun` est un chantier remis à plus
tard ; ici, une seconde méthode locale ne SERAIT PAS le même genre de
garantie qu'ailleurs — juger une phrase en langage naturel n'est pas une
opération qu'un contrôle indépendant peut rejouer en entiers exacts, la
doctrine même qui justifie de confier le verdict au modèle. Le banc
NAVIGATEUR comble ce trou par la seule méthode honnête : stubber la réponse
du modèle et éprouver ce que la PAGE fait de chaque verdict possible, jamais
ce que le modèle AURAIT dû répondre.
**Il ferme le thème 5, en 5.18 — et le bord « il ferme le thème 5, en 5.17 »
de {python-pas-a-pas-chaine} a été RETOURNÉ, pas retiré** : le dixième à
l'être, après le 5.8, le 5.9, le 5.10, le 5.11, le 5.12, le 5.13, le 5.14, le
5.15 et le 5.16 (ce dernier retourné par {python-pas-a-pas-chaine} lui-même,
dans SA propre chronique — le bord « il ferme le thème 5, en 5.16 » de
{python-pas-a-pas-calcul} n'est donc PAS retourné une seconde fois ici, il
l'était déjà). {python-pas-a-pas-chaine} vit désormais entre
{python-pas-a-pas-calcul} et celui-ci. Le contrôle jsdom qui portait ce bord
(dans la section 8 de `pythonPasAPasChaine`, « la place au menu et les
branchements ») a été réécrit pour tenir une POSITION RELATIVE (`indexOf`)
plutôt qu'une distance à la fin du thème : un contrôle qui compte depuis la
fin doit être réécrit à CHAQUE nouveau fermeur, un contrôle qui compare des
voisins survit au suivant — la leçon même que cette marche du thème répète
depuis le 5.8, et que la collision de numéro vient de rappeler une fois de
plus : ce contrôle-ci n'a pas eu à bouger quand le fermeur a changé de main
en pleine fusion.
**Et le fermeur a changé de main une ONZIÈME fois, le jour même** :
{python-pas-a-pas-multiplication} a réclamé le numéro 5.18 EN PARALLÈLE, sur
une troisième session — la même collision que celle qui vient d'être décrite
avec {python-pas-a-pas-chaine}, mais retombée une seconde fois sur le MÊME
numéro. Cet exercice-ci, fusionné le premier dans `main`, garde 5.18 ; l'autre
prend 5.19 et devient le nouveau fermeur — le bord « il ferme le thème 5, en
5.18 » ci-dessus est donc RETOURNÉ à son tour, dans la chronique de
{python-pas-a-pas-multiplication}.
Trois sabotages ont servi à éprouver le banc navigateur, chacun rougissant en
nommant son défaut : la question ouverte affichée AVANT la fin du pas à
pas — repérée par « la question ouverte est affichée avant la fin du
programme » —, un verdict FAUX qui verrouille quand même la question
(entraînement, premier essai) — repérée par « la question se verrouille
alors que le verdict est faux » —, et l'encre du verdict juste laissée en
noir plutôt qu'en vert — repérée à la dominante RENDUE, jamais à la classe
seule, la leçon de `docs/journal/08-verdicts-et-juges.md` retombée telle
quelle sur un neuvième exercice.

**Puis un dessin est venu EN TÊTE de l'exercice** (demande de Turquet,
octobre 2026, APP_VERSION 306 — 305 pris sur `main` pendant les bancs, par trois autres dessins fusionnés en parallèle — : « placer cette image en seconde dans
l'exercice 6.2.5 au début ») : le serpent au bonnet rasta qui dit « Moi là
monté sur Python ! ». Il est fait comme ses quatre aînés du thème (`PKG_IMG`,
`PDU_IMG`, `PVO_IMG`, `PHM_IMG`) : l'image reçue avait un fond BLANC opaque,
elle a été détourée (remplissage depuis les bords, les blancs INTÉRIEURS — les
yeux, la bulle — gardés), recadrée et passée en WebP (13 Ko, `PEV_IMG`, une URL
`data:` — la page reste un seul fichier). Il est posé UNE fois dans `#pevFig`,
premier enfant de la carte, AVANT le rappel de cours et la consigne — « au
début » veut dire au début —, par `renderPEV()` qui ne le repose pas quand il y
est déjà ; `.pev-img` le tient à 200 px et à 55 % de la largeur au plus, pour
qu'il ne pousse pas le programme sous le pli sur un téléphone. Il est
DÉCORATIF : son `alt` dit ce qu'il montre, rien de ce qu'il dit n'est à lire
pour répondre. Le banc navigateur (« 6 tricies duodevicies ») le mesure RENDU,
pas déclaré : l'image doit être décodée (`naturalWidth`), haute de plus de 100
px à l'écran, servie en `data:` et posée avant la consigne — un `<img>` dont le
fichier manquerait serait présent dans le DOM et invisible sur la page, c'est
la règle 3 de `CLAUDE.md` sur un dessin. Éprouvé par sabotage : `PEV_IMG`
remplacé par quatre octets de base64 — un seul contrôle rougit, celui-ci, et
dit « non décodé » ; les 624 autres restent verts.

**Puis échanger deux valeurs PAR LES LETTRES — un exercice différent de
{python-echange-variables}, et le nom le dit.** {python-echange-par-lettres}
(Seconde, 5.20, demande de Turquet, septembre 2026, sur un PDF transcrit :
« Compléter le programme uniquement avec les lettres k, l ou m pour que la
valeur de k = 10 et l = 2 soient échangées » — `k = 10`, `l = 2`, `m = .....`,
`..... = .....`, `..... = ......`, un bouton exécuter, « si faux, demander de
modifier les cases du programme, avant de réexécuter, jusqu'à ce que cela
fonctionne ») ferme le thème 5, en 5.20 — ajouté en dernier, il ne renumérote
rien.

**Il a été implémenté une première fois sous le nom `{echanger-variables}`,
abandonné par erreur AVANT d'être fusionné, pendant qu'une session parallèle
donnait ENTRE-TEMPS ce même nom de famille à un exercice DIFFÉRENT.**
{python-echange-variables} (5.18), arrivé sur `main` pendant l'absence du
premier, fait ÉCRIRE la VALEUR d'une case déjà nommée, ligne après ligne — le
moteur même du pas à pas (5.14 à 5.17), la marche de plus que
`docs/journal/06-seconde-python.md` décrit juste au-dessus. Le PDF de Turquet
ne demande PAS cela : il demande de CHOISIR la LETTRE qui va à chaque
emplacement d'un programme à trous, parmi un petit alphabet imposé (k, l, m)
— jamais une valeur numérique. Reconstruire le premier exercice sous son nom
d'origine aurait recréé une confusion permanente entre deux identifiants
presque jumeaux (`echanger-variables` / `python-echange-variables`) portant
deux mécaniques opposées ; il a donc été reconstruit sous un troisième nom,
sans ambiguïté avec aucun des deux : `python-echange-par-lettres` — la
famille `python-…` comme tous ses voisins du thème, et « par-lettres » qui
nomme la mécanique (choisir la lettre) plutôt que l'action (échanger), déjà
prise.

**CE N'EST PAS UNE MARCHE DE PLUS DU PAS À PAS (5.14 à 5.19), et c'est un
arbitrage nommé avant même d'écrire une ligne.** Les exercices précédents
font LIRE une mémoire déjà écrite, ligne après ligne, avec une porte qui
n'ouvre la ligne suivante qu'une fois celle-ci jugée — le motif même de
`papProg`/`papEtat`/`papAns`, repris tel quel jusque dans
{python-echange-variables} (5.18) et {python-pas-a-pas-multiplication}
(5.19). Le PDF ne décrit rien de tel : une question UNIQUE, un programme à
trois lignes À TROUS, un bouton « Exécuter » qui juge tout à la fois, et une
boucle de correction qui n'avance QUE quand le programme entier fonctionne.
Réutiliser le moteur du pas à pas aurait fait lire à l'élève un tableau de
mémoire qui grandit ligne par ligne — une fiction que le PDF ne demande pas —
pour une leçon qui n'a rien à voir : le pas à pas enseigne CE QU'EST une
variable, celui-ci enseigne qu'échanger deux valeurs prend une case DE PLUS.

**CINQ CASES, UN SEUL VERDICT — et c'est le cœur de la conception.** La ligne
3 (`m = .....`) ne porte qu'UNE case à choix : `m` est FIXÉ à gauche par
l'énoncé, seule sa valeur se choisit. Les lignes 4 et 5 (`..... = .....`) en
portent chacune DEUX : rien à l'écran ne dit plus quelle case reçoit quoi.
**LE PROGRAMME ENTIER EST JUGÉ COMME UNE SEULE `pts-case`** (`pel-prog`, sur
le CADRE lui-même — la leçon de {python-print} et {python-completer}, un
programme entier qui ne se compare jamais à une écriture attendue), et
c'est un choix FORCÉ par les mathématiques du problème : il existe DEUX
façons justes de permuter — `m = k` puis `k = l` puis `l = m`, OU `m = l`
puis `l = k` puis `k = m` — et un juge qui noterait chaque case séparément
aurait dû DEVINER laquelle des deux l'élève vise, donnant tort à la moitié
des copies justes (l'énumération exhaustive des 3 × 9 × 9 combinaisons
possibles, faite avant d'écrire le juge, ne montre QUE ces deux solutions).
Peindre les cinq cases séparément (`pel-ok`/`pel-bad`, jamais `.ok`/`.bad` —
sans quoi `ptsEcran()` les compterait EN PLUS du cadre, et une séance de
trois questions vaudrait 18 cases au lieu de 3) reste un confort visuel, pas
une note : la note se lit sur le cadre, et lui seul.

**LE JUGE SIMULE, IL NE COMPARE JAMAIS À UNE LIGNE ATTENDUE** — la doctrine
de {python-print} reprise sur un programme entier plutôt qu'une ligne :
`pelJuge` construit le texte du programme avec les CINQ lettres choisies et
l'exécute avec `pyRun`, l'interpréteur MÊME du bouton « Exécuter » du 5.1,
puis regarde si la case de la première variable contient la valeur de départ
de la seconde et réciproquement. Toute suite d'affectations qui y parvient
est acceptée, y compris une variante que personne n'a prévue — c'est la
seule méthode robuste dès qu'un énoncé accepte plusieurs bonnes réponses, et
comparer à UNE ligne canonique aurait compté fausse une copie qui permute
correctement par l'autre chemin, le pire défaut du projet.

**LE PETIT ALPHABET SE CHOISIT, IL NE SE TAPE JAMAIS** — dans l'esprit du nom
de case du 5.14 (une liste, jamais une saisie libre), mais pour une raison
différente : là-bas une saisie libre recalerait sur la casse, ici l'énoncé
lui-même IMPOSE les trois seules lettres possibles (« uniquement avec les
lettres k, l ou m »), et une case texte libre aurait accepté n'importe quel
autre caractère sans qu'aucune règle ne le dise à l'écran.

**UNE CASE LUE AVANT D'ÊTRE REMPLIE LÈVE UNE VRAIE ERREUR PYTHON, ET C'EST
L'INTERPRÉTEUR QUI RÉPOND** — la doctrine des trois positions : choisir `m`
comme valeur de la ligne 3 (`m = m`) lit une case qui n'existe pas encore, et
`pyRun` lève la même `NameError` que pour toute variable inconnue. Le message
qui en sort ne dit jamais la réponse : il NOMME le fait (« ta ligne essaie de
lire ce que contient la case « m » avant qu'elle n'ait reçu de valeur »),
comme {python-pas-a-pas-calcul} le fait déjà pour ses calculs.

**« BOUTON EXÉCUTER. SI FAUX, MODIFIER LES CASES, RÉEXÉCUTER, JUSQU'À CE QUE
ÇA FONCTIONNE » est la chaîne même du mode SOUTIEN, déjà universelle dans ce
projet** — rien à inventer : une copie fausse rougit le CADRE entier sans
rien révéler, les cinq cases restent choisissables, changer l'une d'elles
efface le rouge (`pelSaisie`, le motif de `pvmModifiee`), et l'élève
réexécute jusqu'à réussir. En ENTRAÎNEMENT le premier essai verrouille les
cinq listes, et un programme qui convient s'écrit en VERT en dessous —
jamais celui que l'élève a tenté, la leçon d'{ecrire-solutions} (refuser une
écriture juste serait le pire défaut du projet, et ici une écriture JUSTE
mais DIFFÉRENTE du modèle affiché aurait pu faire douter l'élève à tort :
le modèle porte la mention qu'il n'est qu'un exemple, comme {python-nom-variable}).

**TROIS QUESTIONS, LA FICHE DU PDF TOUJOURS EN TÊTE** (`PEL_FICHE` :
k = 10, l = 2, m), puis deux jeux de lettres TIRÉS et distincts de k, l, m
(`PEL_JEUX` : p/q/r, x/y/z, e/f/g, u/v/w — la fiche resterait sinon
reconnaissable au hasard) avec deux valeurs entières distinctes tirées entre
2 et 99 (`papValeurs`, la fonction MÊME du pas à pas — « tout est repris, rien
n'est recopié »). L'ORDRE des trois lettres dans chaque liste déroulante est
tiré par question et conservé (le motif du 5.14) : à case égale, le rang de
la bonne varie.

**Deux bancs, la répartition habituelle.** jsdom tient le tirage (la fiche
au caractère près, les jeux distincts, 300 séances), le juge par une SECONDE
simulation INDÉPENDANTE de `pyRun` (un dictionnaire tenu à la main, 500
tirages au hasard parmi les 3⁵ combinaisons possibles, comparé case par cas
au verdict de la page), les deux solutions ÉPINGLÉES acceptées, l'échange
direct sans intermédiaire REFUSÉ, la case lue avant d'être remplie qui lève
une erreur, la case vide dans les deux modes, le verrou et l'encre en
entraînement, la boucle de correction en soutien, la reprise après une pause
(générique, via `captureBoxes`/`restoreBoxes` — cinq `<select>` comme les
autres, rien à écrire de propre), les branchements — par POSITION RELATIVE
(`indexOf`), la convention désormais établie dans ce thème depuis
{python-pas-a-pas-chaine} — et le contexte envoyé au modèle. Le NAVIGATEUR
(« 6 tricies vicies ») mesure ce que jsdom ne voit pas : les CINQ `<select>`
RENDUS à la chasse et à la taille du code des deux lignes écrites au-dessus,
un VRAI choix dans chacun (Playwright refuse un select désactivé, et c'est
le bord qu'on tient), le CADRE ENTIER peint en rouge ou en bleu à l'encre
RENDUE — jamais case par case —, la boucle même du PDF rejouée pour de vrai
(un choix faux, « Exécuter », le rouge, un choix corrigé, « Exécuter », le
bleu), puis, dans une session neuve, le verrou de l'entraînement et le
modèle VERT rendu, et le téléphone (390 px) qui ne déborde pas.

**Ce qu'un sabotage éprouve** : comparer à UNE ligne canonique plutôt que
simuler (il rougit sur la moitié des copies justes — `m = l`, `l = k`,
`k = m` — en disant « une façon juste de permuter est refusée »), peindre
les cinq cases avec `.ok`/`.bad` au lieu de `.pel-ok`/`.pel-bad` (le compte
de `ptsEcran()` double aussitôt, « la note affichée : 6 cases sur 6 » au lieu
de 1 sur 1), révéler le modèle en soutien, verrouiller une case dès la
première exécution fausse en soutien, laisser `m = m` s'exécuter sans erreur,
et retirer la clause de secret du contexte envoyé au modèle.

**Les cases débordaient de la lettre qu'elles contiennent, et les égalités à
deux cases (ligne 4, ligne 5) pouvaient se replier sur deux lignes**
(signalé par Turquet, septembre 2026) : `.pel-sel` n'avait ni largeur ni
alignement propres, si bien qu'un `<select>` se dimensionnait sur son option
la plus large — le texte d'accueil « — choisis — », bien plus large qu'un
« k » — et `.pel-l` portait `flex-wrap:wrap` avec `white-space:normal`,
hérités du gabarit générique `.pyx-ligne` : dès que la ligne ne tenait plus,
elle repliait le signe « = » sur une ligne à part. Corrigé sans toucher au
juge ni au tirage : l'option d'accueil devient `?` (la convention déjà
suivie par `.py-sel` ailleurs dans ce thème), `.pel-sel` gagne une largeur
fixe (`2.2em`, texte centré) au lieu de suivre son contenu, et `.pel-l` passe
en `white-space:nowrap`/`flex-wrap:nowrap` : la ligne ne se replie plus,
quelle que soit la case choisie.

**« Exécuter » ne se contentait que du verdict final — Turquet a demandé de
voir le programme s'exécuter LIGNE PAR LIGNE avant lui** (septembre 2026).
Ce n'est PAS un retour sur l'arbitrage qui a fondé l'exercice (« CE N'EST
PAS UNE MARCHE DE PLUS DU PAS À PAS », plus haut) : celui-ci porte sur la
SAISIE — une question unique, cinq cases, un seul clic — et reste entier ;
la demande de septembre porte sur ce qui se passe APRÈS ce clic, une fois
les cinq cases remplies. `pelTrace(q, v)` relit `pyRun` sur des tronçons de
plus en plus longs du MÊME texte que construit `pelJuge` (`pelProgTexte`),
et `pelTraceHTML` l'affiche : le programme avec un repère par ligne (✓
exécutée, ✗ celle qui arrête tout), puis un tableau donnant k, l et m après
chaque ligne — la feuille de styles du moteur du pas à pas (`pyx-prog`,
`pyx-ligne`, `pap-wrap`, `pap-mem`), jamais ses classes de verdict : la
trace n'ajoute ni `.ok` ni `.bad` ni `.sol` nulle part, et le CADRE reste la
seule chose qui porte la note, la leçon même de « CINQ CASES, UN SEUL
VERDICT » plus haut. `pelJuge` reste l'unique source du verdict — la trace
ne fait que relire ce qu'il a déjà décidé, avec le même interprète sur le
même texte, elle ne peut donc pas le contredire. Elle s'affiche dans les
DEUX modes, sur une copie juste comme sur une copie fausse (soutien compris,
avant même que l'élève ait corrigé) : c'est un COMPLÉMENT du message qui
nomme déjà les faits prouvables (`pelMessage`), pas un remplacement. Une
case lue avant d'être remplie arrête la trace à la ligne fautive, en rouge,
comme `pelJuge` l'accepte déjà comme une vraie erreur Python. `pelTrace` se
recalcule à chaque « Exécuter »/« Réexécuter » et `pelSaisie` vide la trace
dès qu'une case change, pour ne jamais laisser affichée l'exécution d'un
programme que l'élève vient de modifier.

**Puis un dessin en tête de l'exercice** (demande de Turquet, octobre 2026 :
« placer cette image en seconde dans l'exercice 6.2.7 au début », APP_VERSION
320 — les 305 à 313 prises une à une par d'autres dessins du même jour pendant
les bancs, à cinq fusions de `main` ; l'action « Contrôles » met plus d'une heure
en file d'attente, et chaque fusion voisine reprenait le numéro suivant avant
qu'elle ne finisse. Le saut jusqu'à 320 est voulu (d'abord 315, puis `main` a atteint 313 pendant
l'action suivante) : le numéro n'est qu'une
étiquette d'affichage, le contrôle exige qu'il dépasse celui de `main` et ne
soit pas déjà pris, rien de plus) : un serpent perplexe devant un point d'interrogation, le motif des
fiches du 6.5 (`PKG_IMG`, `PDU_IMG`, `PVO_IMG`, `PHM_IMG`) repris tel quel —
l'image fournie (PNG, 327 × 269) convertie en WebP (7 Ko, `PEL_IMG`, une URL
`data:`), posée par `renderPEL` dans `#pelFig`, PREMIER enfant de la carte,
avant le rappel et la consigne. Décorative : aucun juge ne la lit, aucun
contrôle propre — la visite universelle du banc navigateur (section 9) ouvre
l'écran dans les deux modes, et elle y est.

---

**Le thème 5 se découpe en deux sous-thèmes** (demande de Turquet,
septembre 2026 : « mettre les exercices 5.1 à 5.13 dans un sous-thème print
et variable, les exercices 5.14 à 5.20 dans variable et calcul »). Le motif
est celui des Fonctions (thème 2) : `sous:[…]` dans `THEMES`, numérotation à
trois niveaux, `ids` reconstruit à plat pour tout le reste du fichier.
L'ordre ne bouge pas : 5.1 à 5.13 deviennent 5.1.1 à 5.1.13 (« Print et
variable »), 5.14 à 5.20 deviennent 5.2.1 à 5.2.7 (« Variable et calcul »).
Les notes portent l'IDENTIFIANT et ne bougent pas. Les contrôles qui
épinglaient chaque numéro (`TEST_NUM[…]` dans `tests/verifier.js`, les
`numero` des fiches de `tests/profils.js`) ont suivi ; les commentaires plus
anciens de la page et de ce journal citent les numéros de leur époque.

**Puis le programme a POSÉ DES QUESTIONS : le sous-thème « Input ».**
{python-input} (Seconde, 6.3.1, demande de Turquet, septembre 2026 : « en
seconde dans le sous-thème "input" du thème algo, créer un exercice comme
l'image ») est l'exercice 3 du carnet : un programme qui demande l'animal
préféré et range la réponse dans `animal`, demande la couleur préférée et la
range dans `couleur`, puis affiche `"vous aimez les ", animal, couleur` — avec
les DEUX coups de pouce du carnet, repliés (les deux `input` en pointillés,
puis le `print` en pointillés). Le sous-thème n'existait pas : il est créé en
6.3, ajouté en dernier, et ne renumérote rien.
**L'INTERPRÉTEUR A APPRIS input(), ET SEULEMENT QUAND ON LUI DONNE LES
RÉPONSES** : `pyRun(src, entrees)` lit une réponse par appel et écrit dans la
sortie ce qu'un terminal montrerait (la question, la réponse tapée, le retour
à la ligne) ; la liste épuisée, il LÈVE une erreur qui porte `attente`, la
question et la sortie déjà produite. Sans liste, `input` reste refusé en le
nommant, exactement comme avant : aucun autre exercice ne change, et le banc
le tient. La trace (`entrees` : question, réponse, variable qui l'a reçue)
est ce que le juge lit.
**« EXÉCUTER » EST UN DIALOGUE** : la console écrit la question, une case
attend la réponse À LA SUITE de la question (à la taille du texte de la
console), Entrée la donne, et la page REJOUE le programme avec une réponse de
plus — un programme sans hasard redonne la même chose jusque-là, et c'est ce
qui évite d'écrire un interpréteur suspendable. Le bouton est libre, comme au
{python-print} : la sortie est l'outil.
**Le dessin de la fiche en tête** (demande de Turquet, octobre 2026 :
« placer cette image en seconde dans l'exercice 6.3.2 au début ») : le
serpent dans son hamac, entre deux palmiers, en WebP de 10 Ko (`PYI_IMG`,
une URL `data:` — la page reste un fichier unique), le motif de `PII_IMG`
au 6.3.3. Il ouvre l'exercice et vit avec la définition d'`input`
(`pyiFigHTML`, dans `pyAvant`, sous la même condition `idx===0`) : au
premier écran seulement, plus sur les questions suivantes. Sans texte,
donc décoratif : `alt=""`, rien à lire pour un lecteur d'écran. Un
`width`/`height` sur la balise réserve la place avant le décodage ; la
largeur affichée (160 px, 50 % au plus) est celle d'une vignette. Aucun
contrôle propre : la visite universelle ouvre l'écran dans les deux modes.
**LE JUGE RÉPOND DEUX FOIS, AVEC DES RÉPONSES QUE L'ÉLÈVE NE CONNAÎT PAS** :
`pyiDiag` exécute la copie avec deux jeux de réponses rangés dans la paire
(`ex`). Le risque propre de l'exercice est la copie qui affiche les mots que
l'élève a tapés en essayant — `print("vous aimez les chats noirs")` — : elle
ne passe jamais les deux, et le message le nomme (« toujours les mêmes mots,
quelles que soient les réponses »). Il exige deux input, chaque réponse dans
SA variable (l'ordre des deux questions est libre : rien ne le rend faux), une
question dans chaque input (un input muet ne demande rien), puis UNE ligne :
le texte (presque bon, `pyTexteProche`), puis les deux VALEURS exactes, dans
l'ordre. À la vérification, la console montre l'exécution que le juge a lue,
avec les réponses que la page a tapées.
**LA SÉANCE** : la fiche épinglée en tête, puis deux paires tirées par
`distinctes()` (prénom/nom, ville/pays, plat/dessert, sport/jour, fruit/légume)
— le réglage « Questions » d'un devoir l'allonge jusqu'à six. Le programme
voyage dans `q.prog` et compte pour une `pts-case` ; pas de correction au fil
de la frappe (`soutienEnDirect.sans`).
Banc jsdom (`pythonInput`, déclaré par `pythonInput` dans `tests/profils.js`) :
la place au menu, l'interpréteur (refus sans réponses, sortie, attente,
trace, et l'état qui ne fuit pas d'une exécution à l'autre), la fiche et le
tirage (200 séances), le juge sur quatre copies justes et treize fausses
chacune avec son mot, le dialogue d'« Exécuter » joué au clavier, les copies
juste, fausse et vide, et le soutien qui ne révèle rien. Pas de section
propre au banc NAVIGATEUR : la visite universelle (section 9) l'ouvre dans
les deux modes comme tout exercice.

---

**input : le programme POSE une question et ATTEND — l'exercice 2 du carnet.**
{python-input-reponse} (Seconde, 6.3.1, demande de Turquet, octobre 2026 : « en
seconde créer un exercice dans algorithme et sous thème "input", comme les 2
images ; on présentera comme les autres exercices d'algo de seconde ») est
l'exercice 2 du carnet : la DÉFINITION (`nom = input("comment tu
t'appelles?")`), puis a) exécuter et répondre avec la touche Entrée, b)
exécuter `print(nom)` et `type(nom)` et donner le type de `nom`, c) compléter
le programme pour qu'il affiche « je m'appelle » suivi de la réponse, avec
le coup de pouce replié de la fiche (« il faut écrire : print ( "........."
, nom ) »). **Deux sessions ont construit le sous-thème « Input » le même jour, et la
collision était COMPLÈTE** : {python-input} (l'exercice 3 du carnet, deux
input à écrire) a été fusionné pendant que celui-ci passait ses bancs —
même identifiant `python-input`, même kind `pyi`, mêmes fonctions
`startPYI`/`renderPYI`, même `APP_VERSION` 258, même numéro 6.3.1, et
chacun avait appris input à `pyRun`. La branche a été REFAITE sur `main`
plutôt que fusionnée : l'interpréteur de {python-input} est gardé tel quel
(pyRun(src, entrees), l'erreur « attente » qui porte `sortie`), celui-ci
en est le client — il n'y ajoute qu'une chose, la sortie déjà écrite
attachée à TOUTE erreur, pour que la console montre la question et la
réponse avant l'erreur de la ligne 2. L'exercice a pris l'identifiant
`python-input-reponse` et le kind `pyn`, et passe DEVANT : le carnet pose
la définition et un programme donné (exercice 2) avant un programme à
écrire (exercice 3). {python-input} devient 6.3.2 — les notes portent
l'identifiant —, et son contrôle épingle désormais ce numéro. Le contrôle
d'ici exige l'ordre (6.3.1 en tête, {python-input} en 6.3.2) et que rien
d'autre ne bouge (6.1.1, 6.1.13, 6.2.1, 6.2.7 et 4.1.3 épinglés).
**L'interpréteur S'ARRÊTE sur la question.** `pyRun`
reçoit les réponses déjà données ; quand il lui en manque une, il lève une
erreur marquée `attente` qui porte ce qui s'est affiché jusque-là — la
question en dernier. La console de la page la rattrape, ouvre une case À LA
SUITE de la question, et la touche Entrée (ou le bouton ⏎, pour une
tablette) REJOUE le programme depuis le début avec une réponse de plus — un
programme du cours n'a ni hasard ni effet de bord. La console écrit la
réponse après la question, comme un terminal ou un carnet ; un CPython qui
lit ses réponses dans un fichier, lui, ne l'écrit pas : c'est la seule
différence, et le banc la nomme en retirant cet écho avant de comparer
(82 programmes, mêmes sorties). Ce que rend input est TOUJOURS un texte —
même « 15 ».
**Les trois étapes se suivent sur le MÊME écran**, comme les cellules du
carnet : l'étape passée reste visible et figée, et la variable garde la
réponse du a) jusqu'au b) (une affectation invisible la remet, comme un
carnet garde ses variables d'une cellule à l'autre). L'étape a) n'est pas
notée — elle se fait, elle ne se juge pas — ; b) et c) sont les deux cases
de la question. Une réponse VIDE n'est pas envoyée : Python l'accepterait,
mais la consigne demande de répondre, et la case la redemande sans rien
rougir.
**b) dans l'ordre de la fiche : exécuter, PUIS répondre** — la liste ne
s'ouvre qu'après l'exécution (une porte tenue par l'ÉTAT de la liste ; le
navigateur la mesure sous un vrai choix refusé). C'est l'inverse du 6.1.1,
et c'est voulu : ici la console ne donne la réponse qu'à qui la LIT, et la
leçon est dans ce qu'elle montre — la réponse à « quel âge as-tu ? » est
« 15 », et c'est un texte. La fiche écrit `type(nom)` seul, qu'un carnet
affiche « str » ; l'écran écrit `print(type(nom))`, l'écriture du 6.1.2 : un
script n'affiche pas une expression nue (la règle de
{python-afficher-variable}), et deux écritures du même type sur la même page
en feraient deux leçons. **C'est un écart à la fiche, et il est nommé.**
**c) est jugé par le juge du 6.1.7** (`pyxJuge` : la sortie comparée au
témoin, la variable exigée, ses diagnostics), avec la réponse que l'élève a
TAPÉE en exécutant — la console et le verdict lisent la même chose. Deux
diagnostics sont propres à input : l'apostrophe de « je m'appelle » entre
guillemets SIMPLES (elle ferme le texte trop tôt — le message le dit, au lieu
du « guillemet jamais fermé » générique), et un second input en ligne 2 (la
question est déjà posée en ligne 1).
**La séance : trois questions** — la fiche ÉPINGLÉE en tête (nom, « comment
tu t'appelles ? », « je m'appelle »), puis une question dont la réponse est
un NOMBRE (âge, année de naissance, pointure) — celle qui fait la leçon du
b) — et une dont la réponse est un mot, en ordre mélangé. La question ne
range que l'INDICE de la situation et ce que l'élève a fait ; le type attendu
se relit dans `pyRun`. Aucune correction au fil de la frappe
(`soutienEnDirect.sans`). En soutien, le type faux rougit sans verrouiller ni
écrire la réponse, la ligne fausse dit OÙ est l'erreur sans écrire la ligne
juste ; en entraînement, la bonne réponse s'écrit en vert à côté.
Deux bancs, la répartition habituelle : jsdom (`pythonInput`) tient la
place, l'interpréteur et CPython, le tirage (400 séances), le trajet en
entraînement, le juge du c), le soutien et la reprise ; le NAVIGATEUR
(« 6 tricies vicies semel », déclaré par `pythonInput` dans
`tests/profils.js`) mesure la case de la réponse RENDUE dans la console — à
la suite de la question, sur la même ligne, à chasse fixe et à la taille de
la console —, la VRAIE touche Entrée, la liste fermée qui refuse un vrai
choix, l'encre bleue des deux verdicts et la page sur un téléphone. Quatre
sabotages au banc jsdom, chacun rougissant en nommant son défaut : la liste
du type ouverte avant l'exécution, input qui rend un entier pour « 15 » (le
contrôle de l'interpréteur ET CPython rougissent), le diagnostic de
l'apostrophe retiré, le type VIDE rougi.

**Puis les énoncés sont venus À CÔTÉ de chaque étape du 6.3.1** (demande de
Turquet, octobre 2026 : « en seconde dans le 6.3.1 écrire les énoncés à côté
de chaque question dans l'exercice »). L'énoncé du haut changeait avec
l'étape, et les cadres ne portaient que « a) Le programme » : au b),
l'élève ne relisait plus ce qu'on lui avait demandé au a), et au c) il
fallait remonter tout l'écran pour la consigne. Chaque étape est désormais
un cadre (`pyn-etape`, le motif `pii-etape` du 6.3.3, même encre) ouvert
par SON énoncé (« ✏️ a) Exécute le programme… »), et le cadre le GARDE quand
la suivante s'ouvre. L'énoncé du haut dit l'exercice entier — il ne répète
plus l'étape. Le banc jsdom exige l'énoncé du b) dans son cadre, celui du
a) encore là au b), les trois au c), et un énoncé du haut qui
n'ouvre plus sur une lettre d'étape ; le navigateur relit l'énoncé du b) dans son cadre après la VRAIE
touche Entrée.
Le lendemain, **les questions en GRAS** (« les questions doivent être en
gras en plus ») : `.pyn-titre{font-weight:700}` — la question de chaque
étape se détache du programme et de la console qu'elle annonce. Le
navigateur mesure la graisse CALCULÉE des deux énoncés présents au b)
(≥ 700) : c'est la feuille de styles qui les engraisse, et seul un vrai
moteur de rendu la résout.
Puis **le 6.3.2 et le 6.3.3 ont suivi** (« fais pareil pour le 6.3.2 et le
6.3.3 »). Le 6.3.3 avait déjà un énoncé en tête de chaque étape
(`.pii-titre`) : il ne lui manquait que le gras, posé par la même règle
(`.pyn-titre,.pii-titre{font-weight:700}`) — le navigateur mesure celui du
a). Le 6.3.2 n'a qu'UNE question, écrire le programme, et son énoncé à
puces vivait en haut de l'écran, au-dessus du cours et des coups de pouce :
il passe dans un cadre `.pyn-etape` (`#pyiEtape`) qui enveloppe les coups
de pouce, la cellule, « Exécuter » et la console, en tête et en gras.
L'énoncé du haut dit l'exercice en une phrase, sans les puces. Le banc
jsdom exige les trois puces dans le cadre, la cellule dans le même cadre,
la graisse ≥ 700, et un énoncé du haut sans puce.
**Puis le DESSIN de la fiche a ouvert l'écran** (demande de Turquet,
octobre 2026 : « placer cette image en seconde dans l'exercice 6.3.1 au
début ») : les deux serpents — « Comment tu t'appelles ? » / « Je mets ma
réponse dans la variable nom. » — et la boîte « nom », la scène même de la
définition. Découpé dans la capture, détouré (le fond crème relié aux
bords rendu transparent, jamais l'intérieur des bulles), en WebP de 17 Ko
(`PYN_IMG`, une URL `data:`, le motif de `PHM_IMG` au 6.5.3). Il vit dans
son propre conteneur (`#pynFig`, `.pyn-fig`) AVANT la définition
(`#pynAvant`) et l'énoncé (`#pynInstr`), au PREMIER écran seulement, comme
la définition qu'il illustre — et comme le dessin du 6.3.3, fusionné le
même jour sur la même demande : les questions suivantes rangent leur
réponse dans une autre variable que « nom », le dessin y mentirait.
Décoratif : rien de l'énoncé n'y est, et l'`alt` raconte la scène. Le banc
jsdom exige le dessin (une `data:` avec son `alt`) devant la définition et
devant l'énoncé à la question 1, et son absence à la question 2.

---

**Le programme DEMANDE une valeur, et int(…) en fait un nombre.**
{python-input-int} (Seconde, 6.3.2, demande de Turquet, octobre 2026 : « dans
le sous-thème input du thème algo, créer un exercice comme l'image ») est la
fiche « Exercice 4 » du carnet : la définition (« pour demander quel âge
as-tu ? et mettre la réponse dans la variable age qui est un entier, on
rajoute int(…) »), puis a) exécuter `age = int(input("Quel est ton âge ? "))`
et répondre avec la touche Entrée, b) exécuter `print(age)` et `type(age)`
et donner le type, c) compléter le programme pour qu'il affiche
`"j'ai", age, "ans"`. Il SUIT {python-input} (6.3.1, l'exercice 3 du carnet,
deux input), écrit le même matin dans une autre session : les deux branches
avaient pris le même identifiant, le même kind et le même numéro, et c'est
la fusion de `main` qui l'a montré (conflit sur chaque point de branchement).
L'exercice 4 a cédé la place — nouvel identifiant `python-input-int`, kind
`pii`, numéro 6.3.2 — et il emploie l'interpréteur tel que le 6.3.1 l'a
livré plutôt que le sien : deux `input()` dans `pyRun` auraient été deux
vérités.

**Ce que le juge lit, et ce que la console montre.** `pyRun(src, entrees)`
écrit dans `out` ce qu'un terminal montrerait — la question, la réponse
tapée, puis les print. La console l'affiche tel quel ; le juge du c), lui,
ne compare que ce que les PRINT affichent (`piiSortie`, relue dans la trace
`prints`), sans quoi une phrase juste serait comptée fausse pour la question
qui la précède. `int` savait déjà refuser « 15.5 » en nommant ; la console
écrit la question, la réponse, puis l'erreur, comme un carnet. Un input sans
réponse lève l'erreur « attente » du 6.3.1 (EOFError) — c'est ce qui arrive
à l'élève qui recopie `input` dans sa ligne d'affichage, et le diagnostic le
nomme.

**Le dessin de la fiche en tête** (demande de Turquet, octobre 2026 :
« placer cette image en seconde dans l'exercice 6.3.3 au début ») : les deux
serpents — « Quel est ton âge ? », « Je mets ma réponse dans la variable
age. » — et la boîte « age », découpés dans la capture, détourés (le fond
blanc joint aux bords est vidé, le blanc des bulles et des yeux reste), en
WebP de 18 Ko (`PII_IMG`, une URL `data:` — la page reste un fichier unique),
le motif de `PDU_IMG` et `PHM_IMG`. Il illustre la DÉFINITION et vit avec
elle (`piiFigHTML`, dans `pyAvant`) : au premier écran seulement, au-dessus
du cadre orange, et jamais sur {python-input-float}, qui partage ce moteur
(`q.f`) mais pas cette fiche — son écran garde sa définition seule. Un
`width`/`height` sur la balise réserve la place avant le décodage ; la
largeur affichée (300 px, 84 % au plus) est celle d'une vignette, pas d'un
énoncé.

**La console demande pour de vrai.** « Exécuter » écrit la question dans la
console, une case s'ouvre AU BOUT de la ligne, à la taille de la console (la
réponse fait partie de ce que Python affiche), et la touche Entrée l'envoie —
le geste même du a). Un bouton « ⏎ Entrée » double la touche pour une
tablette. Le c) repose la question à chaque exécution : l'élève peut essayer
plusieurs réponses et voir la phrase suivre.

**L'ordre du b) est renversé, la doctrine de {python-affichage}** : la
console répond `<class 'int'>`, et un « Exécuter » cliquable avant le choix
ferait du b) une recopie. Le type se choisit, puis « Exécuter » se débloque
et FIGE le choix (corrigé seulement en soutien, après la vérification).
`type(age)` seul ne s'afficherait pas dans un programme — seul un carnet
écrit la valeur de la dernière ligne —, la page écrit donc
`print(type(age))`, comme {python-types}.

**Quatre questions : la fiche, puis trois visages en ordre mélangé** — un
AUTRE entier (frères et sœurs, pointure…), un NOMBRE demandé SANS `int`
(année de naissance, taille : le type est `str`, le contraste qui dit à quoi
sert `int`), et un texte (prénom, ville). Une séance à trois questions
laissait mortes quatre des cinq mises en situation entières : vu en écrivant
le contrôle, qui exige que chaque mise en situation sorte.

**Le c) se juge en EXÉCUTANT, sous deux réponses** : celle de l'élève, puis
une autre (`piiAutre`). Une ligne qui écrit « 15 » à la main affiche juste
la première fois et se trahit la seconde ; le diagnostic le dit (« si on
tapait 22, ton programme afficherait encore… »). Toute écriture qui affiche
la même phrase passe — concaténation avec `str`, guillemets simples autour
de « ans », apostrophe typographique d'une tablette — ; une espace ou une
majuscule qui diffère est acceptée et NOMMÉE. Les erreurs propres à la
fiche sont nommées : le nom entre guillemets, l'apostrophe de « j'ai » qui
ferme un texte entre guillemets simples, `Print` majuscule, les parenthèses
oubliées.

**Deux cases notées par question** — le type et la ligne ; le a) est une
porte, pas une note. Aucune correction au fil de la frappe
(`soutienEnDirect.sans`). Le banc jsdom tient la fiche, l'interpréteur, la
place au menu, le tirage (400 séances), le juge cas par cas, les portes
a) → b) → c), la case vide, le soutien, les branchements, et compare
ce que les print affichent à un vrai CPython (input remplacé, côté CPython,
par une fonction qui rend la réponse sans écrire la question) ; le navigateur
(« 6 tricies unvicies ») tape la réponse dans la console et l'envoie par la
vraie touche Entrée, choisit le type dans la liste, tape la ligne, et relit
l'encre rendue.

**Puis {python-input-reponse} est arrivé, et l'ordre du carnet a décidé** :
l'exercice 2 en 6.3.1, l'exercice 3 ({python-input}) en 6.3.2, et celui-ci,
l'exercice 4, en 6.3.3 — les notes portent l'identifiant et ne bougent pas.
Son contrôle épingle désormais 6.3.3 et exige les deux autres devant lui.

---

**Demander un nombre, puis CALCULER avec — l'exercice 5 du carnet.**
{python-input-calcul} (Seconde, 6.3.4, demande de Turquet, octobre 2026 :
« créer un exercice comme l'image en seconde dans le sous-thème input ») est
la fiche « Exercice 5 » : un programme qui demande une année de naissance et
la range dans la variable ENTIÈRE `naissance`, calcule l'âge que la personne
aura en 2025 dans `age`, puis affiche `"Cette année vous aurez ", age, "ans "`
— avec les TROIS coups de pouce du carnet, repliés (l'input avec int, le
calcul, le print). Il ferme le sous-thème 6.3, ajouté en dernier : rien n'est
renuméroté, et son contrôle l'exige.

**Ce qu'il ajoute aux trois autres** : la réponse ne s'affiche plus telle
qu'elle a été tapée, elle SERT à calculer — la raison d'être du int(…) que le
6.3.3 a enseigné. Sans int, `2025 - naissance` mêle un nombre et un texte,
l'interpréteur refuse, et le juge le dit avec les mots de la leçon (« ce que
rend input est TOUJOURS un texte »).

**Le juge est celui du 6.3.2, un cran plus loin** (`piaDiag`) : la copie
s'exécute sous DEUX réponses que l'élève ne connaît pas (`ex`, deux résultats
différents exigés par le contrôle). Il exige un seul input, rangé dans la
variable demandée, ENTIER, avec une question ; le résultat rangé dans SA
variable et juste sous les deux réponses — `age = 16` écrit à la main passe la
première, jamais la seconde, et le message le nomme (« age vaut toujours 16,
quelle que soit la réponse ») — ; puis UNE ligne : texte, valeur, texte. Les
textes passent par `pyTexteProche` (la règle partagée), la valeur est exacte.
Nommés aussi : le nom entre guillemets, la réponse affichée au lieu du
résultat, le calcul écrit dans le print sans variable, le calcul renversé.

**La séance** : la fiche épinglée en tête, puis deux situations tirées par
`distinctes()` (âge dans 10 ans, heures → minutes, places de cinéma → prix,
semaines → jours, élèves → cahiers) — le réglage « Questions » d'un devoir
l'allonge jusqu'à six. Le dialogue de la console est celui du 6.3.2 (la case
À LA SUITE de la question, Entrée qui rejoue), avec un clavier numérique sur
tablette. Pas de correction au fil de la frappe (`soutienEnDirect.sans`).
Banc jsdom (`pythonInputCalcul`) : la place, la fiche et le tirage (300
séances, chaque situation sort, chaque modèle passe), le juge sur quatre
copies justes et quinze fausses chacune avec son mot, le dialogue joué au
clavier, les copies juste, fausse et vide, le soutien qui ne révèle rien, et
les modèles comparés à un vrai CPython. Pas de section propre au banc
navigateur : la visite universelle (section 9) l'ouvre dans les deux modes.

**Puis le dessin de la fiche est venu en tête de l'énoncé** (demande de
Turquet, octobre 2026 : « placer cette image en seconde dans l'exercice
6.3.4 au début ») : le serpent au bandeau, concentré devant son ordinateur.
Même recette que le 6.5.3 : la capture est détourée (le blanc du fond
rendu transparent depuis les bords, puis rognée), encodée en WebP (14 Ko,
`PIA_IMG`), et `piaFigureHTML()` la pose DEVANT le texte de l'énoncé dans
`piaInstr`, à chaque question — l'encadré de cours (`pyAvant`, première
question seulement) reste au-dessus, comme sur le 6.5.3. Décoratif : rien
ne change au tirage, au juge ni aux coups de pouce. Version 384, au bout de QUATORZE fusions de `main` dans la branche (la huitième : la PR 525 avait posé 320 ; la neuvième : la PR 523, 325 ; la dixième : la PR 532, 326 ; la onzième : la PR 530, 330 ; la douzième : la PR 515, 360 ; la treizième : la PR 531, 370 ; la quatorzième : la PR 524, 383) : 305, 306, 307, 308 puis 309 ont été pris sur `main` pendant les bancs, par les PR 510, 514, 521, 522, 511 et 526, cinq fois de suite — chaque tour de l'action dure une heure, et une fusion concurrente de la Seconde tombe presque à chaque tour, en conflit sur la ligne du numéro. Le cinquième cran a sauté à 312 pour laisser passer deux fusions concurrentes : `tests/version.js` n'exige que de dépasser `main`. Mais sauter ne protège que du contrôle, pas du conflit : la PR 529 a posé 310 (sixième fusion, 312 gardé), puis la PR 527 a posé 313 (septième fusion, 314) — 311 et 312 restent libres. Deux pièges de banc se sont montrés en chemin : un script de résolution qui échoue sans arrêter une chaîne de commandes a laissé partir un commit AVEC ses marqueurs de conflit (corrigé trois minutes après, rien n'a fusionné) ; et le banc navigateur lit le fichier de l'ARBRE DE TRAVAIL, si bien qu'une résolution faite pendant qu'il tourne lui fait lire « <<<<<<< » (« Unexpected token '<<' », trois rouges sans défaut dans la page). On ne touche pas au fichier pendant un banc.

**float : la réponse est un nombre DÉCIMAL — l'exercice 6 du carnet.**
{python-input-float} (Seconde, 6.3.5, demande de Turquet, octobre 2026 : « créer
un exercice comme l'image dans le sous thème input en seconde ») est la fiche
« Exercice 6 » : la définition (« pour demander quelle est ta taille en mètre ?
et mettre la réponse dans la variable taille qui est un décimal, on rajoute
float(…) »), puis a) exécuter `taille = float(input("Quelle est ta taille en
mètres ? (ici : 1 m 65 = 1.65) "))` et répondre avec Entrée, b) exécuter
`print(taille)` et `type(taille)` et donner le type, c) compléter le programme
pour qu'il affiche `"je mesure", taille, "mètres"`, avec le coup de pouce
replié. La définition du carnet écrit « on écrit : age = float(…) » : c'est
une coquille de la fiche, l'écran écrit `taille`.

**LE MOTEUR DU 6.3.3, PAS SON IDENTITÉ.** Le geste est exactement celui de
{python-input-int} — la console qui demande, le type qui se choisit puis se
fige, la ligne jugée en exécutant sous deux réponses — et une copie du moteur
aurait fait deux vérités. Même kind `pii`, même écran ; l'identité passe par
`test.qId` (la note, « Recommencer »), `RAPPELS_ID` et `QIA_SUGG_ID`. Ce qui
distingue les deux exercices est rangé DANS la question : `f:1`. C'est lui qui
choisit les contextes (`PIF_CTX`), la définition, les messages — donc il
voyage avec la pause, et la reprise retrouve le float sans rien demander.
Les questions du 6.3.3 n'ont pas ce drapeau : son contrôle, qui exige des
questions « vis / k » seulement, en est le garde.

**QUATRE QUESTIONS** : la fiche épinglée, puis en ordre mélangé un AUTRE
décimal (un prix, une distance, une moyenne, un poids), un ENTIER demandé
avec `int(…)` (les contextes du 6.3.3) — le contraste qui dit à quoi sert
chacun —, et un nombre demandé SANS rien (un temps, une longueur, une
température : type `str`).

**LA LEÇON PROPRE EST LE POINT.** « 1,65 » est refusé par float, comme par
CPython, et le message le dit (« écris le nombre avec un POINT : 1.65, pas
1,65 ») ; un entier tapé s'affiche `2.0` — le juge le compare à CPython.

**« metres » SANS ACCENT EST ACCEPTÉ ET NOMMÉ** : c'est l'écriture du carnet,
et une tablette la produit aussi. Le juge partagé compare désormais sans les
accents, et l'écart se dit (« un accent manque ou diffère ») comme l'espace et
la majuscule ; le 6.3.3 en profite, sans que rien d'autre change.

Bancs : jsdom (`pythonInputFloat`) tient la fiche, float dans l'interpréteur,
la place au menu et les branchements par identifiant, le tirage (400
séances, chaque mise en situation), le juge, le trajet avec la virgule
refusée, la case vide, la reprise et CPython ; le navigateur (« 6 tricies
duovicies ») tape « 1,65 » au clavier et relit le message, puis la réponse
entière qui s'affiche 2.0 et le « metres » accepté en bleu.

**Puis {python-input-calcul} (l'exercice 5 du carnet) est arrivé sur `main`
pendant les bancs, en 6.3.4 et en version 261** : l'exercice 6 a pris la
place d'après, 6.3.5, et la version 262. Le contrôle du 6.3.4 exigeait
d'être le DERNIER du sous-thème — une exigence qui casse au premier exercice
suivant. Il exige désormais de SUIVRE {python-input-int}, l'ordre du carnet,
et celui d'ici de suivre {python-input-calcul}.

**Puis le dessin de la fiche est venu en tête** (demande de Turquet, octobre
2026 : « placer cette image en seconde dans l'exercice 6.3.5 au début ») : les
deux serpents — « Quelle est ta taille ? », « T'en n'as pas marre de poser des
questions. » — et la boîte « taille ». Détouré (le fond blanc joint aux bords
est vidé, le blanc des bulles et des yeux reste), recadré, en WebP (18 Ko,
`PIF_IMG`, une URL `data:`) : la page reste un fichier unique. **Le 6.3.3 a
reçu le sien le même jour, sur `main`, pendant les bancs de celui-ci** — et
l'écran est PARTAGÉ : deux règles pour deux dessins du même écran auraient
fait deux vérités. Le 6.3.5 suit donc la règle que le 6.3.3 a posée en
premier : UNE fabrique, `piiFigHTML`, choisit le dessin selon le drapeau `f`
de la question (jamais le kind, jamais `currentTestId` : il voyage dans la
pause), et l'écrit dans `pyAvant`, au-dessus de la définition, au premier
écran seulement — le dessin illustre la définition et vit avec elle, comme
elle il ne se répète pas à la question 2. Mêmes classes (`.pii-fig`,
`.pii-img`), même largeur de vignette ; `.pif-img` en plus, pour que le banc
distingue les deux. Contrôle (banc principal, {python-input-float},
section 5) : le dessin est une URL `data:` dans `#piiAvant`, avant la
définition et avant l'énoncé, porte son texte de remplacement, ne se répète
pas à la question 2, celui du 6.3.3 n'est pas là, et le sien n'apparaît pas
quand le 6.3.3 démarre sur le même écran.


---

**Deux nombres à virgule, et leur MOYENNE — l'exercice 8 du carnet.**
{python-input-moyenne} (Seconde, 6.3.6 à sa fusion, 6.3.7 depuis que l'exercice 7 est passé devant, demande de Turquet, octobre 2026 :
« en seconde dans le sous-thème input, créer l'exercice correspondant à
l'image ») est la fiche « Exercice 8 » : un programme qui demande une 1ère
note sous la forme d'un nombre à virgule, puis une 2ème, calcule leur moyenne
et l'affiche — avec les TROIS coups de pouce du carnet, repliés
(`note_1 = float(input("......... ? "))`, `moyenne = ( note_1 + note_2 )/2`,
`print ("la moyenne est de :", .... )`). Il ferme le sous-thème 6.3, ajouté
en dernier derrière {python-input-float} (6.3.5, fusionné le même jour) :
rien n'est renuméroté.

**Ce qu'il ajoute au 6.3.4** : `float(…)` au lieu de `int(…)`, deux questions
au lieu d'une, et les parenthèses du calcul. L'énoncé du carnet ne nomme pas
les variables — ses coups de pouce si : l'énoncé de l'écran les nomme donc
dans ses puces (`note_1`, `note_2`, `moyenne`), comme le 6.3.4 nommait
`naissance` et `age`, puisque le juge les exige.

**Le juge** (`pmyDiag`) exécute la copie sous DEUX PAIRES de réponses
décimales que l'élève ne connaît pas. Décimales exprès : un `int(input(…))`
y échoue toujours (« int ne lit que les nombres ENTIERS »), et le contrôle
exige qu'aucune réponse du juge ne soit entière. Ce sont des multiples de 1/8 :
leur moyenne est EXACTE en binaire, si bien que `(a + b) / 2`,
`a / 2 + b / 2` et `(a + b) * 0.5` donnent le même nombre, à la page comme
dans CPython. Nommés : le float oublié (« TOUJOURS un texte »), `int` au lieu
de `float`, `note_1 + note_2 / 2` (la valeur `a + b/2` est reconnue : « Sans
parenthèses, Python divise d'abord note_2 par 2 »), la somme non divisée, la
moyenne écrite à la main que la SECONDE paire trahit, le nom entre
guillemets, une réponse affichée au lieu de la moyenne, le calcul fait dans
le print sans variable, une, puis trois questions. La ligne affichée passe
par `piaLigneOk` (texte, valeur, texte — le second texte est vide sur la
fiche).

**La console** est celle du 6.3.2 (la case à la suite de la question, Entrée
qui rejoue), avec un pavé `decimal` sur tablette. Une seule chose en plus :
`12,5` tapé dans la console fait échouer `float()`, et la console le NOMME
(« la virgule d'un nombre s'écrit avec un POINT ») — c'est la faute qu'un
élève fera la première fois.

**La séance** : la fiche épinglée en tête, puis deux situations tirées par
`distinctes()` (températures matin et soir, temps de deux courses, tailles,
prix dans deux magasins), jusqu'à cinq avec le réglage « Questions ». Pas de
correction au fil de la frappe (`soutienEnDirect.sans`). Banc jsdom
(`pythonInputMoyenne`) : la place, la fiche et le tirage (300 séances), le
juge sur quatre copies justes et dix-neuf fausses chacune avec son mot, le
dialogue joué au clavier (la virgule nommée, puis les deux réponses), les
copies juste, fausse et vide, le soutien qui ne révèle rien, et les modèles
comparés à un vrai CPython. Pas de section propre au banc navigateur : la
visite universelle (section 9) l'ouvre dans les deux modes.

**Puis le dessin est venu EN TÊTE** (APP_VERSION 310 — 305, 306 puis 307 pris sur `main` pendant les bancs, trois fois de suite : le contrôle exige « strictement plus grand », pas « +1 », et le saut laisse une marge aux branches voisines —, demande de Turquet,
octobre 2026 : « placer cette image en seconde dans l'exercice 6.3.7 au
début ») : deux serpents, « Comment ça va ? » — « C'est variable ! ». Le
motif est celui du 6.5.1 et du 6.3.9 : l'image détourée (le blanc rendu
transparent, recadrée sur son contenu), en WebP de 13 Ko, une URL `data:`
dans une constante (`PMY_IMG`) — la page reste un seul fichier, et le
`sw.js` n'a rien de plus à servir. « Au début » veut dire AVANT TOUT : le
cadre `#pmyDessin` est le PREMIER enfant de la carte, devant le cours
(`#pmyAvant`, qui ne paraît qu'à la première question) et devant l'énoncé ;
`renderPMY` le remplit à CHAQUE question, comme l'étiquette du 6.3.9 — le
dessin est celui de l'exercice, pas de sa première question. Le contrôle de
l'écran (`pythonInputMoyenne`, section 4) exige le dessin : un `<img>` en
`data:`, dont l'`alt` dit « variable », premier enfant de la carte, et qui
précède l'énoncé. Sabotage : le `<div id="pmyDessin">` déplacé après
`#pmyAvant` rougit (« le dessin n'est pas en tête du cadre »), l'`innerHTML`
retiré du rendu rougit (« l'écran n'a pas le dessin des deux serpents »).

---

**Deux nombres DÉCIMAUX, puis leur SOMME — l'exercice 7 du carnet.**
{python-input-somme} (Seconde, 6.3.6, demande de Turquet, octobre 2026 : « en
seconde dans le sous-thème input créer l'exercice correspondant à l'image »)
est la fiche « Exercice 7 » : un programme qui demande « Choisis un 1er
nombre décimal : » et range la réponse dans la variable DÉCIMALE `nombre1`,
puis la même chose pour `nombre2`, range `nombre1 + nombre2` dans `somme`, et
affiche `"La somme des deux nombres est ", somme` — avec les TROIS coups de
pouce du carnet, repliés (les deux lignes de float, le calcul, le print). La
fiche écrit « choisit » : l'écran écrit « Choisis » — la coquille n'est pas
recopiée, et c'est un écart nommé.
**Troisième collision du sous-thème.** Écrit d'abord sous l'identifiant
`python-input-float` (kind `pif`, 6.3.5), il a croisé sur `main`
l'exercice 6 du carnet, fusionné entre-temps sous le MÊME identifiant et les
mêmes noms (`startPIF`, `PIF_NB`, `RAP_PIF`, la clé `pythonInputFloat` de
`tests/profils.js`) ; c'est le contrôle des numéros de version
(`npm run test:version` : « v262 est DÉJÀ PRIS sur main ») qui l'a montré,
pas un conflit de texte. Comme pour le 6.3.1, la branche a été REFAITE sur
`main` : l'exercice 6 garde sa place, celui-ci prend `python-input-somme`,
le kind `pis` et le numéro 6.3.6 — l'ordre du carnet.

**Ce qu'il ajoute au 6.3.5** : deux questions, et un CALCUL avec les deux
décimaux. Les deux fautes propres à la leçon sont nommées : `int(input(…))`
refuse « 2.5 » (le message dit que c'est float qu'il faut), et sans
conversion `nombre1 + nombre2` COLLE deux textes — le cours de l'écran le
montre (`"2.5" + "1.25"` donne `2.51.25`). Dans la console, une réponse
tapée avec une VIRGULE (« 2,5 ») reçoit, sous l'erreur de Python, la règle
du point.

**Le juge est celui du 6.3.4** (`pisDiag`, calqué sur `piaDiag`, et qui
réemploie `piaLigneOk`) : la copie s'exécute sous DEUX paires de réponses que
l'élève ne connaît pas, des décimaux dont les résultats tombent juste en
binaire (aucun 0.1 + 0.2 dans une leçon sur input). Le contrôle exige que
les deux paires donnent deux résultats différents, et c'est lui qui a
attrapé la première version de la situation des tailles (1.75 − 1.5 et
1.875 − 1.625 : 0.25 les deux fois — un `ecart = 0.25` écrit à la main
serait passé). Il exige deux input dans l'ordre de la fiche (le désordre est
nommé), chacun dans SA variable, `float`, avec sa question ; le résultat
dans sa variable, juste sous les deux paires ; puis une ligne : texte,
valeur, et le second texte quand la situation en a un. Un programme à UN
seul input finit sur un NameError (`nombre2` n'existe pas) : le juge le dit
« ne pose qu'une question », pas « la variable n'existe pas » — vu par le
banc à la première exécution.

**La séance** : la fiche épinglée en tête, puis deux situations tirées par
`distinctes()` (deux prix → total, deux colis → masse totale, longueur et
largeur → aire, deux tailles → écart, deux distances → total). L'énoncé
écrit le calcul (« le résultat de `longueur * largeur` »), comme la fiche :
la leçon est l'input décimal, pas la formule. Le dialogue de la console est
celui du 6.3.4, la case reçoit `inputmode="decimal"`. Pas de correction au
fil de la frappe (`soutienEnDirect.sans`). Banc jsdom (`pythonInputSomme`) :
la place, la fiche et le tirage (300 séances), le juge sur quatre copies
justes et dix-huit fausses chacune avec son mot, le dialogue à deux
questions joué au clavier (et la virgule nommée), les copies juste, fausse
et vide, le soutien qui ne révèle rien, et les modèles comparés à un vrai
CPython. Pas de section propre au banc navigateur : la visite universelle
(section 9) l'ouvre dans les deux modes.

**Puis l'exercice 8 l'a croisé à son tour, et l'ordre du carnet a décidé.**
Pendant que la Terminale rejouait son banc navigateur (un premier passage
resté six heures bloqué dans l'installation de Chromium, avant le moindre
test), {python-input-moyenne} — l'exercice 8 : deux notes, leur moyenne —
a été fusionné en 6.3.6 avec la version 263. Les deux exercices s'étaient
insérés aux mêmes ancres avec un code jumeau : une union bloc par bloc des
conflits aurait entrelacé les deux programmes. La branche a donc pris les
fichiers de `main` et y a REJOUÉ ses insertions (une fusion, pas une
réécriture), puis : l'exercice 7 passe en 6.3.6, l'exercice 8 en 6.3.7 —
son contrôle épingle désormais ce numéro et exige le 6.3.6 devant lui —,
version 264. Et la situation « deux notes → moyenne » de cet exercice est
devenue « deux colis → masse totale » : la moyenne de deux notes EST
l'exercice suivant.

**Puis le dessin de la fiche est venu en tête (APP_VERSION 305, demande de
Turquet, octobre 2026 : « placer cette image en seconde dans l'exercice
6.3.6 au début »)** : le serpent qui lève les bras, tout content, sous trois
feux d'artifice — l'illustration de l'exercice 7 du carnet. Même geste que
pour les autres fiches du sous-thème ({python-input-prix}, {python-input-duree},
{python-input-evolution}, {python-input-duree-secondes}) : le PNG reçu est
DÉTOURÉ (les pixels quasi blancs reliés au bord deviennent transparents — le
blanc des yeux, enfermé dans son trait, reste), ROGNÉ aux marges, puis
converti en WebP de 20 Ko rangé dans la page (`PIS_IMG`, une URL `data:`).
`pisDessinHTML()` l'écrit dans `#pisInstr`, DEVANT l'énoncé, à chaque
question — comme {python-input-duree} écrit le sien dans `#pduInstr` —, avec
`width`/`height` d'origine pour que la page ne saute pas au chargement, et
un `alt` qui décrit la scène. Le cadre de cours (`pyAvant`, premier écran
seulement) reste au-dessus : le dessin est en tête de l'EXERCICE, l'encadré
de cours en tête de l'ÉCRAN, comme sur le 6.5.3. Décoratif : aucun juge, aucun
contrôle propre ; la visite universelle du banc navigateur l'ouvre dans les
deux modes, et le banc jsdom (`pythonInputSomme`) relit l'énoncé derrière le
dessin sans rien y changer. Affiché à 200 px (55 % de l'écran au plus,
`.pis-img`), comme ses voisins.
**Et le numéro a été pris trois fois le même jour — puis la course a été
perdue deux fois, et abandonnée à bon droit.** La branche portait la Seconde
de 304 à 305, et `npm run test:version` l'avait admis — `main` était encore
à 304. Entre-temps, deux autres branches (le 6.3.3 et le 6.2.3, écrites en
parallèle) ont fait le même pas et ont été fusionnées les premières :
chaque fusion a pris le même « 305 », sans conflit de texte, puisque la
ligne changeait à l'identique des trois côtés. `main` a donc publié trois
changements sous un seul numéro, ce que la règle 4 interdit — le numéro de
l'en-tête ne disait plus laquelle des trois pages était ouverte. Une branche
de suite, refaite sur `main`, l'a porté à 306 ; le temps que ses contrôles
tournent, deux autres fusions avaient pris 306, et son contrôle des
versions a rougi — à juste titre. Refaite sur `main` à 307, elle a vu une
quatrième fusion prendre 307 avant la sienne. Mais ce 307-là était SEUL sur
`main` : le numéro courant était redevenu unique, et une page qui ne change
pas n'a pas à changer de numéro. La branche de suite s'est donc réduite à ce
paragraphe. Ce qu'il enseigne : le contrôle des versions ne voit `main`
qu'au moment où il tourne, deux branches vertes en même temps restent
aveugles l'une à l'autre, et c'est À LA FUSION qu'il faut relire le numéro
(ce que le CLAUDE.md dit déjà : « se relit à chaque fusion de `main` ») —
plusieurs sessions qui fusionnent la même heure dans le même fichier se
marcheront toujours dessus, et courir après un numéro que d'autres prennent
pendant que les bancs tournent coûte vingt minutes par tour pour rien.
Les 305 et 306 publiés en triple ne se réparent pas : ces pages ne sont plus
servies.

**Puis la fiche « variable pas à pas » est revenue, et c'est sa SECONDE
moitié qui a fait l'exercice.** {python-phrases-memoire} (Seconde, 6.2.8,
demande de Turquet, octobre 2026 : « en seconde créer un exercice comme le
pdf joint » — le MÊME PDF que celui du 6.2.1 : `a = 10 ; b = 2 ; c = b`,
l'exécution ligne par ligne avec les cases mémoire, « appuyez pour passer à
l'étape suivante », puis trois phrases à compléter). Un second exercice
identique au 6.2.1 n'aurait rien appris à personne ; or le 6.2.1 avait
laissé les phrases de côté, par un arbitrage nommé (« elles disent en mots ce
que les deux cases de chaque rangée disent déjà »). Celui-ci prend la fiche
dans son sens à elle : **l'ordinateur EXÉCUTE, l'élève DIT.** Il appuie sur
« ▶ Exécuter la ligne k », la ligne reçoit le ▶, une rangée s'ajoute à la
mémoire (nom et valeur encadrée, comme sur le papier, la dernière rangée
surlignée) ; au bout du programme, les phrases de la fiche paraissent, au mot
près : « `a = 10` signifie que le nombre 10 va dans la case mémoire appelée
… », « `c = b` signifie que le nombre dans la case b, qui est …, va dans la
case mémoire appelée … ». Ajouté à la fin du 6.2, il ne renumérote rien.
**L'EXÉCUTION NE DIT PAS LES RÉPONSES** : la phrase sous le programme montre
la ligne lue et invite à regarder la mémoire, jamais « le nombre va dans la
case a » — sinon les phrases ne seraient qu'une recopie. Le tableau, lui,
reste sous les yeux : sur la fiche aussi, c'est en le lisant qu'on complète.
**LA PORTE EST TENUE PAR L'ÉTAT DU BOUTON** : tant que le programme n'est pas
exécuté jusqu'au bout, il n'y a ni phrase, ni case, ni « Vérifier » — et
`checkPPH` refuse de juger. Conséquence pour la visite universelle du banc
navigateur : à l'ouverture, l'écran n'a pas de bouton « Vérifier », et le
contrôle « aucune case laissée vide ne rougit » ne clique rien ici ; c'est le
banc jsdom (`pythonPhrasesMemoire`) qui tient ce bord, phrases vides et
phrase à moitié vide, dans les deux modes.
**Quatre cases par question** (`pphCases`, la convention que lit la coupe
d'un devoir) : un blanc par ligne qui range un nombre (la case), deux pour la
copie (le nombre recopié, puis la case). Les noms se TAPENT, au caractère
près : « A » nomme une autre case en Python, et le coup de pouce le dit. La
réponse attendue n'est jamais rangée : la case est le nom de la ligne, le
nombre recopié est lu dans `pyRun` (`papAns`) — et le banc le refait par un
dictionnaire tenu à la main.
**Trois lignes, comme la fiche, et deux visages** : la fiche épinglée en tête
(`c = b`, « voisine »), puis une copie de la PREMIÈRE case (`c = a`,
« lointaine » — l'erreur visée est de recopier la plus proche), en
alternance ; les tirées passent par `distincte()` et leur nombre lit
`dmNbQuestions()`. **Le moteur est celui du 6.2.1, l'identité ne l'est pas** :
partagés `papProg`, `papAns`, `papNet`, `papCopie`, `papProgHTML`,
`PAP_JEUX`, `papValeurs` et la feuille de styles (`.pap-val` et ses trois
encres) ; propres l'identifiant, le kind `pph`, l'écran, le rappel (celui du
6.2.1 enseigne à REMPLIR le tableau), les questions à l'IA, le contexte, le
tirage, les phrases, le juge et le poids. Une case vide est redemandée,
jamais peinte ; en soutien rien n'est révélé ; aucune correction au fil de la
frappe (`soutienEnDirect.sans`) ; pas de bouton des tables.
**Puis son encadré bleu d'avant l'énoncé a disparu** (demande de Turquet,
octobre 2026 : « enlever l'encadré bleu ainsi que son contenu avant l'énoncé
au début de l'exercice », version 309). C'était le rappel de cours, écrit à la
question 1 par `pyRappelAvantHTML` comme sur tout le thème — et son point ②
disait, au mot près et avec les nombres mêmes de la fiche, la phrase que
l'élève doit compléter : « c = b signifie que le nombre dans la case b, qui
est 2, va dans la case mémoire appelée c ». L'emplacement `pphAvant` reste
vide, le rappel reste derrière le bouton « 📘 », et la dispense est NOMMÉE
dans `tests/profils.js` (`pythonAvant.sans`), raison comprise — le banc
navigateur exige l'encadré de tout exercice du thème qui n'y est pas
déclaré.
**Puis les sept exercices d'avant lui ont suivi, le lendemain** (demande de
Turquet, octobre 2026 : « fais pareil en seconde pour les exercices 6.2.1 à
6.2.7 », version 421). Même geste, même raison : sur tout le sous-thème
« Variable et calcul », le rappel déroule, avec les nombres mêmes de la fiche,
le mécanisme que l'élève doit produire — le tableau de mémoire à remplir
(6.2.1 à 6.2.4, 6.2.6), ou les trois lignes de l'échange (6.2.5, 6.2.7).
Les sept emplacements `<kind>Avant` restent vides, le rappel reste derrière
le bouton « 📘 », et chaque dispense est NOMMÉE dans `tests/profils.js`
(`pythonAvant.sans`), raison comprise. Le 6.2.9 garde la sienne d'avant
(le coup de pouce replié) : tout le sous-thème est désormais sans encadré
d'avant-énoncé.

**Le 6.3.1 ({python-input-def}) perd ses textes d'accompagnement** (demande de
Turquet, octobre 2026 : « supprimer les textes comme le pdf joint »). Le PDF
masquait deux sortes de phrases : la note sous la définition (« Le programme
affiche la question, puis il ATTEND… ») et les consignes posées à côté des trois
boutons « Exécuter le programme » (`pynHintA/B/C`, réécrites à chaque geste).
Les deux disparaissent ; les énoncés des étapes, la console et le message de
verdict suffisent. Les mises à jour de ces consignes, devenues sans cible, sont
retirées avec elles.

**Puis tout le sous-thème 6.3 « Input » a suivi** (même jour : « efface les
mêmes textes pour tous les autres exercices du sous thème input »). Les
consignes posées à côté des boutons « Exécuter » disparaissent des six autres
exercices : `pyiRunHint` (6.3.2), `piaRunHint`, `pisRunHint`, `pmyRunHint`, et
les trois `piiHintA/B/C` du moteur partagé par {python-input-int} et
{python-input-float}. UNE EXCEPTION, nommée : `piiHintA` et `piiHintC` restent
dans la page, VIDES, parce qu'ils portent aussi les messages d'ERREUR — la
réponse que `int(…)`/`float(…)` refuse (« écris le nombre avec un POINT », que
les deux bancs exigent) et la ligne 2 vide. Ce ne sont pas des consignes
d'accompagnement : ils disent pourquoi le programme s'est arrêté. Une réponse
lue sans erreur VIDE la case, pour que le message ne survive pas à sa cause.
Les encadrés de cours (`pyiCoursHTML`…, la définition `pii-def`) ne sont pas
touchés : ce sont les règles de la fiche, pas des consignes du bouton.

**Les encadrés « coup de pouce » sont vert clair** (demande de Turquet,
octobre 2026). Une seule règle les dessine tous — `.pyd-pouce`, écrite par la
seule fabrique `pyPoucesHTML` — : le fond bleu pâle `#f4f8ff` et son liseré
`#6c8ebf` sont devenus `#eef9ef` et `#7cc18a`. Un vert PÂLE et non l'encre de
la correction : le cadre se replie au-dessus du programme, loin de toute case
jugée, et aucune case de verdict ne porte cette classe.

**Puis l'encadré de cours ne s'écrit plus qu'UNE fois par exercice** (même
jour : « supprime aussi les encadrés de cours quand ils sont répétés une
seconde fois dans l'exercice »). Dans les sept exercices du sous-thème 6.3,
le rendu réécrivait l'encadré (`pynCoursHTML`, `pyiCoursHTML`,
`piaCoursHTML`, `pisCoursHTML`, `pmyCoursHTML`, la définition `piiDefHTML`) à
CHAQUE question : il ne s'écrit plus qu'à la question 1 (`test.idx===0`). Le
prix, nommé : une séance reprise après une pause à la question 2 ou 3 ne
montre plus le cours — l'élève l'a lu à la question 1, et le bouton d'aide
garde le rappel. Contrôle : le banc principal ({python-input-float}) rend la
question 2 et exige qu'aucune définition n'y figure.

**Puis les neuf exercices du 6.3 ont reçu un SERPENT D'HALLOWEEN** (demande
de Turquet, octobre 2026, v479), posé à côté du dessin de leur fiche, dessiné
en SVG par la page et visible sous le décor seulement. La chronique entière
— les déguisements, la bulle de chacun, le choix « à côté, jamais à la
place », le suivi du décor plutôt que de la date, et les deux bancs qui les
tiennent — est avec le décor d'Halloween dans
`docs/journal/11-aides-et-interface.md` (« Puis les SERPENTS D'HALLOWEEN »).

**Puis le 6.3.3 a montré ce qui restait** (« en seconde dans le 6.3.3 il
fallait supprimer les textes comme sur le pdf joint », octobre 2026). Le
passage précédent avait déclaré la définition `pii-def` « pas touchée » ; le
PDF, lui, masquait sa DERNIÈRE ligne — la note grisée `pii-def-n` (« input
rend toujours ce qu’on a tapé sous forme de texte… », et sa sœur du 6.3.5 sur
float et le point). Les deux notes partent, avec leur règle CSS : la
définition garde son titre, sa phrase et son « On écrit ». Le PDF masquait
aussi le texte d'attente des consoles, « (rien pour l’instant : exécute le
programme) », posé par `.py-console:empty::before` pour TOUT le thème
Python : il est éteint (`content:none`) pour les seules consoles du
sous-thème 6.3 (`pynConsole*`, `pyiConsole`, `piiCons*`, `piaConsole`,
`pmyConsole`, `pisConsole`) — une console vide y reste un cadre vide. Les
autres sous-thèmes Python gardent le leur. Vérifié en ouvrant le 6.3.3 et le
6.3.5 dans Chromium.

**Puis le coup de pouce du 6.3.3 a perdu sa fin** (« supprime aussi le texte
que j'ai masqué dans le coup de pouce. le faire pour tous les coups de pouce
dans le sous thème input », octobre 2026). Le coup de pouce de l'étape c),
partagé par {python-input-int} et {python-input-float}, ne garde que
« Il faut écrire : `print("………", age, "………")` » : la phrase qui suivait
(« — les textes entre guillemets, des virgules entre les morceaux, et le nom de
la variable sans guillemets ») est retirée. C'était le SEUL coup de pouce du
sous-thème 6.3 à porter un texte après son modèle : ceux du 6.3.1, du 6.3.2,
du 6.3.4, du 6.3.6 et du 6.3.7 n'ont que leur ligne à recopier, et restent
tels quels.

**Le prix des pommes et des tomates — l'exercice 10 du carnet.**
{python-input-prix} (Seconde, 6.3.9, APP_VERSION 284 — 280 à 283 pris sur `main` pendant les bancs —, demande de Turquet,
octobre 2026 : « en seconde avec les images créer un exercice dans le sous
thème input qui respecte toutes les nouvelles consignes que j'ai données pour
le sous-thème input ; ne pas rajouter de phrase dans les définitions ou
rappels ; écrire les énoncés des questions après les définitions ou
rappels ») : le serpent au panier, « 1 kg de pomme = 3,62 € », « 1 kg de
tomate = 5,57 € », puis « Réaliser un programme dans la cellule suivante
qui » demande le poids des pommes, puis celui des tomates, sous forme
décimale, calcule le prix total et l'affiche avec une phrase, et un coup de
pouce : la formule. Il ferme le sous-thème 6.3, derrière {python-input-rectangle}
(6.3.8, l'exercice 9 du carnet, fusionné pendant les bancs : celui-ci, écrit
en 6.3.8, est passé en 6.3.9 pour garder l'ordre du carnet) : rien n'est
renuméroté. Le contrôle du 6.3.8 exigeait d'être le DERNIER du sous-thème ;
il exige désormais de suivre le 6.3.7.
**Le dessin vient de la fiche** : découpé dans la capture, sans les prix,
détouré, en WebP (10 Ko, `PKG_IMG`, une URL `data:`) — la page reste un
fichier unique. Les prix au kilo sont écrits en TEXTE à côté
(`pkgEtiquetteHTML`) : ils suivent la question, ce qu'un dessin ne sait pas
faire.
**Les consignes du sous-thème, toutes portées** : l'énoncé du haut est
l'étiquette de la fiche ; la question vit dans un cadre `.pyn-etape`, en
gras, qui enveloppe le coup de pouce, la cellule, « Exécuter » et la
console ; aucune consigne à côté du bouton ; la console vide reste un cadre
vide (`#pkgConsole` rejoint `content:none`) ; le coup de pouce vert clair ne
porte que la formule (« pomme », « tomate » du coup de pouce mis au pluriel,
seule correction). **La fiche n'a pas de définition** : l'écran n'a pas
d'encadré au-dessus de l'énoncé — troisième exception déclarée de
`pythonAvant.sans`, raison comprise —, et le rappel (`RAP_PKG`) n'est que la
formule, sans une phrase de plus ; le banc compare son texte caractère par
caractère, comme celui du coup de pouce.
**La fiche ne nomme aucune variable : le juge lit ce que le programme
AFFICHE** (`pkgDiag`). La copie s'exécute sous deux paires de poids décimaux
que l'élève ne connaît pas (`PKG_EX`) ; il faut deux input avec leur
question, et une ligne qui porte des mots et le bon prix total, à 1e-6 près
— `(a*362 + b*557)/100` ou un prix collé par `str()` passent. Nommés : float
oublié, int à la place (1.5 kg refusé), la virgule française DANS le code
(`3,62` : sans ce mot, `print(p*3,62)` afficherait « 4.5 62 » sans erreur),
`round()` que l'interpréteur refuse exprès, une ou trois questions, l'input
muet, les questions dans le désordre (lu dans leurs textes), les prix
échangés, le prix écrit à la main que la seconde paire trahit, le nom de
variable entre guillemets, le prix sans phrase, rien d'affiché, un mauvais
calcul. **La séance** : la fiche épinglée (3,62 € et 5,57 €), puis d'autres
étiquettes tirées par `distinctes()` (sept paires de prix, jamais deux prix
égaux : l'échange ne se verrait pas) ; `dmNbQuestions()` l'allonge. Pas de
correction au fil de la frappe (`soutienEnDirect.sans`), pas de bouton des
tables. Banc jsdom (`pythonInputPrix`) : la place, le tirage (300 séances),
le juge sur quatre copies justes et seize fausses chacune avec son mot,
l'écran tenu aux consignes, le dialogue de la console, les copies juste,
fausse et vide, le soutien, et 28 exécutions des modèles comparées à un vrai
CPython. Pas de section propre au banc navigateur : la visite universelle
(section 9) l'ouvre dans les deux modes.

---

**L'aire et le périmètre d'un rectangle — l'exercice 9 du carnet.**
{python-input-rectangle} (Seconde, 6.3.8, APP_VERSION 283, demande de Turquet,
octobre 2026 : « en seconde avec les images créer un exercice dans le
sous-thème input qui respecte toutes les nouvelles consignes que j'ai données
pour le sous-thème input. Ne pas rajouter de phrase dans les définitions ou
rappel. Écrire les énoncés des questions après les définitions ou rappels »)
est la fiche « Exercice 9 » : un programme qui demande la longueur en
centimètres d'un rectangle sous la forme d'un nombre décimal, puis sa
largeur, calcule l'aire et le périmètre, et affiche les résultats — avec le
rectangle de la fiche (« Longueur » au-dessus, « Largeur » sur le côté,
redessiné en SVG ; le serpent, décoratif, n'est pas repris) et ses TROIS coups
de pouce repliés. Il ferme le sous-thème 6.3, derrière {python-input-moyenne} :
rien n'est renuméroté. Le contrôle du 6.3.7 exigeait d'être le DERNIER du
sous-thème ; il exige désormais sa place (7e, derrière le 6.3.6), et celui
d'ici de suivre le 6.3.7.

**Les consignes du sous-thème, tenues d'emblée** : l'énoncé de la question
dans un cadre `.pyn-etape`, EN GRAS, qui enveloppe les coups de pouce, la
cellule, « Exécuter » et la console ; aucune consigne à côté du bouton ; la
console vide reste un cadre vide (`#prcConsole` rejoint la règle
`content:none`) ; des coups de pouce vert clair (`pyPoucesHTML`) qui ne portent
QUE le texte de la fiche, ses coquilles corrigées (« centimètres ») et le
« x » de la formule écrit « × » — un x isolé serait mis en italique par le
filet `italiquerX` et lu comme l'inconnue. **La fiche n'a pas de définition :
l'écran n'a donc PAS d'encadré de cours** (troisième exception déclarée de
`pythonAvant.sans`, comme {python-chaine-tirets} : son rappel ne reprend que
les coups de pouce, les écrire avant l'énoncé donnerait le programme), et le
rappel (`RAP_PRC`, obligatoire) ne redit que les trois coups de pouce, sans
phrase ajoutée. L'énoncé du haut est le rectangle de la fiche ; la question
s'écrit dans son cadre, dessous.

**Ce qu'il ajoute au 6.3.7** : DEUX résultats, donc deux calculs rangés dans
`aire` et `perimetre` (sans accent — un `périmètre` est nommé), deux lignes
affichées, et la parenthèse du périmètre. Le juge (`prcDiag`) exécute la copie
sous deux paires de réponses décimales que l'élève ne connaît pas, multiples de
1/8 : produits et sommes exacts en binaire, la page et CPython écrivent le même
nombre. Le contrôle exige qu'aucune réponse ne soit entière, que l'aire ne
vaille jamais le périmètre, et que les deux paires donnent deux résultats
différents. Nommés : `int` au lieu de `float`, le float oublié,
`longueur + largeur * 2` (« sans parenthèses »), le × 2 oublié, l'aire et le
périmètre échangés, la somme pour l'aire, un nombre écrit à la main, le nom
entre guillemets, une réponse affichée au lieu du résultat, le calcul fait
dans le print, une seule ligne, un autre texte. Les deux lignes se lisent par
`piaLigneOk`, dans un ordre ou dans l'autre ; les espaces que le coup de
pouce 3 met dans ses guillemets (`"l'aire est de ", …`) ne sont pas un écart.
Un programme à UN seul input s'arrête plus loin sur une variable jamais
calculée : le juge dit « ne pose qu'une question », pas « la variable
n'existe pas » — vu par le banc à la première exécution, comme au 6.3.6.

**La séance** : la fiche épinglée en tête (le rectangle en centimètres), puis
des situations tirées par `distinctes()` (un jardin, le sol d'une chambre, une
photo, un terrain de sport), jusqu'à cinq avec le réglage « Questions ». La
console est celle du 6.3.7 (pavé `decimal`, la virgule nommée par
`pmyErreurConsole`). Pas de correction au fil de la frappe
(`soutienEnDirect.sans`), pas de bouton des tables. Banc jsdom
(`pythonInputRectangle`) : la place, la fiche et le tirage (300 séances), le
juge sur trois copies justes et vingt-trois fausses chacune avec son mot,
l'écran (figure, gras, cadre, coups de pouce repliés, aucune définition, aucune
consigne au bouton), le dialogue joué au clavier, les copies juste, fausse et
vide, le soutien qui ne révèle rien, et les modèles comparés à un vrai
CPython. Pas de section propre au banc navigateur : la visite universelle
(section 9) l'ouvre dans les deux modes.

**Puis le dessin de la fiche a pris la tête de l'exercice** (APP_VERSION 330,
demande de Turquet, octobre 2026 : « placer cette image en seconde dans
l'exercice 6.3.8 au début »). Le rectangle redessiné en SVG des premiers jours
est remplacé par l'image de la fiche elle-même — le serpent qui s'interroge
devant le rectangle, « Longueur » au-dessus, « Largeur » sur le côté —
découpée dans la capture, en WebP (8 Ko, `PRC_IMG`, une URL `data:`, comme
`PKG_IMG` et `PHM_IMG`) : la page reste un fichier unique. Elle garde sa
place, dans `#prcInstr` au-dessus du cadre de la question (`prcFigureHTML`),
et son `alt` nomme les deux mots de la fiche. Le contrôle du banc jsdom qui
cherchait un `<svg>` et ses deux textes cherche désormais l'image
(`img.prc-img`, une URL `data:image/webp`) et les deux mots dans son `alt` —
la règle n'a pas changé, seule l'encre. Les règles CSS du SVG (`.prc-fig svg`,
`.prc-fig-r`, `.prc-fig-t`) sont retirées : une règle morte qu'on croit
vivante est pire qu'aucune règle.

---

**Le sous-thème « Bonus », et la première BOUCLE — l'exercice 29 du carnet.**
{python-inverser-lettres} (Seconde, 6.4.4, demande de Turquet, octobre 2026 :
« en seconde avec les images créer un exercice […] qui respecte toutes les
nouvelles consignes que j'ai données pour le sous-thème input. Ne pas rajouter
de phrase dans les définitions ou rappels. Écrire les énoncés des questions
après les définitions ou rappels. On le mettra dans un sous-thème bonus ») est
la fiche « Exercice 29 » : « Faire un programme qui inverse l'ordre des
lettres — par exemple : "juliette" devient "etteiluj" », ses trois coups de
pouce repliés (`chaine_bis = ""`, `for k in range (len(chaine)):`,
`len(chaine) - 1 - k`), et la cellule qui porte déjà `chaine = "juliette"`.
La demande citait aussi le sous-thème « print et variable » ; la boucle
dépasse ce qu'il enseigne, et la phrase finale tranche : il va dans le
sous-thème 6.4 « Bonus ».
**Quatrième, cinquième et sixième collisions du thème : le même sous-thème,
créé le même jour par trois autres sessions.** Pendant les bancs, {python-chaine-len}
(`len(chaine)`, `chaine[i]`), {python-chaine-tirets} (la première boucle) puis
{python-remplacer-lettre} ont été fusionnés, chacun avec « son » sous-thème « Bonus » et chacun avec la
version que celui-ci venait de prendre. L'ordre des notions a décidé : `len`
et l'indice, puis la boucle qui écrit des tirets, puis l'inversion qui se
sert des deux — celui-ci est 6.4.4 (derrière {python-remplacer-lettre},
arrivé le dernier sur `main` mais avant lui), version 279. **Et l'interpréteur en
aurait eu deux** : celui-ci avait appris for/range/len/indice sous une option
`{boucles:true}`, réservée à cet exercice ; {python-chaine-tirets} les a
appris à TOUT le thème (blocs for/while/if, tranches, `+=`, `print(end=…)`),
avec son propre contrôle comparé à CPython. Deux implémentations auraient été
deux vérités : la sienne est gardée telle quelle, l'option est retirée, et
le juge d'ici ne demande plus rien de propre à l'interpréteur. Conséquence
nommée : `chaine[::-1]` n'est plus refusé par l'interpréteur (son pas fait
encore une erreur de syntaxe, mais une tranche à deux bornes passerait) —
c'est le juge qui repère la tranche DANS LE PROGRAMME et la refuse avec le
mot de la leçon. Le contrôle d'ici tient ce que le juge demande à
l'interpréteur ET les messages qu'il traduit : un message qui changerait de
forme laisserait l'élève devant « Python s'arrête sur une erreur ».

**Les consignes du 6.3, tenues ici** : l'énoncé de la fiche en gras, en tête
du cadre `.pyn-etape` qui enveloppe coups de pouce, cellule, « Exécuter » et
console ; aucune consigne à côté du bouton ; des coups de pouce vert clair
recopiés au mot près, sans phrase après leur modèle ; une console vide qui
reste un cadre vide (`#pblConsole` rejoint la règle `content:none`). **Aucun
encadré de cours** : la fiche n'en a pas, et la consigne était de ne pas en
écrire. Le rappel du bouton d'aide (obligatoire) est fait des TROIS coups de
pouce, et de rien d'autre que son titre.

**Le juge exécute avec des mots que l'élève ne connaît pas.** La ligne
`chaine = "…"` est remplacée par le mot de la question, puis par « ordinateur »
et « pomme » : `print("etteiluj")` passe le premier et se trahit au second,
`range(8)` écrit à la main bute sur les cinq lettres de « pomme ». Nommés :
le mot écrit à la main, le nombre de lettres écrit à la main, le print resté
dans la boucle (huit lignes), les lettres affichées une par une, l'ordre
inchangé (`chaine[k]`), le « - 1 » oublié, `chaine_bis` jamais créée, la
tranche, les deux-points, le décalage, la position ajoutée au lieu de la
lettre, la ligne `chaine` supprimée. Acceptés : `for lettre in chaine`,
`+=`, un `range` à rebours, un texte avant le mot (nommé). Une cellule
laissée à sa seule ligne de départ est VIDE : elle ne rougit pas.

**La cellule** accepte Tab (quatre espaces) et garde le décalage à la ligne
suivante, quatre de plus après « : » — comme un carnet : sans cela, un élève
sur ordinateur sortait de la cellule en voulant décaler.

**La séance** : « juliette » épinglé en tête, puis des mots tirés par
`distinctes()` (ni palindrome, ni mot du juge — le contrôle l'exige),
jusqu'à cinq avec le réglage « Questions ». Une case par question, pas de
correction au fil de la frappe (`soutienEnDirect.sans`). Banc jsdom
(`pythonInverserLettres`) : la place, ce que le juge demande à l'interpréteur,
le tirage (300 séances), le juge sur quatre copies justes et seize fausses
chacune avec son mot, l'écran tenu aux consignes du 6.3 (énoncé dans le
cadre, coups de pouce au mot près, aucun cours, aucune consigne au bouton),
Tab et Entrée, les copies juste, fausse et vide, le soutien qui ne révèle
rien, et les programmes à boucle comparés à un vrai CPython. Pas de section
propre au banc navigateur : la visite universelle (section 9) l'ouvre dans
les deux modes.

---

**Concaténation et répétition : les exercices 21 et 22 du carnet, dans le
6.1.** {python-chaines} (Seconde, 6.1.14, demande de Turquet, octobre 2026 :
« en seconde créer un exercice dans le sous-thème print et variable qui
respecte toutes les nouvelles consignes que j'ai données pour le sous-thème
input ; ne pas rajouter de phrase dans les définitions ou rappels ; écrire les
énoncés des questions après les définitions ou rappels »). Le cadre orange de
la fiche (« Pour les chaînes de caractères c'est plus court car il n'y a que
deux opérations possibles », la concaténation `+`, la répétition `*`), puis
a) exécuter `chaine1 = "Lou"`, `chaine2 = "ane"`, `chaine3 = chaine1 +
chaine2`, `chaine4 = 3 * chaine1`, et b) compléter `Nom = "…"`, `Prenom =
"…"`, `chaine1 = … + " " + …`, `chaine2 = …`, `print(chaine2)` pour qu'il
affiche 10 fois le nom et le prénom. Ajouté en dernier dans le 6.1, il ne
renumérote rien.
**Les consignes du 6.3, TOUTES, appliquées d'emblée** : le cadre de cours à la
question 1 seulement ; chaque étape dans un cadre `pii-etape` ouvert par SA
question en gras (`pii-titre`), gardée quand la suivante s'ouvre ; aucune
consigne à côté des boutons « Exécuter » ; une console vide reste un cadre vide
(`[id^="pchCons"]` rejoint la règle `content:none`) ; « Vérifier » ne s'ouvre
que sur un programme exécuté tel qu'il est écrit. Pas de coup de pouce : la
fiche n'en a pas.
**Deux consignes nouvelles, et c'est l'écran qui les porte.** « Ne pas rajouter
de phrase dans les définitions ou rappels » : le cadre (`pchCoursHTML`) et le
rappel (`RAP_PCH`) disent la fiche MOT POUR MOT — un titre, deux puces, rien
d'autre ; le banc jsdom relit les trois phrases et compte trois blocs.
« Les énoncés après les définitions » : l'écran pose `#pchCours` AVANT
`#pchInstr` — le cadre de cours est le premier enfant de la carte, l'énoncé
étiqueté vient dessous, puis les étapes. Les autres exercices écrivent leur
cours dans l'hôte, sous l'énoncé ; celui-ci est le premier à le monter
au-dessus, et le banc exige l'ordre (`compareDocumentPosition`).
**Les trous s'écrivent DANS la ligne de code** (`.pch-in`, `font:inherit`, à
la chasse du code), la ligne ne se replie pas et le programme défile
(`.pch-prog{overflow-x:auto}`). **Trois cases notées** : les deux morceaux de
`chaine1` et `chaine2`. Le nom et le prénom sont ceux de l'élève : tout texte y
est juste, ils ne se notent ni ne se colorent — mais ils sont exigés avant de
juger, et un guillemet tapé dedans est nommé.
**Le juge exécute, sous deux paires de noms** (`pchJuge`) : celle de l'élève,
puis « Martin Zoé ». Un trou rempli avec `"Dupont"` donne la bonne chaîne la
première fois et se trahit la seconde. Chaque trou se juge SEUL — celui de
`chaine2` derrière une ligne `chaine1` juste —, pour qu'une case juste ne rougisse
pas à cause d'une autre. Toute écriture qui donne la même chaîne passe
(`10 * chaine1`, `chaine1 * 10`, `(Nom + " " + Prenom) * 10`). Nommés : le
texte écrit à la main, l'ordre inversé, le nom de variable entre guillemets, la
majuscule ou l'accent (`nom`, `Prénom`), le nom de l'élève tapé sans
guillemets, le `+` au lieu du `*`, la répétition oubliée, le mauvais nombre de
fois.
**La séance** : la fiche épinglée (Lou + ane, 3 fois ; 10 fois le nom puis le
prénom), puis des questions tirées par `distinctes()` — d'autres morceaux à
coller (Ma + non, Ju + les…), un autre nombre de répétitions, et l'ordre
prénom-nom ; `dmNbQuestions()` l'allonge. La question garde `fa` (le a) est
fait) et `rep` (le b) tel que l'élève l'a laissé, hors de la clé de
`distincte`) : une pause rouvre le b) tel quel. Aucune correction au fil de la
frappe (`soutienEnDirect.sans`), pas de bouton des tables.
Banc jsdom (`pythonChaines`, déclaré dans `tests/profils.js`) : la place au
menu, le tirage (400 séances), le juge sur cinq copies justes et treize
fausses chacune avec son mot, le trou jugé seul, les portes a) → b) →
« Vérifier », le cadre au-dessus de l'énoncé et absent à la question 2, la
copie juste, fausse et vide, le soutien qui ne révèle rien, la reprise, et les
sorties comparées à un vrai CPython. Pas de section propre au banc
NAVIGATEUR : la visite universelle (section 9) l'ouvre dans les deux modes.

---

**Le sous-thème « Bonus » : len(chaine) et chaine[i].** {python-chaine-len}
(Seconde, 6.4.1, APP_VERSION 276 — le 275 a été pris sur `main` par
{python-chaines} pendant les bancs —, demande de Turquet, octobre 2026 : « avec l'image créer un
exercice dans le sous-thème print et variable qui respecte toutes les
nouvelles consignes que j'ai données pour le sous-thème input […] on le
mettra dans un sous-thème bonus ») est la fiche « Exercice 24 / 25 / 26 » du
carnet : a) exécuter `chaine = "abcdefghijklmnopq"` et ses quatre print
(`len(chaine)`, `chaine[0]`, `chaine[1]`, `chaine[16]`) pour comprendre les
deux instructions ; b) expliquer ce que représente `len(chaine)` ; c)
expliquer ce que représentent `chaine[0]`, `chaine[1]` et
`chaine[len(chaine)-1]`. Le sous-thème 6.4 « Bonus » est neuf, ajouté en
dernier : il ne renumérote rien, et le contrôle l'exige.

**Les consignes du sous-thème « Input », toutes portées** : les trois étapes
sur le MÊME écran, chacune dans son cadre `.pyn-etape` ouvert par SON énoncé
en gras, gardé quand la suivante s'ouvre ; aucune consigne à côté du bouton
« Exécuter » ; la console vide reste un cadre vide (`#pclConsole`, éteint
comme celles du 6.3). La fiche n'a PAS de définition : l'écran n'en ajoute
pas, et le rappel (`RAP_PCL`) n'est que le programme de la fiche, sans une
phrase de plus (« ne pas rajouter de phrase dans les définitions ou
rappel »). L'énoncé du haut ne dit que l'ordre des étapes ; chaque question
s'écrit dans son cadre, sous le reste.

**L'interpréteur a appris `len` et les crochets.** `pyLex` lit `[` et `]` ;
`pyExpr` prend un indice en suffixe de toute valeur (un nom, un texte, une
parenthèse, un appel), compte depuis la fin pour un indice négatif, et lève
`IndexError` hors de la chaîne, `TypeError` sur un nombre ou un indice
décimal ; `len` compte par CARACTÈRE (`Array.from`), comme CPython, pas par
unité UTF-16. `pyColorie` colore `len` comme `print`. Aucun autre exercice
n'écrivait de crochet ni de `len` : rien d'autre ne change.

**« Expliquer » devient un CHOIX** — un verdict local, sans modèle : au b),
« `len(chaine)` représente » une liste (le nombre de caractères, le premier,
le dernier, le numéro du dernier — ce dernier est le piège du 16 contre 17) ;
au c), une liste par écriture (le 1er au 4e caractère, l'avant-dernier, le
dernier, le nombre de caractères). Quatre cases par question. Le dernier
indice s'écrit EN CHIFFRES dans le programme, comme le 16 de la fiche : c'est
au c) que l'élève le relie à `len(chaine)-1`. Nommés : l'indice compté à
partir de 1 (« le premier caractère a l'indice 0 »), l'avant-dernier pour
`len(chaine)-1`, un nombre de caractères pour un caractère. Une liste vide
ne rougit jamais (verte en entraînement) ; un c) entièrement vide n'est pas
jugé ; en soutien rien n'est révélé.

**La séance** : la fiche épinglée en tête, puis deux chaînes tirées par
`distinctes()` (« bonjour », « python », « seconde »…), jusqu'à neuf avec le
réglage « Questions ». Chaque chaîne porte SON indice du milieu (1 à 3), si
bien que deux questions ne montrent jamais la même chaîne. Pas de correction
au fil des choix (`soutienEnDirect.sans`), pas de bouton des tables. Banc
jsdom (`pythonChaineLen`) : la place, l'interpréteur (la sortie de la fiche,
l'indice négatif, les trois erreurs), le tirage (300 séances, chaque chaîne
sort), le trajet a) → b) → c) avec les énoncés gardés, les copies juste,
fausse et vide, le soutien, la reprise qui ne rejuge pas un b) déjà jugé, et
les programmes comparés à un vrai CPython. Pas de section propre au banc
navigateur : la visite universelle (section 9) l'ouvre dans les deux modes.

**Le sous-thème « Bonus » : ajouter un caractère entre chaque caractère d'une
chaîne — l'exercice 28 du carnet.** {python-chaine-tirets} (Seconde, 6.4.2,
demande de Turquet, octobre 2026 : « en seconde avec les images créer un
exercice […] qui respecte toutes les nouvelles consignes que j'ai données pour
le sous-thème input ; ne pas rajouter de phrase dans les définitions ou
rappels ; écrire les énoncés des questions après les définitions ou rappels ;
on le mettra dans un sous-thème bonus ») : « Faire un programme qui ajoute "-"
entre chaque caractère d'une chaîne — "gaston" devient "g-a-s-t-o-n" ;
attention, on peut changer la valeur de la chaîne "gaston" comme on veut ! »,
avec les trois coups de pouce de la fiche, repliés (`chaine_bis = ""`,
`for k in range(len(chaine)):`, `chaine_bis = chaine_bis + chaine[k] + "-"`).
La cellule s'ouvre sur `chaine = "gaston"`, comme celle du carnet. Il suit
{python-chaine-len} dans le sous-thème 6.4 « Bonus » : rien n'est renuméroté.

**LES CONSIGNES DU SOUS-THÈME INPUT, TENUES D'EMBLÉE** : l'énoncé du haut en
une phrase ; l'énoncé de la question dans un cadre `.pyn-etape`, EN GRAS, qui
enveloppe les coups de pouce, la cellule, « Exécuter » et la console ; aucune
consigne à côté du bouton ; une console vide reste un cadre vide (`#pttConsole`
rejoint la règle `content:none`) ; des coups de pouce vert clair
(`pyPoucesHTML`) qui ne portent QUE le texte de la fiche, ses coquilles
corrigées (« caractère », « chaîne ») et le séparateur de la question. **La
fiche n'a pas de définition : l'écran n'a donc PAS d'encadré de cours**, et le
rappel (`RAP_PTT`, obligatoire) ne redit que les trois coups de pouce, sans
phrase ajoutée.

**L'INTERPRÉTEUR A APPRIS LES BOUCLES.** `pyRun` lisait une ligne à la fois :
pas de `for`, pas de `[`. Il sait désormais `for … in …:`, `while`,
`if / elif / else` (une instruction peut suivre les deux-points sur la même
ligne), les comparaisons enchaînables, `not / and / or`, `True / False`,
`range` (un à trois arguments, `range(0, 5)` à l'affichage), `len`,
`chaine[k]` (indices négatifs, `IndexError` nommé), les tranches
`chaine[a:b]`, `+=` et ses trois sœurs, `print(…, end=…, sep=…)`. Une chaîne
se parcourt par CARACTÈRES (`Array.from`) : `len("été")` vaut 3, comme dans
CPython. **Rien ne change pour un programme sans bloc** : tant qu'aucune ligne
ne commence par `for`, `while`, `if`, `elif` ou `else` (`PY_ENTETE`),
l'exécution reste celle d'avant, ligne par ligne et paresseuse — y compris
la tolérance au retrait que les autres exercices avaient. Avec un bloc, le
programme est découpé selon son retrait AVANT de s'exécuter (`pyBlocs`),
comme CPython le compile : deux-points oubliés, bloc non décalé, retrait qui
ne correspond à rien, `else` orphelin sont nommés. Une boucle de plus de
20 000 tours est refusée en le disant (`PY_TOURS_MAX`), plutôt que de figer
la page. Les méthodes (`"-".join(…)`) restent refusées, en le nommant.
Quatre écarts à l'ancien comportement, tous vers CPython : `a == 3`, `a < b`,
`chaine[0]` et `a += 1` s'exécutaient en erreur, ils s'exécutent.

**LE JUGE CHANGE LA CHAÎNE**, comme la fiche prévient qu'on peut le faire :
la ligne `chaine = "…"` est réécrite et la copie s'exécute avec le mot de
l'énoncé, puis avec `chat` et `ordinateur` (`PTT_ESSAIS`). Ce qui est jugé
est ce que le programme AFFICHE : `chaine_bis`, une tranche, `range(1, …)`,
`for c in chaine` ou `print(c, end="-")` passent tous. **Le séparateur en
trop à la fin (ou au début) est ACCEPTÉ ET NOMMÉ** : c'est ce que donne le
coup de pouce 3 de la fiche, mot pour mot — le refuser compterait faux
l'élève qui a suivi l'aide. Le modèle vert, lui, est exact (un `if` dans la
boucle). Nommés : le mot écrit à la main (« toujours … même quand on change
le mot »), le print DANS la boucle, `chaine_bis` jamais créée, l'indice qui
dépasse, `k` collé au lieu de `chaine[k]`, un autre caractère, les espaces
d'une virgule de print, le dernier caractère oublié, le mot tel quel, rien
d'affiché, la première ligne effacée, un `input` inutile, les guillemets
typographiques.

**LA CELLULE FAIT LE RETRAIT** : Tab écrit quatre espaces, Entrée garde le
retrait de la ligne et en ajoute un après des deux-points — sur tablette,
sans touche Tab, c'est Entrée qui décale. **La séance** : la fiche épinglée,
puis deux mots tirés par `distinctes()` avec leur caractère (`*`, `.`, `_`,
`+`, `/`) ; le réglage « Questions » l'allonge jusqu'à six. Une copie restée
sur sa première ligne est VIDE : elle ne rougit pas. Pas de correction au fil
de la frappe (`soutienEnDirect.sans`).
Banc jsdom (`pythonChaineTirets`) : la place, la fiche et le tirage (300
séances), le juge sur cinq copies justes et seize fausses chacune avec son
mot, l'écran (cadre, gras, coups de pouce, aucune définition, cellule
pré-remplie, Tab et Entrée), les copies juste, fausse et vide, le soutien qui
ne révèle rien, et dix programmes à boucles plus les modèles comparés à un
vrai CPython. Pas de section propre au banc navigateur : la visite
universelle (section 9) l'ouvre dans les deux modes.
**Collision, encore — de noms seulement.** {python-chaines} (6.1.14) a été
fusionné pendant que celui-ci attendait sa fusion, avec le MÊME kind `pch`
(`startPCH`, `renderPCH`, `RAP_PCH`, `scr-pch`) et la MÊME version 275 ; c'est
GitHub qui a refusé la fusion (conflits), pas un banc. Les deux exercices ne
partagent rien d'autre : celui-ci a pris le préfixe `ptt` (« python, tirets »)
et la version 276, et `main` a été fusionné dans la branche. L'interpréteur,
lui, n'avait pas été touché par le 6.1.14.
**Puis une troisième fusion, et cette fois l'interpréteur.** {python-chaine-len}
a été fusionné à son tour, en 6.4.1, avec la version 276 — et il avait LUI AUSSI
créé le sous-thème « Bonus », et appris `len(…)` et `chaine[i]` à `pyRun`. Les
deux sous-thèmes n'en font qu'un (6.4.1 {python-chaine-len}, 6.4.2 celui-ci),
version 277. Dans l'interpréteur, celui d'ici couvrait le sien (`len` par
caractère, indices négatifs, `IndexError` et `TypeError` levés aux mêmes
endroits — ses contrôles ne lisent que le TYPE de l'erreur) : il est gardé, avec
UNE seule branche `len` — fusionnées telles quelles, celle de {python-chaine-len}
passait devant et refusait `len(range(…))` — et la coloration de `len` dans
`pyColorie` apportée par {python-chaine-len}.

---

**Remplacer la première lettre par "*" — l'exercice 27 du carnet.**
{python-remplacer-lettre} (Seconde, 6.4.3, demande de Turquet, octobre
2026 : « en seconde avec les images créer un exercice dans le sous-thème
print et variable qui respecte toutes les nouvelles consignes que j'ai
données pour le sous-thème input. Ne pas rajouter de phrase dans les
définitions ou rappels. Écrire les énoncés des questions après les
définitions ou rappels. On le mettra dans un sous-thème bonus ») :
« Faire un programme qui remplace la première lettre par "*" » — "gaston"
devient "*aston" —, ses trois remarques (on peut changer la chaîne ;
`chaine[0] = "*"` ne marche pas ; on reconstruit la chaîne lettre par
lettre), ses trois coups de pouce repliés, et la cellule ouverte sur
`chaine = "gaston"`. Il suit {python-chaine-tirets} dans le sous-thème 6.4
« Bonus ».
**Écrit d'abord sur l'ancien `main`, il y créait le sous-thème « Bonus »
et apprenait à `pyRun` for, len et chaine[k]** — en 6.4.1, version 275.
Pendant ce temps, {python-chaine-len} et {python-chaine-tirets} ont été
fusionnés avec un interpréteur plus complet (for, while, if, tranches). La
branche a repris les fichiers de `main` et y a REJOUÉ son seul exercice : le
sien n'est pas entré, un seul interpréteur reste. Ce que l'exercice lui
demande y est déjà : le banc compare toujours à CPython ses six modèles et
treize programmes de bord, erreurs comprises (seul le texte de l'erreur de
`chaine[0] = "*"` diffère, en français ; le juge lit celui de la page).
**LES CONSIGNES DU 6.3, REPRISES UNE À UNE** : l'énoncé dans un cadre
`.pyn-etape`, en tête et en gras, APRÈS l'encadré des remarques ; l'encadré
écrit à la question 1 seulement ; aucune consigne à côté d'« Exécuter » ;
aucun texte d'attente dans la console (`#prlConsole:empty::before`) ; les
coups de pouce vert clair (`pyPoucesHTML`), sans phrase après leur modèle.
**AUCUNE PHRASE AJOUTÉE AUX REMARQUES** : l'encadré et le rappel
(`RAP_PRL`) portent les trois remarques du carnet, mot pour mot — le banc
compare le texte de l'encadré caractère par caractère. Seules les coquilles
des coups de pouce sont corrigées (« instructuion », « jusqu'a la dernier
lettre »).
**LE JUGE CHANGE LA CHAÎNE** (« on peut changer la valeur de la chaîne comme
on veut ») : la ligne `chaine = "…"` est remplacée par « informatique » et
« lycee », et le résultat doit suivre. Il est accepté AFFICHÉ ou RANGÉ dans
une variable : le carnet ne demande pas d'afficher. `print("*aston")` passe
le premier mot et pas le second, et le message le nomme ; la dernière lettre
perdue (`len(chaine)-1`), la première gardée (`range(0, …)`), le "*" oublié,
la lettre remplacée au lieu d'ajoutée, chacune a son message. **La cellule
laissée telle qu'elle s'ouvre est une copie VIDE** : elle ne rougit jamais et
reçoit le modèle en vert.
**LA SÉANCE** : la fiche épinglée en tête (gaston, "*"), puis des mots et des
symboles tirés par `distinctes()` ; `dmNbQuestions()` l'allonge. La touche Tab
décale la ligne (quatre espaces) au lieu de quitter la cellule. Banc jsdom
`pythonRemplacerLettre`, déclaré dans `tests/profils.js`.
**Puis les définitions sont passées AVANT l'énoncé, dans tout le thème**
(octobre 2026 : « en seconde dans tous les exercices d'algorithme python,
écrire les définitions ou les rappels avant l'énoncé de l'exercice »). Onze
exercices avaient un encadré de cours, mais il vivait DANS la zone de
l'exercice (`…Host`), donc sous l'énoncé ; les seize autres n'avaient que le
bouton « 📘 Rappel de cours ». Chaque écran du thème porte désormais, juste
avant son `.mp-instr`, un emplacement `<kind>Avant` (classe `py-avant`),
rempli par le rendu et par lui seul via `pyAvant(k, html)` :
· les onze encadrés y montent tels quels (`ptyCoursHTML`, `pycCoursHTML`,
  `pypCoursHTML`, `pyxCoursHTML`, `popCoursHTML`, `pynCoursHTML`,
  `pyiCoursHTML`, `piaCoursHTML`, `pisCoursHTML`, `pmyCoursHTML`,
  `piiDefHTML`), avec leurs règles d'avant : les trois cadres des types, du
  print et de la variable à chaque question, ceux d'Input à la question 1
  seulement ; {python-completer} et {python-operations} gardent leur écran de
  cours, et leurs questions VIDENT l'emplacement ;
· les seize autres y reçoivent leur rappel de cours (`pyRappelAvantHTML`, le
  texte même du bouton, `RAPPELS_ID` d'abord), à la question 1 seulement — la
  règle du sous-thème Input (« supprime les encadrés répétés ») étendue : le
  bouton garde le rappel pour la suite.
Le prix, nommé : ces rappels s'affichent aussi en ÉVALUATION, où le bouton
« 📘 » n'est pas offert. C'est le parti des encadrés existants, qui s'y
affichaient déjà : une définition écrite avant l'énoncé fait partie de
l'énoncé, comme dans un manuel.
Contrôle : greffé sur la visite de tous les exercices du banc navigateur
(section 9), mesuré sur le PREMIER écran de chaque exercice du thème (lu dans
THEMES, rien à déclarer) dans les deux modes — l'emplacement existe, porte du
texte, précède l'énoncé dans le document ET s'affiche au-dessus de lui ; son
bord opposé exige que chaque exercice ait été mesuré. Les contrôles propres
qui cherchaient l'encadré dans `#…Host` le cherchent dans l'écran (`#scr-…`).
Éprouvé par sabotage, les deux bords à la fois : le rappel du 6.1.13 retiré
(« définitions absentes ou vides (0 px) ») et l'emplacement du 6.1.2 reposé
sous l'énoncé (« définitions écrites APRÈS l'énoncé »), chacun dans les deux
modes — 1 échec sur 612, page restaurée ensuite.
{python-chaines} (6.1.14), fusionné le même jour, posait déjà son cadre
au-dessus de l'énoncé, mais dans un conteneur à lui (`#pchCours`) : il passe
sur l'emplacement commun (`#pchAvant`, `pyAvant('pch', …)`), et le contrôle
universel le couvre comme les autres.
{python-chaine-len} (6.4.1, sous-thème « Bonus »), fusionné le même jour,
est la seule exception, DÉCLARÉE (`pythonAvant.sans` dans
`tests/profils.js`, raison comprise) : c'est un exercice de DÉCOUVERTE —
l'élève exécute, puis dit ce que représentent len(chaine) et chaine[i]. Leur
définition est la réponse attendue, et son rappel n'est que le programme de
la fiche, déjà affiché au a). Rien n'y est écrit avant l'énoncé ; le banc le
nomme à chaque exécution, et une exception qui ne désigne plus aucun
exercice du thème rougit.
Puis {python-chaine-tirets} (6.4.1, même jour, même sous-thème) : seconde
exception déclarée. Sa fiche n'a pas de définition, et son rappel ne reprend
que ses trois coups de pouce — déjà proposés sous l'énoncé ; les écrire en
clair au-dessus donnerait le programme à écrire.
Puis {python-remplacer-lettre} (6.4.3, même jour) : son encadré des
remarques du carnet (`prlRemarquesHTML`, question 1 seulement) vivait dans
`#prlHost`, sous l'énoncé général — il monte dans `#prlAvant` comme les onze
autres ; ses contrôles le cherchent dans `#scr-prl`.

---

---

---

**Le programme le plus court possible : un triangle d'étoiles — le sous-thème
6.4 « Bonus ».** {python-triangle-etoiles} (Seconde, 6.4.5, demande de Turquet,
octobre 2026 : « en seconde avec l'image créer un exercice dans le sous thème
print et variable qui respecte toutes les nouvelles consignes que j'ai données
pour le sous-thème input. ne pas rajouter de phrase dans les définitions ou
rappel. écrire les énoncés des questions après les définitions ou rappels. on
le mettra dans un sous thème bonus ») est l'exercice 23 du carnet : « Faire un
programme, le plus court possible, qui affiche un triangle d'étoiles de taille
10 ou plus grand que 10 », l'exemple de taille 4 (en violet gras, comme le
carnet), et UN coup de pouce replié : « Pour compter de 1 à 10 utiliser
l'instruction : `for k in range (1,11):` … ». Il suit {python-chaine-len}
dans le sous-thème 6.4 « Bonus » : ajouté en dernier, rien n'est renuméroté,
et son contrôle l'exige.

**Les consignes du sous-thème Input, tenues ici** : l'énoncé du haut dit
l'exercice en une phrase ; l'énoncé de la question s'écrit en GRAS dans un
cadre `.pyn-etape` qui enveloppe l'exemple, le coup de pouce, la cellule et la
console (le motif du 6.3.2) — il vient donc APRÈS tout ce qui serait une
définition ; le coup de pouce est vert pâle, replié, et n'a rien après sa
ligne modèle ; aucune consigne à côté du bouton « Exécuter » ; une console
vide reste un cadre vide (`#ptrConsole:empty::before{content:none}`). **Aucun
encadré de cours** : la fiche n'en a pas, et la demande interdit d'ajouter une
phrase. Le rappel du bouton d'aide (`RAP_PTR`), obligatoire, ne porte que le
coup de pouce, mot pour mot.

**L'INTERPRÉTEUR N'A PAS APPRIS LES BLOCS — LA BOUCLE SE DÉROULE.** `pyRun`
lit une ligne à la fois, et tout le thème 6 s'appuie sur lui : lui apprendre
l'indentation aurait touché tous les exercices du thème pour en servir un.
`ptrDerouler` réécrit à la place chaque `for v in range(…):` en lignes plates
(`v = 1`, le corps, `v = 2`, le corps…) que `pyRun` exécute telles quelles —
exact, puisqu'un programme sans `if` ni `while` n'a rien d'autre à décider.
Les bornes du range se calculent sur l'état du programme à cet endroit (le
début déjà déroulé, exécuté par `pyRun`) : `n = 12` puis `range(1, n+1)`
marche. Le corps peut suivre les deux-points sur la même ligne. Les erreurs
de décalage sont celles de Python, nommées en français : corps non décalé,
ligne décalée hors d'une boucle, décalage incohérent, deux-points oubliés. Les
numéros de ligne de `pyRun` comptent les lignes DÉROULÉES — ils ne désignent
rien dans la copie, et sont retirés des messages. Une borne : 500 tours.
**Tab et Entrée dans la cellule** : Tab décale de quatre espaces (sans cela il
quitte la case), Entrée après « : » décale la ligne suivante — comme le carnet
Jupyter.

**LE JUGE LIT LA CONSOLE, PUIS LE PROGRAMME.** Le triangle d'abord : la ligne
k porte k fois le caractère, les lignes vides des bords et les espaces de fin
de ligne ne comptent pas (`range(11)` commence par une ligne vide, et c'est
juste). Nommés : trop petit (ou pas à la taille imposée), à l'envers, décalé
(espaces devant), espaces entre les étoiles, autre caractère, lignes toutes
pareilles, rien d'affiché, `"*" + k`. Puis « le plus court possible » : une
boucle `for` et au plus quatre lignes utiles — la version à une variable
(`e = e + "*"`, puis `print(e)`) en fait quatre, et c'est la solution d'un
élève qui ne connaît que print et les variables. **Le triangle juste écrit à
la main est REFUSÉ**, dix print ou un seul print à `\n` : « ton triangle est
juste, mais ton programme n'est pas le plus court possible ».

**La séance** : la fiche épinglée en tête (étoiles, taille 10 ou plus), puis
un triangle tiré par `distinctes()` — un autre caractère (`#`, `+`, `o`, `@`,
`$`) et une taille IMPOSÉE, le coup de pouce suivant la taille (« de 1 à 12 »,
`range (1,13)`) ; deux questions, que le réglage « Questions » d'un devoir
allonge. Une case (`pts-case`), pas de correction au fil de la frappe
(`soutienEnDirect.sans`), pas de bouton des tables (`TABLES_SANS` — oublié au premier
jet, et vu en OUVRANT la page : la liste de `tests/profils.js` n'est que la
seconde source, la page a la sienne). Banc jsdom
(`pythonTriangle`) : la place, la fiche et le tirage (300 séances), le juge
sur six copies justes et quinze fausses chacune avec son mot, l'écran et les
consignes du sous-thème Input, Tab et Entrée, la copie juste tapée, fausse et
vide, le soutien qui ne révèle rien, et quatorze programmes déroulés comparés
à un vrai CPython — boucles imbriquées, pas négatif et erreurs d'indentation
comprises. Pas de section propre au banc navigateur : la visite universelle
(section 9) l'ouvre dans les deux modes.

**Puis {python-chaines} (6.1.14, la répétition `"*" * 10`) est arrivé sur `main`
pendant que celui-ci passait ses bancs** : les deux s'étaient ajoutés aux
mêmes listes (écrans, rappels, `TABLES_SANS`, `tests/profils.js`) — union
ligne à ligne, aucun code commun. `main` avait pris la version 275 :
celui-ci passe en 276. Le 6.1.14 enseigne justement ce que le modèle du
triangle utilise (`"*"*k`) : le bonus vient après la leçon.

**Puis {python-chaine-len} a pris le sous-thème « Bonus » le premier.** Une
autre session avait créé le MÊME sous-thème 6.4 « Bonus », pour
`len(chaine)` et `chaine[i]`, et l'a fusionné pendant que celui-ci attendait
ses contrôles. Ce qui est en ligne garde sa place : {python-chaine-len} reste
6.4.1, le triangle devient 6.4.2 (`THEMES` ne porte qu'UN sous-thème 6.4, aux
deux identifiants), son contrôle exige désormais de suivre {python-chaine-len},
et la version passe en 277 (`main` avait pris la 276).

**Et une troisième fois : {python-chaine-tirets}.** Pendant que la fusion
précédente passait ses bancs, l'exercice « ajouter un caractère entre chaque
caractère d'une chaîne » a été fusionné en 6.4.2, avec la version 277. Le
triangle, ajouté en dernier, passe en 6.4.3 (son contrôle exige de suivre
{python-chaine-tirets}), version 278. Les préfixes ne se heurtent pas
(`ptt` là-bas, `ptr` ici) : les listes partagées s'unissent ligne à ligne.

**Et une quatrième : {python-remplacer-lettre}.** Le même scénario — fusionné
en 6.4.3 avec la version 278 pendant que les contrôles de celui-ci tournaient.
Le triangle passe en 6.4.4, version 279. Ce bonus-là a appris `for … in
range(…)` à l'interpréteur commun ; `ptrDerouler` reste tel quel : il déroule
les boucles AVANT `pyRun`, et ne dépend donc pas de ce que celui-ci sait
faire. Cette fois le conflit était entremêlé dans le code (les deux blocs
insérés derrière le même `ctxPmy`) : la page a été reprise de `main`, et les
insertions de celui-ci y ont été REJOUÉES une à une, puis comptées (173
mentions de `ptr`/`PTR` avant et après).

**Puis la règle « les définitions avant l'énoncé » est arrivée pour tout le
thème** (version 279), et le triangle passe en 280. La fiche n'a pas de
définition, et son seul rappel est le coup de pouce. Un premier jet l'a écrit
dans `ptrAvant`, au-dessus de l'énoncé, comme les exercices sans encadré ;
Turquet a tranché : « garde le coup de pouce seulement replié ». L'emplacement
existe et reste VIDE, et l'exception est NOMMÉE dans `tests/profils.js`
(`pythonAvant.sans`), comme celle de {python-chaine-tirets}, pour la même
raison.

**Et une sixième : {python-inverser-lettres}**, fusionné en 6.4.4 pendant les
bancs de celle-ci. Le triangle passe en 6.4.5, version 280. Même méthode :
page, profils et banc repris de `main`, insertions rejouées, mentions de
`ptr` comptées avant et après (aucun écart).

Puis une septième fusion de `main` (le bouton « Retour », version 281, sans
rapport avec le thème Python) : le triangle passe en version 282.

Puis une huitième (Turquet78/exercices-interactifs#477, version 282), qui
portait AUSSI l'exception de {python-inverser-lettres} : la sienne est
gardée, celle que cette branche avait portée est retirée (une clé écrite deux
fois dans `tests/profils.js` gagne en silence). Le triangle passe en 283.

Puis une neuvième (Turquet78/exercices-interactifs#485, le rectangle en 6.3.8,
version 283) : le triangle passe en 284, toujours par la même reprise
(fichiers de `main`, insertions rejouées et comptées).

Puis une dixième (Turquet78/exercices-interactifs#484, le prix en 6.3.9, version
284) : le triangle passe en 285. Pour fermer la fenêtre entre « contrôles
verts » et « fusion », la fusion automatique de GitHub est demandée dès la
poussée.

---

**Coder un programme de calcul — l'exercice 19 du carnet, et il ferme le
sous-thème 6.2.** {python-programme-calcul} (Seconde, 6.2.9, APP_VERSION 295 — 294 pris sur `main` pendant les bancs —,
demande de Turquet, octobre 2026 : « fais un exercice dans les algo de seconde
dans le sous thème variable et calcul comme le pdf ») : « On considère le
programme de calcul suivant » — A prend la valeur 5, multiplier A par 3,
soustraire 4 au résultat, élever le résultat au carré, afficher le résultat —,
puis « **Écrivez un programme Python** permettant de coder ce programme de
calcul. Vérifiez ensuite **en l'exécutant** », et le coup de pouce de la fiche
replié : les deux premières étapes traduites (`A = 5`, `A = A * 3`), les
suivantes en pointillés (`A = ...`, `print ( ... )`), à chasse fixe comme le
carnet. Ajouté en dernier dans le sous-thème, il ne renumérote rien ; son
contrôle exige de suivre {python-phrases-memoire}.

**Puis le dessin de la fiche est venu en tête du 6.2.8.** {python-phrases-memoire}
(Seconde, APP_VERSION 308, demande de Turquet, octobre 2026 : « placer cette
image en seconde dans l'exercice 6.2.8 au début ») : le serpent qui note sur
sa feuille, « Très bien, je le note. », découpé en WebP (11 Ko, `PPH_IMG`),
comme les dessins des 6.3.9, 6.5.1, 6.5.2 et 6.5.3. « Au début » est pris au
mot : un conteneur `#pphFig` ouvre la carte, AVANT le rappel de cours et la
consigne, et le dessin s'y pose UNE fois (`pphEtiquetteHTML`, si le conteneur
est vide) — `renderPPH` se rejoue à chaque ligne exécutée, et un dessin
reconstruit à chaque étape aurait clignoté. Décoratif : il ne porte ni
énoncé ni réponse, son `alt` le décrit, et il n'entre dans aucun juge.

**CE QU'IL AJOUTE AU SOUS-THÈME est le geste inverse des pas à pas** : du 6.2.1
au 6.2.8 l'élève LIT un programme et suit la mémoire ; ici il ÉCRIT le
programme à partir d'une suite d'étapes en français — chaque étape devient une
ligne qui change la même variable.

**Les consignes du thème, tenues comme au 6.4.5** : le programme de calcul en
liste dans l'énoncé du haut ; la question en gras dans un cadre `.pyn-etape`
qui enveloppe le coup de pouce, la cellule, « Exécuter » et la console ; aucune
consigne à côté du bouton ; la console vide reste un cadre vide
(`#pgcConsole` rejoint `content:none`). La fiche n'a pas de définition :
`pgcAvant` reste vide — exception déclarée de `pythonAvant.sans`, raison
comprise —, et le rappel (`RAP_PGC`) n'est que le coup de pouce, mot pour mot
(« Elever » corrigé en « Élever », seule retouche).

**LE JUGE EXÉCUTE, PUIS REJOUE AVEC UNE AUTRE VALEUR DE DÉPART** (`pgcDiag`).
La copie passe par `pyRun` ; la DERNIÈRE ligne affichée doit porter le
résultat — `print(A)`, une phrase qui le contient, ou un print après chaque
étape passent. Puis la seconde méthode : le nombre de la première ligne utile
(`A = 5`) est remplacé par `a + 3`, et la copie doit afficher le résultat du
programme de calcul pour cette valeur-là — `print(121)` écrit à la main, ou
`B = (5 * 3 - 4) ** 2`, affichent le bon nombre et sont refusés en le disant.
`A * A`, une seule ligne `A = (A * 3 - 4) ** 2`, un nom en minuscule tenu
partout passent. Nommés : le carré écrit `* 2` (lu en rejouant le programme
avec ce défaut), `^` et `²`, le `×`, une ligne qui calcule sans ranger
(`A * 3` : A garde sa valeur), une étape oubliée (la valeur affichée est
reconnue parmi les valeurs intermédiaires, et l'étape suivante est nommée), la
valeur de départ affichée telle quelle, `a` et `A` confondus, print sans
parenthèses, rien d'affiché, et l'ordre des étapes. Aucun résultat tiré ne
vaut une valeur intermédiaire, et la seconde valeur de départ change toujours
le résultat — le banc l'exige de chaque programme.

**La séance** : la fiche épinglée en tête (121), puis deux programmes tirés par
`distinctes()` parmi six (variables A, B, N, C ; ajouter, soustraire,
multiplier, élever au carré — aucune division, donc aucun flottant à écrire),
que le réglage « Questions » allonge. Une case (`pts-case`), pas de correction
au fil de la frappe (`soutienEnDirect.sans`), pas de bouton des tables
(`TABLES_SANS`, et sa seconde source dans `tests/profils.js`). Banc jsdom
(`pythonProgrammeCalcul`) : la place, la fiche et le tirage (300 séances), le
juge sur huit copies justes et quinze fausses chacune avec son mot, l'écran,
la copie juste tapée et exécutée, fausse et vide, le soutien qui ne révèle ni
le modèle ni le résultat, et les modèles comparés à un vrai CPython. Pas de
section propre au banc navigateur : la visite universelle (section 9) l'ouvre
dans les deux modes.

**Puis le dessin de la fiche est venu en tête** (APP_VERSION 305, demande de
Turquet, octobre 2026 : « placer cette image en seconde dans l'exercice 6.2.9
au début ») : un serpent qui pense aux quatre opérations, dans une bulle. Il
se place AVANT le programme de calcul, en tête de `#pgcInstr` — pas dans
`pgcAvant`, qui reste vide par exception déclarée (`pythonAvant.sans`), et pas
dans le cadre de la question, qui porte la consigne. Détouré (le fond blanc
rendu transparent par remplissage depuis les bords, pour que le blanc de la
bulle reste blanc), rogné, en WebP de 10 Ko (`PGC_IMG`, une URL `data:`),
comme les trois autres dessins du thème ; 170 px de large, jamais plus de la
moitié de l'écran. Le contrôle de l'écran (`pythonProgrammeCalcul`, section 4)
exige le dessin dans `#pgcInstr` et AVANT la liste des étapes — éprouvé en
l'ôtant du rendu (« pas de dessin ») et en le plaçant après la liste (« pas
AVANT »).

**Le sous-thème « Bonus : input », et une durée en heures et minutes — l'exercice 11 du carnet.**
{python-input-duree} (Seconde, 6.5.1, APP_VERSION 297 — 294 à 296 pris sur `main` pendant les bancs —, demande de Turquet,
octobre 2026 : « en seconde dans le thème algo dans la partie bonus créer un
sous-thème input et faire un exercice comme l'image ») : les deux serpents
(« C'est trop dur pour toi !! »), puis « Faire un programme qui demande une
durée en minutes et qui affiche le résultat en heures et minutes — par
exemple : si on rentre 135 min il doit afficher 2 heures et 15 minutes », et
UN coup de pouce : « Essayer les calculs : 135/60 ou 135 // 60 ou 135 % 60 ».

**Un sous-thème, pas un sous-sous-thème.** `THEMES` n'a que deux étages
(thème, partie) : « un sous-thème input dans la partie bonus » est devenu la
partie 6.5 « Bonus : input », ajoutée EN DERNIER — rien n'est renuméroté.
Trois contrôles du banc exigeaient que 6.4 « Bonus » soit le DERNIER
sous-thème ({python-chaine-len}, {python-chaine-tirets}, {python-remplacer-lettre}) :
ils exigent désormais qu'il soit le QUATRIÈME, ce qui tenait la même chose
(rien ne l'a renuméroté).

**Les consignes du sous-thème Input, tenues d'emblée** : le dessin de la
fiche en tête (découpé dans la capture, détouré, WebP de 14 Ko, `PDU_IMG`) ;
l'énoncé en gras dans un cadre `.pyn-etape` qui enveloppe le coup de pouce,
la cellule, « Exécuter » et la console ; aucune consigne au bouton ; la
console vide reste un cadre vide (`#pduConsole` rejoint `content:none`) ; le
coup de pouce vert clair ne porte que le texte de la fiche (« minute » mis
au pluriel, seule correction). La fiche n'a pas de définition : exception
déclarée de `pythonAvant.sans`, et le rappel (`RAP_PDU`) n'est que le coup de
pouce.

**Le juge lit ce que le programme AFFICHE** (`pduDiag`) : la copie s'exécute
sous 215 et 508 minutes, que l'élève ne connaît pas. Il faut un input avec
sa question, puis des mots, les heures, et PLUS LOIN les minutes (une ligne
ou deux). 215 / 60 = 3,58… : `round` dirait 4, ce qui le trahit ;
`int(d / 60)` et `d - h * 60` sont justes. Nommés : int oublié, la division
`/` (le décimal), float (« 3.0 heures »), les minutes ou les heures
manquantes, le désordre, round, aucune ou deux questions, l'input muet,
l'exemple écrit à la main, le nom entre guillemets, sans phrase, rien
d'affiché, un mauvais calcul. **La séance** : la fiche épinglée (135 min),
puis d'autres durées d'exemple tirées par `distinctes()` — jamais un nombre
rond d'heures, toujours plus d'une heure — qui suivent dans l'énoncé et le
coup de pouce ; `dmNbQuestions()` l'allonge. Pas de correction au fil de la
frappe, pas de bouton des tables. Banc jsdom (`pythonInputDuree`) : la
place, le tirage (300 séances), le juge sur six copies justes et dix-sept
fausses chacune avec son mot, l'écran, le dialogue de la console, les copies
juste, fausse et vide, le soutien, et le modèle comparé à un vrai CPython.
Pas de section propre au banc navigateur : la visite universelle (section 9)
l'ouvre dans les deux modes.

**Le banc a attrapé trois défauts du juge à sa première exécution.** Le
contrôle des guillemets typographiques, repris du 6.3.9, refusait « c’est »
écrit DANS une chaîne — juste en Python : il ne regarde plus que le code hors
des chaînes. Le nom de variable entre guillemets (`print("h", …)`) recevait
« affiche toujours la même chose » : il est lu AVANT. Et un contrôle « le
résultat de l'exemple » s'est déclenché par coïncidence sur `d // 100`
(215 // 100 = 2, 215 % 100 = 15, les nombres de la fiche) : redondant avec
« la même sortie pour deux durées », il est retiré.

**Puis le serpent fatigué a ouvert le dessin** (APP_VERSION 306 — 305 pris sur `main` pendant les bancs —, demande de
Turquet, octobre 2026 : « placer cette image en seconde dans l'exercice 6.5.1
au début »). L'image est un serpent en sueur, la langue pendante, qui dit
« Je fatigue un peu là ! » : détourée, rognée à ses bords, WebP de 10 Ko
(`PDU_IMG_FATIGUE`). « Au début » : elle se pose EN TÊTE du dessin de la
fiche, à gauche des deux serpents, dans la même figure `.pdu-fig`, devenue une
rangée centrée qui se replie sur un écran étroit — rien d'autre ne bouge,
l'énoncé reste sous le dessin. Le contrôle jsdom de l'écran exige désormais
DEUX images dans `#pduInstr`, la première de classe `.pdu-img-fatigue`, en
`data:` et dont l'alt dit « fatigue » — avant les deux serpents.

## {python-input-evolution} — prix de départ, prix d'arrivée ou pourcentage d'évolution (6.5.2, Bonus : input)

Demande de Turquet (octobre 2026) : « en seconde dans le thème algo dans la
partie bonus créer un sous thème input et faire un exercice comme l'image ».
L'image est l'« Exercice 13 » du carnet : deux serpents et une trottinette
(« Je la fais à 350 € au lieu de 400 € » — « C'est un rabais de combien de
% ? »), puis « Faire un programme qui » affiche « mettre 0 si on n'a pas
l'information ! », demande un prix de départ, un prix d'arrivée et un
pourcentage d'évolution, et calcule la donnée manquante ; l'exemple 40 / 30 /
0 → −25 %, et un coup de pouce : le bloc `if evolution==0:` écrit, les deux
autres en pointillés. Version 298 (294 à l'écriture ; `main` a avancé trois
fois pendant les bancs).

**Deux sessions ont reçu la même demande le même jour.** La première a
publié le sous-thème 6.5 « Bonus : input » avec {python-input-duree} (6.5.1) ;
celle-ci avait d'abord fait de « Input » un intertitre DANS la partie 6.4
(des `groupes`, l'exercice en 6.4.6). À la fusion de `main`, la structure
déjà en ligne a été gardée — deux endroits « Bonus input » auraient dit deux
choses — et l'exercice la rejoint en 6.5.2, derrière la durée : les
intertitres sont retirés, rien n'est renuméroté.

**La séance monte le programme en TROIS ÉTAPES**, dans l'ordre du coup de
pouce : la question 1 demande le message, les trois `input` et le cas où
l'évolution manque ; la 2 ajoute le cas où l'arrivée manque ; la 3 celui où
le départ manque. Chaque cellule s'ouvre sur le programme de la question
d'avant — celui de l'élève s'il était juste, la correction sinon (`q.fin`,
posé à la vérification) : on ne retape pas dix lignes pour en ajouter trois.
L'exemple affiché suit l'étape, tiré par `distinctes()` (la fiche épinglée en
tête) ; au-delà de trois questions (réglage d'un devoir), le programme
entier, sur d'autres exemples.

**Le juge exécute, avec des prix que l'élève ne connaît pas** (`PVO_JUGE`,
deux jeux par donnée manquante, 0 à la place de celle qui manque). La fiche
ne nomme ni variable ni phrase : il lit ce que le programme AFFICHE — une
ligne qui porte des mots et le bon nombre, à 1e-6 près en relatif — et exige
le message AVANT la première question (lu dans la sortie, avant l'écho de la
première réponse). `int(input(…))` passe : les prix du juge sont entiers,
comme ceux de la fiche. Nommés : `input` sans `float` (le texte « 0 » n'est
pas le nombre 0 : le `if` ne voit jamais la donnée manquante), la division
par 0 d'un calcul resté hors de son `if`, une variable jamais demandée (une
question manque), quatre questions, une question muette, les questions dans
le désordre, le message oublié, le coefficient au lieu du pourcentage, le
« × 100 » oublié, le rapport à l'envers, l'écart en euros, le signe inversé,
le pourcentage non divisé par 100, le pourcentage ajouté au prix, la hausse
seule, le départ retrouvé en enlevant le pourcentage ou en multipliant, le
résultat écrit à la main, le résultat sans phrase, rien d'affiché.

**La fiche n'a pas de définition** : l'écran n'a donc pas d'encadré au-dessus
de l'énoncé (exception déclarée, `tests/profils.js`, `pythonAvant.sans`), et
le rappel (`RAP_PVO`) ne redit que le coup de pouce. Pas de correction au fil
de la frappe (`soutienEnDirect.sans`). L'image est la capture de la fiche,
découpée, son fond crème rendu transparent, en WebP dans la page.

Le banc (`pythonInputEvolution`, `tests/verifier.js`) tient la place au menu, les trois étapes et la fiche épinglée, le juge sur
cinq copies justes et vingt fausses (chacune avec le mot qui la nomme), les
étapes jouées à l'écran — la console qui affiche le message puis pose les
trois questions, l'étape 2 qui reprend le programme, l'étape 3 qui repart de
la correction —, la copie vide, le soutien sans révélation, puis compare à un
vrai CPython ce que les modèles affichent.

---

**Une durée en heures, minutes et secondes — l'exercice 12 du carnet.**
{python-input-duree-secondes} (Seconde, 6.5.3, APP_VERSION 300, demande de
Turquet, octobre 2026 : « en seconde dans le thème algo dans la partie bonus
créer un sous-thème input et faire un exercice comme l'image ») est la fiche
« Exercice 12 » : le serpent devant son ordinateur, puis « Faire un programme
qui demande une durée en secondes et qui affiche le résultat en heures,
minutes et secondes » — 3730 secondes donnent « 1 heures, 2 minutes et 10
secondes » (les espaces avant les virgules de la fiche sont retirés, rien
d'autre ne change).

**La même demande, deux sessions, deux fiches — et un seul sous-thème.**
Pendant que celui-ci était écrit, la même phrase, avec l'image de l'exercice
11, a créé le sous-thème 6.5 « Bonus : input » ({python-input-duree}, des
minutes en heures et minutes), puis {python-input-evolution} l'a rejoint.
Écrit d'abord sous le MÊME identifiant `python-input-duree`, et rangé dans un
« groupe Input » DANS le 6.4 (des blocs titrés sur la page du sous-thème), il
aurait fait deux sous-thèmes Input et deux exercices pour un nom. Il a donc
été reconstruit sur `main` : identifiant propre, rangé en dernier dans le 6.5
(6.5.3, rien n'est renuméroté), les blocs abandonnés — ils ne servaient qu'à
ce que le 6.5 fait déjà. Son contrôle exige de fermer le 6.5 derrière
{python-input-evolution}. L'ordre du carnet (11 puis 12) n'est pas suivi : le
6.5.2 était déjà en ligne, le renuméroter aurait déplacé un exercice que des
élèves ont pu travailler.

**Ce que la fiche suppose : `//` et `%`.** Le 6.5.1 les fait ESSAYER dans son
coup de pouce ; aucun exercice ne les définit. L'encadré de cours (avant
l'énoncé, au premier écran seulement, `pyAvant`) les définit sur 17 et 5 —
jamais sur une durée, qui donnerait le programme — et le rappel (`RAP_PHM`)
dit la même chose. La fiche n'a pas de coup de pouce : l'écran n'en invente
pas. Le dessin est découpé dans la capture, détouré, en WebP (10 Ko,
`PHM_IMG`).

**La fiche ne nomme aucune variable : le juge lit ce que les print
AFFICHENT** (`phmDiag`), pas l'écho de la question d'input — sans quoi
« durée en secondes » fournirait le mot « secondes ». La copie s'exécute sous
deux durées que l'élève ne connaît pas (`PHM_EX` : 45296 et 8125, heures,
minutes et secondes toutes différentes et non nulles) ; il faut, à la suite,
les trois nombres ENTIERS et les mots « heures », « minutes », « secondes ».
Acceptés : trois print, la durée rappelée devant, `(d // 60) % 60`, une
soustraction au lieu de `%`. Nommés : int oublié, float (« 12.0 »), la barre
`/`, les minutes au-delà de 59 (`n // 60`), les secondes au-delà de 59
(`n % 3600`), l'ordre, les mots absents, l'exemple écrit à la main, deux
questions, aucune, l'input muet, rien d'affiché, un autre calcul.

**La séance** : la fiche épinglée (3730 s), puis d'autres durées d'exemple
tirées par `distinctes()` ; `dmNbQuestions()` l'allonge. Pas de correction au
fil de la frappe (`soutienEnDirect.sans`), pas de bouton des tables
(`TABLES_SANS` ET `tablesAide.sans` : oublier la seconde a fait rougir le banc
navigateur, « sans bouton alors qu'il devrait l'avoir »). Banc jsdom
(`pythonInputDureeSecondes`) : la place, le tirage (300 séances), le juge sur
quatre copies justes et quinze fausses chacune avec son mot, l'écran (encadré
avant l'énoncé, dessin, énoncé en gras dans son cadre, aucun coup de pouce),
le dialogue joué au clavier, les copies juste, fausse et vide, le soutien qui
ne révèle rien, et le modèle comparé à un vrai CPython. Pas de section propre
au banc navigateur : la visite universelle (section 9) l'ouvre dans les deux
modes.

**La moyenne de N notes : le sous-thème « Bonus : input » —
l'exercice 14 du carnet.** {python-moyenne-notes} (Seconde, 6.5.4, demande de
Turquet, octobre 2026 : « en seconde dans le thème algo dans la partie bonus
créer un sous thème input et faire un exercice comme l'image ») : « Faire un
programme qui fonctionne comme l'exemple ci-dessous : Tu as combien de
notes ? 3 / Ta note 1 ? 12 / Ta note 2 ? 8 / Ta note 3 ? 16 / Ta moyenne est de
12. », avec ses deux coups de pouce repliés.

**LA MÊME DEMANDE, TROIS SESSIONS, TROIS STRUCTURES — ET CELLE QUI ÉTAIT EN
LIGNE A DÉCIDÉ.** Écrit d'abord comme un GROUPE titré « Input » dans la page
du 6.4 (`groupes`, lu par le seul `openSousTheme()`), pendant que deux autres
sessions répondaient à la même phrase : l'une par d'autres groupes dans le 6.4
(`blocs`), l'autre par un sous-thème à part, 6.5 « Bonus : input ». Turquet a
d'abord choisi le groupe ; mais le 6.5 était déjà fusionné, avec trois
exercices publiés (la durée, l'évolution, la durée en secondes). Le garder
aurait renuméroté trois exercices en ligne : sur la question reposée, la
moyenne a rejoint le 6.5, en dernier (6.5.4). Le mécanisme de groupes est
RETIRÉ, pas laissé dormant — une structure morte qu'on croit vivante est pire
qu'aucune. Le contrôle de {python-input-duree-secondes}, qui exigeait de
fermer le 6.5, est retourné en « il suit {python-input-evolution} ».

**LES COUPS DE POUCE DE LA FICHE SONT FAUX SUR DEUX POINTS, ET ILS SONT
CORRIGÉS EN LE NOMMANT.** La fiche écrit `input ( "ta note",k,"?")` — la forme
de print ; input n'accepte qu'UN texte, et CPython lève TypeError (le banc le
vérifie des deux côtés). Recopié au mot près, le coup de pouce ferait échouer
l'élève qui le suit : il porte `input("Ta note " + str(k) + " ? ")`. Le second
écrivait `range (N)`, qui ferait dire « Ta note 0 ? » : il compte de 1 à N
comme le premier. Le juge reconnaît l'écriture de la fiche et dit pourquoi
elle échoue (« les virgules, c'est pour print »).

**LE JUGE EXÉCUTE AVEC DES NOTES QUE L'ÉLÈVE NE CONNAÎT PAS** : les réponses
de la question, puis deux séries (`PMN_JUGE` — quatre notes entières, puis
deux notes dont 13.5). `range(1, 4)` écrit à la main se trahit (« demande
toujours 3 notes »), « / 3 » aussi, `int(input(…))` pour une note bute sur
13.5, la moyenne écrite à la main ne suit pas. Aucune moyenne d'exemple n'est
celle d'une série du juge (le contrôle l'exige). La phrase est jugée avec
`pyTexteProche` ; une autre phrase qui dit « moyenne » est acceptée et
nommée, des questions qui ne numérotent pas les notes aussi. La console est
le dialogue du 6.3.2 (une case, Entrée rejoue), la cellule fait le retrait
comme au 6.4.4, aucun encadré de cours (exception déclarée dans
`pythonAvant.sans`), pas de bouton des tables, pas de correction au fil de la
frappe. Banc jsdom (`pythonMoyenneNotes`) : la place au menu, la
fiche et le tirage (300 séances), le juge sur cinq copies justes et dix-neuf
fausses chacune avec son mot, l'écran, le dialogue tapé réponse par réponse,
juste/faux/vide, le soutien, et les exécutions comparées à CPython questions
comprises. Pas de section propre au banc navigateur : la visite universelle
(section 9) l'ouvre dans les deux modes.

Puis une fusion de `main` (Turquet78/exercices-interactifs#496, le 4.6.5, version 294) pendant les bancs : deux listes partagées (`TABLES_SANS`, la table des kinds de `tests/profils.js`) unies ligne à ligne, et la version passe en 295.
Puis la fusion qui a apporté le 6.5 (version 300 sur `main`) : la version passe en 301, puis en 302 (le 6.1.3, #505, avait pris la 301).

**Puis le 6.2.2 ({python-valeur-case}) a reçu un DESSIN EN TÊTE** (demande
de Turquet, octobre 2026 : « placer cette image en seconde dans l'exercice
6.2.2 au début ») : le serpent qui lit un livre et dit « Trop facile ! »,
détouré, en WebP de 13 Ko (`PVM_IMG`, une URL `data:`, le motif de
`PKG_IMG`, `PDU_IMG` et `PVO_IMG` — la page reste un fichier unique). Il
vit dans `#pvmFig`, premier enfant de la carte, AVANT l'encadré de cours et
l'énoncé ; `renderPVM` le pose à chaque dessin (`pvmDessinHTML`), si bien
que la reprise d'une pause le retrouve sans rien déclarer. Rien d'autre ne
bouge : ni le tirage, ni le juge, ni les cases. Le banc navigateur (section
« 6 tricies quindecies », 1 bis) exige, comme pour le 6.2.3, que le dessin
soit le premier enfant de la carte, embarqué en `data:`, réellement CHARGÉ
(`naturalWidth` > 0) et visible à au moins 120 px de large. Écrit en
version 305, puis la fusion de `main` — trois dessins posés le même jour
sur les 6.2.3, 6.3.3 et 6.3.6 (#510, #512, #513), la 305 prise — l'a fait
passer en 306 ; puis une seconde fusion (6.2.5, 6.5.1, 6.3.1 — #514, #521,
#516 — la 306 prise) en 307, et une troisième (6.3.2, #522 — la 307 prise)
en 308, puis une quatrième (6.2.8, #511 — la 308 prise) en 309, et une cinquième
(#520 et #526 — la 309 prise) en 310, puis une sixième (#528, #529 — la 310
prise). Six fois de suite, le numéro pris pendant les vingt minutes de
l'action : la branche passe alors à 315, pas 311 — le garde de
`tests/version.js` exige STRICTEMENT PLUS GRAND, et non +1, exactement pour
ce cas ; les quatre numéros sautés ne manquent à personne, et chaque fusion
voisine coûtait une heure de file d'attente. La septième fusion (#518, qui
portait la 311) l'a aussitôt justifié : seul le numéro entrait en conflit,
la 315 reste. La huitième (#527, qui portait la 313) a mangé la marge : la
branche passe à 320. Et la neuvième (#525) a montré la limite du procédé :
une branche voisine avait fait LE MÊME saut, 315 puis 320, et a fusionné la
première — `git` n'a vu aucun conflit, deux pages différentes portaient
320, c'est le garde de `tests/version.js` qui l'a dit. La branche passe à
327, un numéro qu'aucune règle simple ne fait choisir à deux sessions à la
fois — puis à 333 à la dixième fusion (#523 avait porté `main` à 325, et
la ligne de version était le seul conflit), et la 333 reste à la onzième
(#532, `main` en 326). La leçon du jour n'est pas le numéro : c'est que la
LIGNE de version entre en conflit à CHAQUE fusion voisine, quel que soit le
numéro choisi, et qu'une branche ne sort de la file qu'en fusionnant la
première après ses propres contrôles verts. Douzième fusion (#530, `main`
en 330) : la page passe à 341 ; treizième (#515, `main` en 360) : à 371 ;
quatorzième (#531, `main` en 370) : à 383.

**Puis le serpent au champagne est venu ouvrir le 6.2.3.**
{python-pas-a-pas-calcul} (Seconde, 6.2.3, APP_VERSION 305 puis 306 — voir
ci-dessous —, demande de
Turquet, octobre 2026 : « placer cette image en seconde dans l'exercice 6.2.3
au début ») : le dessin fourni — un serpent à lunettes de soleil qui fait
sauter le bouchon d'une bouteille de champagne — ouvre l'écran, PREMIER
élément de la carte, au-dessus de l'encadré de définition et de la consigne.
Le geste est celui de `PDU_IMG` : le fond blanc du PNG est détouré (remplissage
depuis les bords, alpha dégradé sur le liseré), le WebP de 11 Ko est embarqué
en `data:` dans la constante `PPC_IMG`, et `ppcDessinHTML()` le pose dans
`#ppcFig` à chaque `renderPPC()`. Il est purement décoratif : rien du tirage,
du juge ni du bilan ne bouge, et l'image porte `width`/`height` pour que la
page ne saute pas au chargement. Le banc navigateur (section « 6 tricies
sedecies », 1 bis) exige que le dessin soit le premier enfant de la carte,
embarqué en `data:`, réellement CHARGÉ (`naturalWidth` > 0 — un `data:`
tronqué passerait un contrôle qui ne lirait que l'attribut) et visible à au
moins 120 px de large.

**Et deux PR ont porté le même numéro 305 pendant douze minutes.** Le 6.3.3
(Turquet78/exercices-interactifs#510) a été fusionné à 11:54 UTC, ENTRE les
contrôles de cette PR (verts à 11:45, `test:version` compris, contre un
`main` encore en 304) et sa fusion (12:05). Les deux branches écrivaient
`APP_VERSION=305` sur la même ligne, au même chiffre : Git fusionne sans
conflit, et `main` a porté deux états du site sous le numéro 305. Le banc des
versions ne voit que l'instant où il tourne ; c'est la vérification de la
publication (« la page en ligne est-elle celle de la branche ? »), faite après
la fusion, qui a montré l'écart — un fichier plus gros de 10 Ko sous le même
numéro — et un troisième à 12:08, le 6.3.6
(Turquet78/exercices-interactifs#513), encore en 305. La PR de suite qui
passait la Seconde en 306 a trouvé `main` DÉJÀ en 306 à l'heure de ses
contrôles : deux autres sessions (#514, #521) avaient corrigé la même
collision chacune de leur côté, avec le même chiffre. Elle est passée en 307 —
et `main` a pris 307 à son tour (#522) avant qu'elle ne fusionne : la PR de
suite n'a plus porté que cette chronique, la page étant celle de `main`.
La règle à retenir : avant de fusionner, relire `APP_VERSION` sur `main` à
CET instant, pas à celui des contrôles — et quand plusieurs sessions
travaillent le même fichier le même jour, le numéro se pose à la fusion,
jamais à l'ouverture.

**Puis un dessin en tête du 6.2.4** ({python-pas-a-pas-chaine}, demande de
Turquet, octobre 2026, version 311 — 305 à 310 prises sur `main` pendant les
bancs, par sept dessins voisins et deux suites, dont celui du 6.2.5). Le serpent à lunettes
devant son ordinateur, découpé dans la capture et détouré de son fond blanc
par les quatre coins (le blanc INTÉRIEUR du dessin reste), en WebP de 10 Ko
(`PPD_IMG`). Il se pose AVANT le rappel de cours (`#ppdFig`, premier enfant
de la carte), comme « au début » le dit, UNE fois, par `renderPPD`. La
demande a nommé le 6.2.4, puis le 6.2.5, puis le 6.2.4 — et les deux écrans
l'avaient reçu, sous une constante partagée. Mais `main` portait déjà, par
une autre session (#514), le dessin PROPRE du 6.2.5 (le serpent au bonnet) :
le second message était une erreur, le troisième sa correction, et le 6.2.5
a gardé le sien — un dessin par exercice, jamais deux sur un écran. Le banc
navigateur mesure le dessin RENDU, la mesure du 6.2.5 reprise mot pour mot :
décodé, haut de plus de 100 px, posé avant la consigne, servi en `data:`.

**Puis les fautes d'orthographe ont été tolérées PARTOUT, même dans les textes
que l'exercice impose.** Décision de Turquet (octobre 2026, APP_VERSION 307) :
« en seconde dans tous les exercices d'algorithme python, autoriser les fautes
d'orthographe dans les textes entre "", même ceux qui sont imposés par
l'exercice. » La règle partagée existait depuis septembre (`pyTexteProche`,
« un texte presque bon est un texte bon » plus haut) et servait déjà les
exercices qui FONT AFFICHER un texte — le 6.1.6, le 6.1.7, le 6.1.8, le
6.1.12, le 6.1.13, le 6.3.2, le 6.3.4, le 6.3.6, le 6.3.7, le 6.3.8, le 6.5.4
et le c) du 6.3.1. Un inventaire des quarante et un juges du thème a montré
QUATRE contournements, chacun refusant encore un texte à une lettre près :
· **{python-input-int} et {python-input-float}** (6.3.3, 6.3.5, moteur
  partagé) comparaient la ligne entière au caractère près, espaces, casse et
  accents mis à part : « j'ai 15 an » était faux. `piiJugeLigne` passe
  désormais par `pyTexteProche` sur la ligne aplatie (sans accents ni casse,
  comme avant) ; la VALEUR tapée doit toujours se lire telle quelle dans la
  sortie, et la SECONDE exécution (une autre réponse) garde le bord « recopiée
  à la main » — le diagnostic la nomme même quand le texte autour est toléré
  (`piiDiag` compare par `pyTexteProche`, le piège du 6.1.7 pris à l'avance).
  L'écart est NOMMÉ comme partout : espace, majuscule, accent, puis
  `pyEcart` (« un caractère diffère », « deux caractères diffèrent »).
· **{python-input-duree-secondes}** (6.5.3) cherchait « heure », « minute »
  et « seconde » tels quels dans la sortie : « heurs », « minuts »,
  « segondes » faisaient dire « il manque le mot ». `phmMot` compare chaque
  mot affiché (sans accents ni casse) au mot et à son pluriel avec la
  tolérance du thème (`pyTolerance` : une faute sur « heures », deux sur
  « secondes ») ; « temps » ou « h » restent « le mot manque ».
· **{python-input-prix}, {python-input-duree-secondes} et
  {python-chaine-tirets}** (6.3.9, 6.5.3, 6.4.2) refusaient un ’ ou des « »
  posés DANS un texte entre "…", en lisant le source entier : « l’addition
  s’élève à » était faux. Ils retirent maintenant les chaînes bien formées
  avant de chercher — le geste que le 6.5.1 et le 6.5.2 faisaient déjà. HORS
  d'une chaîne, `input(«D»)` ou `+ “-”` restent refusés en se nommant.
· **{python-input-reponse}** (6.3.1, c) refusait `print('je mappelle', nom)`
  AVANT de l'exécuter, au nom de l'apostrophe que l'élève, justement, n'avait
  pas écrite. Le juge exécute d'abord ; le reproche de l'apostrophe ne vient
  que sur une ligne que Python refuse — `print('je m'appelle', nom)` le reçoit
  toujours, et la réponse recopiée reste tenue par `pyxUtilise`.
Les exercices que l'inventaire a laissés tels quels n'ont AUCUN texte entre
guillemets à juger : listes et nombres (6.1.1 à 6.1.5, 6.1.10, 6.1.11, le
thème 6.2 entier), ou un texte CALCULÉ par le programme (le mot inversé du
6.4.4, le mot tireté du 6.4.2, les étoiles du 6.4.5) qu'aucune tolérance ne
saurait lire sans accepter un autre résultat ; le 6.1.3 reste dehors par
décision nommée (sa sortie EST la valeur) ; la question ouverte du 6.2.5 est
jugée par le modèle, dont la règle tolère déjà l'orthographe. La TOLÉRANCE,
elle, n'a pas changé de mesure : un caractère par tranche de quatre, deux au
plus, les espaces jamais comptées, les CHIFFRES toujours — c'est la règle de
septembre, posée à un seul endroit, qui va maintenant partout.
Banc jsdom (`pythonFautesOrthographe`, après `pythonTexteProche`) : les six
lignes tolérées du 6.3.3/6.3.5 avec leur écart nommé et cinq refus qui se
nomment (la valeur à la main, le calcul, un autre texte) ; les quatre sorties
tolérées du 6.5.3, les mots absents, « temps » pour « heures », les bords de
`phmMot` ; le ’ et les « » dans un texte du 6.3.9 et du 6.4.2, les “ ” hors
texte ; les trois lignes tolérées du 6.3.1 et l'apostrophe toujours reprochée.
Pas de contrôle navigateur : la tolérance est une affaire de chaînes, et
jsdom voit tout ce qu'un Chromium en dirait.

**`prénom` est un identifiant VALIDE en Python 3 — la règle 4 est une
convention de cours, et elle se présente comme telle.** L'audit de septembre
2026 a fait tourner python3 sur les onze noms accentués de `PVN_NOMS_KO` :
tous passent `str.isidentifier()`, `prénom = 3 ; print(prénom)` s'exécute
(PEP 3131). Le lexeur de la page (`pyLex`) les acceptait lui-même, et le
6.1.5 comptait `prénom` correct pendant que le 6.1.4 l'enseignait « interdit ».
Éviter les accents reste la règle du cours (ils se tapent mal, d'autres
langages les refusent) : le 6.1.4 continue de les compter incorrects, mais le
rappel, la raison proposée, l'explication et le contexte envoyé au modèle
disent désormais « la convention de ce cours — Python 3 l'accepterait »,
jamais un refus de Python. Un énoncé qui affirme un fait faux sur le langage
apprend l'inverse de ce qu'il croit enseigner.

**Les « importantes » de l'audit, Python (v422).** Au 6.1.7 et 6.1.8, quand
le texte à afficher commence par le nom de la variable (« age : »,
« ville : »), `pyxTexteNu` ne prenait plus ce nom pour un texte nu et le
diagnostic mentait (« le texte doit être entre guillemets » devant une
parenthèse jamais fermée) : le premier mot n'est retenu que s'il n'est pas un
nom du programme. Et `pyxAffiche` exigeait les chiffres de la valeur sans son
signe : `print("…", -note)` passait. La valeur est désormais un jeton entier
et signé. Les cases de résultat des opérations posées (1.1, 1.4, 1.7, 1.8)
laissées vides ne rougissent plus en soutien.

**Les « mineures » de l'audit, Python.** Au 6.2.6 ({python-pas-a-pas-multiplication}),
`ppmGen` tirait k = l une fois sur vingt : `l = m-k` réécrivait alors l avec
sa propre valeur, et le piège de la réaffectation disparaissait — k ≠ l est
exigé. Au {python-operations}, le message d'erreur proposait « + − * ou / »
avec le moins typographique que l'interpréteur venait de refuser : il écrit
« - », et un « − » collé reçoit sa propre phrase. La consigne d'affichage
demandait « le quotient de a par b » quand le juge exige la phrase du
modèle (« … de a et b … ») : elle dit désormais qu'on recopie le modèle en
ne changeant que le texte du début et la variable de la fin — la consigne du
calcul garde « de a par b », juste pour l'ordre de la division.

**La page répond comme CPython sur trois écarts, et le quatrième est
nommé.** `pyLex` refusait `π = 3.14` : un nom commence désormais par toute
LETTRE (`\p{L}`, comme les identifiants de PEP 3131) — « × », « − », « ² » et
les emojis restent refusés, comme là-bas (avant, la plage `À-ɏ` prenait « × »
pour une lettre). La virgule finale (`print("a", a,)`, `int("7",)`) passe ;
`f(,)` reste refusé. Sans bloc, une ligne DÉCALÉE est une IndentationError,
levée avant toute exécution comme CPython la lève à la compilation (la
tolérance au retrait d'avant les blocs disparaît ; les cases d'une ligne
sont déjà nettoyées par leur juge, seul un programme écrit sur plusieurs
lignes peut porter un retrait) ; {python-afficher-variable}
le dit en clair. Le point-virgule reste la divergence ASSUMÉE, mais aucun
diagnostic ne dit plus que « Python ne sait pas le lire » : un seul texte,
`PY_POINT_VIRGULE`, partout où il est croisé. Le contrôle compare quatorze
programmes à un vrai python3, sortie pour sortie et refus pour refus.

**« Écrire le nom tout seul n'affiche rien » est vrai dans un programme, pas
dans un carnet.** RAP_PYC, le diagnostic du {python-afficher-variable}, son
contexte IA et sa question proposée le disent désormais « dans un programme »,
et le rappel nomme le carnet Jupyter, qui montre la dernière ligne d'une
cellule. RAP_PTV ne présente plus `2*x+3` comme LE calcul de l'exercice : ce
n'est qu'un exemple, le calcul change d'une question à l'autre. La carte du
6.2.3 affichait « { c = a+b } » — une ligne de code entre accolades que le
contrôle des {identifiant} ne voyait pas : elle écrit « c = a+b » entre
guillemets, et un contrôle commun aux trois niveaux exige désormais que les
accolades d'une carte ne soient qu'un ensemble (« … » ou « ; », jamais
« = »). Et `pyvDiag` disait « la valeur est recopiée à la main » devant
`note+0`, qui se sert de la variable : il nomme maintenant un CALCUL autour du
nom.

---

## {python-for-oui-non} — « oui » répété, « non » une seule fois (6.6.3, Boucle for in range)

**Le sous-thème « Boucle for in range », et la fiche « Exercice 4 ».**
{python-for-oui-non} (Seconde, 6.6.3, APP_VERSION 432 — 429 à 431 pris sur `main` pendant les bancs —, demande de Turquet,
octobre 2026 : « en seconde dans le sous thème "boucle for in range", créer
un exercice qui suit les images jointes. Il faudra respecter les consignes de
présentation des autres exercices d'algo du sous-thème "input". mettre le
dessin en premier, dans la définition ne rien rajouter de plus ainsi que dans
les coups de pouce éventuels […] ne rien écrire dans le cadre de la
console ») : a) « Exécuter le programme ci-dessous » — `for k in range (9):`,
`print ("oui")` décalé, `print("non")` au bord —, b) « Expliquer pourquoi
"oui" est répété plusieurs fois et "non" une seule fois ! », avec la cellule
de réponse « Votre réponse ✍ : "non" est répété une seule fois car .... ».
Le sous-thème n'existait pas au départ de la branche : il y était 6.6, ajouté
EN DERNIER. **Pendant les bancs, {python-for-nom} a créé le MÊME sous-thème
sur `main`** (même nom, même numéro 6.6, même v429) : à la fusion, celui-ci
le rejoint en 6.6.2, derrière lui — rien d'autre n'est renuméroté, la version
passe à 431 (430 pris à son tour sur `main` entre-temps), et le contrôle exige désormais l'ordre ({python-for-nom} en
6.6.1, celui-ci en 6.6.2). DISPATCH, `testScreens` et la liste des rendus
enveloppés avaient perdu leur entrée `pfo` dans la résolution : rétablie.
**Puis une troisième session, la même matinée** : {python-for-range} (la fiche
« Définition d'une boucle for … in range ») a pris 6.6.1 sur `main` et poussé
{python-for-nom} en 6.6.2. Celui-ci passe en **6.6.3**, version 432, et son
contrôle exige l'ordre des trois (définition, nom, puis oui/non).

**Les consignes du sous-thème Input** : chaque question en gras en tête de son
cadre `.pyn-etape` ; le b) ne s'ouvre qu'après l'exécution et le a) reste au
dessus, figé (le motif du 6.3.1) ; « Vérifier » est fermé avant ; aucune
consigne au bouton ; la console reste un cadre VIDE avant l'exécution
(`#pfoConsole` rejoint `content:none`). La capture n'a pas de dessin (seul le
crayon des cadres de la fiche) : l'écran n'en a pas. La fiche n'a ni
définition ni coup de pouce : l'écran n'en a aucun (exception nommée de
`pythonAvant.sans`), et le rappel obligatoire (`RAP_PFO`) ne porte que le
programme de la fiche.

**L'exécution passe par le moteur du 6.4.5** (`ptrEssai` : boucles déroulées,
puis `pyRun`) — rien n'est ajouté à l'interpréteur. **Le b) est jugé par le
modèle** (action `verif`, le motif du 6.2.5) : une explication en mots ne se
juge pas à la règle. La règle de décision porte l'idée — la ligne de « non »
n'est pas décalée, donc hors de la boucle, après elle — tolérante à la
formulation ; une raison fausse ou vide de sens est refusée. Une explication
vide ne part pas et ne rougit pas. Faux en entraînement : la case rougit, et
une réponse qui convient s'écrit en vert dessous ; en soutien : rouge, rien
de révélé, la question reste ouverte. L'application du verdict est une
fonction à part (`pfoVerdict`) pour que le banc l'exerce sans réseau.

**La séance** : la fiche épinglée (9, « oui », « non »), puis un programme
tiré par `distinctes()` — un autre nombre de tours, deux autres mots
(`PFO_SITUATIONS`) ; `dmNbQuestions()` l'allonge. Pas de correction au fil
de la frappe (`soutienEnDirect.sans`), pas de bouton des tables. Banc jsdom
(`pythonForOuiNon`) : la place, le tirage (300 séances) et ce que chaque
programme affiche, l'écran (console vide, b) fermé avant l'exécution), ce qui
part au modèle, les verdicts juste, faux, indisponible et en soutien. Pas de
section propre au banc navigateur : la visite universelle (section 9) l'ouvre
dans les deux modes.
**La boucle for … in range(…) — un sous-thème neuf, et la fiche « 1/ Définition ».**
{python-for-range} (Seconde, 6.6.1, demande de Turquet, octobre 2026 : « en
seconde dans algo créer un sous-thème "boucle for in range", et créer un
exercice qui suit les images jointes ; respecter les consignes de présentation
des autres exercices d'algo du sous-thème "input" ; mettre le dessin en
premier ; dans la définition ne rien rajouter de plus, ainsi que dans les coups
de pouce éventuels ; ne rien écrire dans le cadre de la console »). Le
sous-thème « Boucle for in range » est ajouté EN DERNIER (6.6) : rien n'est
renuméroté.
**La présentation est celle du 6.3.3** : le dessin de la fiche (le serpent qui
compte « 0,1,2,3,4,5 », détouré, WebP de 10 Ko, `PFR_IMG`) EN PREMIER, puis le
cadre orange `.pii-def` qui porte la définition mot pour mot (« for nombre in
range ( 5 ): se traduit par Pour nombre allant jusqu'à ( 5 ). »), tous deux
dans `pyAvant`, au premier écran seulement. Puis les étapes dans des cadres
`.pii-etape` à titre en gras, gardés quand la suivante s'ouvre : a) exécuter le
programme (une porte, pas une note), b) « Ta réponse ✍️ : la valeur de la
variable nombre varie de [ ] à [ ]. » — deux cases numériques, deux points. La
fiche n'a pas de coup de pouce : l'écran n'en ajoute pas. La console vide
reste un cadre vide (`#pfrConsole:empty::before{content:none}`), sans
étiquette au-dessus, comme au 6.3.3. Le rappel ne reprend que la définition.
**Le juge** relit les bornes dans ce que `pyRun` affiche (0, puis n − 1) :
rien d'attendu n'est rangé dans la question. Deux erreurs sont nommées sans
donner la réponse — commencer à 1, finir à n (« range(5) s'arrête AVANT 5 »).
Une case vide ne rougit pas (`corrChoix`).
**La séance** : la fiche épinglée (nombre, 5), puis des couples (variable, n)
tirés par `distinctes()`, n de 3 à 9, jamais la variable « x » ; le réglage
« Questions » d'un devoir l'allonge.
**Le dessin dit « 0,1,2,3,4,5 » alors que range(5) s'arrête à 4** : c'est le
dessin de la fiche, posé tel quel à la demande ; il est signalé à Turquet.
**Puis le a) et le b) se sont inversés — deux questions sur quatre** (v436,
demande de Turquet, octobre 2026 : « mettre deux questions comme maintenant ;
puis deux autres questions où l'on inverse le a) et le b) ; l'élève devant
d'abord remplir les cases de varie .... à ..... avant d'exécuter le
programme »). `PFR_NB` passe à 4 ; la première moitié de la séance garde
l'ordre de la fiche, la seconde (`q.inv`, `Math.floor(n/2)` questions — un
devoir à 1 question n'en a aucune) devient : a) « **Sans exécuter** le
programme suivant, **explique** ce que fait … » — le programme et les deux
cases dans le même cadre ; b) « **Exécute** le programme pour vérifier ta
réponse » — le bouton et la console. « Exécuter » refuse de tourner tant
qu'une case est vide, le redit sans rien rougir, et c'est L'EXÉCUTION qui
juge la prévision (`checkPFR`, le même juge, les mêmes messages : la console
est alors sous les yeux). « Entrée » dans une case du a) exécute. Les
questions sauvées avant v436 n'ont pas `inv` : elles restent dans l'ordre de
la fiche. Banc jsdom : l'ordre [non, non, oui, oui] (`inversees` dans
`tests/profils.js`), les deux énoncés, l'exécution refusée sur une case
vide, la prévision jugée (1 case sur 2), le contexte de l'IA.

## {python-for-nom} — afficher 8 fois son nom et prénom (6.6.1, boucle for in range)

Demande de Turquet (octobre 2026) : « en seconde dans le sous-thème boucle
for in range, créer un exercice qui suit l'image jointe […] respecter les
consignes de présentation des autres exercices d'algo du sous-thème input.
Mettre le dessin en premier, dans la définition ne rien rajouter de plus
ainsi que dans les coups de pouce éventuels […] ne rien écrire dans le cadre
de la console. » C'est l'« Exercice 5 » du carnet : les deux serpents, la
bulle « Bonjour » quatre fois, puis « Faire un programme dans la cellule
ci-dessous pour qu'il affiche 8 fois votre Nom et prénom », et un coup de
pouce replié. Le sous-thème n'existait pas : il est ajouté EN DERNIER au
thème 6 (6.6 « Boucle for in range ») — rien n'est renuméroté.

**La présentation est celle du 6.3.9** ({python-input-prix}) : le dessin
seul dans `#pfnInstr` (découpé dans la capture, détouré depuis les bords,
WebP de 14 Ko en `data:`, `PFN_IMG`) ; la question dans un cadre
`.pyn-etape`, en gras, qui enveloppe le coup de pouce, la cellule,
« Exécuter » et la console ; aucune définition (exception déclarée,
`pythonAvant.sans`) ; la cellule sans texte d'attente et la console vide
(`#pfnConsole` rejoint la règle `content:none`).

**Le coup de pouce n'était pas lisible sur la capture** (replié) : il
reprend, au nombre de la question, celui de la même série de fiches au 6.4.5
— « Pour compter de 1 à 8 utiliser l'instruction : for k in range (1,9): … ».
Le rappel (`RAP_PFN`) ne dit que lui. À remplacer mot pour mot si la fiche
dit autre chose.

**L'interpréteur est celui du 6.4.5** : `ptrDerouler` déroule la boucle,
`pyRun` exécute. **Le juge (`pfnDiag`) lit ce que la console affiche** :
N lignes, toutes pareilles, d'au moins deux mots (le nom ET le prénom), et
une boucle for dans le programme — les N print à la main sont refusés en le
disant. Nommés : rien d'affiché, une ligne de trop ou de moins, le numéro du
tour, des lignes vides, le nom seul, tout sur une ligne, un input, les
erreurs de boucle. La séance : la fiche épinglée (8 fois), puis d'autres
nombres tirés par `distinctes()`. Contrôle : `pythonForNom` (banc
principal), modèles comparés à un vrai CPython.

**Puis les deux exercices du 6.6 se sont rencontrés** (octobre 2026) : deux
sessions ont créé le sous-thème « Boucle for in range » le même jour —
{python-for-nom} (l'« Exercice 5 » du carnet) a été fusionné pendant que
{python-for-range} (la fiche « 1/ Définition » et son « Exercice 1 ») passait
ses bancs, avec le même numéro 6.6.1 et la même `APP_VERSION` 429. Les
identifiants et les kinds (`pfn`, `pfr`) ne se touchaient pas ; la fusion a
gardé UN sous-thème, et **l'ordre du carnet a décidé**, comme au 6.3 : la
définition en 6.6.1, {python-for-nom} en 6.6.2 — les notes portent
l'identifiant et ne bougent pas. Son contrôle épingle désormais 6.6.2 et exige
la définition devant lui. Version 431 (la 430 a été prise sur `main` pendant les bancs).

**Puis un second coup de pouce** (6.6.4, version 702, demande de Turquet,
novembre 2026 : « mettre un second coup de pouce avec la même chose que le
premier coup de pouce, mais à la place des pointillés on écrit
print (".......") »). Les deux sont repliés, titrés « coup de pouce 1 » et
« coup de pouce 2 » ; le second redit le `for k in range (1,N+1):` et met
`print (".......")` sur la ligne décalée. Le rappel (`RAP_PFN`) ne change pas.
Le contrôle de l'écran (`pythonForNom`) exige désormais les DEUX, mot pour mot.

**Le sous-thème 6.6 « Boucle for in range » pose ensuite un programme FAUX —
l'exercice 3 du carnet.** {python-for-erreur} (Seconde, 6.6.4, demande de
Turquet, octobre 2026 : « en seconde dans le sous-thème "boucle for in range",
créer un exercice qui suit les images jointes ; respecter les consignes de
présentation des autres exercices d'algo du sous-thème input ; mettre le
dessin en premier ; dans la définition ne rien rajouter de plus, ainsi que
dans les coups de pouce éventuels ; ne rien écrire dans le cadre de la
console »). Le sous-thème a été ouvert LE MÊME MATIN, dans d'autres sessions,
par {python-for-nom}, {python-for-range} et {python-for-oui-non} (6.6.1 à
6.6.3 aujourd'hui) : celui-ci les suit en 6.6.4 — quatre collisions résolues
à la fusion de main (les versions 429 à 432 ont été prises pendant les
contrôles), rien d'autre n'est renuméroté, et la version passe à 433. La fiche : le serpent étourdi (« Houlàlla »), puis
« **Exécuter** le programme ci-dessous et expliquer pourquoi il y a une
erreur ! », le programme `for k  in range ( 9 )` / `print ("valeur=", nombre )`
au caractère près (les doubles espaces compris), et la cellule « Votre
réponse ✍ : Il y a une erreur car … » (« Il y une » corrigé — les coquilles
se corrigent, rien ne s'ajoute).

Les consignes du sous-thème Input sont tenues telles quelles : le dessin en
tête de l'écran (détouré, WebP de 18 Ko, une URL data:), l'énoncé EN GRAS dans
un cadre `.pyn-etape` qui enveloppe le programme, « Exécuter », la console et
la réponse ; la console vide reste un cadre vide (`#pfeConsole` rejoint la
règle `content:none`). LA FICHE N'A NI DÉFINITION NI COUP DE POUCE : aucun
encadré au-dessus (exception déclarée, `pythonAvant.sans`), aucun coup de
pouce sous l'énoncé, et le rappel obligatoire (`RAP_PFE`) ne redit que la
consigne.

Le programme porte DEUX fautes, et `pyRun` les voit dans l'ordre de CPython :
les deux-points absents (la console dit « il manque les deux-points « : » à
la fin de la ligne for »), puis `nombre`, qui n'a jamais reçu de valeur
(NameError une fois les deux-points remis). LE JUGE EST LE MODÈLE (action
`verif`, comme {python-echange-variables}) : il n'y a rien à calculer, une
idée à reconnaître dans une phrase. L'explication est juste si elle nomme
l'UNE des deux fautes ; la correction, verte, nomme les deux. Une réponse vide
est redemandée sans être envoyée ni peinte ; une panne du modèle ne compte
aucun verdict. Le verdict s'applique dans `pfeVerdict`, à part de l'appel :
le banc le joue sans attendre de promesse. Une seule question — la fiche — :
rien à tirer, donc ni `distinctes()` ni `dmNbQuestions()`.

Le contrôle (`pythonForErreur`, banc principal) tient la place au menu,
l'écran (dessin en premier, aucun encadré ni coup de pouce, énoncé, programme
au caractère près, console vide, l'erreur affichée à l'exécution), les
verdicts dans les deux modes, et fait refuser le programme par un vrai
CPython : SyntaxError d'abord, NameError une fois les deux-points remis.

**Puis le programme n'a plus porté qu'UNE faute** (demande de Turquet,
octobre 2026, version 434 : « dans le programme de l'énoncé, remplacer la
variable valeur par la variable k ; on doit avoir `print ("valeur=", k )` »).
La seconde ligne affiche désormais `k`, la variable de la boucle : `nombre`,
jamais défini, a disparu, et avec lui la seconde faute. Le juge du modèle
n'attend plus que les deux-points (une explication qui accuse `k` est
refusée), la correction verte ne nomme plus qu'eux, et le contexte de l'aide
ne parle plus de variable sans valeur. Le contrôle suit : le programme au
caractère près, une correction qui ne nomme plus `nombre`, et CPython refuse
le programme (SyntaxError) puis, les deux-points remis, l'exécute et affiche
`valeur= 0` à `valeur= 8`.

**Puis l'exercice a posé TROIS programmes faux** (Seconde, 6.6.4 au moment de la demande) (demande de Turquet, octobre
2026, version 450 — 439 à 449 pris sur `main` pendant les bancs, et l'exercice passé entre-temps en 6.6.5 : « faire aussi une question où l'erreur est qu'il n'y a pas
de décalage après le "for in range :", et une autre question où l'erreur est
que k est la variable du for et i est la variable dans la ligne du print »).
La séance passe à trois questions, toujours dans le même ordre : la fiche
(les deux-points), puis `for k  in range ( 9 ):` / `print ("valeur=", k )`
collé à gauche (IndentationError), puis `for k  in range ( 9 ):` /
`   print ("valeur=", i )` (NameError). Chaque programme ne porte QU'UNE faute :
les deux nouveaux ont leurs deux-points, sans quoi CPython s'arrêterait à
eux et la question redeviendrait la première. Trois programmes fixes, tous
différents : toujours ni `distinctes()` ni `dmNbQuestions()`. Les données de
chaque question (programme, faute, règle du juge, fausses pistes, correction)
vivent dans `PFE_QS` ; la question ne range que l'indice `q.t`, et une pause
d'avant, sans `q.t`, reprend la fiche. L'énoncé envoyé au modèle et le
contexte de l'aide ne recopient plus un message de console écrit à la main :
ils lisent ce que `pyRun` répond (`pfeConsoleTexte`), donc ce que l'élève a vu.
Le contrôle suit : séance de 3, barème 3, chaque programme au caractère près,
sa console vide puis son erreur, une correction qui ne parle plus des
deux-points hors de la fiche, et CPython refuse chacun des trois pour SA faute
(SyntaxError, IndentationError, NameError) puis, la faute corrigée, affiche
`valeur= 0` à `valeur= 8`.

---

## {python-for-renommer} — renommer la variable d'une boucle for (6.6.5, Boucle for in range)

**L'exercice 2 du carnet sur la boucle.** {python-for-renommer} (Seconde,
6.6.5, APP_VERSION 435 — 433 et 434 pris sur `main` pendant les bancs —, demande de Turquet, octobre 2026 : « en seconde dans
le sous thème "boucle for in range", créer un exercice qui suit les images
jointes ; respecter les consignes de présentation des autres exercices d'algo
du sous-thème input ; mettre le dessin en premier ; dans la définition ne rien
rajouter de plus, ainsi que dans les coups de pouce éventuels ; respecter les
couleurs et présentations des exercices du sous-thème input ; ne rien écrire
dans le cadre de la console ») : les deux serpents (« Tu vas la boucler ? » /
« Pfff… »), la définition de `for nombre in range ( fin )`, puis a)
compléter `for nombre in range ( … ):` pour afficher les entiers de 0 à 9, b)
renommer la variable `nombre` en `k` (deux coups de pouce repliés), c) « Cela
change-t-il le résultat du programme ? » et sa case « Votre réponse ✍️ ».

**QUATRE SESSIONS ONT OUVERT LE 6.6 LE MÊME MATIN — ET DEUX ONT PRIS LE MÊME
IDENTIFIANT.** Celle-ci avait écrit son exercice sous `python-for-range`,
préfixe `pfr`, sur une branche où le 6.6 n'existait pas. Pendant ses bancs,
une autre session a mis en ligne l'exercice 1 du carnet (la fiche « 1/
Définition ») sous le MÊME identifiant et le MÊME préfixe. La fusion aurait
remplacé l'exercice en ligne par celui-ci, ses notes comprises : les notes
portent l'identifiant. La branche a donc repris les fichiers de `main` et y a
REJOUÉ son exercice sous un nom libre — `python-for-renommer`, préfixe `pfv`
(`pfv` n'apparaissait dans la page qu'au milieu d'images encodées ; le
renommage les a mises de côté avant de remplacer, pour ne pas les abîmer).
Ce qui est en ligne garde sa place : il ferme le sous-thème, en 6.6.5,
derrière {python-for-oui-non} et {python-for-erreur} (6.6.4, fusionné pendant ces
bancs-là ; son contrôle exigeait de FERMER le 6.6, il exige d'en être le quatrième). Un identifiant se vérifie sur `main` AVANT la
poussée, pas seulement le numéro de version.

**Le moteur est celui du 6.3.1** ({python-input-reponse}) : le dessin en tête
(`#pfvFig`, découpé dans la capture, détouré, WebP de 16 Ko, `PFV_IMG`), puis
la définition dans `#pfvAvant` (le cadre orange `.pii-def`, à puces séparées
d'un trait comme le carnet), puis l'énoncé, puis les trois étapes sur le MÊME
écran, chacune dans son cadre `.pyn-etape` ouvert par SA question en gras,
gardée quand la suivante s'ouvre. Le dessin et la définition à la question 1
seulement. Aucune consigne au bouton ; les deux consoles vides restent des
cadres vides (`#pfvConsoleA`, `#pfvConsoleB` rejoignent `content:none`).
**La définition est celle de la fiche, mot pour mot** (`pfvDefHTML`, et le
rappel `RAP_PFV`) ; seules les coquilles sont corrigées (« décaller »,
« instuction », « a la fin »), le « <> » du titre est écrit « ⟺ », et le
`for ... in range ( ... )` du schéma de la remarque 2 reçoit ses deux-points,
que la remarque 1 exige.

**Les coups de pouce de la fiche étaient REPLIÉS sur la capture** : leur texte
n'était pas visible. Ils disent le strict nécessaire — 1 : remplacer `nombre`
par `k` dans la ligne du `for` et dans le `print` ; 2 : les deux lignes du
programme, la borne de range en pointillés. À remplacer par le texte du
carnet dès qu'il est fourni.

**Chaque étape se vérifie seule, puis ouvre la suivante** (« Passer au b) ») :
une case juste ne rougit jamais à cause d'une autre. Trois cases notées par
question. **a)** le trou est DANS la ligne de code (`.pch-in`) ; le juge
exécute la ligne complétée et lit les valeurs affichées — `10` et `0, 10`
passent. Nommés : 9 (le piège : il manque la dernière valeur), 11, un départ à
1, une lettre, un décimal, 0. **b)** la cellule s'ouvre sur le programme JUSTE
du a) (le a) est déjà vérifié et corrigé : rien n'est donné) — c'est un écart
assumé à la capture, dont la cellule portait `range ( 9 )` : avec 9, le c)
aurait comparé deux résultats différents pour une autre raison que le nom. La
cellule laissée telle qu'elle s'ouvre est une copie VIDE, redemandée sans
rougir. Le juge exécute : même sortie qu'au a), `nombre` disparu partout (hors
des chaînes), la variable du `for` s'appelle `k`. Nommés : le renommage d'un
seul côté (dans un sens et dans l'autre), la majuscule, un autre nom, `"k"`
entre guillemets, range modifié, le retrait oublié. Tab écrit 3 espaces et
Entrée après « : » décale de 3 — la remarque 2. **c)** « Votre réponse » est
un texte libre, jugé SUR PLACE, sans modèle : « non », « ça ne change rien »,
« pareil », « la même chose » sont justes, « oui » est faux, une réponse qui
ne dit ni l'un ni l'autre est redemandée sans rougir.

**La séance** : la fiche épinglée (de 0 à 9, `nombre` devient `k`), puis
d'autres bornes (5 à 15) et d'autres noms (`i`, `n`, `j`, `compteur`, `p` —
jamais `x`, que le filet italiquerait) tirés par `distinctes()` ;
`dmNbQuestions()` l'allonge. Pas de correction au fil de la frappe
(`soutienEnDirect.sans`), pas de bouton des tables. Banc jsdom
(`pythonForRenommer`, déclaré dans `tests/profils.js`) : la place, le tirage
(300 séances), les trois juges, l'écran tenu aux consignes (dessin avant la
définition, définition avant l'énoncé, quatre puces), le trajet a) → b) → c)
et ses portes, la copie fausse corrigée en vert, les cases vides jamais
rougies, le soutien qui redemande sans révéler, et la reprise. La cellule du b) porte `pts-case` : sans elle, la note affichée disait « 2 cases
justes sur 2 » sur une copie qui en vaut 3 — vu en OUVRANT la page, et le
banc l'exige désormais. Pas de section
propre au banc navigateur : la visite universelle (section 9) l'ouvre dans les
deux modes.

---

## {python-for-depart-fin} — for … in range ( départ , fin ) (6.6.6, Boucle for in range)

**L'exercice 6 du carnet sur la boucle.** {python-for-depart-fin} (Seconde,
6.6.6, APP_VERSION 437 — la 436 prise sur `main` par le 6.6.1 pendant les bancs —, demande de Turquet, octobre 2026 : « en seconde dans
le sous thème "boucle for in range", créer un exercice qui suit les images
jointes ; respecter les consignes de présentation des autres exercices d'algo
du sous-thème input ; mettre le dessin en premier ; dans la définition ne rien
rajouter de plus, ainsi que dans les coups de pouce éventuels ; respecter les
couleurs et présentations des exercices du sous-thème input ; ne rien écrire
dans le cadre de la console ») : le serpent à lunettes qui écrit, la
définition de `for nombre in range (départ , fin)` et son exemple
`range ( 3 , 10 )`, puis a) compléter `for k in range ( … , … ):` /
`print (k)` pour afficher les entiers de 5 à 15, b) le même programme pour
les entiers de 1 à 9. Il ferme le sous-thème derrière {python-for-renommer},
préfixe `pfd` : rien n'est renuméroté, et le contrôle du 6.6.5 exige
désormais qu'il soit le cinquième, plus le dernier.

**Le moteur est celui du 6.6.5**, allégé de ce que la fiche n'a pas : le
dessin en tête (`#pfdFig`, découpé dans la capture, détouré par remplissage
depuis les bords — les blancs des yeux restent —, WebP de 10 Ko, `PFD_IMG`),
la définition dans `#pfdAvant` (le cadre orange, les deux puces de la fiche
et RIEN d'autre : ni « Traduction », ni remarques), puis l'énoncé et les deux
étapes dans leurs cadres `.pyn-etape`. **La fiche n'a aucun coup de pouce :
l'exercice n'en a pas**, et le contrôle refuse qu'il en apparaisse un. Les
consoles vides restent des cadres vides (`#pfdConsoleA`, `#pfdConsoleB`
rejoignent `content:none`). Le `print (k)` est décalé de 4 espaces, comme la
capture.

**Deux trous dans la ligne du `for`, et chacun est une CASE** — quatre cases
par question. Chaque trou est jugé SEUL, sur sa valeur lue par l'interpréteur
(`15+1` vaut 16) : un départ juste reste bleu à côté d'une fin fausse, qui
rougit avec sa correction verte. Le programme est aussi EXÉCUTÉ pour nommer
l'erreur : 15 au lieu de 16 (le piège : il manque la dernière valeur), 17
(une valeur de trop), un départ décalé, un décimal (ENTIERS), une lettre
(NOMBRES), des bornes inversées (la boucle ne tourne pas). Un trou vide ne
rougit pas : l'étape est redemandée. « Vérifier » ne s'ouvre que sur la ligne
exécutée telle qu'elle est écrite ; en soutien, le faux est redemandé sans
correction.

**La séance** : la fiche épinglée (5 à 15, puis 1 à 9), puis des paires de
bornes tirées par `distinctes()` parmi huit autres (`PFD_BORNES`) ;
`dmNbQuestions()` l'allonge. Pas de correction au fil de la frappe
(`soutienEnDirect.sans`), pas de bouton des tables. Banc jsdom
(`pythonForDepartFin`, déclaré dans `tests/profils.js`) : la place, le tirage
(300 séances), le juge, l'écran tenu aux consignes, le trajet a) → b) et ses
portes, la case juste bleue à côté d'une fausse, les trous vides jamais
rougis, le soutien, la reprise.

**Puis l'ordre du carnet** (APP_VERSION 439 — 436 à 438 pris sur `main` pendant les bancs —, demande de Turquet, octobre
2026 : « mets-le dans l'ordre du carnet, en 6.6.2 »). {python-for-renommer},
l'exercice 2 du carnet, passe de 6.6.5 à 6.6.2, juste derrière
{python-for-range} (l'exercice 1). Les trois suivants reculent d'un rang :
{python-for-nom} 6.6.3, {python-for-oui-non} 6.6.4, {python-for-erreur} 6.6.5.
Les notes portent l'identifiant et ne bougent pas. Les quatre contrôles de place
(un par exercice déplacé, et celui-ci) épinglent le nouvel ordre, et
`tests/profils.js` porte les nouveaux numéros.
Pendant ces bancs, {python-for-depart-fin} (l'exercice 6 du carnet) a été
fusionné en 6.6.6. Il ferme le sous-thème, derrière {python-for-erreur} : son
contrôle exigeait qu'il suive {python-for-renommer}, alors en 6.6.5 ; il exige
désormais de suivre {python-for-erreur}, et {python-for-renommer} en 6.6.2.

---

## {python-trois-des} — les résultats de trois dés (6.6.7, Boucle for in range, BONUS)

**L'exercice 13 du carnet.** {python-trois-des} (Seconde, 6.6.7, APP_VERSION
445 — 437 à 444 pris ou réservés par les sessions voisines du même jour —, demande de Turquet, octobre 2026 : « en seconde dans le sous thème
"boucle for in range", créer un exercice qui suit les images jointes ;
respecter les consignes de présentation des autres exercices d'algo du
sous-thème input ; mettre le dessin en premier ; dans la définition ne rien
rajouter de plus, ainsi que dans les coups de pouce éventuels ; respecter les
couleurs et présentations des exercices du sous-thème input ; ne rien écrire
dans le cadre de la console ; mettre bonus dans le titre ») : la jeune femme à
lunettes devant son ordinateur, puis a) « **Faire** un programme qui affiche
tous les résultats possibles si on lance 3 dés à six faces », b)
« **Compléter** le programme pour qu'il compte le nombre de fois où le total
des points vaut 9 » (« S'il affiche la probabilité d'avoir 9 points c'est
encore mieux ! »), c) la même chose pour « au-dessus de 12 » (« … la
probabilité d'avoir au moins 12 points … »). Il ferme le 6.6, derrière
{python-for-depart-fin}, fusionné en 6.6.6 pendant ses bancs : rien n'est
renuméroté. « Bonus » est dans le titre
(`TESTS.name`, « Bonus : les résultats de trois dés ») et en tête de la
description, comme au 6.5. Coquilles corrigées, rien d'ajouté : « dés »,
« où », « au-dessus ».

**La présentation est celle du 6.6.5** : le dessin seul EN PREMIER
(`#ptdsFig`, découpé dans la capture, détouré depuis les bords, WebP de 8 Ko,
`PTDS_IMG`), puis les trois étapes sur le même écran, chacune dans son cadre
`.pyn-etape` ouvert par SA question (le verbe en gras, comme la fiche), les
deux « encore mieux » en puces dessous ; une étape gardée quand la suivante
s'ouvre (« Passer au b) »). La fiche n'a ni définition ni coup de pouce :
l'écran n'en ajoute pas (exception déclarée, `pythonAvant.sans`), et le rappel
(`RAP_PTDS`) ne redit que les trois consignes. Les consoles vides restent des
cadres vides (`#ptdsConsoleA/B/C` rejoignent `content:none`) ; pleines, elles
défilent dans leur cadre (216 lignes).

**L'exécution est celle de `pyRun`**, qui connaît les blocs (trois `for`
imbriqués, `if`) : 216 tours. Chaque étape a sa cellule (Tab = 4 espaces,
Entrée après « : » décale, le retrait du carnet Jupyter), son « Exécuter » et
sa console ; « Vérifier » ne s'ouvre que sur le programme exécuté tel qu'il
est écrit. Le b) s'ouvre sur le programme du a) — celui de l'élève s'il était
juste, la correction sinon —, le c) sur celui du b) : « Compléter le
programme ». Une cellule laissée telle qu'elle s'ouvre est une copie vide,
redemandée sans rougir.

**Les juges lisent la console.** a) une ligne qui porte trois dés (séparés,
entre parenthèses, collés « 126 », ou suivis de leur total) est un résultat :
il en faut 216, différents, de 1 à 6. Nommés : un 0 (`range(6)`), un 7, le 6
manquant (`range(1,6)`), deux dés, le total seul, des doublons, des résultats
manquants. Trois chiffres collés ne sont des dés que dans une LISTE (vingt
lignes au moins) : le banc l'a montré, un compteur seul qui affiche « 216 »
se lisait comme le résultat 2, 1, 6. b) un nombre affiché HORS des lignes de dés vaut 25. c) 81 (au
moins 12) ou 56 (strictement au-dessus de 12) : **la fiche dit les deux** —
« au-dessus de 12 » dans la question, « au moins 12 » dans la probabilité —,
les deux sont justes, et le message dit lequel a été compté (la correction
verte prend « au moins 12 », celui de la probabilité). Nommés : le nombre
attendu écrit dans le programme (il faut le COMPTER), le compteur affiché à
chaque tour, le compteur à 0 (remis à zéro dans la boucle), le compteur qui
compte tout (pas de if), un autre total. **La probabilité est « encore
mieux »** : elle ne change pas la note ; reconnue en décimal, en pourcentage
ou en fraction (`25 / 216`), le message le dit, ou propose de l'ajouter.

**La séance** : une seule question, la fiche — rien à tirer (le motif du
6.6.4), trois cases (une par étape). Pas de correction au fil de la frappe
(`soutienEnDirect.sans`), pas de bouton des tables. En soutien, le faux se
reprend sans rien révéler. Banc jsdom (`pythonTroisDes`) : la place et le
titre, l'écran (dessin d'abord, aucune définition, console vide, b) fermé),
25 copies jugées chacune avec son mot, le trajet a) → b) → c) et la reprise,
le soutien, et les trois programmes de la correction comparés à un vrai
CPython. Pas de section propre au banc navigateur : la visite universelle
(section 9) l'ouvre dans les deux modes.

**La moyenne de N notes, une seconde fois : le 6.6.8, « Bonus ».**
{python-for-moyenne-notes} (Seconde, 6.6.8, version 437 puis 446 — les fusions de `main` ont apporté le 6.6.6 {python-for-depart-fin}, l'ordre du carnet ({python-for-renommer} en 6.6.2), le 6.6.7 {python-trois-des} et les versions 438 à 445 —, demande de Turquet,
octobre 2026 : « en seconde dans le sous thème "boucle for in range", créer un
exercice qui suit les images jointes ; respecter les consignes de
présentation des autres exercices d'algo du sous-thème input ; mettre le
dessin en premier ; dans la définition ne rien rajouter de plus ainsi que
dans les coups de pouce ; ne rien écrire dans le cadre de la console ; mettre
bonus dans le titre »). L'image est la fiche « Exercice 11 » — la même que
celle du 6.5.4 ({python-moyenne-notes}). Le 6.5.4 reste en ligne, intact :
l'exercice neuf est une IDENTITÉ de plus sur le MÊME moteur (kind `pmn`, le
motif du 6.3.3/6.3.5), distinguée par `q.f=1` dans chaque question — elle part
en base avec elles, la reprise d'une pause la retrouve sans rien déclarer. La
note passe par `currentTestId`, le rappel par `RAPPELS_ID` (`RAP_PFM`).

Ce qui change sous `q.f` : aucune consigne au-dessus de la fiche (le 6.5.4
écrit « Le programme demande des notes… », phrase AJOUTÉE — `#pmnInstr` est
caché) ; « Faire un programme » en gras, comme la fiche ; les coups de pouce
MOT POUR MOT (`pfmPoucesHTML`), `range (N)` du second compris — seul
l'`input ( "ta note",k,"?")` est récrit `"ta note "+str(k)+" ?"`, parce que
CPython le refuse et que l'élève qui le recopie échouerait (voir le 6.5.4) ;
et la vérification n'écrit RIEN dans la console (le 6.5.4 y rejoue
l'exécution du juge, « (la page a répondu …) ») : seul « Exécuter » y écrit,
et une case de dialogue encore ouverte est désactivée. La fiche n'a pas de
dessin : il n'y en a pas en tête. Le titre commence par « Bonus ». Banc jsdom
(`pythonForMoyenneNotes`) : la place (il ferme le 6.6 derrière
{python-trois-des}, rien ne bouge — le contrôle du 6.6.7 passe de « il
ferme » à « il est le septième »), l'écran et les coups de pouce au
caractère près, le programme des coups de pouce accepté par le juge, juste,
faux, vide, et la console laissée vide par la vérification.

---

## {python-for-multiples} — les multiples avec une boucle for (6.6.7, Boucle for in range)

**L'exercice 7 du carnet sur la boucle.** {python-for-multiples} (Seconde,
6.6.7, APP_VERSION 447 — 437 à 446 pris sur `main` pendant les bancs, demande de Turquet, octobre 2026 : « en seconde dans
le sous theme "bloucle for in range", créer un exercice qui suit les images
jointes. Il faudra respecter les consignes de présentation des autres
exercices d'algo du sous thème "input". mettre le dessin en premier, dans la
définition ne rien rajouter de plus ainsi que dans les coups de pouces
éventuels. respecter les couleur et présentations des exercices du sous theme
input. ne rien écrire dans le cadre de la console. ») : le serpent qui compte
« 0, 5, 10, 15 », puis a) « **Exécuter** le nouveau programme ci-dessous » —
`for k in range ( 11 ):` / `print (2*k)` —, b) « Expliquer ce que fait ce
programme. » et sa cellule « Votre réponse ✍ : », c) « **Faire** un
programme dans la cellule ci-dessous qui affiche **tous les multiples de 5**
de **0** à **50** ». Il ferme le sous-thème 6.6, derrière
{python-for-depart-fin} : rien n'est renuméroté. **Écrit d'abord en 6.6.6,
v437** : pendant ses bancs, {python-for-depart-fin} a pris ce numéro et
cette version sur `main` (puis la v438 est partie avec la Première). La
fusion a repris les fichiers de `main` et y a rejoué l'exercice, en 6.6.7 ;
puis l'ordre du carnet ({python-for-renommer} en 6.6.2) a pris la v439 : la
version passe à 440. Le 7 du carnet vient après le 6 : il reste en 6.6.7, et
le contrôle de {python-for-depart-fin}, qui exigeait de FERMER le 6.6, exige
d'en être le sixième, derrière {python-for-erreur}.
**Puis une troisième rencontre, et l'ordre du carnet a décidé encore** :
{python-trois-des} (l'exercice 13 du carnet, BONUS) a été fusionné en 6.6.7,
v445, pendant les bancs. Le 7 du carnet vient avant le 13 : celui-ci prend
6.6.7, {python-trois-des} recule en 6.6.8 — les notes portent l'identifiant
et ne bougent pas —, et la version passe à 446. Le contrôle de
{python-trois-des} exigeait de fermer le 6.6 en SEPTIÈME : il exige de le
fermer en huitième, derrière celui-ci ; celui-ci exige d'être le septième,
entre {python-for-depart-fin} et {python-trois-des}.
**Et une quatrième** : {python-for-moyenne-notes} (l'exercice 11 du carnet,
BONUS) est entré dans le 6.6 en 6.6.8, v446, derrière {python-trois-des}.
Celui-ci ne réordonne pas les deux bonus entre eux — ce n'était pas
demandé — : il prend 6.6.7, et les deux bonus reculent d'un rang
({python-trois-des} 6.6.8, {python-for-moyenne-notes} 6.6.9). Version 447. **Et le préfixe a changé** : {python-for-moyenne-notes} avait pris `pfm` (`startPFM`, `RAP_PFM`) sur `main` ; à la fusion, la page déclarait deux fois `RAP_PFM` et ne s'ouvrait plus — le banc l'a dit avant toute poussée. Celui-ci passe au préfixe `pfq`, qui n'apparaissait nulle part. Un préfixe se vérifie sur `main` au moment de la FUSION, pas seulement à la création.

**La présentation est celle de {python-for-erreur} et de {python-for-renommer}** : le dessin seul dans
l'énoncé du haut (découpé dans la capture, détouré depuis les bords, WebP de
9 Ko en `data:`, `PFQ_IMG`), puis les trois étapes sur le MÊME écran, chacune
dans son cadre `.pyn-etape` ouvert par SA question en gras, gardée quand la
suivante s'ouvre. La fiche n'a ni définition ni coup de pouce : l'écran n'en
a aucun (exception nommée de `pythonAvant.sans`), et le rappel (`RAP_PFQ`)
ne porte que le programme de la fiche. Les deux consoles vides restent des
cadres vides (`#pfqConsole`, `#pfqConsoleC` rejoignent `content:none`), et
la cellule du c) n'a pas de texte d'attente. « Executer » reçoit son accent.

**a) est une porte, pas une note** (le motif de {python-for-oui-non}) : « Vérifier » est
fermé, et le b) ne s'ouvre qu'après l'exécution. **b) est jugé par le
modèle** (action `verif`) : la règle de décision porte l'idée — le programme
affiche les multiples de 2 (2*k, le double de k, les nombres pairs) ; les
bornes ne sont pas exigées, mais une borne donnée doit être juste. Une
explication vide ne part pas et ne rougit pas ; le verdict s'applique dans
`pfqVerdictB`, que le banc joue sans réseau. **c) est jugé en exécutant**
(`pfqDiag`, le moteur du 6.4.5) : la console doit afficher 0, 5, …, 50, un par
ligne, et le programme répéter par une boucle for. `range ( 11 )` avec `5*k`,
`range(0,51,5)`, une phrase autour du nombre passent. Nommés : rien
d'affiché, 50 manquant (le piège de range), une valeur de trop, 0 oublié,
le programme du a) recopié, des nombres à virgule, les onze print à la main.
Une cellule vide est redemandée sans rougir. Chaque étape se vérifie seule,
puis ouvre la suivante (« Passer au c) ») : deux cases par question.

**La séance** : la fiche épinglée (range ( 11 ), 2*k ; les multiples de 5 de
0 à 50), puis d'autres situations (`PFQ_SITUATIONS`, jamais le même
multiplicateur au a) et au c)) tirées par `distinctes()` ; `dmNbQuestions()`
l'allonge. Pas de correction au fil de la frappe (`soutienEnDirect.sans`),
pas de bouton des tables. Banc jsdom (`pythonForMultiples`) : la place, la
séance (300 séances), le juge du c) sur des copies justes et fausses, l'écran
tenu aux consignes, ce qui part au modèle, le trajet a) → b) → c) et la note
à deux cases, le faux dans les deux modes, la reprise, et les programmes
comparés à un vrai CPython. Pas de section propre au banc navigateur : la
visite universelle (section 9) l'ouvre dans les deux modes.

**Puis tout l'exercice sur une seule page** (APP_VERSION 469 — la 468 prise sur `main` par {python-for-images-entiers} pendant les bancs —, demande de
Turquet, octobre 2026 : « en seconde dans le 6.6.7, faire tout l'exercice sur
une seule page ») : a), b) et c) sont à l'écran dès l'ouverture, comme sur la
fiche, et UN SEUL « Vérifier » corrige le b) et le c) ensemble. Les portes ont
disparu : le b) n'attend plus l'exécution du a), le c) n'attend plus
« Passer au c) » (`pfqVersC`, `pfqSuiteBtn` et `q.etape` sont retirés ; une
question rangée avant, qui porte encore `etape`, se redessine sans rien
perdre). « Exécuter » du a) remplit la console et efface son bouton SANS
redessiner l'écran : ce que l'élève a déjà écrit au b) ou au c) reste.
**Une case encore ouverte et vide bloque toute la vérification** : rien ne
part au modèle, rien ne rougit, et le message nomme la case qui manque. Le
verdict (`pfqVerdict`, qui remplace `pfqVerdictB`, toujours sans réseau pour
le banc) est posé **case par case** : une case juste ne rougit jamais à cause
de l'autre ; le commentaire porte une ligne par case (`fb-ok` / `fb-ko`), et
celle du modèle reste verte quand c'est juste, rouge quand c'est faux. En
entraînement, les deux cases se figent et la correction de chaque case fausse
s'écrit en vert ; en soutien, la case juste se fige en bleu (elle compte), la
fausse rougit et reste ouverte (« Revérifier »), et seule la case encore
ouverte repart — le b) déjà juste ne retourne pas au modèle. Sans verdict du
modèle (réseau, erreur), RIEN n'est jugé, pas même le c) : la page ne pose
pas une demi-note. Le banc jsdom a suivi : l'écran complet dès l'ouverture,
un seul bouton, les cases vides (les deux, puis le c) seul), le trajet juste
en un clic, b) juste à côté d'un c) faux, et le soutien dans les deux sens.

---

## {python-for-images} — les images de f de dixième en dixième (6.6.10, Boucle for in range ; BONUS jusqu'à la version 703)

**L'exercice 10 du carnet sur la boucle.** {python-for-images} (Seconde,
6.6.10, APP_VERSION 448 — de 437 à 447, toutes prises sur `main` pendant ses bancs —, demande de Turquet, octobre 2026 : « en seconde dans
le sous-thème "boucle for in range", créer un exercice qui suit les images
jointes ; respecter les consignes de présentation des autres exercices d'algo
du sous-thème input ; mettre le dessin en premier ; dans la définition ne rien
rajouter de plus, ainsi que dans les coups de pouce éventuels ; respecter les
couleurs et présentations des exercices du sous-thème input ; ne rien écrire
dans le cadre de la console ; mettre bonus dans le titre ») : la photo de
l'élève penché sur son clavier, puis « Soit la fonction f(x) = x² − 6x + 3.
Faire un programme qui affiche les images pour x = 0 puis 0,1 puis 0,2 … de
dixième en dixième jusqu'à 1, de la façon suivante : L'image de 0 par f est
… », et deux coups de pouce. Écrit en 6.6.6, il a croisé à la fusion de `main`
{python-for-depart-fin}, mis en ligne pendant ses bancs sous le même numéro :
l'exercice en ligne garde sa place, puis {python-trois-des}, {python-for-moyenne-notes} et
{python-for-multiples} (inséré en 6.6.7, il a décalé les deux autres en 6.6.8
et 6.6.9) : celui-ci ferme le sous-thème en 6.6.10, et les contrôles des
exercices en ligne qui exigeaient de FERMER le 6.6 exigent désormais leur rang. Rien n'est renuméroté.

**« Bonus » est dans le TITRE** (`TESTS[…].name` commence par « Bonus : »),
comme {python-trois-des} et {python-for-moyenne-notes} devant lui — ceux du 6.4 et du 6.5 ne le
disaient que dans leur description, et le sous-thème dans son nom. Le
contrôle l'exige.

**La présentation est celle de {python-for-nom}** : la photo seule dans
`#pfiInstr` (découpée dans la capture, WebP de 9 Ko, `PFI_IMG`) ; la
question dans un cadre `.pyn-etape`, en gras, qui enveloppe les coups de
pouce, la cellule, « Exécuter » et la console ; la fonction en grand,
centrée, comme sur la fiche (`.pfi-fonction`, les lettres en `<i>`) ; la
sortie attendue en chasse fixe (`pre.pfi-sortie`, au caractère près, le
double espace de « 1  par » compris). Aucune définition (exception
déclarée, `pythonAvant.sans`) ; la console vide reste un cadre vide
(`#pfiConsole` rejoint `content:none`). **Les deux coups de pouce sont
ceux de la fiche, mot pour mot** — seul « bloucle » est corrigé —, en chasse
fixe comme sur la capture, le code du second colorié comme le carnet
(`for`, `in`, `range` en vert gras, `=` et `/` en violet) ; le rappel
(`RAP_PFI`) ne dit qu'eux.

**Le juge (`pfiDiag`) lit les NOMBRES affichés, jamais le texte** :
l'interpréteur du 6.4.5 a les flottants de CPython (`0.2**2-6*0.2+3` →
`1.8399999999999999`), si bien qu'une comparaison de texte refuserait
`x*x`, juste. Il faut 11 lignes ; la k-ième donne k/10 (premier nombre) puis
son image (dernier nombre), à 10⁻⁶ près, dans la phrase de la fiche
(« L'image de # par f est # », l'apostrophe, les espaces et un « : » final
tolérés) ; et une boucle `for` dans le programme. Nommés : `range(10)` qui
s'arrête à 0.9, `x` non divisé par 10 (de 0 à 10), `x*2` pris pour le carré,
une mauvaise image, l'image sans son `x`, la phrase absente, les lignes
vides, les 11 print à la main ; et avant l'exécution, `^` ou `²` pour le
carré, `6x` sans `*`, `range` à pas décimal, `round(…, 2)`, `def` et `while`
— que cette page n'exécute pas : le dire vaut mieux qu'une IndentationError
qui accuse le décalage —, `f(x)` sans fonction, un `input`.

**La séance** : la fiche épinglée (x² − 6x + 3), puis d'autres fonctions
du second degré (`PFI_F`, `[a, b, c]`) tirées par `distinctes()` ;
`dmNbQuestions()` l'allonge. Le programme voyage dans `q.prog` et compte
pour UNE case (`pts-case`). Pas de correction au fil de la frappe
(`soutienEnDirect.sans`), pas de bouton des tables. Contrôle :
`pythonForImages` (banc principal) — la place, le titre, le tirage
(300 séances), le juge sur 5 copies justes et 19 fausses, chacune avec le
mot qui la nomme, l'écran tenu aux consignes, les copies juste, fausse et
vide, le soutien qui ne révèle rien, et les modèles comparés à un vrai
CPython. La visite universelle (section 9) l'ouvre dans les deux modes.

**Puis « Bonus » a quitté le titre** (Turquet, novembre 2026 : « en seconde pour
les exercices 6.6.11 et 6.6.13 supprimer le mot bonus du titre » ; APP_VERSION
703 — 701 et 702 pris sur `main` pendant les bancs). Comme au 6.7.4 : le titre et la description perdent « Bonus », et
rien d'autre — l'exercice n'a jamais porté le drapeau `bonus` d'un devoir, seul
le mot change. Le banc, qui exigeait « Bonus » dans le titre, exige maintenant
qu'il n'y soit plus (titre ni description). Le numéro est aujourd'hui 6.6.11.

## {python-for-table} — la table de 3, puis la table de 7 (6.6.11, Boucle for in range)

**L'exercice 8 du carnet.** {python-for-table} (Seconde, 6.6.11, demande de
Turquet, octobre 2026, avec la même consigne que les autres fiches du
sous-thème : présentation du sous-thème Input, dessin en premier, rien
d'ajouté à la définition ni aux coups de pouce, rien dans la console). a)
« Faire un programme qui affiche la table de 3 comme ci-dessous », l'exemple
de la fiche à chasse fixe (« 3 fois 1 est égal à 3 » … « ainsi de suite » …
« 3 fois 9 est égal à 27 »), deux coups de pouce repliés (la boucle de 1 à
9, le print) ; b) « Faire un programme qui affiche la table de 7 », sans
coup de pouce. Préfixe `ptm`. Il ferme le sous-thème, en 6.6.11, derrière
{python-for-images} : rien n'est renuméroté — `main` a réordonné le 6.6 et
ajouté cinq exercices pendant le travail (trois fusions de `main`, la version
passée de 437 à 449) ; chaque fois, la page de `main` a été reprise TELLE
QUELLE et l'exercice y a été réinséré, plutôt que de démêler des conflits où
deux blocs ajoutés au même endroit s'entrelaçaient. Le contrôle de
{python-for-images}, qui exigeait de FERMER le sous-thème, exige désormais
sa place (6.6.10, derrière {python-for-moyenne-notes}).

**Deux choix demandés à Turquet, pas devinés.** La capture n'avait AUCUN
dessin : le serpent qui tape un programme (`PHM_IMG`, du 6.5.3) est repris
— l'image est réutilisée, pas recopiée. Et a) et b) sont sur le MÊME écran,
comme sur la fiche : une seule question, deux cases (`pts-case`), deux
cellules, deux « Exécuter », deux consoles. Pas de tirage, donc ni
`distinctes()` ni `dmNbQuestions()` — la leçon du 6.6.4.

**Le juge lit ce que la console AFFICHE** (`ptmDiag`, par table) : neuf
lignes « t fois k est égal à t×k », k de 1 à 9, lues sans accents, sans
majuscules ni espaces doublés — `print("3 fois ", k, …)`, le coup de pouce
de la fiche, en écrit deux, et c'est juste. Puis une boucle `for` exigée.
Nommés : rien d'affiché, la table qui commence à 0 (`range(10)`), qui
s'arrête à 8 (`range(1,9)` — « range s'arrête AVANT »), l'autre table (la
table de 3 recopiée au b)), un résultat faux, une ligne qui n'a pas la forme
de la fiche, des lignes vides, les neuf print à la main, un input, et les
erreurs de boucle du 6.4.5. Une partie juste reste BLEUE à côté d'une
fausse ; une cellule vide reçoit le modèle en vert sans rougir ; en soutien,
le diagnostic de chaque partie s'affiche, préfixé a) ou b), sans le modèle.

**Bancs.** jsdom (`pythonForTable`, déclaré dans `tests/profils.js`) : la
place, le juge (3 copies justes, 11 fausses chacune avec son mot), l'écran
tenu aux consignes (dessin seul en tête, deux cadres en gras, l'exemple, deux
coups de pouce repliés au a) et aucun au b), cellules et consoles vides,
rappel réduit aux coups de pouce), les copies juste, fausse, vide et mixte,
le soutien, et les modèles comparés à CPython. Pas de section propre au banc
navigateur : la visite universelle (section 9) l'ouvre dans les deux modes.

---

## {python-tables-multiplication} — afficher les tables de 2 à 9 (6.6.12, Boucle for in range ; BONUS jusqu'à la version 703)

**L'exercice 12 du carnet.** {python-tables-multiplication} (Seconde, 6.6.12,
APP_VERSION 455 — 6.6.6 à 6.6.11 et les versions 437 à 449 pris sur `main`
pendant les bancs, par {python-for-depart-fin}, {python-for-multiples},
{python-trois-des}, {python-for-moyenne-notes}, {python-for-images},
{python-for-table} et la Première —, demande de Turquet, octobre 2026 : « en seconde dans le sous
thème "boucle for in range", créer un exercice qui suit les images jointes ;
respecter les consignes de présentation des autres exercices d'algo du
sous-thème input ; mettre le dessin en premier ; dans la définition ne rien
rajouter de plus, ainsi que dans les coups de pouce éventuels ; respecter les
couleurs et présentations des exercices du sous-thème input ; ne rien écrire
dans le cadre de la console ; mettre bonus dans le titre ») : le bandeau
« JUST CODE IT. », puis « **Faire** un programme qui affiche toutes les tables
de **la table de 2 jusqu'à la table de 9** », et UN coup de pouce — « On
pourra utiliser une double boucle », `for l in range ( 2 , 10 ):`, puis,
décalés, `for k in range ( 1 , 10 ):` et `print (...`, au caractère près.
Il vient derrière {python-for-table} (6.6.11) : rien n'est renuméroté. Le
contrôle de {python-for-table} exigeait de FERMER le sous-thème : il exige
désormais de suivre {python-for-images}. Six fusions de `main` en une
journée : à chaque fois, une session voisine avait mis en ligne le numéro et
la version d'ici. Les dernières ont été REFAITES à partir des fichiers de
`main` (l'écran et le moteur, copiés du même {python-for-nom} que ceux des
voisins, s'entremêlaient ligne à ligne dans la fusion automatique) ; la
version a sauté à 455 pour ne plus heurter celles que les sessions voisines
prennent une à une ; et le contrôle d'ici n'exige plus de FERMER le 6.6,
seulement de suivre {python-for-table} : le sous-thème grandit chaque jour. Pendant les
bancs, {python-for-renommer} est passé en 6.6.2 (l'ordre du carnet) : le
contrôle d'ici épingle ce nouvel ordre. « Bonus » est dans le NOM (`TESTS`), le
titre que montrent le menu et le bilan — le sous-thème « Bonus » (6.4) n'a pas
été choisi : la demande nomme le 6.6.

**Le moteur est celui du 6.6.2** ({python-for-nom}) : le dessin seul dans
`#pmtInstr` (découpé dans la capture — le fond noir est le sien, rien à
détourer —, WebP de 10 Ko, `PMT_IMG`) ; la question dans un cadre
`.pyn-etape`, en gras, qui enveloppe le coup de pouce replié, la cellule,
« Exécuter » et la console ; aucune définition (exception déclarée,
`pythonAvant.sans`) ; la cellule sans texte d'attente et la console vide
(`#pmtConsole` rejoint la règle `content:none`). Le rappel (`RAP_PMT`) ne dit
que le coup de pouce. « jusqu'a » est corrigé en « jusqu'à » (les coquilles
se corrigent, rien ne s'ajoute). Pas de bouton des tables : il donnerait la
console attendue (`TABLES_SANS`).

**L'interpréteur sait déjà les for imbriqués** : `ptrDerouler` (6.4.5) déroule
le for du dehors, et celui du dedans devient à son tour le premier for de
tête — 8 + 72 = 80 tours, loin de `PTR_MAX_TOURS`.

**Le juge (`pmtDiag`) lit ce que la console affiche**, ligne par ligne : un
calcul (trois nombres, le produit en dernier — « 2 x 3 = 6 », « 2 * 3 = 6 »,
« 3 x 2 = 6 » passent), un produit seul, ou la table entière sur une ligne
(ses neuf produits) ; une ligne sans calcul (« Table de 2 ») est un titre, et
passe. Les tables de 2 à 9, dans l'ordre, chacune de 1 à 9 — **ou de 1 à 10**,
la table apprise à l'école : ce n'est pas une faute, c'est un arbitrage nommé.
Nommés, en essayant chaque borne de range décalée d'un cran : la table de 1 ou
de 3 en tête, celle de 8 ou de 10 en dernier, le multiplicateur 0, l'arrêt à
« x 8 », les deux boucles échangées (les calculs rangés par multiplicateur) ;
puis le résultat faux (l'addition l + k est nommée), le calcul sans résultat,
rien d'affiché, un input, les erreurs de boucle du 6.4.5, et les 72 print à
la main (il faut une boucle for). Sinon, la première ligne qui s'écarte est
citée à côté de celle qu'on attendait.

**La séance est la fiche, et elle seule** : une question, rien à tirer — ni
`distinctes()` ni `dmNbQuestions()`, comme {python-for-erreur}. Le programme
voyage dans `q.prog` et compte pour une case (`pts-case`). Pas de correction
au fil de la frappe (`soutienEnDirect.sans`). Banc jsdom
(`pythonForTables`, déclaré dans `tests/profils.js`) : la place et « Bonus »
dans le nom, le juge sur sept copies justes et quinze fausses (chacune avec le
mot qui la nomme), l'écran tenu aux consignes (dessin seul, énoncé et coup de
pouce au caractère près, cellule et console vides), la copie juste, fausse,
vide, le soutien qui explique sans révéler, et le modèle comparé à un vrai
CPython. Pas de section propre au banc navigateur : la visite universelle
(section 9) l'ouvre dans les deux modes.

---

**Puis « Bonus » a quitté le titre** (Turquet, novembre 2026 : « en seconde pour
les exercices 6.6.11 et 6.6.13 supprimer le mot bonus du titre » ; APP_VERSION
703 — 701 et 702 pris sur `main` pendant les bancs). Comme au 6.7.4 : le titre et la description perdent « Bonus », et
rien d'autre — l'exercice n'a jamais porté le drapeau `bonus` d'un devoir, seul
le mot change. Le banc, qui exigeait « Bonus » dans le titre, exige maintenant
qu'il n'y soit plus (titre ni description). Le numéro est aujourd'hui 6.6.13.

## {python-samoussa} — le prix des samoussas (6.7.1, Condition if else)

**L'exercice 3 du carnet sur la condition.** {python-samoussa} (Seconde,
6.7.1, APP_VERSION 457 — 449 à 456 pris sur `main` pendant les bancs —, demande de Turquet, octobre 2026 : « en seconde dans
le sous-thème "condition if else", créer un exercice qui suit les images
jointes ; respecter les consignes de présentation des autres exercices d'algo
du sous-thème input ; mettre le dessin en premier ; dans la définition ne rien
rajouter de plus, ainsi que dans les coups de pouce éventuels ; respecter les
couleurs et présentations des exercices du sous-thème input ; ne rien écrire
dans le cadre de la console ; mettre bonus dans le titre », puis, pendant le
travail : « ne pas écrire bonus dans le titre ») : le serpent « Donne à mouin
un samoussa », puis « Le prix d'un samoussa est de 1.20 € si on en prend
moins de 10 et il est de 0.80 € à partir de 10 samoussas. Faire un
programme » et ses trois puces (l'input dans la variable entière `nombre`,
le Si … Alors, le sinon), et trois coups de pouce. **Le sous-thème 6.7
« Condition if else » n'existait pas** : il est créé EN DERNIER dans le
thème, rien n’est renuméroté. Les neuf contrôles du 6.6 qui exigeaient que
leur sous-thème soit « le dernier du thème » exigent désormais qu'il soit le
sixième. **Pas de « Bonus »** : ni dans le titre, ni dans la description ;
le contrôle l'exige (le contraire du 6.6.10).

**La présentation est celle de {python-for-images}** : le dessin seul dans
`#psmInstr` (découpé dans la capture, détouré depuis les bords, WebP de
17 Ko, `PSM_IMG`) ; l'énoncé dans un cadre `.pyn-etape`, en gras, qui
enveloppe les coups de pouce, la cellule, « Exécuter » et la console. Le
texte est celui de la fiche — « 1.20 € » avec son point, comme elle l'écrit —,
seule coquille corrigée : « le nombre de samoussas ». Aucune définition
(exception déclarée, `pythonAvant.sans`) ; la console vide reste un cadre
vide (`#psmConsole` rejoint `content:none`). **Les trois coups de pouce sont
ceux de la fiche, mot pour mot** : les deux premiers en chasse fixe,
coloriés comme le carnet (`int`, `input`, `if`, `else`, `print` en vert
gras, les chaînes en rouge, `=`, `<` et les points de suspension en violet),
le troisième en phrases, ses formules en gras. Le rappel (`RAP_PSM`) ne dit
qu'eux.

**L'exécution est celle de `pyRun`**, qui sait `if / elif / else` depuis le
6.4 ; la console pose la question du programme et l'élève y répond (le
dialogue du 6.3.9). Tab décale de quatre espaces, Entrée après « : » décale
la ligne suivante (`psmTouche`, le geste de `pfnTouche`, mais qui enregistre
dans SA question).

**Le juge (`psmDiag`) lit le prix AFFICHÉ** sous quatre réponses que l'élève
ne connaît pas (`psmEx` : sous le seuil, le seuil lui-même, au-dessus, juste
sous le seuil), à 1e-6 près — le prix seul ou avec une phrase, `1.2` ou
`1.20`, `elif` au lieu de `else`, tout passe. La fiche NOMME ses variables :
la réponse va dans `nombre`, entière (`int`), le prix dans `prix`. Nommés :
`float` au lieu de `int`, l'input sans `int` (le texte qu'on ne compare pas),
`1,20`, `=` dans le test, `If` en majuscule, pas de `if`, un cas qui
n'affiche rien (un print oublié dans une branche), le seuil compté du mauvais
côté (`<= 10` : 10 samoussas coûtent déjà 0.80 €), les prix échangés,
toujours le même prix, le prix d'UN samoussa, `"prix"` entre guillemets, le
prix non rangé dans `prix`, deux input, `round`, `nombre` renommé, les
deux-points et le retrait.

**La séance** : la fiche épinglée (1.20 €, 0.80 €, 10), puis d'autres prix et
d'autres seuils (`PSM_PRIX`, `[prix sous le seuil, prix à partir du seuil,
seuil]`, seuil ≥ 5 pour qu'on puisse juger en dessous) tirés par
`distinctes()` ; `dmNbQuestions()` l'allonge. Énoncé et coups de pouce
suivent les prix de la question ; le rappel garde ceux de la fiche. Le
programme voyage dans `q.prog` et compte pour UNE case (`pts-case`). Pas de
correction au fil de la frappe (`soutienEnDirect.sans`), pas de bouton des
tables. Contrôle : `pythonSamoussa` (banc principal) — la place et le titre
sans « Bonus », le tirage (300 séances), le juge sur 5 copies justes et 21
fausses, chacune avec le mot qui la nomme, l'écran tenu aux consignes, le
dialogue de la console, les copies juste, fausse et vide, le soutien qui ne
révèle rien, et les modèles comparés à un vrai CPython. La visite
universelle (section 9) l'ouvre dans les deux modes.

---

## {python-for-couples} — BONUS : tous les couples d'entiers (a ; b) (6.6.13, Boucle for in range)

**L'exercice 12 du carnet.** {python-for-couples} (Seconde, 6.6.13, APP_VERSION
460 — 437 à 455 pris par les sessions voisines du même jour, et les 6.6.6
à 6.6.12 par {python-for-depart-fin}, {python-for-multiples},
{python-trois-des}, {python-for-moyenne-notes}, {python-for-images},
{python-for-table} et {python-tables-multiplication} pendant les bancs ;
la 460 est prise large, pour ne plus courir après —, demande de Turquet, octobre 2026 : « en seconde dans le sous-thème
"boucle for in range", créer un exercice qui suit les images jointes ;
respecter les consignes de présentation des autres exercices d'algo du
sous-thème input ; mettre le dessin en premier ; dans la définition ne rien
rajouter de plus, ainsi que dans les coups de pouce éventuels ; respecter les
couleurs et présentations des exercices du sous-thème input ; ne rien écrire
dans le cadre de la console ; mettre bonus dans le titre ») : « **Faire** un
programme qui affiche tous les couples d'entiers possibles ( a ; b ) avec a et
b entre 0 et 2 », l'exemple de la fiche ((0 ; 0), (1 ; 0), (2 ; 0), (0 ; 1),
(1 ; 1) … jusqu'à (2 ; 2)) et un coup de pouce : « On pourra utiliser une
double boucle » et son squelette `for l in range ( 3 ):` / `for k in range ( 3 ):`
/ `print (...`. Il suit {python-tables-multiplication} dans le sous-thème 6.6, et son
contrôle exige de le SUIVRE, pas de fermer le sous-thème : un exercice
ajouté derrière lui ne le casse pas. Le titre commence par « Bonus : », comme les descriptions des
exercices bonus du thème — et le contrôle l'exige.

**La présentation est celle du 6.6.3** ({python-for-nom}) : la question en
gras dans son cadre `.pyn-etape`, qui enveloppe l'exemple (dans la mise en
page en chasse fixe de la fiche, `.pfc-exemple`), le coup de pouce replié
vert clair (`pyPoucesHTML`, son squelette dans `.pvo-pouce-code`), la cellule
sans texte d'attente, « Exécuter » et la console — vide, `#pfcConsole` rejoint
la règle `content:none`. **LA CAPTURE N'A NI DESSIN NI DÉFINITION** (seul le
crayon de l'en-tête de la fiche) : l'écran n'en a pas, l'énoncé du haut reste
vide et se masque (`.mp-instr:empty`), l'exception est déclarée
(`pythonAvant.sans`), et le rappel (`RAP_PFC`) ne redit que le coup de pouce.
Coquilles corrigées, rien d'ajouté : « couples d'entiers possibles »,
« (2 ; 2) ».

**Le juge (`pfcDiag`) lit ce que la console AFFICHE**, sans exiger l'ordre de
l'exemple (c'est un exemple) ni les parenthèses : une ligne par couple, deux
entiers par ligne, chaque couple de l'intervalle une fois et une seule. Le
programme doit contenir une boucle for — les neuf print à la main sont
refusés en le disant ; une boucle simple (`print(i%3, i//3)`) passe, la fiche
dit « on POURRA ». Nommés : rien d'affiché, tout sur une ligne, `"(k ; l)"`
entre guillemets (affiché tel quel), une ligne sans couple, un couple hors de
l'intervalle, un couple en double, des couples manquants (un est cité, avec le
compte), un input, une variable inconnue (`print(a, b)` sous `for k`/`for l`),
les erreurs de boucle du 6.4.5. L'interpréteur est celui du 6.4.5 :
`ptrDerouler` déroule la boucle extérieure, puis l'intérieure au tour suivant
— rien n'est ajouté.

**La séance** : la fiche épinglée (de 0 à 2), puis d'autres bornes (`PFC_BORNES`
: 0–3, 1–3, 1–4, 0–4, 2–5) tirées par `distinctes()` ; `dmNbQuestions()`
l'allonge. L'exemple et le coup de pouce suivent les bornes (`range ( 1,4 )`
quand on part de 1). Pas de correction au fil de la frappe
(`soutienEnDirect.sans`), pas de bouton des tables. Banc jsdom
(`pythonForCouples`) : la place et le titre « Bonus », le tirage (300
séances), le juge sur cinq copies justes et quinze fausses, l'écran tenu aux
consignes, la copie juste, fausse et vide, le soutien qui ne révèle rien, et
les modèles comparés à un vrai CPython. Pas de section propre au banc
navigateur : la visite universelle (section 9) l'ouvre dans les deux modes.

---

## {python-if-else} — la condition if … else (6.7.1, Condition if else)

**Un sous-thème neuf, et la fiche « 1/ Définition d'une condition if age <
18 : … else … ».** {python-if-else} (Seconde, 6.7.1, APP_VERSION 461 — 449 à 460 pris sur `main` pendant les bancs —, demande
de Turquet, octobre 2026 : « en seconde dans le sous thème "condition if
else", créer un exercice qui suit les images jointes. Il faudra respecter
les consignes de présentation des autres exercices d'algo du sous-thème
"input". mettre le dessin en premier, dans la définition ne rien rajouter
de plus ainsi que dans les coups de pouce éventuels […] ne rien écrire dans
le cadre de la console » ; « mettre bonus dans le titre », aussitôt repris :
« ne pas écrire bonus dans le titre »). Le sous-thème 6.7 « Condition if
else » n'existait pas au départ de la branche ; **pendant les bancs,
{python-samoussa} l'a créé sur `main`** (même nom, même numéro). À la
fusion, la fiche « 1/ Définition » l'ouvre en 6.7.1, et {python-samoussa}
passe en 6.7.2 — son contrôle de place exige désormais de suivre
celui-ci ; rien d'autre n'est renuméroté.

**La présentation est celle du 6.6.6** : le dessin de la fiche (le serpent
boudeur, « Si tu travailles alors je suis content sinon je fais la tête »,
découpé tel quel avec son fond crème, WebP de 16 Ko, `PCE_IMG`) dans
`#pceFig`, EN PREMIER et à chaque question ; la définition dans `#pceAvant`
(le cadre orange `.pii-def`), au PREMIER écran seulement, en ses deux
colonnes comme la capture — le code colorié (if/else en vert gras, `<` en
violet, 18 en vert, les textes en rouge), « signifie: », la traduction
si … alors … sinon. Rien n'y est ajouté ; seule la coquille « Tu est
mineur. » du côté Python devient « Tu es mineur. », comme sa traduction.
Puis la question dans un cadre `.pyn-etape` EN GRAS (« Faire un programme »,
les deux puces, « Rappel: … = int ( input (" ... ")) »), qui enveloppe les
DEUX coups de pouce repliés (mot pour mot, à la variable et au seuil de la
question), la cellule, « Exécuter » et la console. Cellule sans texte
d'attente, console vide (`#pceConsole` rejoint `content:none`). La console
pose la question du programme et l'élève y répond (le dialogue du 6.3.4).
Le rappel (`RAP_PCE`) ne dit que la définition.

**Le juge (`pceDiag`) EXÉCUTE la copie sous quatre réponses** que l'élève ne
voit pas : seuil − 3, seuil − 1, le seuil, seuil + 5. Il exige un input rangé
dans la variable de la question, ENTIER, avec sa question ; un `if` et un
`else` ; et à chaque exécution UNE ligne, la bonne phrase (casse, espaces,
guillemets et point final indifférents). Nommés : `If`/`Else` en majuscule,
`=` dans le if, input sans int (« Python ne compare pas un texte avec
18 »), float, aucune ou deux questions, la mauvaise variable, l'invite
vide, les guillemets typographiques, les deux phrases affichées (print hors
du bloc), rien affiché au-dessus du seuil (le else oublié), les phrases
inversées, `<=` (le seuil dit « mineur »), un autre nombre dans la
condition, une phrase fausse, et la copie juste écrite avec deux if sans
else. À la vérification, la console montre l'exécution sur la réponse qui
a trahi la copie (« la page a répondu « 18 » »).

**La séance** : la fiche épinglée (age, 18), puis d'autres situations
(`PCE_SITUATIONS` : note/10, taille/140, température/0, heure/12,
points/100) tirées par `distinctes()` ; `dmNbQuestions()` l'allonge. Le
programme voyage dans `q.prog` et compte pour UNE case. Pas de correction
au fil de la frappe (`soutienEnDirect.sans`), pas de bouton des tables.
Contrôle : `pythonIfElse` (banc principal) — la place, le titre sans
« Bonus », le tirage (300 séances), le juge sur 4 copies justes et 17
fausses, l'écran (dessin en premier, définition et énoncé mot pour mot,
coups de pouce repliés, cellule et console vides, la console qui pose la
question), les copies juste, fausse et vide, le soutien qui ne révèle rien,
et les modèles comparés à un vrai CPython sous les quatre réponses (un
`input` de remplacement écrit la réponse, comme la console de la page).

**Puis le programme est DONNÉ, et l'élève n'écrit que les textes entre
guillemets** (6.7.1, version 752 — 751 prise sur `main` pendant les bancs —, demande de Turquet, novembre 2026 : « en
seconde dans le 6.7.1, demander uniquement aux élèves de compléter les textes
entre guillemets dans le programme qui sera donné, avec des pointillés entre
les guillemets. On acceptera des fautes d'orthographe, des textes similaires,
des majuscules ou des caractères en trop ou en moins »). La cellule libre, les
deux coups de pouce et le « Rappel: … int ( input (…)) » de l'énoncé partent :
le programme s'affiche colorié (`pceProgHTML`, la chasse et les trous
`.pch-in` du 6.1.14), `age = int(input("........"))`, le `if`, les deux
`print ("........")`. Le dessin et la définition ne bougent pas ; l'énoncé
dit « Compléter le programme : écrire les textes entre les guillemets, à la
place des pointillés. Le programme » puis ses deux puces, qui donnent les
phrases. Trois cases notées par question (`q.t`), « Textes justes » dans
l'en-tête ; « Exécuter » lance le programme complété (`pceProg`), avec le
dialogue de la console.

**Le juge, trou par trou (`pceTrou`).** La question de `input` a sa tournure
libre : elle doit seulement parler de ce qu'on demande — un mot de `S.mq`
(« age », « ans » ; « taille », « mesure », « cm »…), à la tolérance du
thème ou en tête d'un mot plus long (« ages »). Une phrase passe si
`pyTexteProche` la trouve semblable (casse, accents, fautes, caractères en
trop ou en moins), ou — les « textes similaires » — si elle porte tous les
mots clés de sa phrase (`S.ko` / `S.kn` : « mineur » ; « pas » et
« moyenne ») sans aucun de ceux de l'autre (`pceMot`, la tolérance de
`pyMotDans` ou le mot en tête d'un plus long : « mineure ») : « Vous êtes
mineur », « mineur » seul, « Tu es mineure !!! » passent. Le bord opposé
tient : une phrase plus proche de l'AUTRE est refusée et nommée (« … est la
phrase du else »). Un trou vide ne rougit jamais ; en entraînement, il
reçoit son texte en vert, et une copie fausse voit le programme qui convient
écrit en vert dessous ; en soutien, les cases justes restent bleues, la faute
est dite, rien n'est révélé. `pceDiag` (le juge qui exécutait la copie) est
retiré avec la cellule.

Contrôle : `pythonIfElse` (banc principal) réécrit — le tirage et les textes
du modèle, le juge trou par trou sur des textes justes et faux (et les
situations note, température, heure), l'écran (le programme donné ligne par
ligne, les pointillés, plus de cellule ni de coup de pouce), le dialogue de
la console sur le programme complété, trois cases justes qui valent 3, le
faux, le vide et le soutien ; `pythonTextesSemblables` juge désormais les
phrases dans leurs trous. La comparaison des modèles à CPython reste.

**Puis l'élève TESTE le programme : un âge mineur, un âge majeur** (6.7.1,
version 760 — 755 à 759 pris sur `main` pendant la pause —, demande de Turquet, novembre 2026 : « demander d'exécuter avec un
âge mineur et un âge majeur pour tester le programme »). L'énoncé finit par
« Puis exécuter le programme pour le tester : une fois avec un âge mineur, une
fois avec un âge majeur » (`S.to` / `S.tn`, à la situation : « une note plus
petite que 10 », « une température négative »…). Sous « Exécuter », deux
essais à cocher (`#pceTests`) se cochent SEULS quand une exécution va au bout
avec une réponse entière de la branche — sous le seuil, puis le seuil ou
au-dessus ; ils voyagent dans `q.ex` et se remettent à faire dès qu'un texte
change. « Vérifier » n'est PAS fermé tant que les essais manquent : les bancs
génériques (notes, pause) mènent chaque exercice sans répondre aux questions
de la console, et un verrou les aurait laissés à la porte ; à la place, une
copie juste rappelle l'essai oublié (« La prochaine fois, teste aussi le
programme avec un âge majeur. »). Contrôle : `pythonIfElse`, section 4 —
l'énoncé, les deux coches (12 puis 18), la remise à zéro sur un texte changé,
« abc » qui ne coche rien, le rappel ; éprouvé par sabotage (la coche jamais
posée rougit le contrôle).

## {python-if-plus-grand} — le plus grand des deux nombres (6.7.3, Condition if else)

Demande de Turquet (octobre 2026) : « en seconde dans le sous thème
"condition if else", créer un exercice qui suit les images jointes […]
respecter les consignes de présentation des autres exercices d'algo du
sous-thème "input". Mettre le dessin en premier, dans la définition ne rien
rajouter de plus ainsi que dans les coups de pouce éventuels […] ne rien
écrire dans le cadre de la console. » Le sous-thème n'existait pas quand
l'exercice a été écrit, et une autre branche l'a créé en même temps avec
{python-samoussa}, puis {python-if-else} est venu l'ouvrir : à la fusion,
celui-ci passe **derrière eux, en 6.7.3** — rien n'est renuméroté.

**La présentation est celle de {python-for-nom}** : le dessin seul dans
`#pxyInstr` (les deux serpents, « Je suis le plus grand ! », découpé dans la
capture, le fond crème rendu transparent depuis les bords, WebP de 19 Ko,
`PXY_IMG`) ; la question dans un cadre `.pyn-etape`, en gras, qui enveloppe
les deux coups de pouce, la cellule, « Exécuter » et la console. **L'énoncé
est celui de la fiche, mot pour mot**, son « Rappel » compris (il fait partie
de l'exercice, pas d'une définition : sa ligne garde les graisses de la
fiche, `.pxy-rappel`). Deux coquilles corrigées, rien d'ajouté : « un nombre
décimal » (la fiche écrit « décimale ») et la parenthèse fermante qui
manquait au coup de pouce 1. Aucune définition (exception déclarée,
`pythonAvant.sans`), le rappel de cours (`RAP_PXY`) ne redit que le Rappel
de la fiche ; la console vide reste un cadre vide (`#pxyConsole` rejoint
`content:none`).

**Le juge (`pxyDiag`) « teste plusieurs fois » à la place de l'élève** :
la copie s'exécute sous quatre paires (`PXY_EX`) — le plus grand en second,
en premier, deux négatifs, deux égaux. Il faut deux `input` avec leur
question, les réponses rangées EN NOMBRES dans les deux variables de
l'énoncé, et une sortie qui porte le plus grand et jamais le plus petit (le
texte de la phrase est libre, le nombre seul suffit). Nommés : `float`
oublié (la variable contient un texte), `int` (3.5 refusé), la virgule
française, une ou trois questions, l'input muet, une autre variable que
celle de l'énoncé, les deux nombres affichés, le plus petit affiché, la
variable entre guillemets, un print juste dans une seule branche, rien
d'affiché, les guillemets typographiques.

**La séance** : la fiche épinglée (`x` et `y`), puis d'autres paires de
variables (`PXY_VARS`) tirées par `distinctes()` ; `dmNbQuestions()`
l'allonge. Le programme voyage dans `q.prog` et compte pour UNE case
(`pts-case`). Pas de correction au fil de la frappe (`soutienEnDirect.sans`),
pas de bouton des tables. Contrôle : `pythonIfPlusGrand` (banc principal) —
la place, le tirage (300 séances), le juge sur 5 copies justes et 14
fausses, chacune avec le mot qui la nomme, l'écran tenu aux consignes, le
dialogue de la console, les copies juste, fausse et vide, le soutien qui ne
révèle rien, et les modèles comparés à un vrai CPython.

---

## {python-if-cinema} — le prix d'une place de cinéma (6.7.4, Condition if else ; BONUS jusqu'à la version 470)

Demande de Turquet (octobre 2026) : « en seconde dans le sous-thème
condition if else, créer un exercice qui suit les images jointes ; respecter
les consignes de présentation des autres exercices d'algo du sous-thème
input ; mettre le dessin en premier ; dans la définition ne rien rajouter de
plus, ainsi que dans les coups de pouce éventuels ; respecter les couleurs et
présentations des exercices du sous-thème input ; ne rien écrire dans le
cadre de la console ; mettre bonus dans le titre. » C'est l'« Exercice 2 »
du carnet : le serpent au cinéma (« L'acteur est trop beau ! »), puis « Le
prix d'une place de cinéma est de 6 € pour les mineurs et de 9 € pour les
majeurs. Faire un programme qui demande l'âge de l'utilisateur et qui met le
résultat dans la variable entière age ; si l'age est plus petit que 18 alors
il affiche "Tu dois payer 6 €. " et sinon il affiche "Tu dois payer 9€." ».

**Le sous-thème 6.7 « Condition if else » n'existait pas quand cet exercice
a été écrit : il l'a créé, en 6.7.1. Mais {python-samoussa}, {python-if-else}
puis {python-if-plus-grand}, écrits en même temps dans d'autres branches, l'ont
créé eux aussi, et ont été fusionnés les premiers — chaque fois juste avant la
fusion de celui-ci.** Ce qui est en ligne ne se renumérote pas :
{python-if-else} ouvre le 6.7, {python-samoussa} le suit en 6.7.2,
{python-if-plus-grand} en 6.7.3, le cinéma passe en 6.7.4 (APP_VERSION 463 ;
451, 457, 460, 461 puis 462 pris sur `main` pendant les bancs). Les exercices du 6.7 avaient été bâtis sur le même modèle
({python-input-prix}) : git a entrelacé leurs blocs ligne à ligne, si bien
que la fusion n'a pas été résolue conflit par conflit — les quatre fichiers
ont été repris de `main`, et le cinéma regreffé pièce par pièce depuis la
branche, chaque pièce vérifiée identique à sa source. Huit contrôles
d'exercices du 6.6 exigeaient que le 6.6 soit le DERNIER sous-thème : ils
exigent qu'il reste le SIXIÈME (la même adaptation a été faite des deux
côtés).

**La présentation est celle de {python-for-images}** : le dessin seul dans
`#pciInstr` (découpé dans la capture, WebP de 17 Ko, `PCI_IMG`) ; l'énoncé
de la fiche, mot pour mot (« l'age » sans accent compris, et les espaces des
deux phrases à afficher, « 6 €. " » et « 9€." »), dans un cadre `.pyn-etape`
en gras qui enveloppe la cellule, « Exécuter » et la console ; ses deux
puces séparées par un trait, comme sur la fiche. **La fiche n'a ni
définition ni coup de pouce : l'écran n'en a pas** (exception déclarée,
`pythonAvant.sans`), et le rappel (`RAP_PCI`) ne redit que la consigne. La
console vide reste un cadre vide (`#pciConsole` rejoint `content:none`).

**Le dialogue est celui de {python-input-prix}** : « Exécuter » pose la
question du programme dans la console, l'élève y tape l'âge et Entrée. À la
vérification, la console montre deux des exécutions du juge : 15 ans, puis
la frontière, 18 ans.

**Le juge (`pciDiag`) exécute la copie sous quatre âges** (`PCI_AGES` : 15,
30, 17, 18) : une question, rangée dans `age`, ENTIÈRE ; à chaque âge UNE
phrase, « Tu dois payer N € » — lue réduite à ses lettres et chiffres, si
bien que « 9€. », « 9 €. », « 9 euros » et `print("Tu dois payer", 9, "€.")`
valent pareil ; et un `if` dans le programme. **18 ans est la frontière :
à 18 ans on est majeur**, et c'est l'âge qui trahit `age <= 18`. Nommés :
`int` oublié (Python ne compare pas un texte à 18), `float` à la place, la
réponse hors de `age`, l'input muet, aucune ou deux questions, `age <= 18`,
les prix échangés, le même prix à tout âge, les deux phrases à la fois (le
`else` oublié ou le print sorti du bloc), une autre phrase, rien d'affiché à
un âge, un autre prix ; « si », « sinon », « alors » écrits en français ; et
les erreurs d'écriture d'un `if` (les deux-points, le retrait, un `else`
sans `if`) dans les mots de l'interpréteur.

**La séance** : la fiche épinglée (6 € et 9 €), puis d'autres prix
(`PCI_PRIX`, `[mineurs, majeurs]`) tirés par `distinctes()` ;
`dmNbQuestions()` l'allonge. Le programme voyage dans `q.prog` et compte
pour UNE case (`pts-case`). Pas de correction au fil de la frappe
(`soutienEnDirect.sans`), pas de bouton des tables. Contrôle :
`pythonIfCinema` (banc principal) — la place, le titre, le tirage
(300 séances), le juge sur 8 copies justes et 20 fausses, chacune avec le
mot qui la nomme, l'écran tenu aux consignes, le dialogue de la console, les
copies juste, fausse et vide, le soutien qui ne révèle rien, et les modèles
comparés à un vrai CPython. La visite universelle (section 9) l'ouvre dans
les deux modes.

**Puis « Bonus » a quitté le titre, et deux coups de pouce sont venus**
(Turquet, octobre 2026 : « en seconde dans le 6.7.4, enlever bonus du titre et
placer 1 ou deux coup de pouce à la façon des autres coup de pouce » ;
APP_VERSION 470 — 468 et 469 pris sur `main` pendant les bancs). Le titre et la description perdent « Bonus » — l'exercice
n'avait jamais porté le drapeau `bonus` d'un devoir, seul le mot changeait. Les
coups de pouce suivent le 6.7.3 ({python-if-plus-grand}), son voisin le plus
proche : deux `details.pyd-pouce` repliés entre l'énoncé et la cellule — la
forme de l'input (`age = int(input("...texte de la question ..."))`), puis le
squelette `if age < 18 :` / `else :` avec des `print(" ... texte réponse ... ")`
à trous. Ni la phrase « Tu dois payer », ni les prix : ils sont ce que l'élève
écrit. Le rappel (`RAP_PCI`) les reprend après la consigne, comme celui du
6.7.5. Le banc, qui exigeait « Bonus » dans le titre et AUCUN `details`, exige
maintenant l'inverse : pas de « bonus » (titre ni description), deux coups de
pouce fermés, à leur place, dont aucun ne contient « payer » ni un prix.

## {python-if-location} — je loue une voiture (6.7.5, Condition if else)

**L'exercice 6 du carnet sur la condition.** {python-if-location} (Seconde,
6.7.5, APP_VERSION 464 — 449 à 463 prises sur `main` pendant ses bancs —, demande de Turquet, octobre 2026 : « en seconde dans
le sous-thème "condition if else", créer un exercice qui suit les images
jointes ; respecter les consignes de présentation des autres exercices d'algo
du sous-thème input ; mettre le dessin en premier ; dans la définition ne rien
rajouter de plus, ainsi que dans les coups de pouce éventuels ; respecter les
couleurs et présentations des exercices du sous-thème input ; ne rien écrire
dans le cadre de la console ») : le serpent qui tend la clé (« Je loue une
voiture »), le tarif — 100 € la journée, 0,40 €/km pour les 50 premiers
kilomètres, 0,70 €/km au-delà —, puis « Écrire un programme en python qui »
demande le nombre entier de kilomètres dans la variable `kilometre`, calcule
le prix dans la variable `prix` par un if puis un else, et l'affiche ; quatre
coups de pouce. Le sous-thème 6.7 « Condition if else » a été créé sur `main` pendant ses
bancs, et quatre exercices y sont entrés ({python-if-else}, {python-samoussa},
{python-if-plus-grand}, {python-if-cinema}) : celui-ci le ferme en 6.7.5 —
rien n'est renuméroté.

**La présentation est celle du 6.3.9 et du 6.6.10** : le dessin seul dans
`#ploInstr` (découpé dans la capture, 376 × 376, WebP de 17 Ko, `PLO_IMG`) ;
la question dans un cadre `.pyn-etape`, en gras : le tarif à puces, le trait
qui le sépare du programme sur la fiche (`.plo-sep`), puis les trois puces ;
les quatre coups de pouce repliés, la cellule, « Exécuter » et la console.
Aucune définition (exception déclarée, `pythonAvant.sans`) ; la console vide
reste un cadre vide (`#ploConsole` rejoint `content:none`). Dans la cellule,
Tab et Entrée après « : » décalent (`pfnTouche`).

**Les quatre coups de pouce sont ceux de la fiche** — le code du premier et
du second en chasse fixe, colorié comme le carnet (`if`, `else`, `int`,
`input` en vert gras, `<` et `= ....` en violet, les textes en rouge) ; le
rappel (`RAP_PLO`) ne dit qu'eux. **Deux coquilles corrigées, et seulement
elles** : la parenthèse fermante qui manquait au premier (`int (input ( "…" )`
ne s'exécute pas), et le quatrième, qui écrivait `0.7 * ( 50 - kilometre )`
— un prix qui BAISSE au-delà de 50 km : c'est `( kilometre - 50 )`, les
« kilomètres restants » du troisième. Dans l'énoncé, « il calcul » devient
« il calcule » ; les noms de variables restent `kilometre` et `prix`.

**Le juge (`ploDiag`) exécute la copie sous trois kilométrages** (`ploKm` :
le seuil − 13, puis + 37 et + 150) et lit la variable `prix` ET la console
(à 10⁻⁶ près : `0.7*70` vaut `48.99999999999999`, ici comme dans CPython).
Les noms `kilometre` et `prix` sont imposés par la fiche, il les exige ; il
faut un `if` et un `else`. `<=` au lieu de `<` passe (au seuil les deux
formules donnent le même prix), `float(input(…))` aussi. Nommés : la
conversion oubliée, la virgule française, aucun input, pas de if, pas de
else, deux questions, l'input muet, `kilometre` ou `prix` absents, le prix
non affiché, `( 50 - kilometre )`, la même formule dans les deux branches,
tous les kilomètres au second tarif, les premiers kilomètres oubliés, le if
faux, le prix fixe, le else faux — en donnant le kilométrage tapé et ce que
la copie a calculé, jamais le prix attendu.

**La séance** : la fiche épinglée (100 € ; 0,40 € ; 50 km ; 0,70 €), puis
d'autres tarifs (`PLO_TARIFS`) tirés par `distinctes()` ; `dmNbQuestions()`
l'allonge. L'énoncé et les coups de pouce suivent le tarif de la question.
Le programme voyage dans `q.prog` et compte pour UNE case (`pts-case`). Pas
de correction au fil de la frappe (`soutienEnDirect.sans`), pas de bouton
des tables. Contrôle : `pythonIfLocation` (banc principal) — la place, le
tirage (300 séances), le juge sur 4 copies justes et 19 fausses, chacune avec
le mot qui la nomme, l'écran tenu aux consignes, le dialogue de la console,
les copies juste, fausse et vide, le soutien qui ne révèle rien, et les
modèles comparés à un vrai CPython. La visite universelle (section 9)
l'ouvre dans les deux modes.

### {python-if-frais-port} — 6.7.6, les frais de port (sous-thème « Condition if else », v465)

Demande de Turquet (octobre 2026) : « en seconde dans le sous-thème
"condition if else", créer un exercice qui suit les images jointes ;
respecter les consignes de présentation des autres exercices d'algo du
sous-thème "input" ; mettre le dessin en premier ; dans la définition ne
rien rajouter de plus, ainsi que dans les coups de pouce éventuels ;
respecter les couleurs et présentations des exercices du sous-thème input ;
ne rien écrire dans le cadre de la console ». Créé le même jour que
{python-if-else} (6.7.1), {python-samoussa} (6.7.2) et
{python-if-plus-grand} (6.7.3), {python-if-cinema} (6.7.4), puis {python-if-location}
(6.7.5) : il les suit, en 6.7.6 — rien n'est renuméroté.

**La fiche** (« Exercice 4 ») : si la commande est inférieure à 100 €, 10 €
de frais de port, sinon ils sont offerts ; demander le montant dans
`montant`, puis un `if` / `else`. **La présentation est celle du 6.3.8** :
le dessin EN PREMIER (le serpent au colis, découpé dans la capture, détouré,
WebP de 14 Ko, `PCF_IMG`), puis l'énoncé du carnet EN GRAS dans son cadre
`.pyn-etape` — la règle des frais, les trois puces, la note « (Le montant de
la commande est un nombre décimal) » en chasse fixe et le « Rappel » de
`float(input(…))`, qui est DANS l'énoncé de la fiche —, trois coups de pouce
repliés vert clair (`pyPoucesHTML`, le code du second en bloc,
`.pvo-pouce-code`), la cellule, « Exécuter » et la console vide
(`#pcfConsole` rejoint `content:none`). Pas de définition (exception
déclarée, `pythonAvant.sans`) ; le rappel (`RAP_PCF`) ne dit que les coups
de pouce. Coquilles corrigées, rien d'ajouté : « alors il calcule », « un
nombre décimal », la parenthèse fermante du coup de pouce 1.

**Le juge (`pcfDiag`) lit ce que le programme FAIT** : quatre exécutions,
deux montants sous le seuil, deux au-dessus — jamais le seuil lui-même,
« inférieure à » s'y lit des deux façons —, multiples de 1/4 (la page et
CPython écrivent le même nombre). Il faut UN input rangé dans `montant`,
avec sa question, et une ligne qui porte des mots et le montant à payer ;
au-dessus du seuil, jamais montant + frais. Deux `if` au lieu d'un `else`,
le calcul dans le print, une seule ligne `print` après le `if` : acceptés.
Nommés : int au lieu de float, float oublié (le texte qu'on ne compare pas),
la virgule, deux questions, l'input muet, une autre variable, le else
oublié, le print oublié sous le if, les frais jamais ajoutés, toujours
ajoutés, la condition à l'envers, le montant sans phrase, le nombre écrit à
la main, le nom entre guillemets, un mauvais calcul.

**La séance** : la fiche épinglée (100 € / 10 €), puis d'autres seuils et
frais (`PCF_SITUATIONS`) tirés par `distinctes()` ; `dmNbQuestions()`
l'allonge. Une case (`pts-case`), pas de correction au fil de la frappe,
pas de bouton des tables. Contrôle : `pythonIfFraisPort` (banc principal) —
la place, le tirage (300 séances), le juge sur 4 copies justes et 18
fausses, l'écran tenu aux consignes (dessin d'abord, console vide), les
copies juste, fausse et vide, le soutien, et les modèles comparés à un vrai
CPython.

## Jouons à pile ou face — {python-pile-face} (6.7.7, Condition if else)

Demande de Turquet (octobre 2026) : « en seconde dans le sous theme
"condition if else", créer un exercice qui suit les images jointes […]
respecter les consignes de présentation des autres exercices d'algo du sous
thème "input". mettre le dessin en premier, dans la définition ne rien
rajouter de plus ainsi que dans les coups de pouces eventuels […] ne rien
écrire dans le cadre de la console. » La fiche est l'« Exercice 7 » du
carnet, envoyée en trois fois (a), puis b) à e), puis f)). Créé en même temps
que {python-if-else}, {python-samoussa}, {python-if-plus-grand},
{python-if-cinema}, {python-if-location} et {python-if-frais-port}, qui ont
ouvert le sous-thème 6.7 sur `main` pendant les bancs : il le ferme, en 6.7.7
(APP_VERSION 466 — 449 à 465 pris sur `main`), rien n'est renuméroté. Les contrôles du 6.6 qui
exigeaient « le dernier sous-thème » avaient été corrigés des deux côtés :
c'est la version de `main` qui reste.

**Six questions, une par écran, qui montent un jeu** : a) le choix
(`choix = int(input(…))`, `if choix == 1 : … else : …`), b) la pièce
(`import random`, `piece = random.randint(1,2)`), c) le verdict
(`if choix == piece`), d) cinq parties (`for k in range(5)`), e) le score
(`raison`), f) le message selon le score. La fiche dit « il faudra
copier-coller » : la cellule de la question d'après s'ouvre sur le programme
d'avant (`q.fin` : celui de l'élève s'il était juste, la correction sinon) —
le c) sur le a) PUIS le b). Le geste de {python-input-evolution}. Le
réglage « Questions » d'un devoir raccourcit la séance (au moins le a)) et ne
l'allonge jamais : la fiche n'a pas de septième question.

**L'écran** : le dessin de la question d'abord (« Jouons à pile ou face ! »
au a), le serpent à la pièce au b), le magicien du c) au f) — la fiche n'a
plus de dessin après le c), on garde celui du jeu qu'on complète), puis la
définition MOT POUR MOT dans le cadre orange, en trois colonnes comme le
carnet (le code, « signifie: », la traduction), puis l'énoncé en gras dans
son cadre `.pyn-etape` avec les coups de pouce de la fiche, repliés, leur
code coloré comme le carnet (`pofColorie` : `if`, `else`, `for`, `in`,
`import` en vert gras ; `=`, `==`, `+`, `<=` et les `...` à compléter en
violet). Le f) n'a pas de coup de pouce : il n'en a pas. La console vide
reste un cadre vide (`#pofConsole` rejoint `content:none`). Coquilles
corrigées, rien d'ajouté : `deux "="` (la capture montrait `""=""`),
« répéter », « où », « deviné », et `if` dans le coup de pouce du e) (la fiche
écrit `If`, que Python refuse).

**L'interpréteur a appris le hasard** : `import random`,
`random.randint(a, b)` (bornes comprises, comme CPython) et
`from random import randint`. Le point n'est accepté QUE derrière le nom
`random` : `chaine.upper()` reste refusé en le nommant, aucun autre exercice
ne change. `pyRun(src, entrees, hasard)` : la liste `hasard` IMPOSE les
tirages, dans l'ordre (c'est ainsi que le juge sait ce que la pièce a
donné), et chaque tirage sort dans `r.alea` — ou dans `e.alea` quand
l'exécution s'arrête. C'est ce second canal qui tient le **piège de la
console** : « Exécuter » REJOUE le programme depuis le début à chaque réponse
tapée ; sans précaution, la pièce aurait été relancée à chaque rejeu, et
l'écran aurait dit « la pièce donne Face » puis « Perdu » sur un choix Face.
Les tirages déjà faits sont rejoués (`_pofAlea`), les suivants tirés au vrai
hasard — « tester plusieurs fois » garde son sens.

**Le juge (`pofDiag`) exécute et lit ce que le programme AFFICHE**, sous
des réponses et des pièces choisies pour que chaque branche se montre ; il
lit le mot qui décide (face, pile, bravo, perdu, incapable, pas mal,
impressionnant, medium), pas la phrase à la lettre. Nommés : `int` oublié
(« 1 » n'est pas 1, la condition est toujours fausse), un seul « = » dans la
condition, le `else` oublié, les messages échangés, la consigne oubliée, la
variable mal nommée, un `input` au b), `import random` oublié, les mauvaises
bornes de `randint`, le a) ou le b) perdus au c), l'absence de `for`, le
tirage ou l'`input` restés hors de la boucle, `raison` jamais augmentée ou
remise à 0 à chaque tour, le total affiché à chaque tour, un message du f)
faux, en trop, ou avant le total.

Contrôle : `pythonPileFace` (banc principal) — la place au menu, la séance,
l'interpréteur (les deux tirages sortent, les tirages imposés, `random` sans
import, le point refusé ailleurs), le juge sur les six modèles, des copies
justes écrites autrement et 25 copies fausses chacune avec le mot qui la
nomme, l'écran (dessin d'abord, définition mot pour mot, coups de pouce),
la console qui garde la pièce, la cellule du c) ouverte sur le a) et le b),
les copies juste, fausse et vide, le soutien qui ne révèle rien, et les
modèles comparés à un vrai CPython (`input` et `random.randint` remplacés
par les réponses et les tirages imposés).

## {python-if-plus-grand-trois} — le plus grand de trois nombres (6.7.8, Condition if else, BONUS)

**L'exercice 8 du carnet, rubrique « 3/ Bonus ».** {python-if-plus-grand-trois}
(Seconde, 6.7.8, demande de Turquet, octobre 2026 : « en seconde dans le
sous-thème "condition if else", créer un exercice qui suit les images
jointes […] respecter les consignes de présentation des autres exercices
d'algo du sous-thème "input" […] mettre le dessin en premier, dans la
définition ne rien rajouter de plus ainsi que dans les coups de pouce […] ne
rien écrire dans le cadre de la console. Mettre bonus dans le titre »). La
photo (un homme penché sur son clavier), puis « Faire un programme qui
demande 3 nombres décimaux et qui affiche le plus grand des trois nombres. »
Préfixe `pgt`. Le sous-thème « Condition if else » n'existait pas quand
le travail a commencé, et la branche l'avait créé ; pendant les bancs,
`main` l'a créé de son côté et l'a rempli de sept exercices, venus de
sessions parallèles ({python-if-else}, {python-samoussa},
{python-if-plus-grand} — le plus grand de DEUX nombres, PR 607 —,
{python-if-cinema}, {python-if-location}, {python-if-frais-port},
{python-pile-face}). {python-if-plus-grand} a pris l'identifiant que la
branche avait choisi : l'exercice de la branche est devenu
{python-if-plus-grand-trois}, en 6.7.8. À chaque fusion (sept, la version
passée de 450 à 467), la page de `main` a été reprise TELLE QUELLE et
l'exercice y a été réinséré par un script d'insertion rejoué, plutôt que de
démêler les conflits. **Deux sessions qui ajoutent au même sous-thème se
marchent dessus jusque dans l'identifiant** : `npm run test:version` ne voit
que le numéro de version, et c'est un `git fetch` avant de pousser qui l'a
montré. Le contrôle de place dit « suit {python-pile-face} », pas « ferme le
sous-thème » : un exercice ajouté derrière lui ne le fera pas rougir.

**La présentation du sous-thème Input.** La photo, découpée dans la capture
(WebP de 9 Ko, `PGT_IMG`, URL data:), est l'énoncé du haut, et lui seul ;
l'énoncé de la fiche, en gras, ouvre le cadre `.pyn-etape` qui enveloppe la
cellule, « Exécuter » et la console ; `#pgtConsole` rejoint la règle
`content:none` ; la cellule n'a pas de texte d'attente. La fiche n'a NI
définition NI coup de pouce : aucun encadré, aucun `details.pyd-pouce`
(exception déclarée, `pythonAvant.sans`), et `RAP_PGT` ne redit que la
consigne. Le titre dit « Bonus : le plus grand de trois nombres », comme les
autres bonus de la Seconde (le mot s'écrit, le barème ne change pas).

**Le juge exécute la copie** (`pgtDiag`) sous six triplets que l'élève ne
connaît pas (`PGT_EX`) : le plus grand en tête, au milieu, à la fin, trois
négatifs, deux égaux en tête, deux égaux aux bords. Il faut trois input avec
leur question, et que, des nombres TAPÉS, la sortie n'affiche que le plus
grand — « le plus grand des 3 nombres est 9.25 » est juste, aucun nombre tapé
n'est entier. Nommés : `int` (« int(…) ne sait pas lire 4.5 »), `float`
oublié (des TEXTES comparés : "9.5" passe devant "12.5" — le triplet 12.5 /
7.75 / 9.5 le trahit), `max(…)` (que l'interpréteur ne prend d'ailleurs pas
en charge), trop ou trop peu de questions, l'input muet, rien d'affiché,
plusieurs nombres affichés, l'égalité oubliée (`>` au lieu de `>=`, nommée
quand SEULS les triplets à égalité échouent), une condition fausse (le
classique `if a > b … elif b > c …`, que 5.5 / 1.25 / 9.75 trahit). Une
seule question, la fiche : pas de tirage, ni `distinctes()` ni
`dmNbQuestions()`.

**Bancs.** jsdom (`pythonIfPlusGrandTrois`, déclaré dans `tests/profils.js`) : la
place et le mot « Bonus », la couverture des triplets (chaque place du plus
grand, une égalité, la comparaison de textes trahie), le juge (5 copies
justes, 13 fausses chacune avec son mot), l'écran tenu aux consignes, le
dialogue de la console sur trois réponses, les copies juste, fausse et vide,
le soutien qui ne révèle rien, et le modèle comparé à CPython sur neuf
triplets. La visite universelle (section 9) l'ouvre dans les deux modes.

---

## {python-for-images-entiers} — les images de x par f, de 0 à 10 (6.6.14, Boucle for in range)

Demande de Turquet (octobre 2026) : « en seconde dans le sous-thème "boucle
for in range", créer un exercice qui suit les images jointes. Il faudra
respecter les consignes de présentation des autres exercices d'algo du
sous-thème "input". Mettre le dessin en premier, dans la définition ne rien
rajouter de plus ainsi que dans les coups de pouce éventuels. Respecter les
couleurs et présentations des exercices du sous-thème input. Ne rien écrire
dans le cadre de la console. » C'est l'« Exercice 9 » du carnet : le serpent
qui nargue (« Y a plus dur ? »), « Soit la fonction f(x) = x² − 6x + 3. »,
« **Faire** un programme qui affiche les images **pour x allant de 0 à 10**
de la façon suivante : », l'exemple en chasse fixe (« L'image de 0 par f est
3 », « L'image de 1 par f est -2 », « ... ainsi de suite », « L'image de 10
par f est 43 »), la remarque (« Vous pouvez essayer pour x allant de 0 à
50. »), puis TROIS coups de pouce repliés et la cellule. Il suit
{python-for-couples} en 6.6.14 : ajouté en dernier, rien n'est renuméroté.
Version 468.

**Quatre fusions de `main` pendant les bancs, et un identifiant déjà pris.**
Écrit d'abord en 6.6.6 (version 437), sous l'identifiant {python-for-images}
et la sorte `pfi`. Pendant les bancs, le sous-thème a reçu huit autres
exercices et l'ordre du carnet. Surtout, {python-for-images} et `pfi` ont été
pris sur `main` par l'exercice 10 du carnet (les images de dixième en
dixième, BONUS, 6.6.10). Fusionner tel quel aurait donné deux exercices sous
la même clé TESTS : le second écrasait le premier sans erreur, et les notes
de l'un passaient à l'autre. Celui-ci est donc devenu
{python-for-images-entiers}, de préfixe `pfk`. Les fichiers ont été repris de
`main`, et l'exercice y a été réinséré point de branchement par point de
branchement, plutôt que fusionné ligne à ligne : la fusion automatique
alignait son bloc sur les exercices du 6.7. Une première résolution avait
aussi soudé `'pfi'` à {python-for-depart-fin} dans la table des sortes de
`tests/profils.js`. Le contrôle des rappels l'a attrapé (« Unexpected
string ») sur l'intégration continue, puis en local.

**La présentation est celle du 6.6.2** ({python-for-nom}) : le dessin seul
dans `#pfkInstr` (découpé dans la capture, détouré depuis les bords, WebP de
11 Ko en `data:`, `PFK_IMG`) ; la question dans un cadre `.pyn-etape`, en
gras, qui enveloppe l'exemple, la remarque, les coups de pouce, la cellule,
« Exécuter » et la console. La fonction s'écrit en grand, centrée et sans
gras, comme sur la fiche (`.pfk-f`, `<i>x</i>`) ; l'exemple garde sa chasse
fixe et son retrait (`.pfk-ex`). Aucune définition (exception déclarée,
`pythonAvant.sans`) ; cellule sans texte d'attente, console vide
(`#pfkConsole` rejoint la règle `content:none`).

**Les coups de pouce sont ceux de la fiche, mot pour mot** — y compris
`pour l'affichage:  print ("l'image de ", x , "par f est" , ...  )` et
`le calcul de f est:  x**2-6*x+3`, en chasse fixe comme sur la capture. Le
« for x in range ( 11 ): » du premier est dans un `<code>` : écrit en texte, le
filet `italiquerX` aurait penché le x d'une instruction Python. Le rappel
(`RAP_PFK`) ne redit que les trois coups de pouce.

**Le juge (`pfkDiag`) lit ce que la console affiche** (moteur du 6.4.5,
`ptrDerouler` puis `pyRun`) : une ligne par valeur de x, de 0 à n, « L'image
de x par f est f(x) ». Les NOMBRES se lisent exactement, signe compris
(`pyTexteProche` compare les chiffres mais pas le « - » : « 2 » pour « -2 »
serait passé — d'où la lecture des nombres à part) ; le TEXTE autour a la
tolérance du thème, sans la casse (le coup de pouce écrit « l'image »,
l'exemple « L'image »), et la page nomme ce qu'elle a toléré. Les lignes
vides ne comptent pas. Nommés : rien d'affiché, x jusqu'à 9 (range(10)) ou
jusqu'à 50 (la remarque invite à essayer : la vérification attend la borne de
l'énoncé, et le dit), x depuis 1, une image fausse (le calcul de la fiche
rappelé, x² = x**2), la lettre x entre guillemets, l'image seule, une autre
phrase, `x^2` (le ^ de Python n'est pas une puissance), les onze print à la main, un input, un texte + un nombre, les erreurs
de boucle. `def` n'existe pas dans l'interpréteur : aucun coup de pouce n'y
mène.

**La séance** : la fiche épinglée (x² − 6x + 3, de 0 à 10), puis d'autres
fonctions x² + bx + c (|b| ≥ 2, pour que « bx » s'écrive `b*x`) et d'autres
bornes, tirées par `distinctes()` ; `dmNbQuestions()` l'allonge. L'exemple et
les coups de pouce 1 et 3 suivent la question ; le coup de pouce 2 et la
remarque ne changent pas. Une case (`pts-case`), pas de correction au fil de
la frappe (`soutienEnDirect.sans`), pas de bouton des tables. Banc jsdom
(`pythonForImagesEntiers`) : la place, le tirage (300 séances), le juge sur quatre
copies justes et seize fausses, l'écran (dessin seul, énoncé, exemple,
remarque, trois coups de pouce mot pour mot, rappel), la copie juste, fausse
et vide, le soutien qui ne révèle rien, et les modèles comparés à CPython.

**Puis les dessins ont quitté la page (octobre 2026).** Tout ce qui précède
raconte les dessins de la fiche « en URL `data:` — la page reste un fichier
unique » : c'était la convention de leur époque, et rien n'en est réécrit. Depuis
la décision de Turquet d'octobre 2026 (« sors les images de la Seconde dans des
fichiers »), chaque dessin est un FICHIER de `dessins/secondes/<identifiant>.webp`,
référencé par un chemin relatif ; les constantes `PXX_IMG` gardent leur nom et
tous leurs usages, seule leur valeur change, et quatre contrôles universels
tiennent la règle sur les trois niveaux — un dessin ajouté demain en base64
rougit le jour même. La règle et sa chronique : « Les dessins vivent en
FICHIERS, jamais en base64 dans la page », dans `11-aides-et-interface.md` ;
le mode d'emploi pour ajouter un dessin : `dessins/LISEZMOI.md`.

---

**Puis le sous-thème « Input » a appris à faire LIRE, RÉPARER et CHOISIR — huit
exercices de 6.3.10 à 6.3.17.** Demande de Turquet, octobre 2026 : « donne-moi
des idées d'exercices d'algo pour le thème input qui compléteraient mes
exercices déjà produits », puis « crée le 1 et 2 et 3 et 5 dans le sous-thème
input » : les sections 1 (les erreurs de type), 2 (choisir la conversion),
3 (lire un programme) et 5 (les bonus) des idées proposées. Les neuf exercices
d'avant font tous ÉCRIRE un programme juste ; aucun ne faisait lire un
programme avec `input`, ni réparer l'erreur la plus fréquente des élèves.
Ils sont ajoutés EN DERNIER dans le 6.3 : rien n'est renuméroté, et le
contrôle du 6.3.9 (`pythonInputPrix`), qui exigeait de FERMER le sous-thème,
exige désormais de suivre {python-input-rectangle}.

| Numéro | Identifiant | kind | Ce que l'élève fait |
|---|---|---|---|
| 6.3.10 | `python-input-concat` | `pcz` | exécute `a + b` sans conversion (1215), choisit l'explication, corrige avec `int` |
| 6.3.11 | `python-input-erreur-type` | `pte` | exécute `age + 1` sur un texte (TypeError), explique, corrige |
| 6.3.12 | `python-input-int-float` | `pfl` | répond 1.65 à `int(input(…))` (ValueError), explique, corrige avec `float` |
| 6.3.13 | `python-input-conversion` | `pqc` | choisit `input`, `int(input)` ou `float(input)` pour quatre questions |
| 6.3.14 | `python-input-predire` | `ppr` | écrit, sans exécuter, ce que chaque `print` affiche |
| 6.3.15 | `python-input-ordre` | `pod` | remet dans l'ordre les lignes mélangées (▲ ▼) |
| 6.3.16 | `python-input-arrondi` | `prd` | voit `3.4499999999999997`, explique, corrige avec `round(total, 2)` |
| 6.3.17 | `python-input-monnaie` | `pmo` | écrit le rendu de monnaie avec `//` et `%` |

**LE MOTEUR « RÉPARER » (6.3.10, 6.3.11, 6.3.12, 6.3.16) : quatre identités,
un moteur.** Chacun a son kind, son écran, son rappel, ses questions d'aide
(la règle « deux exercices peuvent partager un moteur — mais pas leur
identité ») ; le moteur se règle par `PZR[kind]`. Trois étapes sur le MÊME
écran, le motif du 6.3.1 : a) exécuter le programme donné en répondant ce
que l'énoncé demande — la console au clavier, `pzLancer`, le dialogue de
`pynLancer` aux identifiants de l'écran ; b) choisir dans une liste ce qui
explique le défaut (1 case) ; c) corriger le programme, préremplie avec le
programme donné (1 case). **Le a) est une PORTE, pas une note, et il ne
s'ouvre que si l'exécution a MONTRÉ le défaut** (`aVoit`) : l'élève qui
répond 2 au lieu de 1.65 ne voit aucune erreur, et la page le lui dit au
lieu de lui demander d'expliquer ce qu'il n'a pas vu. **Une copie identique au
programme donné est une copie VIDE** (`pzMemeProgramme`, espaces de fin et
lignes vides ignorés) : elle ne rougit jamais, et reçoit le modèle en vert.
**Le juge du c) exécute** la copie avec deux jeux de réponses que l'élève ne
connaît pas, et lit ce que les print AFFICHENT, en TEXTE : 27 n'est pas
27.0, 3.45 n'est pas 3.4499999999999997. Nommés : les deux textes encore
collés, une seule réponse convertie, `float` pour des entiers, `int` qui
refuse toujours, rien de converti (un texte fois 2 se RÉPÈTE : « 2.52.5 » —
trouvé par le banc à la première exécution), le « 1 » entre guillemets, la
phrase perdue, le résultat écrit à la main, `round` oublié, à l'unité, au
dixième. Le b) suit la doctrine du 6.3.1 : en soutien, un choix faux rougit
sans verrouiller ni écrire la bonne explication.

**`round()` EST EXACT, ET RÉSERVÉ AU 6.3.16.** L'interpréteur le refusait
exprès : « Python arrondit au pair, et une imitation approximative
afficherait une sortie fausse ». `pyArrondi` n'est pas une imitation : elle
lit la valeur binaire EXACTE du nombre (`toFixed(100)`, exact dans les
grandeurs du cours), garde le décimal le plus proche, et ne va au chiffre
pair que sur une égalité EXACTE — round(2.5) vaut 2, round(0.125, 2) vaut
0.12, round(2.675, 2) vaut 2.67, comme CPython. Mais cinq juges d'autres
fiches (6.3.9, 6.6.10, 6.7.2, 6.7.5, 6.5.2) comptent sur le refus pour
nommer round (« affiche le prix sans l'arrondir ») : `round` n'est donc
exécuté que sous `pyAvecRound` (le 6.3.16 seul), et refusé partout ailleurs
comme avant. Le banc tient les deux bords — refusé hors du 6.3.16, exact
dedans, le permis rendu après —, et compare 48 arrondis à CPython.

**6.3.13** : quatre questions par série, chacune avec un exemple de réponse
(sans lui, « ton poids en kg » est entier ou décimal selon l'élève) ; les
douze lignes d'une séance sont tirées SANS REMISE, et chaque série porte les
trois types. **6.3.14** : « Exécuter » n'apparaît qu'APRÈS la vérification —
avant, il donnerait la réponse ; la réponse attendue se relit dans `pyRun`,
jamais rangée ; nommés : la virgule française, les guillemets recopiés, le
.0 d'un float oublié. **6.3.15** : des boutons ▲ ▼ plutôt qu'un glisser (au
doigt sur une tablette comme à la souris) ; le juge EXÉCUTE l'ordre de
l'élève et compare la console à celle du programme juste, si bien que deux
ordres qui font la même chose sont justes tous les deux (« Bonjour » avant
ou après le calcul de l'âge) ; un programme non touché est une copie vide ;
nommés : une variable utilisée avant d'exister, les questions échangées.
**6.3.17** : la fiche (20 €, 5 €, 1 €) épinglée, puis d'autres coupures ; le
juge lit les trois nombres attendus DANS L'ORDRE, sur des lignes qui portent
des mots ; nommés : `/` au lieu de `//`, `float`, le reste oublié (chaque
coupure comptée sur la somme entière), la phrase absente, les nombres écrits
à la main.

**Les dessins et les serpents.** Les fiches n'existent pas dans le carnet :
les huit dessins (`dessins/secondes/python-input-*.webp`, 270 px, 11 à 20 Ko)
sont dessinés en SVG dans le style des autres — le même serpent, un
accessoire par exercice (l'ardoise « 12 + 15 = 1215 ? », le panneau rouge,
la toise à 1.65 m, les cartes str/int/float, la boule de cristal, les blocs
1-2-3, la loupe sur le ticket, la caisse) — et Turquet peut les remplacer par
les siens sans toucher au code. Le contrôle des serpents d'Halloween exige un
déguisement DIFFÉRENT par exercice du 6.3 : huit nouveaux (chat noir,
loup-garou, Frankenstein, pirate, cyclope, épouvantail, chaudron,
chauve-souris).

**Puis Turquet les a remplacés par des dessins GÉNÉRÉS** (octobre 2026, v560 :
« je voudrais que les autres serpents du thème input faits par Claude soient
modifiés aussi par le même procédé » — celui des serpents d'Halloween,
`docs/journal/11-aides-et-interface.md`). Les huit dessins SVG ont servi de
croquis, quatre serpents des fiches de références de style ; Turquet a généré
une planche de 4 × 2, que Claude a découpée et détourée. Différence avec
Halloween : ces dessins portent du TEXTE qui fait l'exercice (« 12 + 15 =
1215 ? », « 1.65 m » avec un point, str/int/float, « 3,45 € ») — vérifié sur
la planche avant tout —, et le blanc ENFERMÉ y est du dessin (les cartes,
l'étiquette de la toise, le ticket, le panneau) : seuls se vident trois trous
de papier nommés par leur position (sous l'ardoise, derrière le poteau, entre
les cubes et le serpent). Les fichiers prennent un nom NEUF
(`python-input-*-2.webp`, `dessins/LISEZMOI.md` : GitHub Pages garde l'ancien
dix minutes en cache) et `PZ_DESSINS` porte leurs vraies dimensions (172 à
246 px de large, affichés à 220 : la planche ne faisait que 1024 px). Le
dessin du 6.3.18 ({python-input-image}), venu après la planche, reste celui
de Claude.

**Puis le 6.3.18 a suivi, ses DEUX dessins à la fois** (octobre 2026,
v561 : « prépare la consigne pour le 6.3.18 aussi »). Le dessin de la fiche
(le serpent professeur, la parabole en U, « f(x) » en italique — seul texte
demandé) et le serpent d'Halloween (le hibou sous la lune, SANS texte : la
bulle reste à la page) sont venus côte à côte sur une image de 1942 px.
Détourage : seul le CIEL enfermé entre les branches se vide (blanc pur, plus
de 5 000 px) ; le tableau blanc, un peu gris (245), reste. Les deux fichiers
prennent un nom neuf (`python-input-image-2.webp`,
`python-input-image-halloween-2.webp`), réduits à 440 et 340 px (25 et
30 Ko). Le contrôle des serpents d'Halloween (`tests/verifier.js`) acceptait
seulement `<identifiant>-halloween.webp` : il admet désormais le suffixe
d'un dessin renommé (`-halloween-2.webp`), parce que la règle du cache
(`dessins/LISEZMOI.md`) l'exige.

Bancs : jsdom (`pythonInputComplements`) tient la place, les tirages (300
séances), les quatre juges « réparer » sur leurs modèles et quinze copies
fausses, les trois étapes jouées au clavier, le soutien, les quatre autres
exercices (copies justes, fausses, vides), round, et compare à CPython les
sorties de tous les programmes de la page (modèles, programmes donnés, à
prédire, à ordonner, rendus de monnaie, arrondis). Le banc des pauses déclare
les quatre « réparer » hors d'atteinte (`pauseReprise.horsAtteinte`), comme
le 6.3.1 : une copie vide ne franchit pas la porte du a).

---

**Puis les sous-thèmes « Print et variable » et « Variable et calcul » ont
appris à faire voir qu'une variable CHANGE — seize exercices, 6.1.15, 6.1.16
et 6.2.10 à 6.2.23.** Demande de Turquet, octobre 2026 : « dans les algo en
seconde pour le thème variable, donne-moi des idées pour compléter mes
exercices », puis « fais les tous ». Les vingt-trois exercices d'avant font
PRÉDIRE un affichage, SUIVRE la mémoire case par case et ÉCRIRE un print ou
un programme de calcul ; aucun ne faisait voir qu'une variable peut se
calculer avec ELLE-MÊME (`x = x + 3`, le cœur de toute boucle à venir), ni
lire un programme à l'envers, ni réparer un programme faux sans `input`.
Ajoutés EN DERNIER dans leur sous-thème : rien n'est renuméroté.

| Numéro | Identifiant | kind | Moteur | Ce que l'élève fait |
|---|---|---|---|---|
| 6.1.15 | `python-type-resultat` | `pwy` | cases | dit ce qu'affichent `7 / 2`, `6 / 2`, `7 // 2`… et le type (int, float, str) |
| 6.1.16 | `python-texte-nombre` | `pws` | programme | répare `"J’ai " + age + " ans"` (TypeError) avec des virgules ou `str` |
| 6.2.10 | `python-egal-affectation` | `pwe` | cases | vrai ou faux sur le signe = (« x = x + 1 est impossible », « a = b et b = a… ») |
| 6.2.11 | `python-x-plus-pas-a-pas` | `pwx` | cases | suit `x = x + 3`, `x = x * 2` ligne par ligne |
| 6.2.12 | `python-accumulateur` | `pwa` | cases | suit un total et un compteur (`total = total + 12`, `nb = nb + 1`) |
| 6.2.13 | `python-priorites` | `pwp` | cases | prédit `a + b * 3`, `(a + b) * 3`, `-x ** 2`… |
| 6.2.14 | `python-division-entiere` | `pwd` | programme | écrit le quotient et le reste avec `//` et `%` (50 œufs, boîtes de 6) |
| 6.2.15 | `python-arrondir` | `pwr` | programme | affiche un prix au centime, une moyenne au dixième, avec `round` |
| 6.2.16 | `python-valeur-depart` | `pwv` | cases | retrouve la valeur de départ effacée d'un programme dont on voit l'affichage |
| 6.2.17 | `python-meme-resultat` | `pwm` | cases | dit ce qu'affichent deux programmes aux lignes permutées, et s'ils affichent la même chose |
| 6.2.18 | `python-choisir-programme` | `pwc` | cases | choisit, parmi quatre programmes presque identiques, le seul qui convient |
| 6.2.19 | `python-ordre-lignes` | `pwo` | ordre | « Remettre un programme de calcul dans l'ordre » (▲ ▼), sans `input` — le nom « Remettre les lignes dans l'ordre » est celui du 6.3.15, et deux exercices ne portent pas le même nom |
| 6.2.20 | `python-variable-inconnue` | `pwn` | programme | répare un NameError : variable utilisée trop tôt, casse, faute de frappe |
| 6.2.21 | `python-debogage` | `pwg` | programme | répare un programme qui tourne mais calcule faux (`a + b / 2`, `c * 2`…) |
| 6.2.22 | `python-formule` | `pwf` | programme | code une formule : prix TTC, soldes, IMC, °F, aire et périmètre, vitesse |
| 6.2.23 | `python-traduire-algo` | `pwt` | programme | traduit un algorithme du manuel (`a ← 4`, `×`, « Afficher ») en Python |

**TROIS MOTEURS, SEIZE IDENTITÉS** — la règle « deux exercices peuvent
partager un moteur, mais pas leur identité » : chacun a son kind, son écran
(`#scr-pw…`), son rappel (`RAP_PW…`), ses questions d'aide, son contexte pour
le modèle (`ctxPw`, qui lit la configuration du kind) ; le moteur se règle
par `PW[kind]`, et chaque kind a ses quatre fonctions d'une ligne
(`startPWX`, `renderPWX`, `checkPWX`, `nextPWX`) — c'est par elles que
passent la reprise (`afficherEcranDe`), la suite d'une question corrigée
(`_suite` = `nextPWX`) et l'enveloppe des rendus. Les outils sont ceux du
6.3 (`pzDemarrer`, `pzEntete`, `pzProgHTML`, `pzMemeProgramme`, `pprDiag`),
repris, pas recopiés.

**Le moteur À CASES** (`pwi…`, 8 exercices) : un programme montré, et des
cases — un nombre, un texte ou une liste — jugées chacune seule ; chaque case
vaut un point. La réponse attendue se RELIT dans `pyRun` (la valeur de la
variable après la ligne, ce que le print affiche, le type), jamais rangée
dans la question. « Exécuter » n'apparaît qu'APRÈS la vérification : avant,
il donnerait la réponse. Les pièges nommés : l'ancienne valeur recopiée (la
ligne CHANGE la variable), la valeur de DÉPART au lieu de la valeur actuelle
(lue en rejouant la ligne sans les lignes qui l'ont changée entre-temps), le
`.0` d'un float, la virgule française, les guillemets recopiés (les trois de
`pprDiag`), la division `/` qui donne toujours un float, `//` qui donne un
int, les priorités (chaque print porte ses valeurs-pièges, comptées à la
main et éprouvées par le banc), la valeur affichée prise pour la valeur de
départ, et, au 6.2.18, la raison propre de chaque programme qui ne convient
pas. Au 6.2.18, l'écran mélange les quatre programmes (`q.perm`) et le banc
exige que le bon programme soit le SEUL à afficher son résultat ; au 6.2.17,
que le oui/non suive les deux affichages. Au 6.2.10, douze affirmations par
séance tirées SANS REMISE dans seize, chaque question en mêlant de vraies et
de fausses ; la raison de chacune s'écrit sous la case, une fois corrigée.

**Le moteur PROGRAMME** (`pwp…`, 7 exercices) : une cellule — vide (6.2.23),
préremplie avec les données (6.2.14, 6.2.15, 6.2.22) ou avec le programme à
réparer (6.1.16, 6.2.20, 6.2.21) —, « Exécuter » libre, une console. **LE
JUGE EXÉCUTE, PUIS REJOUE** la copie avec d'autres valeurs de départ que
l'élève ne connaît pas (`S.autres`, la seconde méthode du 6.2.9) : la
première ligne « nom = nombre » de chaque donnée reçoit une autre valeur, et
la copie doit afficher ce qu'afficherait le MODÈLE avec ces valeurs-là — un
`print(60.0)` écrit à la main se trahit, et le message le dit. Les nombres
attendus se lisent dans la sortie du modèle, dans l'ordre, parmi ceux que la
copie affiche : une phrase autour, d'autres noms de variables, un calcul en
une ligne ou en trois passent tous. Ils se comparent à 1e-9 près (la masse
divisée par `taille * taille` ou par `taille ** 2` ne diffèrent qu'au
dernier chiffre), sauf au 6.2.15 où ils se comparent en TEXTE : 6.45 n'est
pas 6.449999999999999 — c'est le sujet. Un nom changé de casse PARTOUT
(`Note` devenu `note`, au 6.2.20) reste la même donnée. **Une copie
identique au programme donné est une copie VIDE** (`pzMemeProgramme`) : elle
ne rougit jamais et reçoit le modèle en vert. Les erreurs sont dites avec
les mots du cours (`pwTraduire`) : `←`, `×`, `÷`, `−`, `^`, « Afficher », un
NameError selon sa cause (utilisée AVANT d'exister, la casse, l'orthographe),
texte + nombre, print sans parenthèses, guillemet non fermé ; et en sortie
fausse : la virgule décimale (`1,2` fait lire deux nombres), `/` au lieu de
`//`, les deux nombres inversés, le reste oublié, `round` oublié ou au
mauvais nombre de chiffres, les guillemets autour du nom de la variable, le
résultat faux INCHANGÉ (6.2.21). **`round` est permis au seul 6.2.15**
(`round:true`, sous `pyAvecRound`) : les juges qui comptent sur son refus
ailleurs ne bougent pas.

**Le moteur ORDRE** (`pwo…`, 1 exercice) : celui du 6.3.15, sans `input` —
le juge exécute l'ordre de l'élève et compare la console à celle du
programme juste, si bien que `a = 4` et `b = 9` échangées restent justes.
Le tirage ne livre JAMAIS un ordre qui marche déjà (il compare les sorties,
pas les indices : un ordre différent mais équivalent serait une copie juste
que l'élève n'aurait pas touchée, comptée vide).

**Les recouvrements avec le 6.3, et pourquoi ils restent.** Quatre idées ont
un cousin dans le sous-thème « Input » : l'ordre des lignes (6.3.15), la
TypeError (6.3.11), `//` et `%` (6.3.17), `round` (6.3.16). Ceux du 6.3
portent sur `input` (le texte qu'il rend, la conversion) ; ceux-ci portent
sur la variable seule, sans rien à demander, là où l'élève la rencontre
d'abord. Leurs programmes sont différents, et aucun moteur n'est partagé
avec eux.

**Le bouton des tables** reste là où l'élève CALCULE à la main (6.1.15,
6.2.11 à 6.2.13, 6.2.16, 6.2.17) et part là où il écrit du code que la
machine calcule (`TABLES_SANS`, et sa seconde source `tablesAide.sans`).
Aucune correction au fil de la frappe (`soutienEnDirect.sans`). La
définition s'écrit AVANT l'énoncé, à la question 1 seulement (`pyAvant`),
pour les seize : aucune n'entre dans `pythonAvant.sans`. Pas de dessin :
ces exercices n'ont pas de fiche, et Turquet peut en poser un par exercice
plus tard (`dessins/LISEZMOI.md`).

Bancs : jsdom (`pythonVariablesComplements`) tient la place (à la suite de
{python-chaines} et de {python-programme-calcul}, rien d'autre ne bouge),
l'identité de chacun (kind, écran, rappel, questions d'aide, les quatre
fonctions), les tirages (300 séances), chaque case attendue de chaque
situation, douze pièges nommés du moteur à cases, chaque modèle, chaque
programme donné compté vide, chaque résultat écrit à la main refusé,
vingt-cinq copies justes ou fausses du moteur programme avec le mot qui les
nomme, le moteur ordre joué aux flèches, les seize écrans joués comme un
élève dans les deux modes (copie juste, copie vide, copie fausse en
soutien), et compare à un vrai CPython 215 exécutions (modèles, modèles
rejoués, programmes donnés, programmes à prédire, les quatre programmes de
chaque choix). Éprouvé par deux sabotages : la seconde méthode retirée
(« un résultat écrit à la main est accepté », dans les sept exercices du
moteur programme) et une case vide jugée fausse (« la copie vide rougit »,
dans les huit du moteur à cases). La visite universelle du banc navigateur
(section 9) et les bancs des notes et de la pause les ouvrent sans rien
déclarer.

**La première action a rougi neuf fois, et aucune sur un juge.** Ce que le
banc local, coupé par l'environnement, n'avait pas pu montrer : les quatre
fonctions de chaque kind étaient écrites sur UNE ligne, or le contrôle
« chaque bouton appelle une fonction définie » ne lit que la PREMIÈRE
déclaration d'une ligne (une par ligne désormais) ; cinq rappels écrivaient
du code (`6 / 2`, `3.0`) dans la prose, lu comme une fraction plate ou un
numéro d'exercice (il passe dans des balises `code`, comme au 6.1.12) ; la
description du 6.2.15 citait `2.15` ; le 6.2.19 portait le nom du 6.3.15 ;
la table des kinds du contrôle des rappels (`tests/profils.js`) ne les
connaissait pas ; trois bords « il ferme le 6.1 / le 6.2 » et « il suit
{python-chaines} » ont été RETOURNÉS, pas retirés ({python-chaines} suivi de
{python-type-resultat}, {python-programme-calcul} suivi de
{python-egal-affectation}, {python-pas-a-pas} derrière le DERNIER du 6.1) ;
et le vrai ou faux ne s'allongeait pas à cinq questions sur un devoir. Son
tirage distribue maintenant une affirmation vraie et une fausse à chaque
question, puis le reste — quatre par question au format normal, moins au-delà
de quatre questions, et sept au plus : il n'y a que sept affirmations vraies.

**Puis la section 4 est venue, réduite à UNE fonction : 6.3.18
{python-input-image}, l'image d'un nombre par une fonction** (demande de
Turquet, octobre 2026 : « crée aussi le 4 dans le sous-thème input avec une
fonction » ; à la question de ce que « avec une fonction » voulait dire, la
réponse a été « l'image par f, avec input » — pas de `def`, que
l'interpréteur ne connaît pas). kind `pfx`. La fonction est donnée
(f(x) = 3x² − 2x + 1, la fiche épinglée, puis d'autres fonctions du second
degré, `PFX_F`) ; a) écrire le programme qui demande x (`float(input(…))`),
calcule f(x), le range et l'affiche avec une phrase (1 case) ; b) s'en
servir pour lire l'image d'un nombre donné (1 case, un nombre, virgule
acceptée). Les deux se vérifient ensemble. **Le juge exécute avec x = 2.5 et
x = −3** : des décimaux EXACTS en binaire, si bien que `3*x**2`, `3*x*x` et
`1 - 2*x + 3*x**2` donnent le même nombre au bit près — la comparaison se
fait à 1e-9 près quand même. Nommés : `^` (pas une puissance), `²`, `3x`
sans `*`, `int` (2.5 refusé), `input` sans conversion, aucune question, la
phrase absente, le nombre écrit à la main, rien d'affiché, un mauvais
calcul. Le dessin (le serpent devant un tableau où est tracée une parabole)
et le serpent d'Halloween (un hibou sous la lune, `hibou`) sont dessinés en
SVG dans le style des autres. Banc jsdom (`pythonInputImage`) : la place,
le tirage, l'écriture de f (x en italique, * et ** en Python), le juge sur
trois copies justes et onze fausses, l'écran joué au clavier, la copie
vide, le soutien, et les modèles comparés à CPython (32 exécutions).

---

**Puis chaque exercice des sous-thèmes 6.1 et 6.2 a reçu son serpent — et son
serpent d'Halloween.** Demande de Turquet, octobre 2026 : « en seconde dans les
algo pour les variables, fais des dessins de serpent en rapport avec chaque
exercice, et un autre pour Halloween et chaque exercice aussi ». Trente-neuf
exercices : trente n'avaient aucun dessin (les seize du 6.1, les quatorze
« variables » du 6.2) et reçoivent un **dessin thématique** — le serpent des
fiches avec l'accessoire de son exercice : la case mémoire « note » qui contient
12, la tirelire « total », la balance des programmes A et B, la boîte d'œufs et
ses deux œufs qui restent, la loupe sur la petite bête… Les neuf du 6.2 qui ont
le dessin de leur fiche le **gardent**. Les trente-neuf reçoivent un **serpent
d'Halloween**, déguisé (sorcier, vampire, fantôme, momie, citrouille, squelette,
zombie, diable, chat noir, loup-garou, Frankenstein, pirate, cyclope,
chauve-souris, épouvantail, roi des ombres), qui tient le même accessoire, sous
un croissant de lune, avec sa bulle — trois lignes courtes qui parlent de SON
exercice.

**Dessinés en SVG, faute de générateur d'images** : un même serpent (corps,
ventre clair, taches, grands yeux) et cinq expressions, composés par un script
avec l'accessoire et le déguisement, rendus par Chromium, puis convertis en
WebP (69 fichiers, 17 Ko en moyenne, 1,1 Mo en tout). Ils ont été regardés sur
planches, et une première passe a été reprise (une main qui cachait une ligne
de code, une carte qui débordait, deux étiquettes trop étroites, la lune pleine
devenue croissant). Turquet peut remplacer n'importe lequel par un dessin à lui
sous un nouveau nom (`dessins/LISEZMOI.md`).

**UN SEUL CROCHET, aucun rendu retouché** : `dessinsVariables()` passe après
chaque rendu enveloppé. Le dessin thématique (`DESSINS_VAR`) se pose AU-DESSUS
de l'énoncé, hors de lui : un rendu qui réécrit l'énoncé ne l'efface pas, et
son texte de remplacement n'entre pas dans le texte de l'énoncé. Le serpent
d'Halloween se pose juste après le dessin de l'exercice, comme au 6.3, et
seulement si l'écran n'en a pas déjà un — les dix-huit du 6.3 posent toujours
le leur. Deux exercices s'ouvraient sur un écran de cours dont le rendu n'était
pas enveloppé ({python-completer}, {python-operations}) : `pyxRenderCours` et
`popRenderCours` ont rejoint l'enveloppe, sans quoi leur serpent n'apparaissait
qu'à la question.

**Le contrôle des serpents d'Halloween lit maintenant TROIS sous-thèmes**
(`serpentsHalloween.sous`, une liste) et gagne un bord : chaque exercice des
sous-thèmes déclarés dans `serpentsHalloween.dessin` (6.1 et 6.2) montre un
dessin sur son écran. Éprouvé par sabotage : le crochet coupé, il rougit sur
les exercices du 6.1 et du 6.2 (« aucun dessin sur son écran »), et ceux du
6.3, qui posent leur serpent eux-mêmes, restent verts.



**Puis les dessins des variables ont été remplacés par une planche générée (v562).**
Turquet a fait produire par un générateur d'images une planche de 62 serpents
dans le style des fiches : 46 serpents ordinaires, chacun avec une émotion
franche (peur, étonnement, épuisement, joie, fierté, panique…) et un objet sans
texte, et 16 serpents d'Halloween en scène (sorcière au chaudron, vampire,
fantôme, momie, citrouille, diable, squelette, Frankenstein, deux loups-garous,
faucheuse, chauve-souris, cyclope, chaudron, épouvantail, chat noir). La
recette qui a marché est notée pour la suite : quatre références de style, un
message de départ, un message court par image, et **aucun texte dans l'image**
— les consignes qui demandaient « print(a) » ou « nb_filles » sur les objets
produisaient des dessins chargés et des corrections sans fin.

La planche est découpée rangée par rangée, les coupes entre serpents placées
au creux du profil des colonnes, puis forcées à la main là où deux dessins se
touchent (la carte « × » et la calculatrice, le quadrillage et le trophée,
l'ardoise et ses voisins). Chaque composant détouré (fond blanc relié au bord
de l'image, le blanc enfermé reste) est rattaché à la case qui contient son
centre ; un composant soudé à ses voisins est recoupé à la case. Les éclats
fins restés en bord de case sont jetés. Agrandis deux fois (les serpents de la
planche ne font que 150 px), les dessins restent nets au contour épais du style.

Les trente dessins thématiques prennent un nom neuf (`-2.webp`), contre le cache
de GitHub Pages ; les anciens sont supprimés (le banc des orphelins le tient).
Les serpents d'Halloween, eux, gardent `<identifiant>-halloween.webp` : le
contrôle « chaque exercice … a son serpent d'Halloween » exige ce nom exact. Un
élève qui a ouvert la page dans les dix dernières minutes peut donc revoir
l'ancien serpent une fois. Seize déguisements pour trente-neuf exercices :
chacun sert une fois dans le 6.1, et au plus deux fois dans le 6.2 ; la clé
`v` reste unique par exercice, comme le banc l'exige. Les bulles qui parlaient
d'un déguisement disparu (le pirate, le roi des ombres, le sorcier au chapeau
bleu) sont réécrites pour le nouveau ; les plus larges (le chaudron, le cyclope,
le vampire à la grande cape) prennent `large:true`.

Le même jour, une seconde planche de Turquet a donné **sept serpents d'Halloween
de plus**, pour que le 6.2 n'en répète plus aucun : le château hanté (le même
résultat ?), la toile d'araignée (déboguer), le fantôme aux flammes bleues (la
variable inconnue), le seau de bonbons (la formule), le pirate (l'ordre des
lignes), le pharaon (traduire un algorithme) et le grimoire (choisir le
programme). Le 6.2 compte désormais vingt-trois serpents tous différents ; le 6.1
garde les seize de la première planche. Les bulles suivent le déguisement.

**Puis le 6.2 a reçu des dessins qui PARLENT (v564).** Turquet a voulu, pour
chacun des quatorze exercices du 6.2 qui n'avaient pas de dessin de fiche
(6.2.10 à 6.2.23), une scène avec une bulle, dans le style de ses dessins du
6.2.1 à 6.2.9 et du dialogue sur `input`. Les consignes données au générateur
fixaient le texte exact de chaque bulle (« n = 5, c'est une égalité ? » / « Non :
n prend la valeur 5 ! », « Combien avec la TVA ? » / « Prix × 1,2 ! »…) : la
bulle sert aussi d'étiquette, et c'est elle qui rattache chaque image à son
exercice, quel que soit le nom du fichier. Les quatorze bulles ont été relues
une à une : aucune faute.

Les dix premières images sont venues séparées, les quatre dernières aussi, mais
recadrées dans une planche avec une étiquette « D20 »… et un liseré de la case
voisine ; elles ont été redécoupées dans la planche elle-même, avec une marge
qui écarte les traits de la grille, et l'étiquette est jetée. Le fond blanc est
détouré par remplissage depuis le bord, derrière une barrière d'un pixel autour
de tout ce qui n'est pas blanc : sans elle, le blanc des bulles fuyait par
l'anticrénelage de leur contour et les bulles disparaissaient.

Une scène qui parle ne se lit pas à 220 px : ces dessins portent `large:true`
dans `DESSINS_VAR`, qui leur donne la classe `pw-large` (400 px, 94 % au plus de
la largeur). Les quatorze serpents sans parole posés la veille (`-2.webp`) sont
supprimés ; les nouveaux s'appellent `-3.webp`.

**Puis les neuf premiers dessins du 6.2 ont parlé à leur tour (v566).** Les
dessins d'origine du 6.2.1 au 6.2.9 (« Pour l'instant tout va bien ! », « Trop
facile ! », le champagne, le bonnet rasta…) étaient de beaux serpents, mais sans
rapport avec l'exercice. Turquet les a fait refaire sur le même modèle que le
6.2.10 à 6.2.23 : une scène qui montre ce que fait l'exercice (la bille 10 rangée
dans le carton a, les deux verres et le troisième pour l'échange, le carton l où
brille 12…) et une bulle au texte imposé, qui sert d'étiquette. Les neuf bulles
ont été relues : aucune faute. Fichiers neufs `-2.webp`, anciens supprimés ;
chaque classe d'image (`pap-img` … `pgc-img`) passe à 400 px, 94 % au plus.
Deux bancs nommaient l'ancien dessin : le texte de remplacement attendu par
`pythonPasAPas` (« Pour l'instant tout va bien » devient « je range 10 dans a »)
et deux libellés du banc navigateur (« Trop facile ! », « le champagne »). Les
anciens dessins restent dans l'historique, si Turquet veut les revoir.

Le banc navigateur a attrapé le seul oubli de cette mise à jour : à 360 px, sous
le décor d'Halloween, le serpent du 6.2.1 était écrasé à 17 px. Les huit autres
cadres (`.pvm-fig` … `.pgc-fig`) se replient déjà sur deux lignes depuis l'arrivée
des serpents ; `.pap-fig` n'était pas dans la liste, car son dessin, plus petit,
laissait jusque-là de la place à côté. Avec un dessin de 400 px, il en manquait.
Reproduit en local (17 px), corrigé (278 px) en ajoutant `.pap-fig` à la règle.

**Puis toute case à trouver du 6.2 a tenu entre 0 et 20 (v567).** Demande de
Turquet, octobre 2026 : « dans le thème variable et calcul, toutes les cases
mémoire à trouver sont des nombres entre 0 et 20 ». La mesure d'abord, sur la
page chargée : le tirage commun du pas à pas (`papValeurs`) allait de 2 à 99 ;
le 6.2.3 additionnait deux de ces nombres (jusqu'à 148), le 6.2.4 en faisait
2a + b (jusqu'à 137), le 6.2.6 doublait l puis retirait k (de −16 à 40) ; et
cinq exercices aux situations écrites à la main sortaient aussi — 49 et 64 au
6.2.11, 42, 50 et 70 au 6.2.12, 144 et −9 au 6.2.13, 51 et 110 en route au
6.2.16, 30 et 81 au 6.2.17.

* `papValeurs(n, ok)` tire de 2 à `PAP_MAX` (20), et refait le tirage tant
  que `ok` refuse : le 6.2.3 exige a + b ≤ 20, le 6.2.4 2a + b ≤ 20
  (2 max − min en soustraction). Le 6.2.6 tire l de 2 à 10 et k de 2 à 2l,
  donc m = 2l ≤ 20 et m − k ≥ 0 ; k ≠ l reste exclu (M61).
* **Les deux fiches épinglées ont bougé**, parce que la demande dit « toutes » :
  celle du 6.2.4 part de a = 8 (c = 10, d = 18, au lieu de d = 22) ; celle du
  6.2.6 garde k = 10 et prend l = 7 (m = 14, puis l = 4, au lieu de −6). Les
  PDF sur papier, eux, portent toujours les anciennes valeurs. Le rappel du
  6.2.6 perd son point « le résultat peut être négatif », et l'aide IA ne le
  dit plus.
* Les situations écrites à la main sont réécrites en gardant chaque piège : au
  6.2.13, `-x ** 2` devient `-x ** 2 + 10` (1, le piège 19 garde la leçon « la
  puissance passe avant le signe moins ») ; `(a * b) ** 2` devient
  `(a * b) ** 2 - 20`. Les contrôles qui citaient les anciennes valeurs (21,
  9, 17) suivent.

Hors du champ, et nommés par le contrôle : les exercices où l'élève ÉCRIT un
programme, le remet en ordre ou CHOISIT parmi quatre (6.2.9, 6.2.10, 6.2.14,
6.2.15, 6.2.18 à 6.2.23) — aucune case à trouver. Un nouveau contrôle (banc
principal, « dans le sous-thème « Variable et calcul », chaque case mémoire à
trouver vaut un nombre de 0 à 20 ») tire 300 séances de chaque exercice tiré,
relit chaque situation écrite, exécute chaque programme ligne par ligne et relit
chaque valeur rangée ; un exercice ajouté au sous-thème sans être rangé le fait
rougir, et une mesure à zéro case aussi. Éprouvé par trois sabotages : une valeur tirée forcée à 55, une ligne du 6.2.11 qui monte à 36, un identifiant neuf dans le sous-thème — chacun nommé.

**« 15 » pour « 15.0 » n'est plus compté faux — dans tous les exercices Python
où l'élève écrit ce qu'un print affiche** (demande de Turquet, octobre 2026,
copie d'écran du 6.2.13 {python-priorites} : `print(n + n / 2)`, l'élève écrit
15, la case rougissait avec « un float s'affiche toujours avec au moins un
chiffre après le point »). La valeur est juste ; seul manque le `.0` que Python
ajoute. Le changement est à UN endroit, `pprDiag`, le juge commun du 6.3.14
{python-input-predire} et de tout le moteur à cases (`pwiJuge` l'appelle avant
les pièges propres à chaque exercice) : si la sortie attendue porte un `X.0`
et que la copie est la même avec `X`, la case est juste (bleue, comptée).
Seul le `.0` oublié est toléré : « 15,0 » reste nommé (la virgule), « 15.0 »
pour un int reste faux, et « 10.5 » ne passe pas pour « 10.05 » (l'expression
exige un chiffre avant le point et une frontière après le 0). Le type, lui,
reste demandé là où l'exercice le demande (6.2.x {python-type-resultat} : la
liste int / float / str juge toujours « float »). Trois pièges de `PWP_SITS`
(« 15 », « 8 », « 2 » sans leur `.0`) et le message de `pwy` sur la division
qui tombe juste ne pouvaient plus être atteints : retirés. Les exercices où
l'élève ÉCRIT un programme ne changent pas — leur « .0 » trahit un `float(…)`
mis à la place d'un `int(…)`, ce qui est une vraie erreur de programme ; le
tableau de valeurs (`ptvJuste`) comparait déjà par la valeur. Contrôles (banc
principal) : `pprDiag("4.0","4")`, `pprDiag("Aire : 15.0","Aire : 15")` justes,
`pprDiag("15","15.0")` et `pprDiag("10.05","10.5")` faux ; `pwiJuge` rend juste
« 3 » pour 3.0 ({python-type-resultat}) et « 15 » pour 15.0 ({python-priorites},
la situation de la copie d'écran). Exécuté dans Chromium : le 6.2.13 mené sur
trois questions en tapant chaque float sans son `.0`, 9 cases sur 9 bleues.

**Une console qui ATTEND une réponse retient « Vérifier » (Seconde v640, novembre 2026).**
Demande de Turquet, capture du 6.3.3 à l'appui : au c), l'élève avait relancé
le programme, la console reposait sa question (« comment tu t'appelles ? »)
avec sa case vide — et « Vérifier » restait cliquable sur une exécution
inachevée. Désormais, tant qu'une case de console attend sa réponse, le
bouton « Vérifier » / « Revérifier » de l'écran est grisé (CSS
`section.screen:has(<la case>)`, boutons `onclick^="check"` ou `id$="Validate"`)
et son clic ne part pas ; un clic n'importe où
ailleurs dans l'écran (hors la case, son bouton ⏎, « ▶ Exécuter » et les
claviers à l'écran) écrit sous la console « Tu dois appuyer sur Entrée ⏎ pour
valider ta réponse. » et rend le curseur à la case. Une seule porte, sur le
document (`#console-attend-entree`, fin de fichier) : la case se reconnaît à
son étiquette `aria-label="ta réponse à la question du programme"`, commune
aux trois familles de consoles (`py-entree` de `pzLancer`/`pynLancer`,
`pyi-rep` des dialogues `xxxPas`, `pii-in` du 6.3.3) — une console ajoutée
demain avec la même étiquette est couverte sans rien déclarer. Un « Vérifier »
déjà `disabled` par l'exercice ne reçoit aucun clic du navigateur : il reste
muet, et c'est voulu. Contrôle : banc navigateur, « 6 tricies unvicies »
(« la console qui ATTEND une réponse retient « Vérifier »… », « un clic
AILLEURS sur l'écran… », « la réponse partie sur Entrée, « Vérifier » est
rendu »).
La première version grisait le bouton par un `MutationObserver` posé sur tout
le document, qui marquait une classe à chaque image : inerte sous jsdom (aucune
case n'y a de boîte), il a pourtant fait rougir, au banc principal de la
Seconde, « un brouillon étiqueté d'un devoir compte comme une note provisoire »
— rouge dans l'action ET en local, vert sur `main` le même jour, vert aussi
quand on jouait ce contrôle SEUL. Un observateur de plus sur tout le document
décale les minuteries d'un banc qui enchaîne mille contrôles : le grisé est
passé en CSS `:has()`, sans observateur, et le contrôle est revenu au vert.

**Puis les textes SEMBLABLES ont été acceptés — les majuscules et les fautes,
sans plafond de deux.** Décision de Turquet (novembre 2026, APP_VERSION 677) :
« en seconde dans les algorithmes quand l'élève doit placer du texte entre des
guillemets, on acceptera tous les textes similaires à ce qui est attendu, avec
des majuscules s'il y en a, avec des fautes d'orthographe s'il y en a. »
· **La règle partagée change de mesure, à son seul endroit.** `pyTexteProche`
  lit les deux textes PLIÉS (`pyPlier` : sans espaces, sans accents, sans
  majuscules, apostrophes confondues) ; « JE SUIS EN SECONDE » est juste, et la
  branche qui nommait « la casse d'un bout à l'autre » (`pypDiag`,
  `pyxDiagTexte`) est retirée, devenue inatteignable. La tolérance reste d'un
  caractère par tranche de quatre, mais la limite de DEUX est levée : trois
  fautes passent sur « je suis en seconde », quatre non ; « agi ; 16 » reste
  refusé pour « age : 16 ». Les CHIFFRES comptent toujours.
· **Un garde nouveau, parce que la mesure s'élargit : l'AUTRE phrase.** Avec
  deux fautes permises sur dix lettres, « Tu es majeur. » serait un « Tu es
  mineur. » mal tapé. `pyTexteProche(vu, att, autres)` n'accepte un texte que
  s'il est STRICTEMENT plus proche de la phrase attendue que de chacune des
  autres phrases de l'exercice. Le 6.7.1 lui passe ses deux phrases.
· **L'écart reste NOMMÉ** : `pyEcart` dit « attention aux majuscules et aux
  accents », « 3 caractères diffèrent », et ajoute « et attention aux
  majuscules » quand la casse s'ajoute aux fautes.
· **Six juges comparaient encore leur phrase à l'identique**, tous postérieurs
  à l'inventaire d'octobre (inventaire refait sur tout le thème) :
  {python-if-else} (`pceNet` en égalité), {python-pile-face} (mots clés par
  `indexOf` — désormais `pyMotDans`, le mot ou deux mots voisins à la
  tolérance du thème), {python-if-cinema} (`pciPhrase`, une expression
  régulière), {python-for-table} (`ptmLire`), {python-for-images} (la forme
  de la ligne), {python-texte-nombre} (`PW.pws.verifier`, le texte retapé à
  l'espace près ; la valeur doit s'y lire en jeton, `pyValeurJeton`). Et la
  partie b) de {python-for-renommer}, dont le texte « valeur= » est donné mais
  souvent retapé. Les expressions exactes restent en tête : elles ne font que
  gagner un repli toléré.
· **Restent dehors, et c'est nommé** : les sorties qui sont des nombres (les
  if du 6.7 hors 6.7.1, les boucles de calcul), les phrases libres jugées sur
  « contient des lettres », le prénom de l'élève, les explications jugées par
  le modèle, les chaînes CALCULÉES (6.4.2, 6.4.3, 6.4.4) et les étoiles.
Banc jsdom : `pythonTextesSemblables` (après `pythonFautesOrthographe`), qui
éprouve les six juges dans les deux sens ; `pythonTexteProche` gagne les
majuscules d'un bout à l'autre et les trois fautes, son seuil passe à quatre.

---

**input, le programme exécuté LIGNE PAR LIGNE — la fiche « input_new ».**
{python-input-pas-a-pas} (Seconde, 6.3.1, demande de Turquet, novembre 2026 :
« faire un exercice comme le 6.3.1 sans les questions b et c et le placer en
premier dans le thème input ; le programme doit s'exécuter pas à pas, et quand
la 1re ligne est exécutée afficher le cadre correspondant et demander à
l'élève de le compléter ; quand c'est fait, demander d'exécuter la deuxième
ligne, puis faire apparaître le deuxième cadre »). Le programme de la fiche,
`nom = input("comment tu t'appelles ? ")` puis `print("tu es", nom)`, et à
côté de chaque ligne une flèche vers SON cadre :
« Ici le programme affiche la question « … » et met la réponse de l'élève dans
la variable …, ici la valeur de cette variable est le texte … » ; « Ici le
programme affiche le texte « … » et le texte qui est dans la variable …, ici
le texte dans cette variable est … ».
**Le déroulé est une porte à chaque pas** (kind `pnp`) : « ▶ Exécuter la
ligne 1 » (la ligne surlignée) pose la question dans la console — la console
qui attend du 6.3.2, sa propre case `pnpEntree` ; la réponse tapée à Entrée,
le cadre 1 s'ouvre. Vérifié, il cède la place à « ▶ Exécuter la ligne 2 » ;
la console écrit alors la phrase (« tu es ben »), et le cadre 2 s'ouvre.
L'étape est rangée dans la question (`q.etape`, 0 à 4) avec la réponse tapée
(`q.rep`), les six saisies et leurs verdicts : la reprise redessine l'écran
au pas où il était. **Le juge ne range rien** : la question, le texte et la
variable se relisent dans la situation, la valeur dans `q.rep`. Les deux
textes passent par `pyTexteProche` (la tolérance du thème), les guillemets
autour d'une saisie sont ignorés ; le nom de la variable s'écrit exactement ;
la valeur se compare pliée. En entraînement, une case fausse rougit et reçoit
sa correction en vert à côté ; une case VIDE reçoit la valeur DANS la case,
en vert (`sol`), sans rougir. En soutien, rien ne se verrouille et rien ne
s'écrit tant que le cadre n'est pas juste. 6 cases par question, trois
questions : la fiche épinglée, puis deux autres situations distinctes.
**Le 6.3.1 d'avant ({python-input-reponse}) devient 6.3.2**, et tout le
sous-thème glisse d'un cran (les notes portent l'identifiant, rien ne se
perd) : les contrôles qui épinglaient les numéros du 6.3 ont été décalés.
Sur ordinateur les cadres s'alignent en colonne (une grille : la ligne, la
flèche, le cadre) ; sous 820 px, chaque cadre passe sous sa ligne et la
flèche pointe vers le haut. Le serpent d'Halloween (`lanterne`) est dessiné
en SVG, rendu par Chromium et converti en WebP. Banc jsdom :
`pythonInputPasAPas` (la place, le tirage, le juge, le trajet en
entraînement, le soutien).

---

## {python-input-sport} — compléter input et print : ton sport favori (6.3.19, Input)

Demande de Turquet, novembre 2026 : « fais un exercice avec input, sur le
modèle des exercices déjà faits sur input ; l'énoncé sera compléter le
programme pour que la question soit « quel est ton sport favori ? » et que
le programme affiche après « c'est formidable le sport », … avec la réponse
de l'élève. L'élève exécute le programme, et on demande ensuite le nom de la
variable qui contient la réponse, et son type, en affichant les réponses
possibles : str (texte), int (nombre entier), float (un nombre décimal) ».

**Le modèle est le 6.3.1** ({python-input-reponse}) : la définition en tête
(`nom = input("comment tu t'appelles ? ")`, puis `print("je m'appelle", nom)`
— le modèle, pas la réponse), les étapes sur le MÊME écran, chacune dans son
cadre `.pyn-etape` ouvert par SA question en gras et gardée quand la suivante
s'ouvre, et la console qui ATTEND (`pynLancer`, réutilisé tel quel : une
seconde console aurait été une seconde vérité). Kind `psf`.

**a) Deux trous dans un programme donné** : `sport = input( … )` et
`print( … , sport)`. Chaque trou se juge SEUL (`psfJugeTrou`) : il doit être
UN texte Python — `pyRun('x = '+trou)` doit rendre un `str` — SEMBLABLE à
la phrase demandée (`pyTexteProche`, la règle partagée, élargie sur `main`
le même jour aux majuscules et aux fautes ; l'écart est nommé par `pyEcart`). Le
texte du print accepte une virgule finale (« c'est formidable le sport, »),
l'écriture même de la demande. Nommés : les guillemets oubliés, `input(` ou
`print(` recopié dans le trou, « , sport » recopié (la réponse s'afficherait
deux fois), l'apostrophe de « c'est » entre guillemets SIMPLES (elle ferme le
texte trop tôt), un autre texte. « Vérifier » ne s'ouvre que sur un programme
EXÉCUTÉ tel qu'il est écrit (une frappe le referme, comme au c) du 6.3.1) :
l'élève répond dans la console et voit sa phrase avant d'être jugé.

**b) le nom de la variable** (une case en texte) : `sport` exactement ; les
guillemets, la majuscule, `input`/`print` sont nommés. **c) le type** : une
liste aux trois réponses écrites comme la demande — « str (texte) », « int
(nombre entier) », « float (un nombre décimal) ». L'attendu se lit dans
`pyRun` (jamais rangé) : `str`, même si l'élève a tapé un nombre, et le
message le dit avec sa réponse.

**Une seule question** : la fiche ne tire rien, il n'y a rien à répéter
(le motif du 6.6.12). Quatre cases notées : les deux trous, le nom, le type.
En entraînement, la case fausse rougit et la bonne réponse s'écrit en vert à
côté (`.psf-cor`), et le programme juste s'affiche sous la console quand un
trou était faux ; une case laissée vide ne rougit pas. En soutien, le rouge
dit OÙ est l'erreur sans verrouiller ni écrire la réponse. Pas de correction
au fil de la frappe (`soutienEnDirect.sans`).

Placé en FIN du sous-thème 6.3 (6.3.19) : l'insérer derrière le 6.3.1, où il
irait par la difficulté, aurait renuméroté dix-sept exercices dont les
numéros sont épinglés par leurs contrôles. Son serpent d'Halloween (exigé de
tout le 6.3) : un serpent au bandeau de sport à côté d'une citrouille ronde
comme un ballon, dessiné en SVG puis converti en WebP
(`dessins/secondes/python-input-sport-halloween.webp`), à côté du dessin de l’exercice — le même serpent, un ballon de football (`python-input-sport.webp`).

Banc jsdom (`pythonInputSport`, déclaré dans `tests/profils.js`) : la place
au menu, le juge des trous, du nom et du type (justes acceptés, faux refusés
chacun pour SA raison), le trajet en entraînement (« Vérifier » fermé avant
l'exécution et après une frappe, la console qui pose la question puis
affiche la phrase, le texte juste en vert, la case vide qui ne rougit pas,
2 cases sur 4 enregistrées), le soutien et la reprise d'une pause, les
branchements, et le programme juste comparé à un vrai CPython. Pas de
section propre au banc navigateur : la visite universelle (section 9)
l'ouvre dans les deux modes.

---

## {python-for-pas-a-pas} (6.6.1) — la boucle for exécutée pas à pas (novembre 2026, v679)

Demande de Turquet : « faire un exercice comme le 6.6.1 et le placer en premier
dans le thème boucle for ; le programme s'exécute pas à pas, et à chaque étape
l'élève doit compléter `print("valeur=",nombre)` affiche le texte "........." et
la valeur de la variable ....... qui est .... ; et après passer à la question b ».

· **La place : il OUVRE le sous-thème 6.6**, devant {python-for-range} (la
  fiche de la définition, devenue 6.6.2). Tout le 6.6 recule d'un cran — 6.6.2
  à 6.6.15. Les numéros ne vivent nulle part dans la page (ils découlent de
  `THEMES`), mais les bancs les épinglaient en dur : 75 `TEST_NUM[…]` et dix
  `st.ids[k]` de `tests/verifier.js`, quatorze `numero` de `tests/profils.js`,
  décalés d'un cran par script — seuls ceux du 6.6. Les commentaires de la
  page gardent les numéros de leur époque, comme ailleurs.
· **Le moteur est celui du 6.6.2** : le dessin et la définition de la fiche au
  premier écran (`pfrFigHTML`, `pfrDefHTML` réutilisés, mot pour mot), les
  étapes dans leurs cadres `pii-etape` ouverts par leur énoncé en gras, la
  console vide qui ne dit rien, le b) « la valeur de la variable … varie de …
  à … » jugé sans modèle.
· **Le a) pas à pas** : la ligne print surlignée, une phrase par tour —
  « Tour n°t : `print("valeur=", nombre)` affiche le texte "…" / et la valeur
  de la variable … qui est … » (le retour à la ligne est voulu, `.pfp-br` : il
  coupe la phrase à son articulation plutôt qu'au hasard de la largeur). La
  vérification d'un tour écrit SA ligne dans la console ; « Étape suivante »
  (`pfpTourSuivant`) ouvre le tour suivant, les tours jugés restent peints et
  fermés au-dessus ; le dernier tour vérifié ouvre le b) sous le a). Trois
  cases par tour, deux au b) : le barème compte chaque case (3n + 2).
· **Les juges** : le texte comme les autres textes entre guillemets du thème
  (`pyTexteProche`, avec le nom de la variable pour « autre » — « nombre » ne
  passe pas pour le texte « nombre = »), les guillemets recopiés acceptés ; le
  nom de la variable EXACT (Python distingue les majuscules) ; la valeur, lue
  dans la ligne que `pyRun` écrit pour ce tour — rien n'est rangé. Les erreurs
  NOMMÉES : la variable écrite à la place du texte, le texte (ou des
  guillemets) à la place de la variable, le tour compté depuis 1.
· **Le tirage** : deux questions (`PFP_NB`, le réglage « Questions » d'un
  devoir l'allonge) ; la première est la fiche (nombre, « valeur= »,
  range(4)), les suivantes tirent variable, texte (« valeur= », « tour »,
  « nombre = », « résultat : ») et n de 3 à 5 par `distinctes()`.
· **La pause** : l'état d'un tour (`pas`, `fait`, `rs`, `oks`) vit dans la
  question ; un tour jugé mis en pause reprend SUR LUI-MÊME, peint et
  verrouillé, devant son « Étape suivante » — sans se rejuger. La fonction
  s'appelle `pfpTourSuivant` et non `next…` EXPRÈS : un nom en `next…` est
  une « suite » pour `suiteDeLEcran`, et la reprise sautait alors au tour
  suivant, ouvert — le banc de la pause l'a lu, à juste titre, comme une
  question corrigée rouverte déverrouillée (même idx, test.locked faux).
Banc jsdom : `pythonForPasAPas` (après `pythonForRange`) — la place et la
numérotation, l'écran, le tirage, le trajet juste tour par tour jusqu'au b),
le faux, le vide et le soutien, la reprise, et les 56 programmes comparés à
un vrai CPython.

---

## Puis le 6.6.1 s'est exécuté au BOUTON, et ses cases sont devenues des listes (novembre 2026, v682)

Demande de Turquet : « demander à l'élève d'appuyer sur exécution de l'étape 1
du for ; le résultat du programme s'affiche en dessous ; en dessous, compléter
le tour 1 ; quand il a fini, mettre le bouton du haut sur l'étape 2 […] le tour
1 devient le tour 2 présenté exactement de la même façon, en dessous de la
fenêtre d'affichage qui s'est agrandie ; pour les cases, proposer comme option
"valeur", nombre, 0, 1, 2, 3 ».

- **Le bouton du haut** : `#pfpRun`, « ▶ Exécuter l'étape N », au-dessus du
  programme dans le cadre du a). Avant le premier clic, la console est vide,
  aucune phrase, « Vérifier » grisé (et s'il est forcé, il dit d'exécuter
  d'abord). Le clic écrit la ligne du tour dans la console ; la phrase du tour
  s'ouvre SOUS la console. Le tour vérifié rend le bouton, devenu « étape
  N + 1 » ; son clic ajoute la ligne suivante (la console grandit) et
  REMPLACE la phrase par celle du tour suivant — une seule phrase à l'écran.
  Le dernier tour vérifié ouvre le b), comme avant.
- **Le nouvel état** : `q.exec` (le tour en cours a-t-il été exécuté ?),
  rangé dans la question pour la pause ; un brouillon ancien sans `exec` le
  déduit de `fait` et des choix déjà faits.
- **`pfpExecuter`** remplace `pfpTourSuivant` — même raison de nom : rien
  qui commence par `next…`, sans quoi la reprise d'une pause prendrait le
  bouton pour la « suite » de la question (voir plus haut).
- **Les listes** (`pfpListeHTML`) : les trois cases d'un tour offrent les
  MÊMES choix — le texte du print tel que la console l'écrit (`valeur=` pour
  la fiche), le nom de la variable, puis 0 à n − 1. Les juges n'ont pas
  changé ; le message « SANS guillemets » nomme désormais le texte choisi dans
  la liste de la variable.
- Banc jsdom `pythonForPasAPas` réécrit sur ce déroulé : le bouton au-dessus
  du programme, la console vide et « Vérifier » grisé avant l'exécution, les
  choix des trois listes, la console qui grandit tour par tour et la phrase
  remplacée, le message qui nomme l'étape suivante, le soutien (« ▶ » fermé
  sur un tour faux), la reprise.
- **La note de la question** ne se relit plus seulement à l'écran : il n'y
  reste que le dernier tour, alors `justes` et `cases` se comptent sur les
  verdicts rangés (`q.oks`) plus le b) — 3 n + 2 cases. Le banc l'a vu à la
  première exécution (« cases : 5 »).

**La console qui attend une réponse dit comment la valider (novembre 2026, v682).**
Demande de Turquet : « dans tous les exercices sur Python, quand il y a un
input qui s'exécute, écrire à côté du symbole entré “Appuyer sur la touche
Entrée pour valider.” ». Toutes les consoles de la Seconde qui posent la
question d'un `input()` — les trois familles `pyi-rep` (dix-huit exercices),
`py-entree` (`pzLancer` et ses voisins) et `pii-in` — portent la même étiquette,
`aria-label="ta réponse à la question du programme"`, déjà lue par
`#console-attend-entree`. Une seule règle CSS s'y accroche :
`:has(> input[aria-label=…])::after`, posée sur la console qui contient la
case. La phrase s'écrit donc à la suite de la case (et de son bouton ⏎ quand il
y en a un), en Nunito italique grise, et disparaît avec la case dès que la
réponse part sur Entrée. Un pseudo-élément, exprès : le `textContent` de la
console — ce que lisent les juges et les bancs — ne change pas d'un caractère.
Contrôle : banc navigateur, à côté de « la console qui ATTEND une réponse
retient “Vérifier” » (6.3.5) ; vu dans Chromium sur le `python-input-calcul`
(`pyi-rep`) et le `python-input-monnaie` (`py-entree`).

---

## Le contrôle « Entrée » est devenu UNIVERSEL (novembre 2026, v683)

La même demande a été faite à deux sessions le même jour. L'une a fusionné
la règle CSS ci-dessus (v682) pendant que l'autre posait la phrase par un
script au focus (`span.py-entree-aide`) : la seconde a retiré son script à la
fusion de `main` — une règle CSS sans JavaScript, hors du `textContent` que
lisent les juges, vaut mieux — et n'a gardé que son CONTRÔLE, qui va partout.

Banc navigateur, section 9, rien à déclarer : en entraînement, chaque « ▶ »
visible de chaque exercice est cliqué ; toute case de réponse au programme
qui s'ouvre doit avoir pour parent un élément dont le `::after` écrit
« Appuyer sur la touche Entrée pour valider. ». Le contrôle du 6.3.5, lui,
reste à sa place : il éprouve le geste sur un exercice. Le niveau le déclare
par `pythonConsoles: true` dans son profil (la Première et la Terminale n'ont
pas de console Python) ; un niveau qui en déclare et n'en ouvre aucune n'a
rien mesuré, et le dit.

**Puis la phrase est passée en gras et en bleu, et « ▶ Exécuter » montre l'encadré (v684).**
Même jour, Turquet : « mets la phrase en gras et en bleu, et quand on appuie
sur le bouton Exécuter ou Continuer, mettre le message de l'encadré orange qui
s'affiche déjà sur Rappels de cours ou Poser une question à l'IA ». La règle
`::after` prend `font-weight:800` et `var(--blue)`. Dans `#console-attend-entree`,
les boutons qui commencent par « ▶ » étaient exemptés en silence (relancer le
programme est permis) : ils appellent maintenant `dire(inp, true)` — l'encadré
s'affiche, le clic part quand même (le programme relancé repose sa question),
et le focus n'est pas volé au gestionnaire du bouton. Le message est posé après
la console, qui survit au redessin de son contenu. Un bouton ▶ DÉSACTIVÉ
pendant l’attente (« ▶ Exécuter la ligne 1 », `pnpRun1`) ne reçoit aucun clic du navigateur :
rien ne s'y affiche, et c'est voulu. Contrôle : banc navigateur, 6.3.5, « un clic
sur “▶ Exécuter”, la console en attente, affiche l'encadré… ».

**Puis le 6.3.1 a montré ses deux cadres DÈS LE DÉPART (v682, novembre 2026).**
Demande de Turquet sur la page en ligne : les cases des cadres se collaient
d'une ligne à l'autre ; les cadres doivent être là, à côté de leur ligne, avant
toute exécution ; le bouton « ▶ Exécuter la ligne … » passe AU-DESSUS du
programme (`#pnpRunBar`) ; et la console qui attend rappelle, à côté de la
réponse, que ⏎ veut dire « appuie sur la touche Entrée » — cliquer ailleurs ne
fait rien (le bandeau général « Tu dois appuyer sur Entrée ⏎ » le disait déjà).
Le cadre d'une ligne pas encore exécutée porte `.pnp-ferme`, ses cases
`disabled` et grisées : on lit tout le travail d'avance, on n'écrit qu'après
l'exécution. L'interligne du cadre monte à 2,9 et chaque case prend 3 px de
marge verticale. Le trajet du banc principal le tient : deux cadres fermés au
départ, le bouton avant le programme (ordre du document), le rappel de la
touche Entrée dans la console, le cadre 2 fermé jusqu'à la ligne 2.

**Puis chaque case du 6.3.1 est devenue une LISTE de quatre propositions (v683).**
Demande de Turquet : « dans les cases, le choix entre 4 propositions » — la
question (`comment tu t'appelles ?`), le texte du print (`tu es`), le nom de la
variable (`nom`), et la réponse que l'élève a tapée. Les six cases sont des
`<select class="pnp-in">` à option vide « choisis… » ; l'ordre des propositions
est tiré à la génération (`q.o`, rangé dans la question — jamais à
l'affichage), la réponse de l'élève n'y entre qu'une fois la ligne 1 exécutée,
et une réponse qui coïncide avec une autre proposition (un élève qui répond
« nom ») ne se montre qu'une fois. Le juge n'a pas changé : une proposition
choisie est une chaîne comme une autre. Piège rencontré : une règle générale
donnait aux `select` toute la largeur du cadre, la phrase se cassait en
morceaux — `#pnpHost select.pnp-in{display:inline-block;width:auto}` la
remet dans le fil du texte. Le banc principal vérifie les quatre propositions
de la première case.

**Et les deux rappels de la touche Entrée se sont croisés à la fusion (v685).**
La phrase commune des consoles (« Appuyer sur la touche Entrée pour valider. »,
le `::after` posé par une autre branche le même jour, tenu par un contrôle
universel) s'ajoutait, sur le 6.3.1, au rappel propre de l'exercice : l'élève
lisait deux fois la même consigne. Le rappel du 6.3.1 n'est plus un `<span>` :
c'est la règle commune, prolongée pour cet exercice seul —
`#pnpConsole:has(> input[…])::after` écrit « ⏎ : Appuyer sur la touche Entrée
pour valider. Cliquer ailleurs sur l’écran ne fait rien. ». Une seule phrase,
et le contrôle universel la lit comme les autres.

**Puis le bouton DÉSACTIVÉ : « ▶ Exécuter la ligne 1 » du 6.3.1 ne montrait pas l’encadré (v686).**
Turquet, copie d'écran à l'appui : sur le 6.3.1, la console attend, et « ▶
Exécuter la ligne 1 » ne dit rien. Le bouton (`pnpRun1`) se désactive dès qu'il
lance le programme — et un bouton désactivé ne reçoit AUCUN `click` du
navigateur : la porte de `#console-attend-entree`, en capture sur `click`,
n'était jamais appelée. Mesuré dans Chromium : un bouton désactivé reçoit
encore `pointerdown` et `pointerup`, jamais `mousedown` ni `click`. Une seconde
porte, sur `pointerdown`, ne regarde que les boutons DÉSACTIVÉS (un bouton actif
passe par le clic : l'encadré ne s'affiche qu'une fois), et rend le focus à la
case — une fois le geste fini (sur `pointerup`) : dans l'action, le focus partait au `<body>` après la porte, alors qu'il restait en local. Contrôle : banc navigateur, 6.3.5, un « ▶ » désactivé exprès, cliqué au
vrai pointeur. Vu dans Chromium sur le 6.3.1 lui-même.

**Puis la variable est devenue `reponse`, et la phrase « c'est formidable »
(15 novembre 2026, v687).** Demande de Turquet : « enlève le mot sport dans
la phrase du print, mets reponse pour la variable de l'exercice ». Le
programme juste est désormais `reponse = input("quel est ton sport favori ? ")`
puis `print("c'est formidable", reponse)` — la question, elle, garde son
sport. Tout passait déjà par `PSF_VAR` et `PSF_T` ; seuls trois textes
écrivaient le nom en dur (la description du menu, le rappel de cours, le
diagnostic « , sport) déjà écrit ») et lisent maintenant la constante ou le
nouveau nom. Un diagnostic neuf : « réponse », avec l'accent que la langue
réclame, est NOMMÉ (« sans accent, exactement comme à la ligne 1 ») au lieu
de tomber dans le message général — et « sport », l'ancien nom, reçoit le
message général (la variable à GAUCHE du =). Le contrôle a suivi : le texte
« c'est formidable le sport » est maintenant FAUX (« doit être »), le nom
juste « reponse ».

**Puis la phrase « Cliquer ailleurs sur l’écran ne fait rien » est partie (v688).**
Demande de Turquet : la retirer du cadre bleu de la console quand l'élève
répond à l'input. Le 6.3.1 écrit désormais « ⏎ : Appuyer sur la touche Entrée
pour valider. » — la phrase commune, précédée du symbole qu'elle explique ; le
comportement (un clic ailleurs ne fait rien) ne change pas, seule la phrase
disparaît.

**Puis le 6.3.1 s'est montré LIGNE PAR LIGNE, la console sous le bouton (v688).**
Demande de Turquet : « afficher le programme ligne par ligne avec le cadre à
côté » — au départ la ligne 1 seule ; la ligne 2 n'apparaît, sous la ligne 1,
qu'une fois le cadre 1 vérifié ; le cadre d'une ligne n'apparaît qu'une fois
son exécution FINIE — pour l'input, la réponse validée par Entrée ; et la
fenêtre d'affichage passe juste sous le bouton « ▶ Exécuter la ligne … »,
au-dessus du programme. Les cadres fermés de la v682 (`.pnp-ferme`) sont donc
partis : ce qui n'est pas encore à faire ne se montre pas. Deux fonctions le
disent, `pnpLigneVisible` et `pnpCadreVisible`, lues par `pnpRangeeHTML` ; la
reprise d'une pause redessine depuis `q.etape`, rien d'autre à ranger. Le
trajet du banc principal le tient : la ligne 1 seule et sans cadre au départ,
toujours sans cadre pendant que la console attend, le cadre après Entrée, la
ligne 2 sous la ligne 1 après la vérification, son cadre après son exécution,
et l'ordre du document bouton → console → programme.

## {python-boites-memoire} (6.2.24) : les boîtes de la mémoire, la valeur qui y entre (novembre 2026, v689)

Demande de Turquet : « fais un programme comme le 6.2.1 ; on affichera à côté
du programme 3 boîtes représentant les variables a, b et c, et quand on
exécute la ligne 1, pour a = 10 on voit un nombre 10 apparaître à l'écran et
se déplacer dans la boîte a […] et pour c = b on voit une copie du nombre de
la boîte b qui va dans la boîte c. Il n'y aura plus de tableau avec des cases
mémoire à compléter et le bouton bleu sera “Exécuter la ligne n° …” ».
Deux arbitrages demandés, deux réponses : un NOUVEL exercice en fin de 6.2
(rien n'est renuméroté, le 6.2.1 garde son tableau), et « prédire puis voir ».

**L'ÉLÈVE RÉPOND PAR UN CLIC, « EXÉCUTER » JUGE.** Avant chaque ligne il
clique la boîte qui va recevoir la valeur (`pbmChoisir`, liseré ambre) ; le
bouton bleu « ▶ Exécuter la ligne n° k » juge ce choix, puis l'animation montre
la vérité. Sans boîte choisie, rien n'est jugé ni peint : la page le
redemande. Une ligne = un point (`pbmCases`, `maxScore`).

**LE VERDICT S'ÉCRIT AU BOUT DE LA LIGNE DU PROGRAMME, PAS SUR LA BOÎTE** :
les boîtes servent à toutes les lignes et ne peuvent garder la couleur d'une
seule. `.pbm-choix` (une `.pts-case`, bleue ou rouge : c'est ce que compte
`ptsEcran()`), et `.pbm-cor` en vert à côté quand c'était faux. En SOUTIEN,
une boîte fausse rougit, rien ne s'exécute, l'élève rechoisit — on n'exécute
pas une ligne qu'on s'est trompé à lire, la règle du 6.2.1.

**L'ANIMATION N'EST QU'UNE IMAGE.** Au clic, l'état change d'un coup (verdict,
étape, mémoire relue par `papEtat` — donc `pyRun`) et l'écran final est rendu ;
le jeton (`.pbm-jeton`, `Element.animate`, 1,3 s) vole PAR-DESSUS, et la valeur
de la boîte d'arrivée reste cachée le temps du vol. Il naît sur le nombre écrit
dans la ligne (le dernier `span` de `pyColorie`), ou — pour une copie — sur la
boîte source, qui garde sa valeur (jeton vert). Sans `animate` (jsdom), ou sous
« moins d'animations », rien ne vole et l'écran est juste : pause, rejeu et
bancs ne voient jamais un état intermédiaire.

**LES BOÎTES SONT DANS L'ORDRE TIRÉ** (`q.ordre`), sauf la fiche (a, b, c) :
sinon « la boîte vide suivante » serait toujours la bonne. Les jeux de lettres
sont ceux du 6.2.1 (`PAP_JEUX`), sans celui qui contient x.

**Le moteur est celui du 6.2.1, l'identité ne l'est pas** : partagés
`PAP_FICHE`, `papGen`, `papValeurs`, `papQuestion`, `papEtat`, `papAns`,
`papCopie`, `papProgHTML` ; propres l'identifiant, l'écran `scr-pbm`, le juge,
le rappel `RAP_PBM` (il ne déroule pas la fiche : il donnerait la réponse),
`QIA_SUGG.pbm`, `ctxPbm`. Déclarations : `soutienEnDirect.sans` (le clic ne
juge pas), le kind dans la table du rappel de `tests/profils.js`.

**Ce qu'aucun banc ne voit** : le vol lui-même — sa trajectoire et son
atterrissage ne se lisent que sur une capture (faite à la main : 1100 px et
390 px de large).

## La correction verte ne se copie pas (novembre 2026, v690)

**Demande de Turquet** : en entraînement, l'élève copiait le programme modèle
écrit en vert (« Un programme qui convient », ou la case vide qui reçoit le
modèle) et le recollait quand il recommençait l'exercice. **Un seul bloc, en
fin de fichier, rien à déclarer** : `#correction-non-copiable-css` rend
insélectionnables les `.sol` et `.mf-cor` (hors cases de saisie) de tout écran
à code Python (`:has(.py-code,.py-console,.pyp-edit)`), et
`#correction-non-copiable` annule, en capture sur le document, tout
`copy`/`cut`/`dragstart` dont la sélection touche une correction — y compris
une case `.sol` où la page a écrit le modèle, que la CSS ne ferme pas. Un
message le dit à l'élève. **Le contrôle** (banc navigateur, section 9) relit,
après la vérification d'une copie vide, chaque correction visible de chaque
exercice `python-…` : elle refuse la sélection et la copie ; **le bord
opposé** — l'énoncé du même écran se copie toujours — est tenu à côté. Ce
qu'aucun banc ne voit : une capture d'écran ou une photo de la correction
reste possible, et l'élève peut toujours la retaper.

**Puis le sport favori est venu juste après le 6.3.1 (15 novembre 2026,
v691).** Demande de Turquet : « déplace-le juste après le 6.3.1 ». Il était
le dernier du sous-thème Input (6.3.20) ; il est désormais le 6.3.2, juste
derrière {python-input-pas-a-pas}, et tous les exercices qui suivaient
passent d'un cran ({python-input-reponse} devient le 6.3.3, {python-input-image}
le 6.3.20). Rien de la page ne cite ces numéros hors des commentaires : ils se
calculent depuis `THEMES`. Les bancs, eux, les épinglent — une quarantaine de
« 6.3.N » de `tests/verifier.js` et `tests/profils.js` ont avancé d'un cran
(N ≥ 2), et les deux contrôles qui exigeaient `python-input-reponse` en
deuxième place (celui du pas-à-pas et le sien) le cherchent maintenant en
troisième, derrière le sport favori.

**Puis les deux serpents du sport ont été REFAITS comme les autres (16 novembre
2026, v697).** Demande de Turquet : « donne-moi les fichiers nécessaires pour
que le dessin du serpent soit refait comme les autres sur ChatGPT ». Les deux
dessins du 6.3.2 étaient encore ceux de Claude (SVG converti), raides à côté
des serpents générés. Claude a remis un dossier : les deux dessins actuels en
croquis, quatre références de style déjà générées (`python-input-concat-2`,
`python-input-monnaie-2`, `python-input-concat-halloween`,
`python-input-image-halloween-2`) et les trois messages de la recette qui a
marché (un message de départ, un message court par image, aucun texte dans
l'image). Turquet a rapporté deux images de 1254 et 1024 px ; Claude a vidé le
blanc RELIÉ AU BORD (le blanc enfermé — yeux, ballon — reste dessin), recadré,
réduit à 340 et 360 px de large (30 et 32 Ko), et leur a donné un nom NEUF
(`python-input-sport-2.webp`, `python-input-sport-halloween-2.webp`, contre le
cache de GitHub Pages) ; les anciens sont retirés (le banc des orphelins le
tient), les attributs `width`/`height` suivent les vraies dimensions, et l'alt
du serpent d'Halloween dit sa nouvelle pose (prêt à tirer dans la citrouille). Le nouveau serpent d'Halloween est EN LARGEUR (360 × 307) : dans le demi-cadre d'un serpent debout il tombait à 140 px ; il prend `large:true`, comme la lanterne, le chaudron et la chauve-souris, et s'affiche à 280 px sous sa bulle.

**Puis la console est passée JUSTE APRÈS LE PROGRAMME (v692).** Demande de
Turquet : « met la fenêtre de ce qu'affiche le programme juste après le
programme finalement ». L'ordre du 6.3.1 devient : le bouton « ▶ Exécuter la
ligne n° … » en haut, le programme (lignes faites et ligne à exécuter, cadres à
droite), puis « Ce que le programme affiche » et sa console. L'énoncé dit
« ce qu'elle affiche s'écrit juste après le programme ». Le parcours du banc
principal relit l'ordre bouton → programme → console dans le DOM.

**Et le numéro s'est heurté à une autre fusion (v693).** La PR 1049, fusionnée
quelques minutes avant celle de la console, portait elle aussi la Seconde en
692 : les deux pages en ligne auraient affiché le même numéro. Celle de la
console passe en 693, pour qu'on sache d'un coup d'œil laquelle est ouverte.

---

## Puis le texte du 6.6.1 a nommé la variable (novembre 2026, v695)

Demande de Turquet : « mettre "la variable nombre vaut : " au lieu de
"valeur=" dans les listes ». Le texte des listes EST celui du print — le
changer dans la liste seule y aurait retiré la bonne réponse. Le premier
texte de `PFP_TEXTES` devient donc `la variable %v vaut :`, où `pfpTexte`
écrit le nom tiré : la fiche affiche « la variable nombre vaut : 0 », une
question à la variable k « la variable k vaut : 0 ». Pas d'espace final dans
le texte : print en met déjà une entre ses deux arguments, la console aurait
écrit deux espaces. Le rappel de cours et la première question proposée à
l'IA suivent ; le profil du banc (fiche, sortie) aussi, et les programmes
sont toujours comparés à un vrai CPython.

**Puis le 6.3.1 n'est plus un pas à pas : on EXÉCUTE, puis on EXPLIQUE
(v696).** Demande de Turquet, le 16 novembre : « en fait exécuter le
programme qui s'affiche sans les cadres sur le côté avec le bouton exécuter
en dessous du programme et la fenêtre d'affichage en dessous du bouton
exécuter. une fois que c'est exécuté afficher à nouveau le programme avec les
cadres sur le côté pour les deux lignes et demander à l'élève de compléter
les cases ». L'écran est donc : les deux lignes, sans cadre (`#pnpProgSeul`) ;
« ▶ Exécuter » (`#pnpRun`) ; la console, où l'input attend la réponse (Entrée)
et où le print écrit sa phrase. La réponse validée, le bouton disparaît et le
programme se réaffiche SOUS la console (`#pnpProgCadres`), un cadre à côté de
chaque ligne ; les six cases se vérifient d'un seul « Vérifier ». Les étapes
tombent à trois (0 exécuter, 1 compléter, 2 terminée), et la question porte
`f:2`. Un brouillon du pas à pas d'avant (sans `f`) passe par `pnpMigrer` :
ses étapes 1 à 3 deviennent 1, la 4 devient 2, et une case déjà jugée reste
jugée — `checkPNP` ne juge que les cases sans verdict (`q.ok[k]===null`). Le
banc principal relit l'ordre programme → bouton → console → programme avec
ses cadres, l'absence de tout cadre avant la réponse validée, et la reprise
d'un brouillon d'avant. Ce qu'aucun banc ne voit : l'écart à l'œil entre la
console et la seconde copie du programme (`.pnp-label-cadres`, 18 px).

## {python-boites-calcul} (6.2.25) et {python-boites-echange} (6.2.26) : le même moteur, un calcul et un échange (novembre 2026, v698)

Demande de Turquet, le lendemain du 6.2.24 : « fais pareil avec un calcul,
a = a + 3, et avec une permutation de variable ». Deux exercices, ajoutés au
bout du 6.2 (rien n'est renuméroté), sur le moteur du 6.2.24 rendu commun :
`PB_KINDS` (pbm, pbc, pbe), `pbStart`, `pbRender`, `pbmChoisir`,
`pbmExecuter`, `pbAnimer`. Même geste : cliquer la boîte, « ▶ Exécuter la
ligne n° k ». **Chaque kind préfixe ses identifiants** (`pbcHost`,
`pbe-boite-a`…) : un écran caché garde son contenu, et deux boîtes « a » dans
la page feraient trouver la mauvaise — un contrôle le vérifie.

**Trois sortes de lignes, lues dans l'expression** (`pbType`) : un nombre naît
sur la ligne ; un nom envoie une copie depuis sa boîte ; un CALCUL envoie une
copie de chaque boîte nommée dans une bulle (`.pb-calc`, « 5 + 3 »), qui écrit
« = 8 », puis le 8 vole dans la boîte. **Et l'ancienne valeur s'efface à
l'atterrissage** (`.pb-efface`, barrée, elle tombe) : jusque-là la boîte montre
son ANCIENNE valeur — a = a + 3 se lit avec le 5 encore là. La page le dit
aussi en toutes lettres (`pbExplique`) : « L'ancienne valeur de a (3) est
effacée — heureusement, la boîte c en garde une copie. »

**Les tirages.** Calcul : la fiche a = 5 ; b = 2 ; a = a + 3 ; b = a + b, puis
« meme » (p = p ± k ou p * 2, puis q = q + p) et « trois » (une troisième boîte
reçoit p + q) ; toute valeur dans [0 ; 20] (`pbDansBornes`, la règle
PAP_MAX du sous-thème). Échange : la fiche a = 3 ; b = 7 ; c = a ; a = b ;
b = c, puis l'échange par la boîte de secours dans les deux sens. Le contrôle
exige que l'échange échange VRAIMENT, sur 300 séances.

**Les dessins** : ceux du 6.2.11 (n = n + 3, les billes du bocal) et du 6.2.5
(le troisième verre) ; les serpents d'Halloween sont composés à partir d'eux,
bulles effacées, sous un vol de chauves-souris — pas de nouveau dessin.

Déclarations : `soutienEnDirect.sans`, `tablesAide.sans`, `pythonAvant.sans`,
`pauseReprise.horsAtteinte`, `apres2`, et `pythonBoitesMemoire.suite` qui mène
chaque fiche jusqu'au bout dans jsdom. Ce qu'aucun banc ne voit : le vol, la
bulle et la chute de l'ancienne valeur — capturés à la main.

**Puis l'élève a prédit la VALEUR, plus la boîte (novembre 2026, v699).**
Demande de Turquet, au vu des 6.2.25 et 6.2.26 : « fais prédire la valeur au
lieu de la boîte ». `PB_KINDS[K].predit` : 'boite' au 6.2.24 (inchangé),
'valeur' au calcul et à l'échange. La boîte qui reçoit est désignée (liseré
ambre, `.pbm-cible`) et n'est plus un bouton ; l'élève écrit la valeur dans
`#pbc-rep` / `#pbe-rep`, Entrée ou « ▶ Exécuter la ligne » la juge (`papNet`,
comparée à `papAns`), et l'animation montre la vérité. La puce au bout de la
ligne porte la valeur écrite (bleue ou rouge), la bonne valeur en vert à côté.
Vide : redemandée, jamais peinte. Soutien : la case fausse rougit, la ligne ne
s'exécute pas, et le message renvoie au bon geste (« fais le calcul avec ce que
contiennent les boîtes AVANT cette ligne », « va lire ce que contient la boîte
b »). Le contrôle jsdom de la suite écrit les valeurs, et éprouve la case vide,
la valeur fausse en entraînement et en soutien.

**Puis le 6.2.24 a pris un calcul et un échange (16 novembre 2026, v701).**
Demande de Turquet : « dans le 6.24, mets un exemple avec a = a + 3 et
b = a + b dans le deuxième programme, et un échange de variables dans le
troisième ». Les deux visages tirés du 6.2.1 (« lointaine », « chaîne »)
cèdent la place à deux programmes écrits en lettres a, b, c, seuls leurs deux
nombres de départ tirés (`pbmCalcul`, `pbmEchange`) : a = v ; b = w ;
a = a + 3 ; b = a + b (toute valeur dans [0 ; 20], `pbDansBornes`), puis
a = v ; b = w ; c = a ; a = b ; b = c. L'élève y clique toujours la BOÎTE qui
reçoit — le geste du 6.2.24 ne change pas ; le moteur commun savait déjà
animer un calcul et une copie. Les boîtes se mélangent sur les noms DISTINCTS
(une variable affectée deux fois n'a qu'une boîte). Le contrôle du tirage
relit les deux programmes et exige que l'échange échange vraiment ; il compare
désormais les boîtes aux variables dédoublonnées.

Le numéro s'est heurté à une autre fusion : la PR 1068 (les zéros des 8.4.6
et 8.4.8), fusionnée quelques minutes avant, portait elle aussi la Seconde en
700. Le 6.2.24 passe en 701, pour qu'on sache d'un coup d'œil laquelle est
ouverte.

## Le 6.7.2 et le 6.7.3 deviennent des programmes À TROUS (novembre 2026, v758)

**La demande.** Turquet, novembre 2026 : « en seconde dans le 6.7.2, mettre
le programme déjà fait comme dans les coups de pouce, l'élève devra compléter
les pointillés pour les textes et les formules du prix ; on acceptera des
fautes d'orthographe dans les textes, avec des caractères en trop ou en moins,
des expressions similaires, des majuscules », puis, pendant le travail :
« faire la même chose pour le 6.7.3 après ».

**Le programme est écrit, ses pointillés sont des cases.** Les coups de pouce
du carnet portaient déjà le programme, des pointillés à la place des textes et
des calculs : il est maintenant ÉCRIT sur l'écran (`psmProgHTML`,
`pxyProgHTML`), colorié comme le carnet, et chaque pointillé est un `<input>`
(`.pch-in`, compté par `ptsEcran()` comme une case). Les guillemets sont
écrits : l'élève tape le texte seul (s'il les recopie, `pytTexte` les retire ;
un `"` ou un `\` au milieu aussi, sans quoi le programme casserait).
« Faire un programme » / « Écrire un programme » devient « Compléter les
pointillés du programme » ; le reste de l'énoncé ne bouge pas. Les coups de
pouce qui ÉTAIENT le programme disparaissent : au 6.7.2 il reste le troisième
(les deux formules), renommé « coup de pouce » ; au 6.7.3, plus aucun. Les
rappels de cours (`RAP_PSM`, `RAP_PXY`) ne changent pas.

- **6.7.2** : cinq cases — la question de `input`, les deux calculs du prix,
  les deux textes du `print` (`PSM_TROUS`).
- **6.7.3** : six cases — les deux questions, puis, dans chaque `print`, le
  texte et ce qui est affiché après lui (`PXY_TROUS`).

**Un texte se juge par ses MOTS** (`pytJugeTexte`, outils partagés `pyt…`
placés devant le 6.7.3) : il faut qu'un des mots attendus s'y lise à la
tolérance du thème (`pyMotDans`, une lettre par tranche de quatre). Question
du 6.7.2 : samoussas, combien, nombre, quantité ; textes du prix : prix,
payer, total, coûte, coût, montant, somme, euros, tarif. Questions du 6.7.3 :
nombre, premier, deuxième, second, valeur, décimal, entrer, donne… ; textes :
grand, max, maximum, supérieur — et « le plus petit » est nommé et refusé.
Majuscules, accents, espaces, lettres en trop ou en moins passent.

**Un calcul se juge par sa VALEUR** (`psmJugeCalc`) : exécuté sous les quatre
nombres de samoussas de `psmEx`, il doit donner nombre × le prix de SA
branche — `1.2*nombre`, `nombre*1.20`, un « prix = » recopié passent. Nommés :
le prix de l'autre branche, le prix d'un seul samoussa, la virgule, un nombre
fixe, une variable inconnue, un texte. **La variable affichée du 6.7.3**
(`pxyJugeVar`) se juge par sa valeur dans sa branche, sous les paires de
`PXY_EX` qui y mènent ; nommés : le plus petit, les guillemets, un nom
inconnu.

**La note** compte chaque case (5 ou 6 par question) ; la case juste est
bleue, la fausse rouge avec la bonne réponse en vert à côté (`pytMarque`), la
vide reçoit la réponse en vert sans rougir. En soutien, rien n'est révélé et
la question reste ouverte. « Exécuter » assemble le programme avec ce qui est
écrit (`psmSrc`, `pxySrc`) et garde le dialogue de la console ; Entrée passe
d'un pointillé au suivant, et dans le dernier exécute. Les anciens juges du
programme entier (`psmDiag`, `pxyDiag`) sont retirés.

**Contrôles** : `pythonSamoussa` et `pythonIfPlusGrand` (banc principal) ont
été réécrits pour le programme à trous — la séance, les juges sur des textes
fautifs acceptés et des défauts nommés, l'écran et le programme écrit ligne
par ligne, le dialogue de la console, la copie juste (5 et 6 cases), la case
fausse, les cases vides, le soutien ; la comparaison des modèles à CPython
reste.

## Puis le 6.7.4, et le `if …… < …… :` se complète aussi (novembre 2026, v758)

Demande de Turquet : « et ensuite le 6.7.4 pareil, mais il faudra mettre
compléter le If .... < ..... correctement aussi ». Le prix d'une place de
cinéma passe au même moule que le 6.7.2 et le 6.7.3, avec les mêmes aides
communes (`pytJugeTexte`, `pytMarque`, `pytBrancher`, `pytPas`) : le
programme de ses deux coups de pouce est écrit, les coups de pouce
disparaissent, et « Faire un programme » devient « Compléter les pointillés du
programme ». CINQ pointillés : le texte de la question, les DEUX membres de la
condition, le texte de chaque print.

**La condition se juge d'abord entière** (`pciJugeCond`) : à chaque âge de
`PCI_AGES` (15, 30, 17, 18, 19, 0, 99), la page exécute `if L < R :` et
regarde la branche prise ; si les mineurs vont au if et les majeurs au else,
les deux cases sont justes (age < 18, mais aussi age < 17.5). Sinon chaque case
se juge seule et son défaut se nomme : à gauche, un nombre (18 < age), Age (les
majuscules), "age" (les guillemets), une variable inconnue ; à droite, 17 ou 19
(qui trahissent 17 ou 18 ans), "18", age, un autre nombre. Une case juste reste
bleue même quand sa voisine est fausse.

**Le texte d'un print** (`pciJugePrix`) doit annoncer le prix de SA branche, et
lui seul : le prix des majeurs dans le if, ou les deux prix, se nomment ; un
prix nu (« 6 € ») passe, un nombre sans € ni mot du prix (« Bravo 6 ») non.
La question doit parler d'âge (âge, ans, vieux, années), fautes acceptées.

**Contrôle** : `pythonIfCinema` (banc principal) réécrit comme ceux du 6.7.2
et du 6.7.3 — la séance, les juges (copies fautives acceptées, défauts
nommés), l'écran et le programme écrit ligne par ligne, le if et ses deux
pointillés, le dialogue de la console, la copie juste (5 cases), la case
fausse (17, corrigée « 18 » en vert), les cases vides, le soutien ; la
comparaison des modèles à CPython reste.

## Puis les cases des programmes ont grandi avec leur texte — tous les exercices Python (novembre 2026, v767)

Capture de Turquet sur le 6.7.3, le lendemain de sa mise en ligne : l'élève
avait tapé « Entrer le 1er nombre : » dans la case du texte de `input()`, et
la case, large de 20 caractères (`.pyt-texte{width:20ch}`), n'en montrait que
« tre le 1er nombre : » — le début avait glissé hors du cadre. Demande :
« permettre d'agrandir les cases quand le texte déborde pour tous les
exercices python ».

Toutes les largeurs de cases des programmes sont posées pour la mise en page
À VIDE : `.pch-in` (20, 13, 9, 7 ou 12 ch selon le trou), `.pyv-in` (une
largeur en ligne calculée), `.pyx-in` (la ligne entière, plafonnée à 560 px).
Aucune ne sait ce que l'élève écrira. Plutôt que de les élargir une à une —
ce qui aurait déplacé le défaut d'un caractère plus loin —, un filet en fin de
fichier, `#cases-texte-grandissent`, sur le modèle de
`#cases-math-grandissent` (Terminale, 6.2.1) :

* il reconnaît les cases à leur classe (`.pch-in`, `.pyv-in`, `.pyx-in`) ou à
  leur programme (toute case de texte d'un `.pyx-prog` ou d'un `.pch-prog`) :
  un exercice Python ajouté demain est couvert sans rien déclarer ;
* une case dont le texte déborde (`scrollWidth > clientWidth`) prend la
  largeur de son texte. Dans un `.pch-prog` (lignes en `white-space:pre`,
  programme à défilement horizontal), sans plafond : la ligne s'allonge avec
  elle. Ailleurs, jamais plus que sa ligne (`max-width:100%`,
  `flex:0 1 auto` : elle peut encore rétrécir). Le premier jet levait tout plafond (`max-width:none`,
  `flex:0 0 auto`) : le banc navigateur l'a pris en défaut aussitôt — au
  6.5.x des quatre opérations, la case de la ligne entière, élargie à
  1280 px, restait large quand l'écran passait à 390 px, et sortait du
  téléphone (« …et les quatre cases restent dans l'écran »). D'où aussi la
  remesure à chaque changement de taille de l'écran (`resize`) ;
* `scrollWidth` d'une case ne compte pas sa marge de droite : la largeur se
  complète jusqu'à ce que le texte tienne (le premier calcul laissait 9 px
  cachés, et le contrôle l'a vu sur sept écrans) ;
* effacée, elle reprend ses trois valeurs d'origine — jamais moins large
  qu'au départ ;
* il agit à la frappe (`input`, en capture sur le document) ET quand la page
  écrit elle-même dans la case : le setter `value` de `HTMLInputElement` est
  enveloppé, mais n'agit que sur les cases du filet. C'est ce qui couvre la
  reprise d'une pause et la correction écrite dans la case.

Le contrôle est universel (banc navigateur, section 9, en entraînement, les
niveaux à consoles Python) : sur chaque exercice, jusqu'à six cases vides d'un
programme reçoivent une phrase longue — par `value` seulement, comme la page
y écrit : aucun juge ni brouillon de l'exercice ne se réveille (la première
version tapait aussi un `input`, et un exercice manquait ensuite à la mesure
des définitions) ; chacune doit la montrer entière, sauf une case arrivée au
bout de sa ligne hors d'un `.pch-prog`, puis, effacée, retrouver sa largeur au
pixel près. Deux bords : aucune case coupée
ni restée large, ET au moins une case a eu à grandir — sans quoi la phrase ne
dépasse rien et le contrôle ne mesure rien.

Ce qu'aucun banc ne voit : une case très longue sur un téléphone en portrait
pousse la fin de la ligne hors de l'écran — le programme défile alors de
côté, comme il le faisait déjà pour une ligne de code longue.

## Puis le 6.7.3 en trois temps, comme le PDF « python if » (novembre 2026, v767)

Demande de Turquet, PDF joint : « dans le 6.7.3, au début demander dans une
première question de compléter logiquement la propriété : si x < y alors le
plus grand est ……. sinon le plus grand est …. en proposant des solutions
possibles. puis demander de compléter le programme qu'il faudra présenter
comme le pdf joint. dans les cases qui sont des textes proposer des textes à
mettre. dans les cases qui sont des variables ou des formules proposer
différentes solutions. une fois que le programme est exécuté et qu'il est
bon, demander des précisions sur certaines lignes du programme : float( dans
les 2 premières lignes servent à avoir …… et proposer plusieurs solutions.
if et else signifient : ……… »

Chaque question a désormais TROIS TEMPS, chacun dans son cadre `.pyn-etape`,
qui s'ouvrent l'un après l'autre ; un seul bouton « Vérifier » juge le temps
ouvert, et la question ne se verrouille qu'au troisième :

1. **La propriété** : « Si x < y alors le plus grand est [liste] sinon le plus
   grand est [liste]. » Quatre propositions : les deux variables, leur somme,
   « on ne peut pas savoir » (les lettres en italique mathématique, `𝑥`, la
   règle d'une `<option>`). La somme et « on ne peut pas savoir » sont nommés.
2. **Le programme du PDF** : `x = float(input("…"))`, `y = float(input("…"))`,
   puis UN `print("…")` qui annonce le résultat, puis `if x < y :` /
   `print(…)` / `else :` / `print(…)` — cinq pointillés (l'ancien programme
   des coups de pouce en avait six, « texte », variable dans chaque `print`).
   La case qui a le curseur montre SES propositions sous le programme
   (`pxyProps`) : des textes justes et des pièges pour les textes (« Le plus
   grand est : » dans une question de `input` est nommé : « le résultat
   s'annonce plus bas, à la ligne 3 »), les deux variables, l'une entre
   guillemets et une formule pour les `print`. Un clic écrit la proposition
   et passe à la case suivante ; le bouton garde le curseur
   (`pointerdown`/`mousedown` sans défaut). L'élève peut toujours écrire son
   propre texte : les juges sont ceux du programme à trous (mots tolérés,
   valeur de la variable dans sa branche).
3. **Préciser deux lignes**, une fois le programme vérifié — et EXÉCUTÉ par la
   page dans la console, avec les corrections à la place des fautes
   (`pxySrcCorrige`) : « float( sert à avoir [un nombre décimal / un texte /
   un nombre entier / le plus grand des deux nombres] », « if et else
   signifient [si … sinon … / pour … jusqu'à … / tant que … fin / et … ou …] ».

L'exécution « une fois le programme bon » est celle de la page, pas un geste
exigé de l'élève : un temps qui attendrait que l'élève tape deux nombres
dans la console bloquerait les bancs des notes et de la pause, qui mènent
chaque exercice à sa fin par « Vérifier » et « Question suivante ».
« ▶ Exécuter le programme » sert pendant le deuxième temps, puis se ferme
quand le programme est vérifié. Le premier jet le laissait ouvert jusqu'au
bout, et le banc de la pause l'a pris en défaut : un programme relancé au
troisième temps attend sa réponse dans la console, et la porte des `input()`
en attente (« Appuyer sur la touche Entrée pour valider ») retient alors
« Vérifier » — la question ne se verrouillait jamais.

Neuf cases par question (2 + 5 + 2), chacune un point. Une liste fausse rougit
et la bonne proposition s'écrit en vert à côté (`.pyt-cor`) ; vide, elle
reçoit la bonne en vert. L'état vit dans la question : `q.ph` (le temps
ouvert, 3 une fois verrouillée), `q.ch` (les listes), `q.tr` (les
pointillés), `q.opts` (l'ordre des propositions, tiré avec la question — et
rangé sous une clé de `CLE_HORS`, sans quoi deux questions aux mêmes
variables mais à l'ordre différent auraient passé pour distinctes). Au
redessin (reprise d'une pause), les temps passés se montrent corrigés et
fermés, sans rien recompter (`pxyCorrigerTemps(q, k, false)`) ; une question
d'avant les trois temps se complète (`pxyNormaliser`).

Le premier essai du banc a trouvé un défaut : à la vérification du
programme, la console exécutait encore la copie de l'élève (le temps n'était
pas encore passé à 2 quand la console était remplie) — elle affichait le plus
PETIT sous une faute ; elle exécute désormais toujours le programme corrigé.


## {python-if-qcm} — un QCM en Python, note = note + 1 (6.7.11, Condition if else ; novembre 2026, v766 — 759 à 765 pris sur `main` pendant la file)

**La demande.** Turquet, novembre 2026, avec un PDF : « en seconde dans python
if else, fait un programme comme le pdf. demande de l'exécuter et demande après
ce que font les lignes : note = note + 1 ». Le PDF est un QCM de deux questions
(« De quel couleur est le cheval blanc d'Henrie 4 ? », « Quel est la capitale de
France ? ») : `note = 0`, puis, pour chaque question, deux `print`, un `input`,
un `if … else` dont la branche juste fait `note=note+1`, et
`print(« tu as », note, « points »)`. Il ferme le sous-thème 6.7 en 6.7.11,
derrière {python-qcm-erreur} (6.7.9, un QCM qui ne marche pas) et
{python-if-qcm-ordre} (6.7.10, un QCM à remettre dans l'ordre), venus sur
`main` pendant qu'il attendait sa place dans la file ; rien n'est renuméroté.
Les trois partent du même PDF et ne se recouvrent pas : trouver l'erreur,
remettre les lignes dans l'ordre, et ici exécuter puis dire ce que fait
`note = note + 1`.

**Le programme du PDF, coquilles corrigées et rien d'ajouté** : guillemets
« » → `"`, `if reponse = « d »` → `if reponse == "d"` (Python refuse un « = »
dans une condition), parenthèses en trop ou oubliées remises, « De quel
couleur » → « De quelle couleur », « Henrie » → « Henri », « Londre » →
« Londres », « tu marque » → « tu marques », « quel est ta réponse » →
« Quelle est ta réponse ? ». « Tu as 1 points. » reste : c'est ce que le
programme affiche, et le PDF l'écrit ainsi.

**Deux étapes sur le même écran, le motif du moteur « réparer » (6.3.10)**,
avec ses aides (`pzDemarrer`, `pzLancer`, `pzConsoleFigee`, `pzEtapeHTML`) :
a) exécuter le programme et répondre aux deux questions dans la console — une
porte, pas une note : « Vérifier » est grisé, et la question b) ne s'ouvre que
quand le programme est allé jusqu'au bout (`q.etape` passe de `a` à `b`, les
réponses tapées voyagent dans `q.rep`, et la console se rejoue à la reprise) ;
b) « Que font les lignes note = note + 1 ? », une liste de quatre phrases — la
bonne (« Elles ajoutent 1 à la valeur de la variable note : quand la réponse
est juste, la note augmente d'un point. ») et trois pièges tirés parmi quatre
(afficher note + 1, comparer note et note + 1, mettre note à 1, demander les
points au joueur). UNE case. Le programme est colorié comme les autres du 6.7
(`pqmProgHTML` : `if` et `else` en vert gras, que `pyColorie` ne connaît pas).

**La séance** : le QCM du PDF ÉPINGLÉ, puis des QCM de deux autres questions
(`PQM_QUIZ` : 7 fois 8, l'hexagone, le plus grand océan, la Bastille, la
capitale de l'Espagne, les minutes d'une heure, la planète la plus proche du
Soleil, la moitié de 50), tirés par `distinctes()` avec une clé qui ignore
l'ordre des deux questions ; `dmNbQuestions()` l'allonge. « 7 fois 8 » et non
« 7 x 8 » : un x isolé passerait pour l'inconnue.

**Le juge** : la bonne phrase est bleue ; une autre rougit et la bonne s'écrit
en vert sous la liste ; une liste vide n'est pas jugée (« Choisis d'abord une
phrase ») ; en soutien, la mauvaise rougit, rien n'est révélé, la question
reste ouverte. Le rappel (`RAP_PQM`) ne redit que le `if … else`, `==` et `=`,
sans dire ce que fait `note = note + 1` — c'est la question.

**Déclarations** (`tests/profils.js`) : pas de définition au-dessus de
l'énoncé (`pythonAvant.sans` : la question EST la définition), pas de
correction au fil de la frappe (`soutienEnDirect.sans`), pas de bouton des
tables, et `pauseReprise.horsAtteinte` (le banc ne sait pas mener la console
jusqu'à la liste), comme les 6.3.10 à 6.3.12.

**Contrôle** : `pythonIfQcm` (banc principal) — la place au menu, la séance
(300 tirages : le PDF d'abord, des QCM distincts, chaque question du réservoir
sort, quatre phrases dont la bonne), le programme du PDF et ce qu'il affiche,
l'écran (la porte, la console qui pose les deux questions, la liste qui
s'ouvre), la bonne phrase (1 case juste), la mauvaise (rouge, la bonne en vert),
le soutien, et la sortie comparée à un vrai CPython sous trois jeux de réponses.
## {python-qcm-erreur} (6.7.9) — un QCM qui ne marche pas (novembre 2026, v763)

**La demande.** Turquet, novembre 2026, avec le PDF d'un QCM écrit en Python
(« De quel couleur est le cheval blanc d'Henrie 4 ? », puis « Quel est la
capitale de France ? » — `note = 0`, `input`, `if … else`, `note = note + 1`,
et toutes les fautes d'un premier jet : `if reponse = « d » :`, la parenthèse
du premier print jamais refermée, `input(…))`, les guillemets français) :
« faire un exercice avec un qcm avec une seule question en prenant exemple sur
le pdf, et demander à l'élève de trouver l'erreur dans le programme ».

**Un programme, une question de QCM, UNE faute.** Le programme est celui du
PDF réduit à sa première question, les coquilles du texte corrigées (« De
quelle couleur », « Henri IV ») — on ne garde que la faute à trouver. La
fiche (question 1, toujours) est la faute la plus parlante du PDF :
`if reponse = "d":`. Les autres situations, tirées par `distinctes()` sur
`q.s` (3 questions, `dmNbQuestions`) : la parenthèse du print de la question
jamais refermée, les deux-points du if, la parenthèse de trop après input
(trois fautes du PDF), la mauvaise lettre comparée — le seul programme qui
s'exécute : il répond « Faux ! » à la bonne réponse —, les deux-points du
else. Six questions de culture générale, AUCUN chiffre dans leurs textes : le
juge lit la note dans les lignes affichées.

**Le moteur est celui des 6.3.10 à 6.3.16 (PZR)**, pas un moteur neuf : a)
exécuter (la porte ne s'ouvre que si la faute s'est VUE : une erreur de
Python, ou « Faux ! » après la bonne réponse tapée dans la console) ; l'interpréteur de la page
exécute LIGNE À LIGNE : là où CPython refuse le programme avant de le
lancer, la page pose d'abord la question et ne bute qu'à la ligne fautive —
d'où la consigne « S'il te pose la question, donne la bonne réponse », vraie
dans les deux cas, et un bilan qui ne dit pas QUAND l'erreur est tombée ; b)
choisir l'explication parmi quatre, chacune nommant sa ligne ; c) corriger.
Trois généralisations du moteur, sans effet sur les quatre autres : `ex` peut
être une fonction de la situation (`pzrEx` — ici la bonne réponse, puis la
lettre fautive ou une autre), `erreur` reçoit la copie (les parenthèses se
comptent ligne par ligne, le `=` d'un if se nomme), et `exige` vérifie, une
fois la note juste, que « Bravo » et « Faux » s'affichent encore. Le contexte
de l'aide lit `ctxTete` et `ctxAide` quand l'exercice en a. Pas de définition
avant l'énoncé (déclaré dans `pythonAvant.sans`) : définir `==` ou les
deux-points donnerait la faute ; `pzrCoursHTML` rend une chaîne vide.

**Le dessin** est celui du 6.2.21 ({python-debogage}), le serpent détective
qui trouve la coccinelle : « Trouvé ! La petite bête est ici ! » — un fichier
déjà dans `dessins/secondes/`, référencé une seconde fois.

**Contrôle** : `pythonQcmErreur` (banc principal) — la place au menu, derrière
le bonus, rien d'autre renuméroté ; la séance ; chaque situation (la faute se
voit, le modèle passe, le programme donné est une copie vide) ; six fausses
corrections nommées ; les trois étapes jouées au clavier, la mauvaise lettre
comprise (une mauvaise réponse n'ouvre pas le b), la bonne l'ouvre) ; et
CPython : chaque programme donné levé pour SA faute (SyntaxError), chaque
modèle affichant ce qu'affiche la page.

## {python-if-qcm-ordre} (6.7.10) — un QCM d'une question, à remettre dans l'ordre (novembre 2026, v764)

**La demande.** Turquet, novembre 2026, avec le PDF d'un QCM en Python (le
cheval blanc d'Henri IV, la capitale de la France) : « faire un exercice avec
un qcm avec une seule question en prenant exemple sur le pdf, et demander à
l'élève de remettre le programme dans le bon ordre ».

**Le programme** (`pqoLignes`) est celui du PDF, débarrassé de ses fautes
(guillemets français, `=` au lieu de `==`, parenthèse en trop) — dix lignes :
`note = 0`, la question, ses quatre réponses (a) à (d), `input`, `if reponse
== "…" :` avec « Bravo » et `note = note + 1`, `else :` avec « Faux ! », puis
le score. Sept QCM (`PQO_QCM`), la fiche (Henri IV) toujours en premier, trois
par séance (`PQO_NB`, `dmNbQuestions`), tirés par `distinctes()`.

**Le moteur est celui du 6.3.15** ({python-input-ordre}) : ▲ ▼, les mêmes
classes `.pod-*`, une case par question. Chaque ligne garde SON retrait :
l'élève range, il ne décale pas. **Le juge exécute** l'ordre de l'élève sous
les quatre réponses a, b, c, d et compare la console à celle du programme
juste : les deux lignes du if échangées, `note = 0` descendu sous l'input,
sont justes. Défauts nommés : une variable utilisée avant d'exister, `else`
avant le `if`, une ligne décalée hors de son bloc, `input` avant la question,
les réponses avant la question, les branches échangées, le score affiché
avant le test. Un programme non touché est une copie vide : il ne rougit pas,
la correction le remet en ordre en vert.

**Après la correction, l'élève JOUE à son QCM** : « ▶ Exécuter » ouvre la
console qui attend sa réponse (`pzLancer`). Elle était sourde : `pzLancer`
refuse toute réponse quand la question est verrouillée — ce qu'elle est,
justement, après la vérification. Un cinquième argument `libre` lève ce
verrou pour cette console seule ; les autres appels ne changent pas.

**Contrôle** : `pythonIfQcmOrdre` (banc principal) — le numéro, la séance,
le juge sur les ordres équivalents et chaque défaut, les flèches, la copie
juste, la console jouée après la correction, la copie non touchée.

**Le numéro.** Écrit en 6.7.9 (v759), l'exercice a attendu sa place dans la
file des PR pendant que deux autres sessions tiraient, du MÊME PDF, deux
autres exercices au même rang : {python-qcm-erreur} (#1258, fusionné le
premier, 6.7.9, v763) et {python-if-qcm} (#1254). Il passe donc en 6.7.10,
derrière {python-qcm-erreur}, en v764 ; le contrôle de numérotation vérifie
aussi que le 6.7.9 n'a pas bougé.
Le contrôle de place de {python-qcm-erreur} exigeait qu'il soit le DERNIER
du sous-thème : il exige désormais qu'il suive le bonus, ce qu'il disait
vérifier (une liste sabotée, {python-qcm-erreur} rejeté derrière le 6.7.10,
rougit toujours).

## {python-qcm} — mon QCM en Python (6.7.12, Condition if else, novembre 2026, v768)

**La demande.** Turquet, novembre 2026, avec un PDF (« qcm 2 ») : « en
seconde dans if else créer un exercice où l'élève exécute le programme du
pdf, puis lui demander de modifier ce programme pour qu'il crée son propre
qcm avec ses questions et ses réponses. On lui dira qu'il pourra faire plus
de questions à l'aide de copier-coller. Lui demander de le faire tester à un
ami de la classe. » Le PDF est un QCM de deux questions (la couleur du
cheval blanc d'Henri IV, la capitale de la France), la note comptée par
`if reponse == … : note = note + 1` / `else`, puis un message selon la note.
Prévu en 6.7.9, il est devenu le 6.7.12 aux fusions de `main` :
{python-qcm-erreur} (6.7.9), {python-if-qcm-ordre} (6.7.10) et {python-if-qcm}
(6.7.11), nés du même PDF, sont passés avant lui. Tous viennent après le bonus {python-if-plus-grand-trois}, et le contrôle de
place dit « après le 6.7.8 », pas « juste derrière ». Préfixe `pqp` — il était `pqm`, mais {python-if-qcm}, né du même PDF et
fusionné avant lui, avait pris `pqm` (`scr-pqm`, `startPQM`, `RAP_PQM`) :
fusionnés tels quels, les seconds `startPQM`/`renderPQM` auraient écrasé les
premiers en silence (une fonction déclarée deux fois au niveau global).

**Le programme du PDF ne s'exécutait pas** : guillemets typographiques « »,
un seul « = » dans les conditions, une parenthèse fermante en trop
(`input(…))`), une autre qui manquait (`print («…»`). Il est recopié CORRIGÉ
(`PQP_PROG`), avec ses coquilles (« De quelle couleur », « Henri IV »,
« Londres », « Saint-Denis », « tu marques », « Quelle est ta réponse ? ») ;
rien n'est ajouté, « Tu as 1 points » reste tel quel.

**Trois questions, une par écran, une case chacune** (`maxScore` 3) :
1) le programme du PDF, en lecture seule ; l'élève l'exécute (le dialogue
de la console du 6.7.8) et écrit la note obtenue. La page la lit dans la
variable `note` de la DERNIÈRE exécution menée jusqu'au bout (`q.fin`,
rangé dans la question : la pause le garde) — une note écrite sans avoir
exécuté est refusée en le disant. 2) la cellule s'ouvre sur le programme du
PDF, modifiable ; l'énoncé dit le copier-coller, et trois coups de pouce
repliés disent quoi changer, comment copier un bloc, et les `if note == …`
de la fin. 3) la cellule s'ouvre sur le QCM de l'élève (le modèle vert si le
sien était faux) ; l'ami l'exécute, l'élève écrit la note de l'ami, lue
comme au 1). Modifier le QCM au 3) efface l'exécution d'avant. On ne
demande pas le prénom de l'ami : la note de son exécution est la preuve, et
la page ne range rien sur un autre élève.

**Le juge du 2) (`pqpDiag`) exécute la copie deux fois** (`pqpJouer` répond
à chaque `input` qui attend) : toutes réponses fausses (« zzz »), puis les
bonnes réponses lues dans les `if reponse == "…"` de la copie (`pqpBonnes`,
la variable qui reçoit un `input`, dans l'ordre ; `or reponse == "B"`
passe). Il faut au moins deux questions, plus aucune question du PDF, la
variable `note`, 0 point tout faux, N points tout juste, et des messages de
la fin qui testent `note == N` s'ils testent une note. Nommés : programme
vide, rien modifié, guillemets « », un seul « = » dans un `if`, une seule
question, une question du PDF restée, `note` disparue, le point compté hors
du `if`, une question sans son `if reponse == …`, une bonne réponse qui
n'ajoute rien, les messages de la fin restés à `note == 2`.

**Contrôle** : `pythonQcm` (banc principal) — la place, le programme du PDF
(deux questions, 2 et 0 points), le juge sur le modèle, 3 copies justes et
10 fausses chacune avec son mot, les trois écrans (lecture seule, la
dernière exécution qui compte, le 2) sur le PDF, le 3) sur le QCM de l'élève
ou le modèle), le soutien qui ne révèle rien, la copie vide qui ne rougit
pas, et le PDF et le modèle comparés à un vrai CPython. Ce qu'aucun banc ne
voit : que l'ami soit vraiment un autre élève — la page ne peut que
constater qu'une exécution est allée au bout.

**Le banc de la pause ne l'atteint pas, et c'est déclaré.** Dans l'action, `tests/pause.js`
a rougi sur la PR : « aucune question corrigée : la copie ne se valide pas,
même remplie de zéros ». Cela n'a rien d'étonnant : la question 1 demande
d'exécuter le programme et de répondre dans la console, et la question 2
juge un programme réécrit. Le banc générique ne sait faire ni l'un ni
l'autre. L'exercice se déclare donc dans `pauseReprise.horsAtteinte`, à côté
de ses voisins {python-if-qcm} (6.7.11) et {python-qcm-erreur} (6.7.9).
La leçon : ce banc ne tournait pas en local avant la PR, alors qu'un
exercice neuf de la Seconde doit le passer. Il se lance par
`npm run test:pause` (ou `node tests/pause.js secondes.html`).

## Le 6.7.12 sans case de note (novembre 2026, v776)

**Demande de Turquet, sur une capture du 6.7.12.** La première partie (« le
bouton Entrée à côté du champ de saisie de input ») a d'abord été faite ici
par une porte `#console-bouton-entree` ; la PR 1269, ouverte le même jour sur
la même capture, a fusionné avant, avec `#console-entree-arret` (⏎ et
« Arrêter le programme »). Ma porte et son contrôle ont été RETIRÉS à la
reprise de `main` : deux boutons ⏎ côte à côte, c'est un de trop.

**Puis, le même jour, sur une seconde capture** : « sous la fenêtre de la
console il affiche combien as-tu de points ? alors que ce n'est pas
demandé ». Le 1) et le 3) du 6.7.12 n'ont plus de case : la question est
juste quand le QCM a été exécuté jusqu'au bout (`q.fin`), fausse sinon, et le
message dit la note obtenue. Le programme (`#pqp-prog`) est la seule case
notée des trois écrans ; le barème reste de 3.

## Puis les pointillés du 6.7.1 au 6.7.4 deviennent des LISTES (novembre 2026, v771)

**La demande.** Turquet, novembre 2026 : « en seconde pour les exercices
6.7.1 ; 6.7.2 ; 6.7.3 ; 6.7.4, proposer des choix pour les pointillés plutôt
que de demander à compléter les pointillés. Quand il y a un if a < ….,
demander de choisir parmi plusieurs nombres possibles plutôt que laisser
l'élève compléter les pointillés. »

**Chaque pointillé est une liste** (`pytChoixHTML`, outils `pyt…`) :
« ▾ choisir », puis la bonne réponse et des pièges, dans un ordre tiré avec
la question (`q.opts.t`, sous une clé de `CLE_HORS` — l'ordre ne distingue
pas deux questions) ; une question rangée avant les listes prend un décalage
fixe (`pytOrdre`), jamais un tirage à l'affichage. **La valeur d'une option
est son texte** : les juges des pointillés (`pceTrou`, `psmJuges`,
`pxyJuges`, `pciJuges`) n'ont pas bougé — ils jugent le choix comme ils
jugeaient la saisie, et nomment le piège. Une liste corrigée se grise
(`pytFermer`) ; vide, elle reçoit la bonne réponse en vert.

- **6.7.1** (`pceChoix`) : la question de `input` et deux questions d'autres
  situations qui ne demandent pas ce qu'il faut ; pour chaque phrase, l'autre
  phrase de l'exercice et une phrase d'une autre situation.
- **6.7.2** (`psmChoix`) : la question, le prix à payer, « Quel est le
  prix ? » ; pour chaque calcul, `nombre * p` de sa branche, celui de l'autre
  branche, le prix d'un seul samoussa, `nombre + p`.
- **6.7.3** : les propositions de `pxyProps` deviennent les listes ; le
  panneau « Clique dans un pointillé » est retiré.
- **6.7.4** (`pciChoix`) : à gauche du signe <, `age`, `Age`, `"age"`, `18` ;
  à DROITE, des nombres dans l'ordre — 16, 17, 18, 19 — et `"18"`.

**Le piège d'un juge tolérant.** Le premier jet du 6.7.4 proposait « Quel
film veux-tu voir ? » comme question hors sujet : le juge des fautes y a lu
« vieux » (« veux ») et l'a accepté — deux bonnes réponses dans la même
liste. Remplacé par « Quel est ton prénom ? ». D'où le contrôle
`pythonListesDesPointilles` (banc principal) : pour CHAQUE situation des
quatre exercices, chaque option passe à son juge — la bonne réponse juste,
chaque piège refusé avec son explication —, l'ordre est tiré avec la
question, et le 6.7.4 propose au moins trois nombres à droite du signe <.
Les contrôles des écrans (`pythonIfElse`, `pythonSamoussa`,
`pythonIfPlusGrand`, `pythonIfCinema`) vérifient que chaque pointillé est
une liste qui propose exactement ses choix, qu'aucun champ à écrire ne
reste dans le programme, et rejouent la copie juste, fausse, vide et le
soutien avec des options.

## {python-if-qcm-une} — un QCM d'une seule question (6.7.13) ; et des QCM variés dès la première question (30 novembre 2026, v772 — 769 à 771 pris pendant la file)

Deux demandes de Turquet le même jour : « en seconde faire un exercice comme
le 6.7.11 mais avec une seule question, donc le programme s'arrête au bout de
10 lignes », puis « dans tous les qcm de tous les exercices python du site
proposer des questions variées et simples dès la première question ».

**Le 6.7.13 est le 6.7.11 sur un QCM d'une question.** Même moteur
(`renderPQM`, `pqmExecuter`, `checkPQM`, `pqmProg`), qui lit son écran dans
`pqmK()` : `pqm` (deux questions) ou `pqu` (une seule). Le programme a
10 lignes — `note = 0`, la question, ses propositions, l'`input`, le `if` et
ses deux lignes, le `else` et la sienne, « Tu as … points. ». Il a son écran
(`#scr-pqu`), son identité, son rappel (`RAP_PQU`, celui du 6.7.11 : il ne dit
pas ce que fait `note = note + 1`, c'est la question), ses questions à l'IA ;
le contexte du modèle (`ctxPqm`) compte les questions du QCM. Il vient en
DERNIER dans le sous-thème, après {python-qcm} : aucun numéro ne bouge.
Séance : 3 questions (`PQU_NB`), `dmNbQuestions()` l'allonge. Déclaré comme
le 6.7.11 dans `tests/profils.js` (soutien en direct, pause hors d'atteinte,
tables, encadré du haut).

**Une réserve commune de questions simples, `QCM_SIMPLES`**, avant le 6.7.9 :
seize questions courtes (7 fois 8, les côtés d'un hexagone, les pattes d'une
araignée, les mois d'une année…), la bonne lettre répartie entre a, b, c et d,
sans apostrophe droite ni guillemet (les textes vont tels quels dans un
`print("…")`). Le cheval blanc d'Henri IV et la capitale de la France y sont
deux questions parmi les autres. Elle sert le 6.7.10 (`PQO_QCM`), les 6.7.11
et 6.7.13 (`PQM_QUIZ`, ses lignes au format `[question, propositions,
lettre]`) et le départ du 6.7.12.

**Plus rien n'est épinglé en tête dans les QCM.** Avant, la première question
était toujours celle du PDF. Désormais :
* au 6.7.10, l'ordre des questions est mélangé en entier ;
* aux 6.7.11 et 6.7.13, la réserve est mélangée, puis coupée en QCM :
  aucune question ne revient dans la séance ;
* au 6.7.9 (moteur PZR, une faute par situation), `PZR.pqe.melange` tire
  la première situation comme les autres. Les exercices « réparer » du 6.3,
  qui ne sont pas des QCM, gardent leur fiche en tête ;
* au 6.7.12, le programme à exécuter puis à modifier pose deux questions de
  la réserve (`pqpProgDe`), hors des questions du modèle vert
  (`pqpReserve`). Il est rangé dans la question (`q.base`). Le juge
  (`pqpDiag(src, base)`) compare la copie à CE départ pour dire « rien
  modifié », et refuse une question gardée du départ. `PQP_PROG`, le PDF,
  reste la référence des bancs et le départ d'une séance ancienne reprise.

Les bancs suivent : la première question doit VARIER (au moins 4 premières
différentes en 60 séances au 6.7.10, 3 au 6.7.9 ; au 6.7.11, chaque question
de la réserve ouvre une séance en 300 séances), et le banc de l'écran répond
avec les lettres lues dans la question tirée, plus avec « d » puis « c ».
Ce qu'aucun banc ne voit : qu'une question soit « simple » pour un élève de
Seconde. C'est une affaire de relecture.

### Le bouton ⏎ et le bouton rouge « Arrêter le programme » (v774, 30 novembre 2026)

Demande de Turquet, capture du 6.7.12 : « il faudrait le bouton avec le
symbole entrée là où c'est écrit en bleu ; dans tous les exercices Python, un
bouton arrêt de l'exécution du programme, en rouge ». Trois consoles
(`pzLancer`, `pynLancer`, `pnpLancer`) posaient déjà leur bouton ⏎, blanc et
discret ; les dix-huit autres (`pyiPas`, `pqpPas`… et `piiDemande`) n'en
avaient aucun : sur tablette, seule la touche du clavier validait.

Une porte commune, `#console-entree-arret` (fin de fichier), rien à
déclarer : toute case reconnue à son étiquette (« ta réponse à la question du
programme ») reçoit un ⏎ s'il lui manque — son clic envoie un `keydown`
« Enter » à la case, que chaque console écoute déjà — et sa console un bouton
rouge « ■ Arrêter le programme », posé JUSTE APRÈS elle, montré par CSS
(`:has(> case) + .py-arret`) tant qu'elle attend. Le ⏎ est désormais bleu
plein, pour tous. L'encadré orange « appuie sur Entrée » (`dire()`) se pose
après ce bouton.

Pourquoi l'arrêt n'existe QUE pendant un `input()` : `pyRun` exécute le
programme d'un trait, et le rejoue depuis le début à chaque réponse. Un
programme n'est « en cours » que lorsqu'il attend une réponse ; l'arrêter,
c'est retirer la case, écrire « ■ Programme arrêté. » en rouge dans la
console, rendre la main à « Vérifier » (retenu tant qu'une case attend) et
rouvrir le « ▶ » qui l'avait lancé s'il s'était désactivé (6.3.1) — le « ▶ »
cliqué est retenu par une écoute en capture, jamais deviné. Le juge rejoue
de toute façon le programme lui-même à la vérification.

La case se repère au focus (chaque console la focalise en l'ouvrant) et, dans
un vrai navigateur, par un observateur de mutations regroupé par micro-tâche ;
jamais sous jsdom (le piège de `#console-attend-entree`).

Contrôle : section 9 du banc navigateur, greffé sur la visite qui clique
chaque « ▶ » en entraînement — chaque case a son ⏎ et sa console son
« Arrêter », et un clic sur « Arrêter » retire la case et écrit l'arrêt.

## {python-calcul-mental} — le calcul mental en Python (6.7.14, Condition if else ; décembre 2026, v820)

**La demande.** Turquet, décembre 2026 : « fais un exercice en seconde [une
question de calcul mental] sans str, avec des nombres entiers entre −5 et 5,
et on utilisera reponse pour la variable r. On demandera à l'élève
d'exécuter pour tester le programme, on posera des questions pour lui
demander ce que fait la ligne random, puis la ligne input, puis les lignes
if, et enfin la ligne else. On lui demandera de changer le programme pour
qu'il fasse une addition. Dans un deuxième temps, un programme qui demande un
*, puis un 2ᵉ *, et qui compte le nombre de points, affiché en bas ; des
questions pour expliquer ce que fait la ligne point = point + 1. Puis
compléter le programme pour avoir 5 questions de calcul mental. Un bouton
indice et un bouton synthèse, comme en Terminale dans l'exercice 9.1.7. »
Il ferme le sous-thème 6.7, derrière {python-if-qcm-une} ; rien n'est
renuméroté.

**Sans `str()`** : la question s'écrit `print("Combien font", a, "×", b, "?")`
— les virgules de `print` séparent textes et nombres — puis
`reponse = int(input())`, sans texte dans `input`. La réponse se tape donc
sous la question. `3 × -4` s'affiche tel quel (pas de parenthèses autour d'un
négatif : `print` ne sait pas les poser sans `if` de plus).

**Dix questions, une par écran** (`q.e`, `PCM_ORDRE`), trois parties, une
case chacune : `x1` exécuter le programme 1 (juste quand il est allé au bout,
comme le 1) du 6.7.12) ; `r`, `i`, `f`, `e` : que fait la ligne randint, la
ligne input, les lignes if, les lignes else — une liste de quatre phrases (la
bonne et trois pièges tirés parmi quatre ou cinq), les lignes en question
surlignées dans le programme ; `add` : le modifier pour qu'il pose une
addition ; `x2` exécuter le programme 2 (deux multiplications, `point = 0`,
`point = point + 1` sous chaque `if`, `print("Nombre de points :", point)` en
bas) ; `p` : que fait `point = point + 1`, `q` : quand s'exécute-t-elle ;
`cinq` : le compléter pour poser 5 questions. Chaque écran a sa console :
on peut exécuter aussi pendant les questions sur les lignes.

**La console et le hasard.** La console rejoue le programme depuis le début à
chaque Entrée (le dialogue du 6.7.8) : sans précaution, `randint` tirait de
nouveaux a et b entre la question posée et la réponse jugée. L'interpréteur
accepte désormais des tirages UNIFORMES donnés d'avance,
`pyRun(src, entrees, {unif:[…]})` (`randint(lo, hi)` prend
`lo + ⌊u·(hi − lo + 1)⌋`) : un lancement fixe ses 40 tirages, le suivant en
prend d'autres. Une liste d'entiers (`hasard`, {python-pile-face}) garde son
sens.

**Les juges exécutent.** `pcmDiagAdd` joue la copie sous trois tirages où
a + b ≠ a × b (`PCM_ADD_CAS`) : la bonne somme doit afficher « Bravo », le
produit non, et la correction du `else` doit écrire la somme. Nommés : rien
modifié, la question encore en ×, le `if` encore sur `a * b`, le `else`
encore sur `a * b`, un seul « = », les guillemets « », d'autres bornes que
−5 et 5, plus d'une question, `input()` sans `int`. `pcmDiagCinq` joue la
copie sous 16 tirages connus (`PCM_CINQ_H`), cinq réponses justes puis cinq
fausses : 5 questions exactement, deux tirages par question, 5 « Bravo » et
5 points, 0 point tout faux (vérifié AVANT le compte juste : un
`point = point + 1` sorti du `if` se nomme ainsi), le nombre de points
affiché une fois, à la fin.

**L'indice (💡)** : un texte par question ; pour un programme à écrire, la
première chose que le juge relève dans la copie (ou, copie intacte, les trois
changements de l'addition / le copier-coller du bloc). Rien n'est compté,
tout se replie à la frappe et à la vérification. **La synthèse (📘 Aide
synthèse, sous l'énoncé)** : une surimpression construite au premier clic,
cinq blocs en couleurs (randint ; print et int(input()) ; if … else et
== / = ; compter les points ; les opérations et le copier-coller), Échap
la ferme. Pas de PDF, à la différence de la Terminale.

**Déclarations** (`tests/profils.js`) : pas de définition avant l'énoncé
(`pythonAvant.sans` — elle donnerait les réponses), pas de correction au fil
de la frappe (`soutienEnDirect.sans`), pas de bouton des tables (`TABLES_SANS` :
c'est du calcul mental).

**Contrôle** : `pythonCalculMental` (banc principal) — la place et le numéro,
aucun `str(` ni autre chose que `reponse = int(input())` et `randint(-5, 5)`,
la séance (l'ordre, quatre phrases par liste), ce qu'affichent les programmes
sous des tirages connus, les tirages uniformes stables d'une exécution à
l'autre, les juges (les modèles et 5 copies justes, 19 fausses chacune avec
son mot), l'écran joué de bout en bout dans la console (Bravo compté, les
lignes surlignées, la bonne phrase bleue, la fausse rouge et la bonne en vert,
l'addition exécutée, les points, la copie fausse du 10 rouge avec le modèle
vert), l'indice, la synthèse et Échap, le soutien qui ne verrouille ni ne
révèle ; et les programmes comparés à un vrai CPython (`random.randint`
remplacé par les tirages connus).

**Puis les questions sur une ligne ne se sont plus exécutées, et la consigne
des programmes à écrire est montée dans l'énoncé (v822).** Demande de
Turquet : aux questions 2 à 5 (et 8, 9, les deux sur `point = point + 1`),
l'élève ne réexécute plus rien — ni bouton « ▶ Exécuter », ni console : le
programme, sa ligne surlignée, puis la question et la liste de ses réponses
JUSTE EN DESSOUS. Les indices qui disaient « exécute le programme » parlent
maintenant de la ligne. Et aux questions 1, 6, 7 et 10 — puis 8 et 9, les deux questions sur `point = point + 1` (`PCM_ENONCE_HAUT`) —, la consigne (« Modifie le
programme pour qu'il pose une addition… », « Complète le programme… ») quitte
le titre de l'étape pour l'encadré « Énoncé » en tête de l'écran
(`.pcm-consigne`). Le bouton « 💡 Indice » est descendu à la fin de chaque étape, sous la console ou sous la liste. Le banc principal (`pythonCalculMental`) exige, sur chaque
question de liste, l'absence de `#pcmRun` et de `#pcmConsole`, et l'ordre
programme → question → liste.
La capture de la question 8 a montré un défaut parti en ligne avec la v820 :
aux questions 8 et 9, la seconde ligne surlignée était la 19 (`else :`) et
non la 18 (`point = point + 1`) — `lignes:[9,19]`. Le banc comparait les
NUMÉROS surlignés à `PCM_LIGNES`, c'est-à-dire la table à elle-même ; il relit
maintenant le TEXTE des lignes surlignées.

**Puis un programme faux n'a plus été corrigé d'office : ses lignes fautives
rougissent, et l'élève se corrige.** Demande de Turquet : « quand on vérifie
un programme, mettre en rouge uniquement ce qui ne va pas en donnant un indice
et laisser l'élève se corriger ». Aux questions 6 et 10, une copie fausse ne se
verrouille plus et le modèle vert n'apparaît plus : chaque défaut que nomment
`pcmDiagAdd`/`pcmDiagCinq` porte maintenant ses lignes (`lignes`, par
`pcmOu`, `pcmErrLigne` — le numéro d'une erreur de l'interpréteur —,
`pcmPointMal` — un `point = point + 1` qui n'est pas sous un if —,
`pcmIfSansPoint`), peintes en rouge sur un calque posé DERRIÈRE la zone de
saisie (`#pcmFond`, mêmes mesures, défilement suivi) ; le message dit
l'indice et « Corrige la ligne en rouge, puis revérifie ». Le calque s'efface à
la première frappe. Un défaut qui ne tient à aucune ligne (« ton programme ne
pose que 2 questions ») ne rougit que le cadre. « Voir la correction »
(`checkPCM(false, true)`) abandonne : verrou, modèle vert, question comptée
fausse — absent en soutien, où `#passer-soutien` le fait déjà. Une copie
corrigée après un ou plusieurs essais compte JUSTE (`q.essais` garde le compte,
rien ne le lit encore). Le banc principal joue la copie de l'addition au `if`
resté `a * b` (seule cette ligne rouge, rien de verrouillé), puis celle des
cinq questions au `point` de la troisième décalé sous le `else` (cette ligne-là
seule, à son numéro), puis « Voir la correction ».

## {python-randint} — un nombre au hasard, randint (6.7.15, Condition if else ; décembre 2026, v823)

**La demande.** Turquet, décembre 2026 : « faire un exercice en python dans
if else qui demande d'exécuter un programme qui met un entier aléatoire
entre 1 et 9 dans une variable nombre1, et qui affiche ce nombre. Demander de
l'exécuter 5 fois. Ensuite demander ce que fait randint(1 ; 9), puis demander
de modifier le programme pour qu'il affiche des nombres entre 50 et 59, et le
tester 5 fois aussi. Dans cet exercice, quand un programme doit être
modifié, quand on vérifie ou qu'on appuie sur le bouton indice en bas de la
page, mettre uniquement en rouge ce qui est faux en donnant un indice
dessous. Puis demander de modifier le programme pour rajouter un deuxième
nombre entre 10 et 20 dans la variable nombre2, et qui affiche ce nombre.
L'élève devra exécuter le programme 1 fois au moins. » Il ferme le
sous-thème 6.7, derrière {python-calcul-mental} ; rien n'est renuméroté.
« randint(1 ; 9) » de la demande s'écrit `randint(1, 9)` à l'écran : le
point-virgule est précisément une faute que le relevé nomme.

**Quatre questions, une par écran** (`q.e`, `PRA_ORDRE`) : `x1` exécuter
`from random import randint / nombre1 = randint(1, 9) / print(nombre1)`
5 fois ; `r` que fait `randint(1, 9)` (une liste : la bonne phrase et trois
pièges tirés parmi cinq — toujours le même nombre, un décimal, jamais 9,
demande un nombre, affiche 1 à 9) ; `m50` le modifier pour des nombres entre
50 et 59, puis l'exécuter 5 fois ; `n2` lui ajouter `nombre2`, entre 10 et
20, et son `print`, puis l'exécuter au moins une fois. Le `n2` part du
programme du `m50` : celui de l'élève s'il était juste, le modèle sinon
(`q.base`).

**Les exécutions se comptent** (`q.n`, rangé dans la question : il survit à
la pause) et repartent de 0 dès que le programme change. Chaque exécution
s'AJOUTE à la console : les cinq nombres tirés restent sous les yeux, c'est
ce qui fait voir le hasard. « Vérifier » avant le compte : 1 à 4 exécutions
(ou un programme juste pas assez exécuté) → un message, rien de compté ni
de verrouillé ; aucune exécution au `x1` → faux en entraînement, comme le
6.7.14 (sans quoi un banc qui vérifie sans exécuter tournerait en rond).

**Les juges exécutent** (`praDiag50`, `praDiagN2`) et lisent les tirages
(`r.alea` : leurs bornes) et ce qui s'affiche : `nombre1=randint(50,59)`,
`print("Le nombre est", nombre1)`, `import random` + `random.randint`, et
`nombre2` tiré avant le `print(nombre1)` passent. Nommés : rien modifié,
d'autres bornes (« entre 50 et 60 »), le nombre non affiché ou entre
guillemets, plusieurs tirages, un `input`, `nombre1` sorti de 50–59 au `n2`,
le second nombre rangé ailleurs que dans `nombre2`, `nombre2` non affiché.

**Ce qui est faux, et seulement lui, en rouge** (`praReleve`,
`praReleveHTML`). Quand le juge refuse — à « Vérifier » comme au bouton
**💡 Indice**, posé en bas de la page à côté de « Vérifier » (`praBoutons`) —,
la copie est comparée au programme attendu, d'abord ligne par ligne (une
distance d'édition sur les lignes, deux lignes ne se répondant que si leurs
mots diffèrent de 60 % au plus), puis mot par mot (`praJetons` : noms,
nombres, textes, signes, et le décalage de début de ligne). Le mot faux ou
en trop est rouge (`.pra-faux.bad`), ce qui manque est une case rouge « ? »
(`.pra-manque.bad`), une ligne qui manque une ligne « ? ? ? », et sous chaque
ligne fautive, jusqu'à trois indices (`praConseil`) : la borne de gauche ou
de droite de randint (et « avec 60, randint pourrait tirer 60 : le second
nombre est compris »), la virgule au lieu du point-virgule, les guillemets
autour de `nombre1`, la majuscule, le décalage, la parenthèse, le nom de la
variable, la ligne qui manque (« Il manque la ligne qui affiche nombre2 »).
Le programme attendu du `n2` est celui de l'élève et ses deux lignes, dans
les deux ordres possibles (`praAttendus`) : le relevé prend le plus proche.
Le relevé s'affiche SOUS la case, dans un cadre de lecture (une case de
texte ne sait pas colorier un mot) ; il se replie à la frappe. La case du
programme, elle, ne rougit pas — « uniquement ce qui est faux ». En
entraînement, la copie fausse se verrouille avec son relevé, et un programme
qui convient s'écrit en vert dessous ; en soutien, rien n'est révélé, et le
rouge du relevé suffit à `#passer-soutien` (il cherche un `.bad` visible).

**Déclarations** (`tests/profils.js`) : pas de définition avant l'énoncé
(`pythonAvant.sans` — elle dirait ce que fait randint), pas de correction au
fil de la frappe (`soutienEnDirect.sans`), pas de bouton des tables.

**Contrôle** : `pythonRandint` (banc principal) — la place et le numéro, la
séance, les juges (les modèles et 6 copies justes, 14 fausses chacune avec
son mot), et pour chaque copie fausse les morceaux EXACTS que le relevé met
en rouge (« 60 » et rien d'autre, « ; », « "nombre1" », le décalage, les
lignes qui manquent) ; l'écran joué de bout en bout (le compte, la console
qui garde les cinq nombres, la liste, l'indice en bas qui rougit « ; » et
« 60 » seuls, la case qui ne rougit pas, le relevé replié à la frappe, la
copie juste qui attend ses 5 exécutions, `nombre2` ajouté au programme du
3, la copie fausse verrouillée avec son modèle vert, le soutien) ; et les
trois programmes comparés à un vrai CPython. Éprouvé par sabotage : un
relevé qui rougit toute la ligne fautive fait rougir les deux contrôles.

**Puis des lignes proposées, deux phrases, et la boucle for (v826).** Demande
de Turquet, décembre 2026 : « dans la question 4 proposer des lignes
possibles pour le programme. On affichera le premier nombre est, le deuxième
nombre est. On continuera en proposant une boucle for qui affiche 5 nombres
entre 1 et 9. L'élève exécutera le programme, et on lui demandera ce que fait
la ligne for. Puis on lui demandera de modifier le programme pour avoir 20
nombres entre 1 et 9, puis 100 nombres entre 1 et 9, puis 10 nombres entre
20 et 30. » — et, pendant le travail : « ce sont toujours des nombres
aléatoires ». L'exercice s'appelle désormais « Des nombres au hasard :
randint et for » ; ses NEUF questions sont x1, r, m50, n2, puis f5
(exécuter la boucle, une fois), rf (que fait `for i in range(5):`, une
liste de quatre phrases sur six), f20, f100, f10 (modifier, une exécution
au moins). Chaque programme modifié part de celui de la question d'avant
(`PRA_DEPUIS`) — celui de l'élève s'il était juste, le modèle sinon ; le f20
part de la boucle du f5.

**Les lignes proposées (q.banque).** Huit lignes sous la case du n2
(`PRA_BANQUE`) : les trois justes (`nombre2 = randint(10, 20)` et les deux
`print` à phrase) et cinq leurres faits des erreurs attendues — le
point-virgule, `randint(11, 19)`, la variable dans les guillemets, la phrase
du premier nombre devant nombre2, le nombre avant la phrase. L'ordre est tiré
à la génération et rangé dans la question (du JSON, comme le veut la
reprise). Un clic insère la ligne SOUS celle du curseur (en fin de programme
si la case n'a jamais eu le curseur) ; l'élève efface lui-même l'ancien
`print(nombre1)`. Les boutons se désactivent à la correction.

**Le juge du n2 lit les deux lignes affichées.** « le premier nombre est »
suivi de nombre1, puis « le deuxième nombre est » suivi de nombre2, et rien
d'autre : une troisième ligne (l'ancien `print(nombre1)` oublié) est
refusée, nommée. La phrase se compare normalisée — accents, majuscules,
ponctuation ôtés — à 4 fautes près (la tolérance que Turquet veut partout) ;
`print("… " + str(nombre1))` passe. Le MOT nombre2 écrit dans les
guillemets se nomme. Le relevé rouge suit la même tolérance : deux textes
entre guillemets à 4 fautes près sont égaux (`praJetonsEgaux`), sans quoi une
phrase sans accent rougissait sous un juge qui l'accepte.

**Le juge de la boucle (praDiagFor)** exécute : N tirages, tous entre lo et
hi, N lignes affichées, chacune le nombre qui vient d'être tiré ; un `for`
dans le programme (sans quoi vingt lignes recopiées passeraient), en
minuscules ; les deux-points au bout de la ligne `for` se nomment AVANT
l'exécution — la traduction générique de l'erreur de syntaxe parlait de
`print` et de guillemets. Les indices du relevé ont appris la boucle : le
nombre de `range(…)` est le nombre de répétitions, le décalage qui manque
(« touche Tab »), les deux-points, `for i in range(…):`.

**Le banc** (`tests/verifier.js`, `pythonRandint`) : la place et l'ordre des
neuf questions, les deux listes, les huit lignes proposées (les trois justes
sont celles du modèle, chaque leurre ajouté au modèle est refusé) ; 3 + 3 + 4
copies justes et 9 + 7 + 8 fausses, chacune avec ses seuls morceaux rouges ;
l'écran joué jusqu'au bout — deux lignes cliquées, insérées sous le
curseur, la copie fausse corrigée, les boutons désactivés, la boucle
exécutée une fois (5 nombres), la ligne for, 20 puis 100 lignes en console,
le 31 rouge du dernier et son modèle vert ; et CPython sur la boucle de 5 et
celle de 10 entre 20 et 30. Sabotage : le refus de la troisième ligne
affichée retiré — deux contrôles rougissent (les leurres passaient, la copie
« Efface » aussi).

**Puis le 6.7.14 a affiché les points après CHAQUE question, et ne s’est validé qu’exécuté (v825).** Demande de Turquet : « l'élève peut faire autant d'essais de programme qu'il veut sans être pénalisé. Dans la dernière question il faut que le nombre de points soit affiché à chaque essai. L'élève ne peut valider la question que s'il a aussi exécuté entière une fois le programme. » Trois choses :

* **Les essais ne coûtent rien** — c'était déjà vrai depuis la v822 (une copie fausse rougit ses lignes et ne verrouille pas ; juste au cinquième essai, elle compte juste). Seul « Voir la correction », geste volontaire, compte la question fausse. Le banc le dit maintenant : le 10 juste après trois essais ratés vaut son point.
* **Le nombre de points après chaque question** — « essai » lu comme chaque calcul posé par le programme. Le modèle (`PCM_MODELE_CINQ`) finit chaque bloc par `print("Nombre de points :", point)`, sans décalage (`PCM_BLOC_PT`). Le juge joue le programme avec bonne, mauvaise, bonne, bonne, mauvaise réponse et exige après la k-ième réponse (Bravo ou Non) une ligne de points qui vaut le cumul : 1, 1, 2, 3, 3. Un print de trop en tête (0) ou à la fin (3) passe ; un print absent rougit le `print("Non…")` du bloc en cause ; un print décalé (sous le if ou le else) rougit ses lignes avec « Enlève son décalage » ; une valeur fausse (`point + 1`) le dit « au lieu de ». L'ancien juge, qui exigeait le print UNE fois à la fin, est retiré. Le programme 2 (partie 2) ne change pas.
* **Exécuté jusqu'au bout avant de valider** — `pcmPas()` range, à la fin d'une exécution complète (ni erreur, ni attente, ni « Arrêter »), le programme exécuté normalisé dans `q.exec` (du JSON : la pause le garde). Un programme jugé juste dont le texte n'est pas celui exécuté ne se valide pas : « Ton programme a l'air juste ! Avant de le valider, exécute-le une fois jusqu'au bout… », rien de compté, rien de rougi, « Revérifier ». Une modification après l'exécution redemande une exécution. Seule la question 10 est concernée ; l'addition (6) se valide sans exécution, comme avant.

Sabotage : la garde d'exécution neutralisée (`if(false)`), le banc rougit « un programme juste non exécuté se valide » ; remise, il est vert.

**Puis l'addition (question 6) aussi ne s'est validée que testée par l'élève (v828).** Capture de Turquet : un élève avait exécuté le programme d'origine (« Combien font 5 × -3 ? … Bravo ! »), puis écrit l'addition et cliqué « Vérifier » — validée, alors que la console montrait encore la multiplication. « Un élève ne peut pas passer à la question suivante s'il n'a pas testé son programme lui-même. » Deux changements : la garde de la v825 (`q.exec`, le programme exécuté jusqu'au bout) vaut maintenant pour les DEUX programmes à écrire (`pcmEditable`), avec « teste-le toi-même… réponds à la question / aux 5 questions » ; et toute modification du programme efface la console (`pcmSaisie`), puisque sa sortie ne teste plus ce qui est écrit. Le banc rejoue la capture (programme d'origine exécuté, addition écrite, vérifiée : refusée, console vide) ; garde réduite à la question 10 par sabotage, il rougit.

**Puis le programme 2 lui-même a affiché les points après chaque question (v828).** Capture de Turquet sur la question 7 : « à partir de la question 7, il faut que le nombre de points s'affiche après que la réponse a été évaluée dans le programme : rajouter print("le nombre de points est de :", point) avant de passer à la question suivante ». `PCM_PROG2` est maintenant deux blocs `PCM_BLOC_PT` — le bloc d'une question suivi, sans décalage, de `print("Le nombre de points est de :", point)` (`PCM_PT`) — et n'a plus de print final, devenu redondant. La même phrase sert au modèle de la question 10, à ses messages et à la synthèse. Conséquences : les questions 8 et 9 surlignent les lignes 9 et 19 (le second `point = point + 1` a descendu d'une ligne ; le banc relit le TEXTE surligné, pas les numéros) ; à la question 10, l'élève part d'un programme qui affiche déjà les points après chaque question, et l'indice dit de copier le bloc jusqu'au print des points, trois fois, à la fin. La sortie connue du programme 2 dans le banc devient « Bravo ! / Le nombre de points est de : 1 / … Non, c'était 1 / Le nombre de points est de : 1 ».

## {python-jeux} — six jeux en Python (sous-thème 6.9 « Jeux » ; décembre 2026, v832)

**La demande.** Turquet : « fais le 3 avec les jeux » — la troisième famille
d'une liste d'idées proposée dans une autre session : le nombre mystère,
pierre-feuille-ciseaux, le dé (truqué ?), le jeu de Nim (21 allumettes), la
course au 20, l'année bissextile. Un exercice par jeu, six identifiants :
`python-nombre-mystere` (pjm), `python-pierre-feuille-ciseaux` (pjf),
`python-de-frequence` (pjd), `python-jeu-nim` (pjn), `python-course-vingt`
(pjc), `python-annee-bissextile` (pjb).

**Un sous-thème neuf, 6.9 « Jeux » (le 6.8 « Condition if elif else » l’a précédé de peu), ajouté EN DERNIER** : il ne renumérote
rien — le 6.7 « Condition if else » garde ses quinze exercices et ses numéros
(trois autres sessions y travaillent). Les jeux demandent `while`, `elif`,
`and`, `or`, `%` : ils débordent la seule condition, d'où un sous-thème à eux.

**Un seul moteur pour les six (`renderPJ`, `checkPJ`, `PJ[k].Q`)**, celui du
6.7.14 {python-calcul-mental} généralisé : chaque jeu est une liste de
questions de trois sortes — `x` exécuter (n fois au besoin : trois pour le
dé), `L` une question SOUS le programme, ses lignes surlignées, quatre
réponses (la bonne et trois pièges tirés parmi quatre ou cinq), sans le
réexécuter, `w` écrire ou compléter le programme. Les préférences de Turquet
sur le 6.7.14 valent ici : jamais de `str()`, `int(input())` pour lire un
nombre, la consigne dans l'encadré « Énoncé », le bouton 💡 Indice en bas de
chaque question ; un programme faux ne rougit que ses lignes en cause, un
indice dessous, rien n'est verrouillé, essais illimités et sans pénalité,
« Voir la correction » pour abandonner ; un programme juste ne se valide
qu'exécuté par l'élève jusqu'au bout DANS SON ÉTAT ACTUEL (`q.exec`), la
console s'efface quand il change. Les gestes du 6.7.14 sont repris tels quels
(`pcmJouer`, `pcmOu`, `pcmNorm`, le calque rouge `.pcm-fond`, Tab et Entrée
qui décalent) ; une question `x` non exécutée ne se verrouille plus et ne
compte rien — elle demande d'exécuter (au 6.7.14, elle était comptée fausse en
entraînement). La question se range en JSON : l'indice `i` dans `PJ[k].Q`,
jamais l'objet.

**L'interpréteur n'a rien eu à apprendre** : `pyRun` savait déjà `elif`,
`while`, `and`, `or`, `not`, `!=` et `%` ({python-chaine-tirets},
{python-pile-face}). La console rejoue le programme depuis le début à chaque
Entrée avec les MÊMES tirages (`{unif:[…]}`, 2 000 tirages : le dé en lance
600 ; une partie de Nim tire à chaque tour).

**Les six jeux, question par question :**

* **Le nombre mystère (6 questions).** Le programme à trois essais (`for`,
  `if`/`elif`/`else`) exécuté ; ce que fait `for essai in range(3):`, les
  lignes du `elif`, quand « Gagné ! » s'affiche ; puis la suite naturelle,
  `while` : compléter `while ... :` (le juge joue trois parties connues — 37
  trouvé en 3, 64 du premier coup, 5 en 7 —, compte les propositions, nomme
  la boucle qui ne s'arrête pas, celle qui ne démarre pas, le `=` seul) ;
  enfin compter les essais (« un de trop » si le compteur part de 1, « il en
  manque un » s'il est hors de la boucle, ce qui est affiché APRÈS la
  dernière réponse lu dans la sortie — l'écho de `input()` y est seul sur sa
  ligne).
* **Pierre-feuille-ciseaux (6).** Le programme donné OUBLIE un cas (les
  ciseaux contre la feuille disent « Perdu ») : exécuter, `randint(1, 3)`,
  `and`, ce qu'affiche 3 contre 2 ; puis ajouter le cas (le juge joue les
  NEUF coups), puis réunir les trois cas gagnants en un seul `elif … or …`.
* **Le dé (7).** 600 lancers, les 6 comptés par un `if` dans un `for`,
  exécuté trois fois ; combien de fois la ligne du lancer s'exécute, ce que
  fait le `if`, la fréquence proche de 1/6 ; compter les résultats pairs
  (`de % 2 == 0`, ou `de == 2 or …`) — le juge rejoue 600 lancers FIXES
  (`PJD_H`, un générateur congruentiel), lit le nombre et la fréquence
  affichés ; puis un dé truqué (`randint(1, 8)`, 7 et 8 devenus 6), exécuté
  trois fois, et pourquoi il l'est (3/8).
* **Le jeu des 21 allumettes (6).** Une partie jouée ; `while allumettes > 0
  :` ; la garde `if ordi > allumettes` ; refuser une prise interdite (« tant
  que » : `while prise < 1 or prise > 3 :`, ou un `if`/`else` qui ne retire
  rien — le juge suit les « Il reste … » de deux parties, sans les doublons
  qu'un `if` réaffiche) ; pourquoi laisser 1, 5, 9, 13, 17 ; puis la
  stratégie gagnante, `ordi = (allumettes - 1) % 4`, que le juge reconnaît à
  ce qu'il reste TOUJOURS un multiple de 4 plus 1 au tour du joueur, dans
  trois parties. Partant de 21, le joueur qui commence est perdant : le
  coup nul n'arrive jamais, et l'élève perd sa partie d'essai — c'est voulu.
* **La course au 20 (5).** Deux joueurs au même clavier ; le changement de
  joueur ; quand le gagnant s'annonce ; refuser un ajout qui n'est ni 1 ni 2,
  le MÊME joueur rejouant (le juge relit les paires total/joueur ; un
  programme qui change de joueur après un refus se nomme) ; la stratégie
  (2, 5, 8, …, 17, 20).
* **L'année bissextile (5).** `annee % 4` (le reste, pas « pour cent »), la
  condition `== 0`, ce que le programme dit de 1900 ; puis la vraie règle
  avec `and`, `or`, `!=` — le juge essaie 2024, 2023, 1900, 2000, 2100, 2400,
  1996, 2026, et nomme la règle manquée (« 2000 est divisible par 400 »,
  « 1900 est divisible par 100 sans l'être par 400 ») ; une suite de
  `if`/`elif`/`else` passe aussi.

**Les branchements** : `TESTS`, `THEMES` (sous-thème 8), six écrans
`#scr-pj?`, `testScreens`, la réserve du bas, `DISPATCH` (reprise, rejeu),
la liste des rendus enveloppés (`renderPJ`), `RAPPELS` (six), `QIA_SUGG`,
`conseilCtxCourant` (`ctxPj`, la réponse d'une liste STRICTEMENT SECRÈTE),
`TABLES_SANS` ; `details.test` vient de `currentTestId`. Pas de correction en
direct (`soutienEnDirect.sans`), pas de définition avant l'énoncé
(`pythonAvant.sans`, raison nommée pour chacun : ce sont des jeux à
découvrir), pas de bouton des tables.

**Le banc** (`tests/verifier.js`, `pythonJeux`, profil `pythonJeux`) : la
place (6.9.1 à 6.9.6, dernier sous-thème, le 6.7 immobile) et chaque
branchement ; chaque modèle passe, chaque départ est « rien modifié », la
copie vide est « vide » ; 9 autres façons justes passent, 25 copies fausses
sont refusées, chacune avec son indice ET ses seules lignes rouges ; les six
écrans joués de bout en bout en entraînement (la console répond jusqu'au bout,
chaque liste sous son programme, l'indice en bas, le départ rouge et non
verrouillé, le modèle non exécuté refusé, exécuté compté, « Voir mes
résultats ») ; « Voir la correction » ; le soutien ; et CPython sur dix-neuf
exécutions (départs et modèles, tirages et réponses fixés).
### Puis le 6.9.1 a gagné deux questions à écrire : 10 essais, puis entre 1 et 1000 (décembre 2026, v835)

**La demande.** Turquet : « dans le 6.9.1, comme deuxième question,
demander à l'élève de modifier le programme pour pouvoir avoir 10 chances de
trouver la réponse ; puis comme troisième question, de modifier le programme
pour chercher un nombre entre 0 et 1000 » — corrigé aussitôt en « entre 1 et
1000 ». L'exercice passe de six à huit questions, les deux nouvelles juste
après l'exécution du programme à trois essais (`PJM_MODELE_DIX`,
`PJM_MODELE_MILLE`, juges `pjmDiagDix` et `pjmDiagMille` sur un tronc commun
`pjmFor`) ; les trois questions sur le programme à trois essais suivent, sous
« Partie 1 — Trois essais », et la partie 2 (while) est inchangée.

**Le juge exécute la copie** sur deux parties connues par question
(`PJM_FOR_CAS`) : un nombre jamais trouvé — on compte les propositions, il en
faut 10 (« que 3 essais » nomme `range(3)`) — et un nombre trouvé (« Gagné ! »
doit s'afficher). Il exige le tirage `randint(1, 100)` puis `randint(1, 1000)`
(un `randint(1, 100)` resté à la question 3 se nomme), les bons « Trop grand »
et « Trop petit », le nombre mystère affiché à la fin, et **le message du
début mis à jour** : à la question 2, un premier print qui parle d'essais doit
dire 10 ; à la question 3, il ne doit plus dire « entre 1 et 100 ». Un message
qui ne parle plus d'essais du tout passe : il ne ment pas. Le bravo de la
question 3 dit pourquoi 10 essais suffisent toujours entre 1 et 1000 (couper
l'intervalle en deux : 2¹⁰ = 1024).

**Le banc** : 3 façons justes de plus, 8 copies fausses de plus (chacune avec
son mot et sa ligne rouge), les deux modèles comparés à CPython. Le parcours
de bout en bout testait la mauvaise réponse sur la question d'indice 1, qui
était une liste ; c'est maintenant la première liste de chaque jeu, quel que
soit son rang. Un brouillon de pause d’avant v835 range ses questions par
indice : repris, il tomberait une ou deux questions plus loin — accepté, la
pause d'un jeu en cours est rare et l'élève peut recommencer.

### Puis tout le 6.9.1 s'est fait avec for : break, et essai + 1 (décembre 2026, v836)

**La demande.** Turquet : « y a-t-il un moyen d'arrêter la boucle avec un for
quand on a trouvé le nombre ? », puis « il faudrait faire tout l'exercice avec
un for ». La partie 2 (`while proposition != nombre :`, puis un compteur
`essais`) disparaît ; elle devient « S'arrêter quand on a trouvé », sur le
programme de la question 3 (10 essais, entre 1 et 1000) :

* **question 7** : ajouter `break` sous `print("Gagné !")`, dans le else
  (`PJM_MODELE_BREAK`, juge `pjmDiagBreak`) ;
* **question 8** : afficher « Gagné ! Tu as trouvé en … essais » avec
  `essai + 1` — la variable de la boucle vaut 0 au premier essai
  (`PJM_MODELE_ESSAIS`, juge `pjmDiagEssaisFor`). Un compteur à soi passe
  aussi : le juge lit le nombre affiché après la proposition qui trouve.

L'exercice garde huit questions. `pjmFor` prend un cinquième argument,
`arret` : avec lui, une partie trouvée doit s'arrêter à la proposition qui
trouve, sans lui la boucle pose toujours ses 10 questions. Les parties de
`PJM_FOR_CAS[1000]` sont trois : jamais trouvé, trouvé au 2ᵉ essai, trouvé au
10ᵉ (le bord : `essai + 1` vaut 10). Un `break` au niveau de la boucle
(« s'arrête après 1 proposition, avant qu'on ait trouvé ») et un `break`
placé avant le `print` (« Gagné ! » ne s'affiche plus) se nomment, chacun sa
ligne rouge ; `essai` seul se nomme « il en manque un ».

**L'interpréteur a appris `break`** (`pyBlocs`) : une ligne `break` seule, ou
derrière les deux-points d'un `if` sur la même ligne, dans une boucle `for` ou
`while` ; `exec` rend alors une sortie que la boucle la plus proche attrape,
au travers des `if`. Hors de toute boucle, c'est la SyntaxError de CPython
(« break en dehors d'une boucle »), dans les programmes à blocs comme dans
les programmes plats. La liste en lecture colore `break` en mot-clé. Le banc
compare à CPython les deux modèles et un programme où un `break` sort d'un
`for` imbriqué dans un `while True`.

### Puis le break est venu dès le programme de départ (décembre 2026, v838)

**La demande.** Turquet : « en seconde dans le 6.9.1 rajouter un break quand
on gagne », précisé « dès le programme de départ ». `PJM_PROG1` porte
`break` sous `print("Gagné !")` ; les modèles des questions 2 et 3 en
découlent (`.replace`) et l'ont aussi. La question 7 (« ajouter break »,
`PJM_MODELE_BREAK`, `pjmDiagBreak`) n'avait plus d'objet : retirée.
L'exercice a sept questions ; la partie 2 devient « Compter les essais »
(`essai + 1`, sur `PJM_MODELE_MILLE`).

**Le juge** : `pjmDiagDix` et `pjmDiagMille` passent `arret` à `pjmFor` — une
partie trouvée doit s'arrêter à la proposition qui trouve (un break retiré se
nomme : « garde la ligne break »). Le message « s'arrête … avant qu'on ait
trouvé » ne part plus que si un `break` est décalé comme le premier `if`, ou
moins (`brkHaut`) : avec `arret`, `range(9)` ou `range(3)` le déclenchaient à
tort. La liste « Que fait la ligne for essai in range(3): ? » perd le piège
« jusqu'à ce que l'on trouve le nombre », devenu à moitié vrai, pour « 4 fois,
de 0 à 3 ». Un brouillon de pause d'avant v838 rangé sur la question 7 ou 8
tombe une question plus loin — accepté, comme en v835.

### Puis le 6.9.1 a gagné une dernière question : battre son meilleur score entre 1 et 10000 (décembre 2026, v843)

**La demande.** Turquet : « rajouter une question à la fin où le programme
prend un nombre mystère entre 1 et 10 000, l'élève a 100 essais, le programme
compte le nombre d'essais, qui s'affiche à chaque essai ; si l'élève gagne, on
donne son score, qui sera son meilleur score, et on lui demande s'il veut
essayer de l'améliorer ; si oui le programme se relance […] et lui dit s'il a
amélioré son meilleur score […] ; si l'élève arrive à faire moins de 8 coups,
il marque le point pour cette question. »

**Ce qui est fait.** Une 8e question `x` (programme à exécuter, `PJM_RECORD`) :
un `while rejouer == "oui" :` autour du jeu à 100 essais, `print("Essai
numéro", essai + 1)` avant chaque `input()`, `meilleur` gardé d'une partie à
l'autre (« Bravo, tu as amélioré ton meilleur score ! » / « Tu n'as pas
amélioré… »), « Perdu ! » après 100 essais. La question porte `but:12` : son
point se marque quand le meilleur score de la question (`q.best`, toutes
exécutions confondues, rangé dans le brouillon) vaut 12 au plus ; une ligne au-dessus
de la console le montre. Au-dessus, rien n'est compté ni verrouillé, et
« Passer à la suite (0 point) » (les deux modes : il n'y a pas de correction à
cacher) compte faux et dit la méthode. La console défile dans une hauteur fixe
(`.pj-longue`).

**Le score se lit dans les `print`, jamais dans la console.** La console
contient l'écho des réponses tapées : un élève qui tape « Gagné ! Tu as trouvé
en 1 essais » à la question « oui ou non » aurait marqué le point. `pyRun`
joint désormais ses `prints` à l'erreur d'attente (`e.prints`, comme `e.sortie`
et `e.alea`), et `pjBest()` ne lit qu'eux. Le banc le tente.

**Le seuil a changé avant la mise en ligne : 12 essais au plus.** Moins de 8
essais entre 1 et 10000, c'était de la chance même en dichotomie parfaite :
127 nombres sur 10000 se trouvent en 7 essais au plus (1,27 % par partie,
environ 80 parties en moyenne). La question posée à Turquet — garder moins de
8, ou passer à 14 au plus — a reçu « 2 » : le point récompense la méthode, que
la dichotomie tient à coup sûr (2^14 = 16384 > 10000) ; puis « passe à 12 » :
4095 nombres sur 10000 se trouvent en 12 essais au plus, environ 4 parties sur
10 en dichotomie parfaite — la méthode, plus un peu de chance. Le test est
`q.best <= d.but` ; le banc joue une partie de 16 essais (rien de compté), puis
une de 2.

## {python-if-elif} — if, elif, else (6.8.1, Condition if elif else ; décembre 2026, v830 — 829 pris par la #1403 pendant la file)

**La demande.** Turquet, décembre 2026 : « fais le 2 avec elif », le 2 d'une
liste d'idées proposée dans une autre session — la mention au bac (le cas
d'école de l'ordre des conditions : « ce programme donne la mauvaise mention,
pourquoi ? »), le signe d'un nombre, un tarif par tranche d'âge, remettre des
lignes dans l'ordre avec un elif sur le modèle de {python-if-qcm-ordre}, et un
point au-dessus, en dessous ou sur la droite y = 2x + 1, pont avec les
fonctions affines. Avec les préférences déjà exprimées au 6.7.14 : jamais de
`str()`, `int(input())` pour lire un nombre ; les questions sur un programme
sous le programme, sans le réexécuter ; la consigne dans l'encadré Énoncé ;
« 💡 Indice » en bas de chaque question ; un programme faux n'a que ses lignes
fautives en rouge, rien n'est verrouillé, essais illimités, « Voir la
correction » pour abandonner ; un programme à écrire ne se valide qu'exécuté
jusqu'au bout dans son état actuel, la console s'efface quand il change.

**Un sous-thème neuf, 6.8 « Condition if elif else ».** Ajouté EN DERNIER au
thème 6, il ne renumérote rien — et il laisse le 6.7 aux deux sessions qui y
construisaient en même temps (la #1399 sur le 6.7.14, et les exercices de
calcul mental 1a à 1d).

**Un exercice, dix questions, quatre parties** — le moteur du 6.7.14 recopié
sous le préfixe `pie` (kind `pie`), une question par écran (`q.e`,
`PIE_ORDRE`) :

1. *Le signe d'un nombre* — `x1` exécuter `PIE_SIGNE` avec un nombre positif,
   un négatif et 0 : les réponses déjà vues se cochent sous la console
   (`q.vus`, du JSON : la pause le garde) ; une ou deux vues à « Vérifier » :
   un message, rien de compté ; aucune : faux en entraînement, comme le 1 du
   6.7.14 (sans quoi un banc qui vérifie sans exécuter tournerait en rond) ;
   `el`, `es` : que fait `elif nombre < 0 :`, quand s'exécute `print("nul")` ;
   `ord` : les sept lignes mélangées (jamais `input` en tête), ▲ ▼, chaque
   ligne garde son décalage.
2. *La mention au bac* — `lire` : ce qu'affiche `PIE_MENTION` pour une note
   tirée (les bords 10, 12, 14, 16 souvent : `12 < 12` est faux) ; `bug` :
   `PIE_BUG` teste `note >= 10` en premier et affiche « Passable » pour 17 —
   pourquoi ? (la demande disait « TB pour 9/20 » : avec `note >= 10` en tête,
   c'est 17 qui sort « Passable », c'est ce que l'écran montre) ; `corr` : le
   corriger.
3. *Le tarif selon l'âge* — `tarif` : compléter `if age < 12 :` avec elif et
   else (senior à 7 € dès 65 ans, adulte à 9 €).
4. *Au-dessus ou en dessous de la droite y = 2x + 1* — `dr` : compléter
   `if y > 2 * x + 1 :` avec elif et else ; `dl` : ce qu'affiche le programme
   pour un point tiré (au-dessus, en dessous, sur la droite, ou « rien »).

**Les juges exécutent** (`pieJuger`) : la mention sur toutes les notes de 0 à
20 (17 et 12 d'abord : la faute de l'énoncé se nomme sur la note de la
question), le tarif sur 65, 12, 64, 66, 11… ans, la droite sur dix points dont
trois SUR la droite. Chaque cas doit afficher UNE ligne, lue par mots sans
accent ni majuscule (« TB », « Mention : très bien », « refuse » passent ;
« Bien » se cherche après « Assez bien » et « Très bien »). Nommés : rien
modifié, la copie vide (« vide » : elle ne rougit pas, la correction l'écrit
en vert), les guillemets « », un seul « = », les deux-points, `Elif`/`else if`,
plusieurs lignes affichées (des `if` séparés : « Écris elif »), rien
d'affiché (il manque le else), une mention inconnue, le mauvais prix, un
`input` de trop. Un programme du tarif ou de la droite qui marche SANS elif
(un `if` imbriqué dans le else) est refusé : l'exercice porte sur elif.

**Ce qui rougit.** La ligne de la condition qui a mené au mauvais print (pas
un `else`, qui n'en a pas), ET celle du print attendu, restée fausse
(`piePrintsDe`) : pour la mention à `elif note >= 15`, les deux lignes
`elif note >= 15 :` et `elif note >= 12 :` (14 tombe dans la seconde) ; pour
le tarif à `elif age > 65`, cette ligne seule. Un print se retrouve par ses
textes entre guillemets, le plus long l'emporte — la première version rougit
`print("Bien")` pour « Assez bien », vu en jouant l'écran. Plusieurs prints
affichés : les `if` qui devraient être des `elif`. Le calque rouge est celui du
6.7.14 (`.pcm-fond` derrière la zone de saisie) ; le bouton Indice rougit
aussi. L'ordre des lignes se juge sur l'unique ordre juste : les lignes mal
placées rougissent (`.pie-mal`), avec l'indice de la première faute (input
d'abord, if avant elif et else, else en dernier, chaque print sous sa
condition), rien de verrouillé.

**Déclarations** (`tests/profils.js`) : pas de définition avant l'énoncé
(`pythonAvant.sans` — elle donnerait les réponses), pas de correction au fil
de la frappe (`soutienEnDirect.sans`), pas de bouton des tables.

**Contrôle** : `pythonIfElif` (banc principal) — la place (seul exercice du
6.8, dernier sous-thème, le 6.7 inchangé), aucun `str(`, chaque `input` dans
un `int(…)` ; la séance (l'ordre, les listes, l'ordre de départ jamais juste),
ce qu'affichent les programmes sur toutes les notes, les bonnes réponses de
`lire` et `dl` comparées à ce qu'affiche le programme ; les juges (les modèles
et 4 + 3 + 2 copies justes, 10 + 7 + 6 fausses, chacune avec son mot ET ses
lignes rouges exactes) et l'ordre (juste, non touché, trois fautes avec leurs
lignes) ; l'écran joué de bout en bout (le signe exécuté trois fois, deux
réponses vues sans rien compter, les listes sous le programme, l'ordre faux
sans verrou puis remis aux flèches, la mention corrigée après des essais, non
validée avant d'être exécutée, la console effacée à la frappe, le tarif, la
droite abandonnée par « Voir la correction », le soutien) ; et CPython sur
les programmes et les modèles (61 exécutions).

**Ce que le premier banc a rougi.** Sept contrôles des exercices du 6.7
({python-if-else}, {python-samoussa}, {python-if-plus-grand-trois},
{python-pile-face}…) exigeaient que le 6.7 soit le DERNIER sous-thème du
thème 6 — la garantie qu'un exercice ajouté « en dernier » ne renumérote rien.
Le 6.8 venu derrière ne renumérote rien non plus : la condition dit désormais
que seul le 6.8 « Condition if elif else » vient après le 6.7, et un autre
sous-thème glissé là rougirait toujours.
Le même banc a attrapé trois défauts de la page, avant toute fusion : des
`if` séparés dont le print en trop venait d'un `else` ne rougissaient que ce
`else` (désormais : chaque `if` après le premier) ; un `input` de trop
rougissait tous les `input` (désormais : ceux qui dépassent) ; et la droite
acceptait `elif y < 2 * x :` — aucun point du juge n'avait y = 2x, le seul cas
où les deux conditions diffèrent sur des entiers. (3 ; 6) et (−1 ; −2) s'y
ajoutent. C'était le sabotage dont le contrôle avait besoin : il l'a vu.

**Puis le programme entier, ses trous en listes (v837).** Demande de
Turquet, décembre 2026 : « en seconde dans l'exercice 6.7.15, dans la
question 4 donner le programme entier avec des cases à compléter comme dans
6.7.16 ». La case libre du n2, ses huit lignes proposées (`PRA_BANQUE`) et
son juge d'exécution (`praDiagN2`) sont partis. Le programme entier est
donné (`PRA_N2`, le format de `PKT`) : `from random import randint`,
`nombre1 = randint(50, 59)`, puis cinq listes — la variable affichée ligne 3
(`nombre1`, `"nombre1"`, `nombre2`), la fonction du tirage de nombre2
(`randint`, `input`, `print`), ses bornes (`10, 20`, `10 ; 20`, `11, 19`,
`10, 21`), la phrase de la ligne 5 (avec, sans guillemets, celle du premier
nombre) et la variable qu'elle affiche. L'ordre des options est tiré avec la
question (`q.opts.t`), les choix vivent dans `q.tr`. Le geste et la
correction sont ceux du 6.7.16 : une liste fausse rougit seule avec son
indice, rien n'est verrouillé, « Voir la correction » abandonne (compté
faux) ; juste, le programme doit avoir été exécuté une fois tel qu'il est
(le compte `q.n` repart de 0 quand une liste change). Le n2 ne part donc
plus du programme de l'élève au 3 (`PRA_DEPUIS` le perd). Banc
(`pythonRandint`) : les bonnes options donnent `PRA_MODELE_N2` (que CPython
rejoue), chaque piège est refusé seul avec son indice ; l'écran joué — deux
listes fausses seules en rouge, « Voir la correction » présent, juste non
exécuté non compté, la console des deux phrases, le compte remis à 0, puis
compté et fermé.

## La suite du calcul mental — 6.7.16 à 6.7.19 (Condition if else ; décembre 2026, v831)

**La demande.** Turquet, décembre 2026 : « fais le 1 avec a ; b ; c et d »,
d'après une liste d'idées proposée dans une autre session (« 1. Calcul mental
(randint + if) » : a. une question de calcul mental à trous, puis la
soustraction sans négatif, le carré, la moitié d'un nombre pair ; b. cinq
questions et une note dans une boucle for ; c. trouver l'erreur — `=` au lieu
de `==`, `int(…)` oublié, une indentation fausse ; d. prédire l'affichage).
Quatre exercices derrière {python-randint}, rien n'est renuméroté. Ils
reprennent les règles du 6.7.14 : jamais de `str()`, la réponse dans
`reponse = int(input())`, le nombre de points affiché après CHAQUE question
par `print("Le nombre de points est de :", point)` sans décalage après le
if … else ; la consigne dans l'encadré « Énoncé » ; « 💡 Indice » en bas de
chaque question ; les questions sur un programme posées sous lui, sans le
réexécuter ; un programme écrit faux ne rougit que ses lignes fautives, sans
verrou ni pénalité, « Voir la correction » pour abandonner ; un programme
écrit ne se valide qu'exécuté jusqu'au bout dans son état actuel.

**Un moteur, quatre identités** (`pk…`, kinds `pkt`, `pkb`, `pke`, `pkp`,
quatre écrans) ; il emprunte au 6.7.14 son calque rouge, ses listes, sa
console à tirages uniformes et `pcmJouer`.

* **{python-calcul-trous} (6.7.16)** — quatre programmes (× de 2 à 9 ;
  − avec a de 10 à 20 et b de 1 à 9 ; le carré de 2 à 12 ; la moitié de
  `a = 2 * n`), leurs pointillés en LISTES (la décision de Turquet pour les
  6.7.1 à 6.7.4), l'ordre des options tiré avec la question (`q.opts.t`). La
  bonne option est la première de chaque liste (`PKT[e].trous[i].o[0]`),
  chaque piège a son indice (`d`) : `print` ou `randint` au lieu de `int`,
  `=` et `!=`, `"a * b"`, `reponse`, `b - a`, `a * 2` pour le carré,
  `n / 2` ou `n + 2` pour le nombre pair, et `randint(1, 30)` pour b — qui
  marche, mais laisse b dépasser a. Une liste fausse rougit seule ; juste,
  le programme doit avoir été exécuté tel qu'il est (`q.exec`, la clé des
  choix) ; « Voir la correction » compte faux, même une copie juste non
  exécutée, et écrit les bonnes options en vert.
* **{python-calcul-boucle} (6.7.17)** — six questions : exécuter le
  programme des cinq questions (`for i in range(5):`, `point = 0` avant,
  les points après chaque question) ; trois listes (ce que fait la ligne
  for, combien de fois s'affichent les points, pourquoi `point = 0` est
  avant la boucle) ; le faire passer à 10 questions ; ajouter la note sur 20
  (`point * 2`, une fois, à la fin — partie de la copie juste du 10, du
  modèle sinon). Une septième question (transformer le programme d'UNE
  question, sans for, en boucle de cinq) a été retirée à la demande de
  Turquet (décembre 2026, v843) : six questions désormais.
* **{python-calcul-erreur} (6.7.18)** — quatre programmes, deux questions
  chacun : la console figée d'une exécution (tirages et réponses rangés avec
  la question ; une SyntaxError n'affiche rien avant elle, comme CPython)
  et « Quelle est l'erreur ? » (une liste), puis le programme à corriger.
  Les erreurs : `if reponse = a * b :`, `reponse = input()` (la bonne
  réponse donne « Non »), `"a * b"` affiché tel quel, `point = point + 1`
  hors du if (3 points pour 1 bonne réponse). L'erreur restée en place se
  nomme d'abord (`PKE[b].reste`), sa ligne en rouge.
* **{python-calcul-predire} (6.7.19)** — six questions : les tirages et la
  réponse tapée donnés dans l'énoncé, l'élève écrit chaque ligne d'un print
  (une case par ligne, l'écho de la réponse déjà écrit en bleu clair, comme
  dans la console). Le juge (`pkpDiag`) pardonne espaces, accents,
  majuscules, « x » ou « * » pour « × », et nomme les guillemets, Bravo et
  Non échangés, la réponse tapée recopiée après « Non, c'était », les
  lettres a, b au lieu de leur valeur. « ▶ Exécuter » n'apparaît qu'après la
  vérification. Une case par ligne compte (`pkpCases`).

**Le juge des programmes écrits (`pkJuge`)** joue la copie sous des tirages
connus (`PK_H`) en répondant juste ou faux selon `PK_R`, puis selon son
contraire — une question seule passe ainsi par le if ET le else. La réponse
se calcule sur la question AFFICHÉE (« Combien font 3 × 4 ? ») : un randint
sorti de la boucle se voit (« la même question 5 fois »). Après chaque
réponse il lit « Bravo » ou la correction, le nombre de points (le cumul),
et, à la fin, la note. Nommés, chacun avec ses lignes : pas de for, le
nombre de questions, `int` oublié, la condition du if, la correction
absente, `point = 0` dans la boucle, `point = point + 1` hors du if, le
print des points décalé sous le if ou le else (« Enlève 4 espaces ») ou
absent, la note absente, affichée dans la boucle, ou fausse.

**Déclarations** (`tests/profils.js`) : pas de définition avant l'énoncé
(`pythonAvant.sans` — elle donnerait les réponses), pas de correction au fil
de la frappe (`soutienEnDirect.sans`), pas de bouton des tables.

**Contrôle** : `pythonCalculSuite` (banc principal) — la place et les
numéros, aucun `str()`, `reponse = int(input())` partout ; au 6.7.16, chaque
modèle exécuté marche et chaque piège exécuté ne marche pas (le bon résultat
calculé sur la question affichée, une moitié entière), sauf la borne de b,
qui doit permettre b > a ; l'écran joué (une liste fausse seule en rouge,
juste non exécuté non compté, la console effacée quand une liste change,
« Voir la correction » compté faux, le soutien) ; les juges (3 modèles,
7 copies justes, 16 fausses avec leur mot, la ligne décalée à son numéro) ;
les quatre programmes à erreur (leur console figée, refusés tels quels,
l'erreur laissée à sa ligne, les modèles acceptés) ; le juge de la
prédiction ; les écrans des 6.7.17 à 6.7.19 joués ; l'indice partout ; et
dix exécutions comparées à un vrai CPython (`random.randint` et `input`
remplacés). Sabotages : la garde d'exécution du 6.7.16 neutralisée — le
contrôle de l'écran rougit ; le nom de `point = point + 1` hors du if
retiré — deux contrôles rougissent.
