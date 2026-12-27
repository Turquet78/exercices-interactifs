# Devoirs, fiches, notes et carnet du professeur

Chronique du projet — pourquoi cette règle existe, ce qu'elle a coûté,
par quel sabotage elle a été éprouvée. Les règles qui valent à chaque
tour vivent dans `CLAUDE.md` ; ce fichier garde le détail et les preuves.

---

**Une case juste se marque `ok`, jamais `good`.** `ptsEcran()` calcule la note
affichée sous le retour de chaque question, et il ne connaît que trois classes :
`ok`, `bad` et `sol`. Une case juste marquée autrement n'est comptée nulle part —
elle sort du dénominateur en même temps que du numérateur. Une question réussie à
trois cases sur cinq annonçait donc « 0 case juste sur 2 », et une question TOUTE
juste n'affichait plus de note du tout, `ptsEcran()` ne trouvant plus une seule
case à compter. Deux exercices de la Seconde marquaient `good` : les ensembles de
nombres et la lecture graphique — la note enregistrée en base, elle, était juste ;
seule celle montrée à l'élève mentait, ce qui est précisément ce qui l'a laissée
passer. Rien ne rougissait, et le mot `good` est parfaitement sensé partout
ailleurs — il reste sur les pastilles ✓/✗, les retours et les boutons, que
`ptsEcran()` ne regarde pas. Un contrôle répond juste, pour de vrai, sur chaque
exercice à cases et relit ce que la page a compté.

**Deux exercices peuvent partager un moteur — mais pas leur identité.** Le
calcul mental et les additions-soustractions tournent sur le même `kind`
(`cm`), le même écran et la même ardoise : seul le tirage change. Trois choses
sont alors indexées par le `kind` et se retrouveraient partagées à tort — la
note, le rappel de cours et les questions à l'IA. La note passe donc par
`test.qId` comme partout ailleurs, le rappel par `RAPPELS_ID` (indexé par
identifiant), et `qiaSuggestions()` fait primer l'identifiant sur le `kind`
quand il a une entrée. Le contrôle des rappels IGNORAIT un identifiant qu'il ne
connaissait pas : un exercice ajouté sans rappel passait au vert. Il le signale
maintenant, comme le fait celui de la Seconde.

**Un devoir peut allonger la séance des tables, dans des bornes.** Le format
normal est `TM_NB` calculs — ce que l'élève trouve au menu. Un devoir peut en
demander davantage sur le niveau 1, et sur lui seul : le niveau 2 tire les
produits les plus ratés, sa liste a sa propre logique. Le réglage vit sur
l'entrée de l'exercice dans le devoir, à côté des modes, et n'est lu qu'à un
endroit (`tmNbDevoir()`) plutôt que rangé dans une variable de plus —
`currentPasse` avait montré ce que coûte un état parallèle qu'il faut penser à
remettre à zéro partout. L'affichage et la note, eux, lisent le TIRAGE
(`tmNb()`) et non le devoir : après une reprise de pause, c'est la séance
commencée qui fait foi, le devoir ayant pu changer entre-temps. `TM_NB_CHOIX`
borne les deux côtés, l'éditeur ET la relecture : le réglage est un simple
champ JSON qu'on peut éditer à la main dans la base, et une valeur bricolée
doit retomber sur le format normal plutôt que produire une séance de quatre
cents calculs. Un contrôle tient ces quatre bords.

**Les fiches de travail en classe sont des devoirs sous un autre nom — et
c'est UNE table qui le dit.** Seconde et Première ont une seconde famille de
devoirs (demande de Turquet, août 2026) : les fiches de travail en classe.
Même structure, même écran élève, même éditeur, mêmes notes — `details.dm`
porte l'identifiant, préfixé `fc_` au lieu de `dm_`. Tout ce qui change d'une
famille à l'autre tient dans `GENRE_DEVOIRS` (titres, badges, clé de stockage),
et nulle part ailleurs : deux moteurs auraient fini par diverger.
**Deux CLÉS de stockage, et c'est le point qui ne se voit pas** : le portail
(dépôt `site-maths`) lit `valeurs.devoirs` pour sa page publique « Devoirs ».
Une fiche rangée dedans y serait publiée. Les fiches vivent sous
`valeurs.fiches`, et l'enregistrement d'une famille ne touche JAMAIS l'autre —
il relit la configuration puis n'écrit que sa clé.
**Côté élève, les deux familles sont chargées dans UNE liste, étiquetées** :
le détail d'un devoir et le retour après un exercice n'arrivent qu'avec
l'identifiant, et c'est l'étiquette qui remet le bon titre en haut de l'écran.
Un sabotage l'a montré : sans elle, l'élève revenait d'un exercice de fiche
sur un écran titré « Devoirs à la maison ».
**Le contrôle vit DANS la chaîne séquentielle des contrôles asynchrones** —
entre `coursEnPdf` et `longueurContexteIA` — parce qu'il ré-injecte le double
de la base : lancé en parallèle, un autre contrôle lui reprenait `sb` en plein
vol (« panne simulée » au milieu d'une lecture). C'est le piège documenté des
deux contrôles qui se rendent `sb` à tour de rôle, retombé tel quel. Six
sabotages sur les deux niveaux ; le banc navigateur fait le trajet professeur →
élève en Première (la Seconde n'a jamais déclaré `devoirsEleve` — manque
antérieur à cette page, le banc principal couvre ses fiches).
**La liste des devoirs est COMPACTE : le numéro, le titre, la note s'il y en a
une** (demande de Turquet, août 2026) — et le CONTENU ne vit que sur la page du
devoir, ouverte au clic. La liste recopiait le contenu entier de chaque devoir,
exercice par exercice avec leurs pourcentages : les deux pages se ressemblaient
au point qu'on ne voyait plus laquelle était la liste. Une carte dit maintenant
« Devoir n°7 · le plus récent », le titre, « Note : 12,5 / 30 » quand quelque
chose a été fait et « À faire » sinon, et le nombre d'exercices. Le total de la
Première passe par `exercicesDevoir()`, comme sa page de détail — deux calculs
auraient donné deux totaux. Quatre bords au contrôle, chacun éprouvé par
sabotage : le contenu absent de la liste, « À faire » quand rien n'est fait, la
note quand elle existe, et le contenu bien PRÉSENT sur la page du devoir.

**Deux réglages par exercice d'un devoir : le nombre de questions, et le
plafond du soutien** (demande de Turquet, août 2026, les trois niveaux —
devoirs et fiches). Dans l'éditeur, chaque ligne d'exercice porte
« Questions » (vide = le format normal) et « Soutien » (la note maximale du
mode soutien : 5/10 par défaut, jusqu'à 10). Le réglage vit sur l'ENTRÉE de
l'exercice dans le devoir (`nbQ`, `smax`) — le motif de `tmNbDevoir` — et le
défaut ne s'écrit jamais : un devoir normal garde exactement la forme qu'il
avait avant que le réglage n'existe.
**La coupe ne sait que RÉDUIRE.** `lancerDevoirExo()` est l'entonnoir du
lancement depuis un devoir : il pose le contexte, démarre par la porte
normale, puis `dmAppliquerNbQ()` ne garde que les nbQ premières questions du
tirage et redessine par `afficherEcranDe()` — la table du rejeu et de la
reprise, donc un exercice ajouté demain est couvert dès qu'il y entre, et les
tables de multiplication (hors table) gardent leur réglage propre à elles.
Une valeur au-delà du format normal y retombe ; après une reprise de pause,
le tirage sauvegardé fait foi — il porte déjà la coupe. En Terminale,
l'ÉNONCÉ du circuit papier applique la même coupe AVANT la photographie : la
feuille du professeur doit montrer exactement la séance de l'élève.
**Le plafond du soutien entre dans `noteDevoirExo(…, smax)`** — 5 hors
devoir et par défaut, borné 6..10 sinon (un plafond bricolé dans le JSON
retombe sur 5) ; en Terminale la note POSÉE par le professeur prime
toujours. La carte du mode soutien DIT le plafond réglé — un élève à qui on
promet 5 quand le devoir en donne 8 ne tenterait pas le soutien. Un contrôle
par niveau tient les quatre bords (la note, la coupe et sa borne et sa
non-fuite hors devoir, la carte qui dit le plafond, l'éditeur qui emporte
les réglages sans jamais écrire le défaut), éprouvé par sept sabotages sur
les trois fichiers, chacun nommé.

**Sur le parcours du 1.6 (Première), « Questions » règle CHAQUE NIVEAU — la
coupe générique y faisait pire que rien.** Demande de Turquet (août 2026) :
« le nombre de questions que je fixe correspond au nombre de questions par
niveau dans cet exercice qui contient 5 niveaux ». L'exercice est un
PARCOURS : cinq niveaux qui RETIRENT chacun leurs questions (`goNextLevel`),
là où la coupe générique de `dmAppliquerNbQ` ne connaît qu'UN tableau. Elle
ne raccourcissait donc que le niveau 1 en laissant `perLevel` à 5 : l'écran
mentait (« Question 1 / 5 »), la fin de niveau (`idx===perLevel-1`)
n'arrivait jamais, et la 3ᵉ question lisait un tirage qui n'existe pas —
écran figé chez l'élève, sans erreur visible nulle part.
**Le démarreur lit donc le réglage LUI-MÊME** (`fracpNbDevoir()`, le motif de
`tmNbDevoir` : un kind dont le tirage a sa propre logique applique son
réglage à sa porte) : tous les niveaux tirent à cette taille, et la coupe
générique n'a plus rien à couper (`length <= n`) — elle devient inerte sans
qu'on l'ait touchée, comme pour les tables. **Le seuil de passage SUIT** :
« 4 sur 5 » n'a jamais été 80 %, c'est UNE erreur permise — `max(1, n−1)` —
sans quoi un niveau à 2 questions exigerait 4 justes et serait infaisable,
le pire défaut possible sous un autre habit. Une valeur hors du format
normal (1..5) retombe sur 5 — on ne sait que réduire — et hors devoir rien
ne change (`dmReglageExo()` rend null). La reprise de pause suit d'elle-même :
`perLevel` et `passNeeded` vivent dans `test`, que le brouillon photographie.
Et le message du niveau raté accorde son pluriel — « au moins 1 bonne
réponse », jamais « 1 bonnes réponses » : le seuil peut valoir 1 désormais.
Cinq bords au contrôle, et n'en tenir qu'un ne tient rien : la taille du
niveau 1, celle des niveaux SUIVANTS (le cœur — ils retirent), le seuil qui
suit, la valeur bricolée, la non-fuite hors devoir. Six sabotages, chacun
rougissant en nommant son défaut.

**LE BARÈME SUIT LA COUPE — sans quoi une copie PARFAITE est comptée fausse.**
Signalé par Turquet (septembre 2026) : « dans la fiche 3, les élèves ont 15/20
à l'exercice 1 alors que tout est bon ; c'est pareil pour le suivant ».
`dmAppliquerNbQ()` retirait des questions **sans toucher `test.maxScore`**,
calculé par le démarreur sur le tirage ENTIER : 3 questions réglées sur 4
tirées, et une copie sans faute valait 3/4 — 75 %, donc 7,5/10, donc **15/20**.
Le pire défaut du projet : l'exercice apprend l'inverse de ce qu'il enseigne.
**Le barème n'est LU pour la note que par la Seconde**, et le dire juste
importe — le premier jet de ce paragraphe annonçait « les TROIS niveaux »,
sans avoir regardé. Son `finishTest` fait `test.maxScore ||
test.questions.length` (son `enregistrerNotePartielle` aussi) ; ceux de la
Première et de la Terminale notent sur le nombre de QUESTIONS et sont donc
indemnes de ce défaut-là. Mais la COUPE, elle, lit `maxScore` partout : un
barème étranger lui fait refuser de couper, en silence, et le réglage
« Questions » du devoir cesse d'agir — c'est ce qui rend le second défaut
ci-dessous coûteux dans les trois fichiers.
**Trois voies, dans cet ordre.** Le poids exact d'une question se lit par la
CONVENTION DE NOMMAGE que les exercices à cases suivent déjà
(`xxxCases(q).length`, `xxxSubCount(q)`) — aucune table à tenir, un exercice
ajouté demain est couvert dès qu'il nomme sa fonction comme les autres. À
défaut, le poids HOMOGÈNE : `maxScore` divisé par le nombre de questions
tirées, le cas de tout exercice noté à la question. Et si ni l'un ni l'autre,
**on ne coupe pas** : mieux vaut une séance plus longue qu'une note fausse.
**La formule se vérifie sur le tirage ENTIER avant de servir**, et ce
garde-fou a été payé comptant : la convention rend des CASES, or
{somme-fractions} note à la QUESTION (9 cases, 1 point) — appliquée
directement, elle portait le barème de 4 à 27 et une copie parfaite tombait à
11 %. On ne s'en sert que si la somme des poids RETROUVE le `maxScore` posé
par le démarreur.
**Et un second défaut, latent, s'est montré en corrigeant le premier** :
`test` est global, et les démarreurs le RÉUTILISENT sans remettre `maxScore` —
celui de l'exercice PRÉCÉDENT survivait. Personne ne l'avait vu parce qu'il
fallait enchaîner deux exercices de familles différentes. Chaque démarreur
pose maintenant son barème, et le parcours du 1.6 — dont le total est ce qui
a été RÉPONDU — pose zéro, ce qui est sa vérité.
**La liste tenue à la main avait déjà dérivé de cinq démarreurs** (`startLR`,
`startSA2`, `startFracParcours`, `startTM`, `startTM2`) : cinquante-neuf
corrigés d'un côté, cinq oubliés de l'autre, et rien ne le disait. C'est la
leçon habituelle — **un contrôle qui passe PARTOUT est la seule chose qui
empêche une liste de dériver** : on pose un POISON dans `test.maxScore`, on
démarre chaque exercice, et on exige que le poison ait disparu. Un démarreur
qui n'ouvre qu'un ÉCRAN DE MENU ne tire rien et ne peut donc rien poser : on
le reconnaît à l'IDENTITÉ du tableau des questions — le signal de `dmEnonce`,
repris tel quel — et on le NOMME au lieu de l'accuser (la Terminale en a un,
le signe du 2nd degré). Sans cette distinction, le contrôle accusait une page
juste.
**Le contrôle est UNIVERSEL** — il passe sur CHAQUE exercice du niveau — et il
mesure sur UN SEUL tirage : il démarre l'exercice, note son barème, puis
appelle la coupe elle-même, parce que le tirage varie d'un lancement à
l'autre et que deux lancements ne se comparent pas (le premier jet accusait
{lecture-variations} d'un défaut qui n'était que son tirage aléatoire). Les
deux bords vivent dans une SEULE visite : les démarrages coûtent cher et se
partagent.
**Et l'EXACTITUDE ne s'exige que là où la bonne réponse se MESURE.** Le
premier jet déduisait l'homogénéité de la DIVISIBILITÉ du barème par le
nombre de questions — or le 2.7 pèse 5, 9, 5 et 17 cases, dont la somme (44)
se divise par 4 un tirage sur deux. Il accusait donc une page juste, un essai
sur trois, et l'action GitHub l'a montré là où trois exécutions locales
étaient passées : **un contrôle intermittent est un contrôle qui parle d'autre
chose.** Le second jet mesurait bien les poids, mais n'exigeait l'exactitude
que lorsqu'ils sont tous ÉGAUX — et la Terminale, qui n'a aucune fonction de
la convention, n'avait alors plus rien à mesurer : le contrôle rougissait en
le disant. C'est le bon réflexe et c'était le mauvais périmètre.
Deux familles, donc, et aucune ne se devine : les poids se LISENT et leur
somme retrouve le barème — l'attendu est la somme des n PREMIERS, même quand
les questions pèsent différemment, et c'est ce qui DÉPARTAGE les deux voies de
la page (le 2.7 rend 19 sur trois questions par la voie exacte, 27 par la voie
homogène) ; ou le barème ÉGALE le nombre de questions — un point par question,
arithmétique sur les nombres OBSERVÉS, sans rien demander à la page, et c'est
la famille de la Terminale et de la Première entières. Le reste (44 pour 4
questions dont les poids sont illisibles) n'a pas d'attendu mesurable : seul
le bord qui NOMME le défaut le tient — le barème du tirage entier ne survit
pas à la coupe.
Il vit dans la CHAÎNE séquentielle des contrôles asynchrones : il pose
`mesDevoirs` et `currentDM`, et lancé en parallèle il les faisait voler à son
voisin — le piège documenté, retombé tel quel. Neuf sabotages, chacun
rougissant en nommant son défaut — dont les deux gardes « le contrôle ne
mesure rien » : celui de la coupe débranchée, et celui d'un niveau où plus
aucun barème ne serait mesurable. Un dixième est resté vert et disait vrai :
retirer la ligne de la voie exacte laissait un `else if` orphelin, donc une
page qui ne se charge plus — **un sabotage qui casse la syntaxe ne dit rien du
contrôle visé**, il fallait débrancher la voie sans la retirer.

**LE RÉGLAGE « QUESTIONS » ALLONGE AUSSI LA SÉANCE — en Seconde, partout où le
tirage le peut.** Signalé par Turquet (septembre 2026) : « en Seconde, dans la
fiche 7, pour l'exercice 4.1.8, j'ai coché 5 questions ; quand je teste en tant
qu'élève, il ne m'en propose que 3 ». Le 4.1.8 ({pourcentage-boite}) tire
`PCTB_NB` = 3 questions, et la coupe de `dmAppliquerNbQ()` **ne sait que
réduire** : elle retire des questions d'un tirage déjà fait, elle ne peut pas en
inventer. « Une valeur au-delà du format normal y retombe » était la règle
écrite — mais l'éditeur propose 1 à 10 à CHAQUE exercice, et la carte du devoir
annonçait à l'élève « Pour ce devoir : 5 questions » devant une séance de 3 : le
réglage mentait deux fois.
**C'est le démarreur qui allonge, pas la coupe** — le motif de `tmNbDevoir()` et
de `fracpNbDevoir()`, généralisé : `dmNbQuestions(defaut)` rend le réglage du
devoir quand il existe et tient dans la plage de l'éditeur (1..`DM_NBQ_MAX`,
la constante qui dessine aussi la liste de l'éditeur — deux endroits reliés,
pas deux qu'on oublie), sinon le format normal. Chaque tirage principal par
`distinctes()` le lit (vingt-cinq démarreurs), et les cinq fabriques à taille
aussi ({addition-soustraction}, {fractions-decimales}, {hausses-successives},
{hausses-successives-cent}, {baisses-successives}) ; {pourcentage-synthese-libre}
dimensionne son plan sur lui. Le barème SUIT d'office : ces démarreurs posent
`test.maxScore=test.questions.length` APRÈS le tirage — c'est ce qui rendait le
geste sûr, et c'est la première chose vérifiée avant de le faire. Pour eux la
coupe devient inerte (`length <= n`), comme pour les tables. Et le bouton
« Recommencer », qui repasse par le démarreur SANS repasser par
`lancerDevoirExo()`, garde désormais la longueur réglée — dans les deux sens,
là où il rendait la séance entière après une coupe.
**Ce qui ne s'allonge pas se NOMME.** Trente-cinq exercices s'allongent — le
calcul mental et tout le thème des pourcentages, dont le 4.1.8 signalé.
Quatre-vingts gardent leur format normal : les exercices à forme fixe — un
tableau ({tableau-coefficients}), trois familles ({reconnaitre-coefficient}),
huit paires de pourcentages ({associer-coefficient}, dont `genAC` boucle sans
fin quand le vivier est épuisé) — et tous ceux dont le tirage ne passe pas par
`distinctes()` et ne lit pas encore le réglage : les fonctions, les
intervalles, les fractions, le calcul littéral, Python. Pour eux le réglage ne
peut que raccourcir, et la carte du devoir annonce encore un nombre que la
séance ne tient pas. Le contrôle les compte et les ÉCRIT à chaque exécution :
la liste est le travail qui reste, pas un défaut caché. La Première et la
Terminale ne savent que réduire, et leur profil le DÉCLARE (`ignorer`), il ne
le cache pas.
**Deux bords au contrôle, et n'en tenir qu'un ne tient rien** (`reglageAllonge`,
banc principal) : le STATIQUE relit chaque `test.questions=distinctes(` de la
page et exige `dmNbQuestions(` (ou `test.perLevel`, le parcours du 1.6 à
logique propre) — un exercice ajouté demain qui tire par `distinctes()` sans
lire le réglage rougit sans rien avoir à déclarer ; le DYNAMIQUE démarre CHAQUE
exercice hors devoir, puis depuis un devoir réglé à deux questions de plus, et
n'accepte que deux issues : exactement deux de plus, le barème ayant grandi, ou
la forme fixe intacte. Les exercices que le profil nomme (`allonge` : le 4.1.8
signalé, et le témoin) DOIVENT s'allonger. Le témoin des réglages ajoute trois
bords : la longueur, le barème proportionnel, et « Recommencer » qui la garde.
Le garde « nbQ=99 retombe sur le format » reste vrai — 99 est hors plage — et
son message dit maintenant pourquoi.
**Et le contrôle a attrapé un défaut à sa PREMIÈRE exécution**, avant tout
sabotage : {pourcentage-synthese} (4.1.6) tirait par `distinctes()` — le bord
statique le voyait vert — mais sa fabrique lisait un PLAN de `QD_NB` cases par
l'index ; réglé à six questions, le démarreur levait « plan[i] is not a
function », et l'élève aurait eu un écran vide sans erreur visible. Le plan a
maintenant la taille que le devoir règle, et l'index tourne modulo sa
longueur — comme le 4.1.7 libre, corrigé du même geste. C'est exactement ce
que le bord dynamique existe pour voir : une constante peut se cacher
AILLEURS que dans l'appel à `distinctes()`.

**Puis la Première a suivi, et son éditeur monte à 20.** Demande de Turquet
(septembre 2026) : « en Première, quand je crée une fiche de travail, je veux
pouvoir monter à 20 questions par exercice ». Monter la liste de l'éditeur ne
suffisait pas : la Première ne savait que RÉDUIRE, et un professeur qui aurait
coché 20 devant un tirage de 3 aurait lu « Pour ce devoir : 20 questions » sur
la carte pendant que l'élève en faisait 3 — le mensonge du 4.1.8 de la Seconde,
à plus grande échelle. Le geste de la Seconde s'est donc porté tel quel :
`DM_NBQ_MAX` (20) et `dmNbQuestions(defaut)` à côté de `dmReglageExo()`, et
chaque tirage principal par `distinctes()` le lit — trente-deux appels, plus
les fabriques à taille (`tirageAddSub`, `genFPSerie`, `hscSeance`,
`essSeance` deux fois, `bsdSeance`, les deux boucles des hausses et des
baisses successives). Les deux PLANS du 2.1.7 (`startPctSynthese` et sa
version libre) ont la taille réglée et leur index tourne modulo la longueur
— le défaut que le bord dynamique de la Seconde avait attrapé à sa première
exécution, corrigé ici avant qu'il ne se montre. La synthèse générale libre, qui réunit deux moteurs,
partage la séance réglée entre eux : la moitié haute aux pourcentages, l'autre
aux évolutions (6 = 3 + 3). Les viviers tiennent le plafond : 25 paires de
hausses, 32 de baisses. Le barème suivait déjà : chaque démarreur pose
`test.maxScore=test.questions.length` APRÈS son tirage. **Une seule
constante** tient la liste de l'éditeur (`Array.from({length:DM_NBQ_MAX})`),
son setter (`dmSetNbQ`) et le tirage — deux endroits reliés, pas trois qu'on
oublie. **Le parcours du 1.6 lit la même plage** : `fracpNbDevoir()` allait de
1 à 5 parce que le réglage ne savait que réduire ; il va maintenant jusqu'à
`DM_NBQ_MAX`, chaque niveau tire à cette taille et le seuil suit — une erreur
permise, `max(1, n−1)`. Cinquante et un exercices s'allongent ; cinq gardent
leur format, nommés à chaque exécution : les deux tables (réglage propre),
{associer-coefficient} et {reconnaitre-coefficient} (forme fixe, une question
par pourcentage ou par famille) et {somme-fractions}.
**Le contrôle existant s'est mis en marche tout seul** : `reglageAllonge`
cessait d'être « non applicable » dès que `dmNbQuestions` existait, et ses
deux bords ont mesuré la page (le profil nomme `allonge` : le témoin et les
hausses successives, une fabrique à boucle). **Trois bords de plus**, dans le
contrôle des réglages : le profil peut EXIGER le plafond (`nbQMax: 20` — la
demande elle-même devient un contrôle), le setter accepte `DM_NBQ_MAX` et
refuse `DM_NBQ_MAX + 1`, la liste rendue par `renderDmEditor()` propose
exactement `1..DM_NBQ_MAX`, et le témoin réglé au plafond pose vingt questions
avec un barème de vingt ; et dans le contrôle du parcours, réglé au plafond,
chaque niveau en tire vingt et le seuil vaut dix-neuf. Quatre sabotages,
chacun rougissant en nommant son défaut : `DM_NBQ_MAX` ramené à 10 (« l'éditeur
monte à 10 questions au lieu de 20 »), la liste recodée en dur `1..10` devant
une constante à 20 (« la liste propose 1..10 au lieu de 1..20 »), la boucle
des hausses successives rendue à `EVOL_NB` (« réglé à 5 questions, la séance
en garde 3 »), et la plage du parcours ramenée à 5 (« nbQ=20 : le parcours
donne 5 questions / seuil 4 »). **Et le bord du parcours a rougi en Seconde
avant tout sabotage** : son éditeur proposait 1..10 depuis août, mais son
`fracpNbDevoir()` s'arrêtait à 5 — un professeur qui cochait 8 lisait « Pour
ce devoir : 8 questions » devant un parcours qui en posait 5 par niveau. La
plage du parcours de la Seconde est maintenant celle de son éditeur (10),
même geste, une ligne. La Seconde garde son plafond de 10 et la Terminale sa
liste en dur : la demande ne portait que sur la Première, et l'une comme
l'autre passent au 20 par le même geste le jour où il sera demandé.

**Et la Seconde est montée à 20, par ce geste-là.** Demande de Turquet
(octobre 2026) : « en seconde, pour la création de devoir maison ou de fiche
de travail, je souhaite que le professeur puisse mettre jusqu'à 20 questions
par exercice ». La Seconde savait déjà allonger (c'est d'elle que la Première
avait pris le geste) : `DM_NBQ_MAX` passe de 10 à 20, et la liste de
l'éditeur, le tirage par `dmNbQuestions()` et le parcours du 1.6
(`fracpNbDevoir()`) suivent la constante. **Mais un quatrième endroit ne la
lisait pas** : `readEditorIntoDevoir()`, qui relit le formulaire à
l'enregistrement, bornait le réglage par un `n<=10` écrit en dur. La liste
aurait proposé 20, le professeur aurait coché 15, et l'enregistrement l'aurait
jeté en silence — l'exercice retombait au format normal sans un mot. La borne
lit maintenant `DM_NBQ_MAX`. Le contrôle du plafond ne voyait pas ce trou : il
éprouvait le SETTER de la Première (`dmSetNbQ`), que la Seconde n'a pas. Il
éprouve désormais aussi l'enregistrement du formulaire réglé au plafond, et le
profil de la Seconde exige `nbQMax: 20`. Sabotage : la borne remise à 10
rougit en nommant « l'enregistrement du formulaire perd le plafond 20 ».

**Puis la Terminale, le jour même : « fais pareil pour la terminale ».** Elle
ne savait que RÉDUIRE, avec une liste écrite en dur (`[1..10]`) et la même
borne 10 à l'enregistrement. Monter la liste seule aurait été le mensonge du
4.1.8 de la Seconde : « Pour ce devoir : 20 questions » sur la carte, et cinq
questions à l'écran. Le geste s'est donc porté entier : `DM_NBQ_MAX` (20) et
`dmNbQuestions(defaut)` à côté de `dmReglageExo()`, la liste et
l'enregistrement lisent la constante, et les onze tirages principaux par
`distinctes()` lisent le réglage (suites, dérivées, les deux TVI, les cinq
dérivées d'exponentielles, signes et variations, équation de tangente). Le
barème suivait déjà : chaque démarreur pose `test.maxScore` APRÈS son tirage.
L'étude de fonction et convexité ({etude-convexite}, une seule question) tire
désormais par `[genECVCase()]` : une étude est une forme fixe, et son vivier
(18 couples) ne tiendrait pas vingt questions distinctes. **La Terminale tire
surtout par plans et par familles** : tous ces exercices gardent leur forme,
et le contrôle les nomme à chaque exécution. Pour eux, la carte du devoir
annonce un nombre que la séance ne tient pas au-delà du format normal : c'est
le prix nommé, le même qu'en Seconde.
**Le banc a dû apprendre deux choses du profil, sans rien relâcher
ailleurs.** Le bord statique exigeait au moins 20 tirages par `distinctes()`
pour s'assurer qu'il lisait encore la page : la Terminale n'en a que onze, et
le profil le déclare (`tiragesMin: 11`), les deux autres niveaux gardant 20.
Le témoin de la coupe (`tangente-exp`) a une séance à forme fixe : le plafond
se mesure sur {derivees} (`exercicePlafond`), qui doit poser vingt questions
avec un barème de vingt. Le profil exige `nbQMax: 20` et nomme trois
exercices qui DOIVENT s'allonger.

**Et les notes DÉJÀ enregistrées se réparent — celles qu'on peut PROUVER.**
Demande de Turquet (septembre 2026) : « peux-tu corriger les notes des élèves
en Seconde sur la fiche 3 ». `supabase/corriger-notes-coupe.sql` se colle dans
l'éditeur SQL, comme les migrations.
**Une copie SANS FAUTE vaut 100 %, et c'est exact.** Le score n'additionne que
des réponses justes : sans aucune faute il atteint EXACTEMENT le barème de la
séance réellement posée, quel que soit le poids des questions et sans qu'on ait
à connaître le réglage du devoir ni le tirage. Une copie sans faute à moins de
100 % porte donc, par construction, un barème qui n'est pas le sien : le score
EST le barème juste. **Le détecteur et la réparation sont la même chose** —
aucune ligne n'est corrigée sans que son propre contenu ne démontre qu'elle est
fausse — et c'est aussi ce qui donne l'IDEMPOTENCE sans aucun garde-fou :
réparée, la ligne porte total = score, donc elle ne peut plus être reprise.
**Ce qu'il REFUSE de faire compte autant.** Une copie qui a des fautes est
sous-notée elle aussi, et pourtant elle n'est pas touchée : son barème juste
n'est écrit nulle part. Le déduire de celui d'un camarade supposerait que les
questions pèsent toutes le même poids (faux pour plusieurs exercices — une
équation vaut 5 cases, une inéquation 17) ET que sa séance ait été coupée
pareil : deux choses que la ligne ne dit pas. **Un pourcentage remonté à tort
serait invisible et définitif, là où une note laissée trop basse se voit et se
rattrape** — l'élève refait l'exercice, la meilleure note l'emporte, le carnet
se corrige seul. C'est la doctrine des TROIS positions du juge des rédactions,
transposée : on ne répare que sur un fait prouvable, on s'abstient sinon. Une
première version réparait ces copies sur le barème d'un groupe ; elle a été
retirée avant le premier banc.
**Le second bord est de le DIRE** : les copies non réparées sont listées, avec
leur devoir, plutôt que tues — un carnet à moitié juste dont on ignore la
moitié serait pire. Mais elles le sont par `raise notice`, et l'éditeur SQL de
Supabase n'affiche aucune notice (constaté le 14 octobre 2026, en jouant la
010) : là où Turquet colle le script, la liste ne s'affiche pas. Elle se lit
par la requête de `supabase/LISEZMOI.md` (§ 3 octies), avant ou après le
script — éprouvée sur les données du banc : 4 copies « à réparer » avant, 4
« réparées » après, et les 3 copies avec faute que le rapport nomme. Et l'ancien barème est conservé dans la ligne
(`details.correction_bareme`), donc rien n'est perdu et le retour arrière tient
en une requête.
**Seule la Seconde est concernée**, comme le défaut lui-même.
**Deux sabotages sont restés verts, et ils ne disaient pas la même chose.**
Retirer « ignorer les lignes déjà réparées » ne changeait rien — HUITIÈME
garde-fou mort du projet, retiré : l'idempotence vient du détecteur. Mais
retirer « ignorer les brouillons de pause » ne changeait rien non plus, pour
une raison qui ne vit PAS dans ce fichier — une pause ne porte pas de `misses`,
et c'est `snapshotTest()` qui en décide, ailleurs. Ce garde-là RESTE, et le banc
sème désormais une pause qui porterait des `misses` pour rendre le bord
atteignable : **un garde inerte parce qu'une autre règle du même fichier le
couvre n'est pas un garde inerte par accident dans un fichier voisin.** Huit
sabotages en tout, chacun rougissant en nommant son défaut.
Le banc vit dans `npm run test:base`, seul endroit qui sache lever une vraie
base : copie parfaite réparée, copie fautive laissée ET nommée, note partielle
et brouillon de pause épargnés, note hors devoir intacte, Première intacte,
aucune note baissée, idempotence, retour arrière au caractère près.

**La note d'un DEVOIR ENTIER se pose à la main — en Terminale.** Demande de
Turquet (septembre 2026) : « je souhaite pouvoir fixer la note d'un DM sans
passer par les notes de chaque exercice ». Un devoir rendu sur papier, un oral,
un travail fait ailleurs : le professeur écrit UNE note dans la colonne
« Poser la note » du bilan de la classe, et elle PRIME sur tout le reste — le
total des exercices comme les notes posées exercice par exercice, qui restent
affichées et reprennent la main dès qu'on vide le champ. C'est la doctrine de
`noteForcee()` portée à l'étage du devoir : rien n'est réécrit, le travail de
l'élève reste dans `resultats`, intact, et la note vit à côté dans la
configuration du devoir (`notesDevoir`, « <id élève> » → `{note, sur}`).
**ELLE PORTE SON ÉCHELLE AVEC ELLE, et c'est le bord qui ne se devine pas** :
le maximum d'un devoir est 10 × son nombre d'exercices normaux, donc ajouter un
exercice à un devoir DÉJÀ noté ferait lire 24/40 une note écrite 24/30 — la note
de l'élève baisserait d'un quart, dans son bilan comme dans la moyenne de la
classe, sans que rien ne le dise. On garde donc le maximum du jour où elle a été
posée ; l'écran l'affiche, et le carnet ramène sur 20 avec lui. **La moyenne de
la classe se fait alors sur les RAPPORTS** et non sur les points bruts :
additionner un 24/30 avec un 18/20 ne voudrait rien dire — quand toutes les
échelles se valent, c'est exactement la moyenne d'avant.
**UN SEUL ENTONNOIR, `dmTotalEleve()`** : la liste des devoirs de l'élève, la
page du devoir, le bilan du professeur et le carnet des moyennes l'appellent
tous les quatre — c'est la leçon d'`exercicesDevoir()` et de `dmTotal()`, deux
lectures auraient donné deux notes, et le professeur aurait lu l'une dans le
tableau et l'autre dans le bilan juste en dessous.
**Elle déclare le devoir FAIT** — sans quoi le carnet continuerait de compter 0
pour un devoir que le professeur vient de noter — mais le compte des exercices
COMMENCÉS ne bouge pas : il dit ce que l'élève a fait en ligne, et le faire
mentir cacherait au professeur qui n'a rien rendu.
**Et l'ÉLÈVE la voit, en sachant qu'elle a été posée** : « 24 / 30 » au-dessus
d'exercices qui font 14 ferait dire à l'écran autre chose que la note. La carte
ajoute « posée par le professeur », la page du devoir dit la phrase entière avec
ce qu'il avait obtenu.
Elle est BORNÉE à 0..sur et une valeur illisible est IGNORÉE plutôt que
transformée en NaN (c'est un JSON qu'on peut éditer à la main) ; un nombre nu s'y
lit sur le maximum courant ; `ensureDevoir()` la RECOPIE, sans quoi elle
disparaîtrait au premier rechargement — le piège qui avait déjà emporté le
drapeau « bonus ».
**Et SUPPRIMER un tel devoir l'ARCHIVE, ce qui n'allait pas de soi** : la
décision se prenait sur le seul compte des lignes de `resultats`, or un devoir
de papier n'en a AUCUNE — ses notes vivent dans sa DÉFINITION, donc le supprimer
les emportait, et il serait parti sans un mot. `dmNotesPosees()` les compte
désormais, celles du devoir entier comme celles des exercices : les deux se
perdraient de la même façon. Un devoir vraiment vierge part toujours vraiment.
**Un piège de banc s'y est montré, et il visait le VOISIN** : le champ du devoir
partage la classe `dm-noteinput` avec celui d'un exercice et vit PLUS HAUT dans
la même page ; le banc navigateur prenait `document.querySelector('.dm-noteinput')`
— le premier venu — et tapait donc la note du DEVOIR en croyant poser celle d'un
exercice, puis accusait la page de ne rien enregistrer. Chacun se désigne
sans ambiguïté depuis (`dm-notedev`, `.dm-exrow .dm-noteinput`), et le banc
navigateur tape maintenant dans les DEUX champs — jsdom éprouve le juge,
l'échelle et la base, lui seul éprouve le GESTE : un `onchange` posé dans un
`innerHTML` traverse deux analyseurs.
**Vingt-quatre sabotages en tout**, vingt-et-un rougissant en nommant leur
défaut. Deux ont d'abord été IMPOSSIBLES, posés sur une ancre que la note par
exercice partage — un sabotage se pose sur une ancre PROPRE à sa cible, et
rejoués sur la leur ils rougissent. Et un est resté VERT au banc jsdom **à bon
droit** : la classe `dm-notedev` retirée ne change rien à ce que jsdom mesure —
c'est le banc NAVIGATEUR qui la nomme (« aucun champ dm-notedev dans le bilan de
la classe »), et il l'a fait.
**Rien de cela n'existe en Seconde ni en Première** : la demande nomme la
Terminale, `dmTotalEleve()` n'y est pas, et le contrôle s'y affiche « non
applicable » plutôt que d'être tu.

**Puis la Seconde a suivi pour la note d'un EXERCICE — et pour elle seule.**
Demande de Turquet (octobre 2026) : « en seconde je souhaite pouvoir modifier
les notes des élèves pour chaque exercice effectué en devoir maison ou fiche de
travail comme en terminal ». Le détail par élève du bilan porte désormais,
devoirs ET fiches, un champ sur 10 à droite de chaque exercice : c'est
`noteForcee()`, `poserNoteDevoir()` et la ligne `notes` d'`ensureDevoir()`,
recopiés de la Terminale au caractère près. `noteDevoirExo()` prend la
signature de la Terminale (`bs, be, forcee, smax`) — les appels sans devoir
(notes par thème, carnet par test) n'en passent que deux et ne changent pas.
La note posée entre partout où entre la note d'un exercice : la carte de
l'élève, l'ordre imposé des fiches (une note posée vaut « terminé »), le total
du devoir, et donc le carnet des moyennes — sur 20 pour une fiche, par
`dmNoteAff()`, comme le reste.
**Ce qui est venu AVEC, parce que la Terminale l'avait payé** : `dmAttente()`
(l'écran ne se vide plus pendant la relecture, le professeur garde sa place),
le focus rendu au champ par sa clé, et `dmNotesPosees()` dans la décision de
suppression — sans quoi un devoir noté à la main sans ligne dans
`resultats_2nde` partirait avec ses notes. Les contrôles existaient déjà et
s'affichaient « non applicable » en Seconde : ils s'y appliquent maintenant
sans rien réécrire (le calcul et la survie au rechargement au banc jsdom,
l'écran qui ne bouge pas, le GESTE au banc navigateur « 6 quindecies », par
`notesDevoir` dans `tests/profils.js`).
**La note du DEVOIR ENTIER n'a PAS suivi**, et c'est nommé : la demande porte
sur les exercices. `notesDevoir`, `dmTotalEleve()` et `poserNoteDevoirEleve()`
restent propres à la Terminale ; le profil de la Seconde ne déclare pas
`devoirEntier`. La Première ne change pas.

**Puis un SIGNALEMENT a mené à la note — et la Première a suivi, les trois
niveaux.** Demande de Turquet (octobre 2026) : « quand je regarde un
signalement pour tous les niveaux, je veux un bouton qui me permette d'aller
directement à la note de l'élève pour cet exercice, qui peut être sur une
fiche ou un devoir maison, pour pouvoir la modifier si je le veux ».
Chaque carte de signalement porte désormais « ✎ Modifier la note · Devoir n°7 »
(ou « Fiche n°3 ») : le clic ouvre l'onglet des devoirs sur ce devoir, attend
son bilan, met en évidence (violet) le champ de la note de CET élève pour CET
exercice et y pose le focus. « ← Retour aux signalements » se montre alors
aussi sur l'écran du professeur (`sigRetour.onglet`), et rend la liste à la
hauteur où elle avait été quittée.
**Le devoir vient du signalement lui-même** : `signalementPayload()` range
`_dm` (le `currentDM` du moment) dans le contexte, et le rejeu ne le recopie
pas dans `test`. Un signalement plus ANCIEN, ou envoyé hors devoir, n'en porte
pas : on propose alors chaque devoir ou fiche (non archivé) qui contient
l'exercice, les trois plus récents, chacun NOMMÉ sur son bouton — le
professeur choisit, rien n'est deviné à sa place. Les devoirs sont relus avec
les signalements (`chargerSigDevoirs()`) : le bouton ne s'affiche que s'il mène
quelque part. Le même texte dans les trois fichiers ; seul `sigOuvrirDevoir()`
diffère, parce que l'onglet des devoirs n'est pas construit pareil.
**La Première n'avait PAS de note posée** : elle l'a reçue ce jour-là, sinon le
bouton aurait mené à une note qu'on ne peut pas modifier. `noteForcee()`,
`noteDevoirExo(bs, be, forcee, smax)`, la ligne `notes` d'`ensureDevoir()`,
`dmNotesPosees()` dans la décision de suppression, `dmAttente()` — le texte de
la Seconde. Deux différences, et elles sont nommées : les champs vivent dans
le DÉTAIL d'un élève (ouvert au clic sur sa ligne du bilan, et gardé ouvert
quand une note posée redessine le bilan, `dmDetailOuvert`) ; et
`poserNoteDevoir()` RELIT la configuration et n'écrit que les notes du devoir
montré — la Première n'a pas de `persistDevoirs()`, et passer par `saveDM()`
publierait en douce ce que l'éditeur porte de non enregistré. Et `saveDM()`
recopie désormais `notes` : son nettoyage champ par champ l'aurait effacé au
premier enregistrement du devoir — la porte par laquelle « archive » s'était
déjà perdu.
Contrôles : le profil de la Première déclare `notesDevoir` (avec `onglet` et
`detail`), si bien que « 6 quindecies » y pose, relit et rend une note par le
vrai champ, et que le contrôle du calcul (banc principal) s'y applique ; la
page haute de douze champs n'existe pas en Première, et ce bord s'y déclare
« non applicable ». Le geste depuis le signalement est éprouvé dans la même
section, aux trois niveaux : deux signalements (avec et sans `_dm`) ont chacun
leur bouton, le clic pose le focus sur la bonne clé, la note tapée part en
base, et le retour rouvre les signalements.

**Un exercice BONUS vaut 1 point, et ne fait jamais dépasser le maximum.**
Demande de Turquet (août 2026), devoirs ET fiches, les trois niveaux : une case
« Bonus (+1 pt) » sur la ligne de l'exercice dans l'éditeur. Un bonus vaut sa
note /10 ramenée sur 1, qui S'AJOUTE au total — et le total est PLAFONNÉ à la
note des exercices normaux (10 × leur nombre). Un élève à 19/20 qui réussit un
bonus a 20/20 ; à 20/20 il reste à 20/20.
**Le maximum ne compte QUE les exercices normaux**, et c'est le point qui ne se
devine pas : compter le bonus dedans donnerait 10 points de plus à trouver pour
1 point offert — le « bonus » rendrait le devoir plus dur. C'est ce bord qui
distingue un bonus d'un exercice de plus.
**Un devoir qui n'aurait QUE des bonus retombe sur le comportement normal** :
le plafond serait alors 0, et toute la note disparaîtrait. Un bonus n'a de sens
qu'en PLUS de quelque chose, et le tenir ici plutôt que de l'interdire dans
l'éditeur évite qu'un devoir bricolé dans le JSON n'affiche 0 partout.
**UN SEUL entonnoir, `dmTotal(parts)`** — la liste des devoirs, la page du
devoir et le tableau du professeur l'appellent tous : c'est la leçon
d'`exercicesDevoir()`, deux calculs auraient donné deux totaux, et c'est la
note qui en aurait fait les frais. En Terminale la note POSÉE par le professeur
y entre comme les autres (elle vaut déjà /10, un bonus posé à 8 ajoute 0,8).
**Un bonus est FACULTATIF, donc hors de la chaîne de l'ordre des fiches** : il
n'est jamais verrouillé, et un bonus non fait ne bloque jamais l'exercice
suivant — sans quoi la fiche à ordre imposé s'arrêterait sur un exercice qu'on
n'est pas obligé de faire. La carte et la porte partagent toujours
`dmVerrouille()`.
**L'écran le DIT** : ⭐ devant le titre, « Bonus : 0,8 / 1 » au lieu de
« Note : 8 / 10 », et la description explique ce que le bonus peut ajouter — un
élève qui lirait « 8 / 10 » sur une carte qui vaut 0,8 point ne comprendrait pas
son total. Le piège de la Première est qu'`exercicesDevoir()` NORMALISE les
entrées : sans y ajouter `bonus`, le drapeau était effacé entre l'éditeur et
l'écran, sans que rien ne le dise. Le défaut ne s'écrit jamais dans le JSON (un
devoir sans bonus garde exactement la forme qu'il avait avant que le réglage
n'existe). Onze sabotages, chacun rougissant en nommant son défaut.

**Puis le mot « BONUS » s'est ÉCRIT, et partout où l'exercice se montre.**
Demande de Turquet (septembre 2026, Terminale) : « je veux que l'on écrive
bonus pour les exercices qui sont en bonus quand on annonce le dm avec la
liste de tous les exercices et quand on fait cet exercice aussi ». L'annonce
du devoir — la liste des devoirs, qui montre chaque devoir avec TOUS ses
exercices — ne portait qu'une ÉTOILE, et un pictogramme ne dit rien à qui ne
connaît pas la convention ; surtout, **l'écran où l'élève travaille se
taisait** : la page du devoir disait « Bonus », puis l'exercice s'ouvrait et
plus rien ne rappelait qu'il était facultatif. C'est la leçon du numéro
d'exercice de `show()`, revenue au même endroit — le renseignement était
partout SAUF là où l'élève passe son temps.
**UN SEUL ENDROIT L'ÉCRIT** (`dmBonusBadge`), et quatre écrans le lisent :
l'annonce du devoir, l'énoncé du circuit papier, l'écran des modes et la
pastille de l'écran d'exercice — celle-ci par `show()`, l'unique porte vers un
écran d'exercice, donc celui qu'on ajoutera demain est couvert sans rien
déclarer. Deux libellés écrits séparément auraient fini par diverger, et le
même exercice se serait dit « bonus » d'un écran à l'autre dans deux mots
différents. Le contrôle l'exige en REMPLAÇANT la fabrique par un jeton : un
écran qui écrirait son propre mot ne le porte pas.
**La page du devoir garde son badge de BILAN** (« Bonus : 0,8 / 1 », « Bonus ·
à faire ») : il porte la NOTE, qui est sur 1 et non sur 10 — ce n'est pas le
même badge, et c'est nommé plutôt que tu. Le mot y est donc exigé par un bord
à lui, dans ses DEUX branches : le sabotage de la branche « faite » est
d'abord resté VERT, le contrôle ne rendant qu'un devoir vierge.
**L'encre est OR** — ni bleue, ni rouge, ni verte : ce n'est pas un verdict, et
la leçon du liseré de {croiser-denominateurs} vaut ici aussi.
**Le bord OPPOSÉ compte autant, et il en a deux** : l'exercice NORMAL du même
devoir ne porte jamais le mot, et un exercice fait HORS devoir non plus — un
badge posé sans condition passerait sinon pour un contrôle. Le bonus de
l'exercice en cours se lit par `dmReglageExo()`, l'entonnoir qui sert déjà la
coupe du nombre de questions : hors devoir il rend null.
**Deux bancs, la répartition habituelle.** jsdom tient le DOM — le mot sur le
bon exercice et sur lui seul, les deux bords opposés, le jeton de la fabrique,
et la pastille qui garde son numéro et son nom — en appelant `renderDevoirsList`,
`renderDevoirDetail`, `show()` et `openTestDevoirModes`, cette dernière lue
JUSQU'À SA PREMIÈRE ATTENTE (elle écrit son titre avant, le motif du bilan du
professeur). Le NAVIGATEUR (« 6 sexies bis », déclaré par `bonusEcrit` dans
`tests/profils.js`) tient ce que jsdom ne peut pas : le badge mesuré au
RECTANGLE — un CSS perdu le rendrait invisible sans qu'une erreur ne se lève —
et le TRAJET entier, l'énoncé du circuit papier compris, dont le titre ne
s'écrit qu'APRÈS le tirage.
**Onze sabotages, chacun rougissant en nommant son défaut** — neuf au banc
jsdom (l'annonce muette, l'annonce qui l'écrit sur tous, l'écran des modes,
l'écran de l'exercice, l'écran de l'exercice hors devoir, la page du devoir
dans ses deux branches, l'annonce qui écrit son propre mot, le badge qui chasse
le numéro et le nom) et deux que seul le NAVIGATEUR voit : le badge caché par
une règle CSS et l'énoncé du circuit papier redevenu muet.
**Le panneau de l'accueil (`renderDM`) n'a PAS été touché, et le dire vaut
mieux que de le taire** : il est MORT — aucun appelant, et son hôte `dmPanel`
n'existe dans aucune des trois pages. Y écrire le mot ferait croire que la
règle est tenue là où rien ne la montre.
**Puis la Seconde et la Première ont suivi, et le mot s'est écrit AVEC LE
TITRE de l'exercice — les trois niveaux, toutes les familles.** Demande de
Turquet (novembre 2026) : « dans les fiches de travail ou les devoirs maison ou
les évaluations ou la SNT, si un exercice est en bonus, écrire le bonus visible
avec le titre de l'exercice ». La Seconde et la Première n'avaient que l'étoile
devant le titre de la carte, et l'écran des modes comme l'écran de travail se
taisaient. Elles reçoivent `dmBonusBadge()`, `dmBonusCourant()` et la règle
`.dm-bonus` de la Terminale, lus aux mêmes trois endroits : la carte de la page
du devoir (devoirs, fiches, fiches SNT, et en Première les évaluations, dans
chacune de leurs branches — à faire, rendu, publié), l'écran des modes du
devoir et la pastille de `show()`. **Le titre de la carte** passe par un
huitième argument de `cardHTML`, `apresTitre` — du HTML posé après le titre
échappé : le titre reste échappé, seul le badge de la fabrique entre en HTML.
La Terminale y passe aussi : sa carte ne portait que l'étoile, le mot n'était
que dans le badge de bilan, sous la description.
**Leur liste des devoirs est COMPACTE** (numéro, titre, note) : elle ne nomme
aucun exercice, l'annonce y est donc la page du devoir. Les deux bancs le
CONSTATENT (aucune ligne `.dl-ex`, une carte `.dl-card`) plutôt que de le
déclarer, et exigent alors le mot au titre de la carte ; le circuit papier,
propre à la Terminale, se déclare `papier:false` dans `bonusEcrit`. Le tableau
du professeur garde son étoile : la demande porte sur ce que l'élève lit.

**ET LA FUSION A REPAYÉ LA COLLISION D'`APP_VERSION` — sans qu'on puisse la
réparer, et c'est la leçon.** « Le clavier tient sur 3 lignes en paysage » est
arrivé sur `main` pendant la préparation de cette branche, **avec le même
v327**. Les deux changements coexistent sans rien casser : pas de conflit
`git`, pas de collision de numéro de section, les bancs et l'action verts —
ni la fusion, ni les bancs, ni l'action n'avaient rien à dire. C'est la
collision qu'aucune branche ne peut voir seule, celle des numéros d'exercice
et des sections du banc, transposée à la version.
**La règle habituelle — le premier arrivé garde, le second prend le suivant —
n'a PAS pu s'appliquer** : le temps qu'une branche de correction soit prête et
contrôlée, un TROISIÈME devoir (« trois choix sur la page des modes ») avait
pris 328. Renuméroter en 329 aurait changé le numéro de la page sans changer
une ligne de ce qu'elle affiche, et fabriqué une seconde ambiguïté pour en
réparer une première — la course était perdue par construction.
**On garde donc l'état de fait, et on l'écrit** : **v327 porte DEUX livraisons**
(le clavier en paysage et le mot « Bonus »). Ce que la règle 4 promet reste
vrai de ce qui est SERVI — `main` avance, la version en ligne désigne toujours
exactement la page en ligne —, et c'est l'historique seul qui est ambigu, sur
ce numéro-là. Le dire vaut mieux que de le taire.
**Ce qui manquait était un CONTRÔLE, et il existe depuis** (`npm run
test:version`, septembre 2026) : pour chaque page, il compare le fichier de
l'arbre de travail — dans l'action, le résultat de la fusion, donc exactement
ce qui serait publié — à celui de `main`, et exige que le numéro DÉPASSE le
sien dès que les octets diffèrent. Le paragraphe ci-dessus raconte l'époque où
la parade était de relire `APP_VERSION` à la main ; la règle qu'il enseigne
reste vraie, c'est le garde qui a changé.
**Le bord OPPOSÉ compte autant** : une page INCHANGÉE n'a aucun numéro à
incrémenter — une branche qui ne touche qu'un banc ou ce fichier passe sans
rien bouger. Un contrôle qui réclamerait un incrément à chaque poussée ferait
monter la version sans que rien ne change à l'écran, c'est-à-dire fabriquerait
l'ambiguïté qu'il corrige. Et la règle 4 est tenue par la même mesure, sans
qu'on ait à l'écrire deux fois : une page modifiée dont le numéro n'a pas
bougé porte celui de `main`, donc rouge.
**Il vit dans l'ACTION, et il ne pouvait pas vivre ailleurs** : le défaut
n'existe que dans la FUSION — chaque branche est juste de son côté —, et
l'action est le seul endroit qui tienne les deux à la fois. **Il RÉCUPÈRE `main`
avant de lire**, et c'est le point qui compte : une référence en retard
manquerait justement la collision qu'on cherche — hors ligne il se rabat sur le
`origin/main` déjà présent, en le DISANT, et jamais sur la branche locale
`main`, en retard par nature. Aucune profondeur n'est imposée, et c'est MESURÉ
plutôt que supposé : un `--depth=1` tronque l'historique du dépôt qui lance le
banc — 127 commits ramenés à 1 — quand une récupération ordinaire laisse la
borne où elle était ; un banc ne touche pas au dépôt de celui qui le lance.
Sans référence du tout, il REFUSE de mesurer bruyamment plutôt que de passer au
vert — le motif de `base.js` quand PostgreSQL manque. Il n'entre PAS dans `npm test`,
qui reste ce que la règle 2 décrit — les trois niveaux, chacun selon son
profil : un banc qui exigerait `git` et le réseau pour rendre son verdict
sur une page ne dirait plus la même chose.
**CE QU'IL NE VOIT PAS, et le dire vaut mieux que de le taire** : il compare à
`main` AU MOMENT OÙ IL TOURNE. Si `main` avance ensuite, son verdict devient
périmé sans qu'il le sache — rejouer l'action, ou reprendre `main` dans la
branche, le remet à jour, et c'est ce qu'on fait de toute façon avant de
fusionner. La renumérotation, elle, se fait toujours AVANT la fusion, pas
après : c'est le seul moment où la règle du premier arrivé s'applique encore.
**Éprouvé en rejouant la collision elle-même** : `main` remis à l'instant où le
clavier en paysage y posait v327, la page de la branche « Bonus » dans l'arbre
de travail — il rougit en la nommant (« v327 est DÉJÀ PRIS sur main »). Huit
bords éprouvés en tout, chacun rougissant en nommant son défaut : le numéro
déjà pris, le numéro qui RECULE, la page neuve, le dépôt absent, `main`
inatteignable, l'expression qui ne reconnaît plus la déclaration — et le garde
« ce banc ne mesure rien », montré vivant en le retirant : sans lui, une liste
de pages vide rend le banc VERT sur zéro comparaison.

**La Seconde et la Première ne changent pas, et c'est nommé** : elles ont les
mêmes exercices bonus et la même étoile nue, mais la demande porte sur la
Terminale. Les deux contrôles s'y affichent « non applicable » en DISANT
pourquoi — « ce niveau a bien les exercices bonus, mais n'écrit pas encore le
mot » — plutôt que de laisser croire qu'il n'y a rien à tenir : c'est une
décision à prendre, pas un oubli. Le `renderDM` de la Seconde est mort lui
aussi.

**Le carnet de notes du professeur : une moyenne par élève, un devoir par
colonne.** Le bilan d'un devoir ne montrait qu'UN devoir à la fois ; le
professeur voulait le tableau entier, rangé par ordre alphabétique, et
téléchargeable (demande de Turquet, août 2026 — devoirs ET fiches, les trois
niveaux). Il vit au-dessus du bilan, dans l'onglet « Devoir maison », et suit
la famille choisie : les fiches ont leur tableau, les devoirs le leur.
**Deux décisions de Turquet sont DANS les chiffres**, et chacune se voit :
un devoir **non fait compte 0** et reste au dénominateur — c'est la moyenne
d'un bulletin, elle dit le travail rendu autant que le niveau ; et chaque note
est **ramenée sur 20** avant d'être moyennée, sans quoi un devoir à 3
exercices (sur 30) pèserait une fois et demie un devoir à 2 (sur 20), et la
moyenne d'un élève changerait le jour où l'on ajoute un exercice à un vieux
devoir.
**Le zéro s'ÉCRIT « 0 », jamais « — ».** C'est la leçon des cases justes
comptées `good` : l'écran ne doit pas dire autre chose que la note. Un tiret
devant une moyenne qui compte 0 laisserait croire que le devoir est hors du
calcul, et le professeur chercherait longtemps d'où vient l'écart. La colonne
« faits » porte, elle, la différence entre un 0 obtenu et un 0 d'absence.
**Quels devoirs comptent** : un devoir JAMAIS montré aux élèves ne peut pas
avoir été fait — le compter 0 pour toute la classe serait un mensonge, et la
moyenne s'effondrerait à chaque brouillon créé dans l'éditeur. Un devoir entre
donc dans le tableau s'il est AFFICHÉ, **ou** si au moins un élève y a une
note : un devoir retiré après coup garde ainsi les notes qu'il a produites. Un
devoir sans exercice n'a pas de maximum et reste dehors.
**L'ordre alphabétique est tenu par la PAGE, pas par la base.**
`localeCompare` en français range « Émile » avec les E ; l'ordre d'un
`order('prenom')` dépend de la collation du serveur — invisible ici, et faux le
jour où elle change. Le banc sème exprès dans le désordre, accents compris.
**UN SEUL ENTONNOIR pour la note d'un devoir** : `dmNoteDevoir()`. Le bilan par
devoir, son détail par élève et le tableau des moyennes la lisent tous — deux
calculs auraient donné deux notes, et le professeur aurait lu l'une dans le
tableau et l'autre dans le bilan juste en dessous, sans que rien ne rougisse.
C'est la leçon d'`exercicesDevoir()` et de `dmTotal()`, une fois de plus. Le
reste du moteur est le **même texte dans les trois fichiers** et un contrôle le
compare au caractère près ; trois fonctions divergent volontairement et sont
NOMMÉES dans le contrôle — `dmNbExos()` et `dmNoteDevoir()` (la Première lit sa
liste par `exercicesDevoir()`, la Terminale ajoute la note POSÉE par le
professeur) et `renderDmMoyennes()`, qui nomme les tables du niveau.
**Le fichier EST le tableau.** Le CSV ne recalcule rien et ne relit pas la
base : il reprend `dmMoyDernier`, ce que le professeur a sous les yeux. Deux
calculs auraient donné deux tableaux, et c'est le FICHIER — celui qu'on garde —
qui aurait menti. Il sépare au **point-virgule** et non à la virgule : c'est le
séparateur de liste des Windows français, et Excel range sinon la ligne entière
dans une seule colonne ; le BOM en tête lui dit que le fichier est en UTF-8,
sans quoi « élève » s'affiche « Ã©lÃ¨ve ».
**L'export brut de tous les résultats a suivi** (décision de Turquet, août
2026) : il séparait à la virgule, et lui seul — deux conventions dans le même
tableau de bord finissent par se contredire, et c'est le fichier qu'on garde
qui en fait les frais. Il passe désormais par le MÊME entonnoir,
`csvTelecharger()`, qui pose les guillemets, le point-virgule, les fins de
ligne, le BOM et l'enregistrement. Deux contrôles le tiennent, et n'en tenir
qu'un ne tient rien : le STATIQUE exige que `exportCSV()` passe par
l'entonnoir — un export qui refabriquerait son fichier dans son coin
redeviendrait libre de sa ponctuation sans que rien ne le dise — et le
DYNAMIQUE lit le fichier qui sort vraiment. Une différence demeure, inévitable :
cet export LIT la base avant d'écrire, donc son enregistrement arrive après une
attente ; le carnet, lui, n'attend rien.
**Et le contrôle s'est fait prendre le `sb` en plein vol** — le piège
documenté, par une porte de plus : ce contrôle ATTEND (le rendu du bilan passe
par un `setTimeout`), et pendant une attente les MINUTEURS laissés par les
contrôles précédents s'exécutent. L'un d'eux remplace `sb` par un stub dont le
`from()` ne rend qu'un `insert()` — l'export échouait alors dans son propre
`catch`, et le banc accusait la page d'un défaut qu'elle n'avait pas. Le
contrôle garde son double sous la main et se le rend avant de mesurer.
Rien n'attend entre le clic et l'enregistrement — un `await`
glissé là ferait traiter le téléchargement comme une fenêtre surgissante, que
Chrome bloque sans un mot : le piège déjà payé sur l'ouverture des cours en PDF.
**Deux bords ne se voient que dans un navigateur**, et le banc navigateur les
tient : le téléchargement doit VRAIMENT avoir lieu (jsdom n'en a aucun ; on
CLIQUE et on attend l'événement du navigateur, puis on relit le fichier reçu),
et à douze devoirs le tableau est plus large que la carte — c'est LUI qui doit
défiler (`.dm-moywrap`), jamais la page, qui emmènerait tout le tableau de bord
en travers. Onze sabotages sur le banc principal, chacun rougissant en nommant
son défaut.
**Et un SEPTIÈME garde-fou mort y a été écrit, puis retiré** — celui-ci est
instructif parce qu'il est né d'une MESURE FAUSSE. Un premier sondage semait
les douze devoirs AVANT d'ouvrir l'onglet, or ouvrir l'onglet recharge la liste
depuis la configuration : le banc mesurait un tableau à UN devoir en croyant en
mesurer vingt, concluait que le tableau « s'écrasait », et un
`width:max-content` a été posé pour un défaut qui n'existait pas. C'est le
SABOTAGE qui l'a démasqué — le retirer ne faisait rougir personne —, puis la
mesure refaite proprement : sans lui le tableau défile déjà (990 px dans 648 à
douze devoirs, contre 1159 avec), la page ne déborde jamais et aucune cellule
ne rogne son contenu ; il ne gagnait que la largeur naturelle des en-têtes.
**Une mesure qui accuse la page mérite d'être mesurée elle-même avant qu'on
corrige quoi que ce soit** — et le contrôle qui manquait vraiment est celui de
la LISIBILITÉ : un tableau qui se comprime ne déborde nulle part, si bien que
le contrôle du défilement reste vert sur un écran illisible. Il exige donc
désormais qu'aucune cellule ne coupe son contenu.

**Supprimer un devoir ne perd plus ses notes : il s'ARCHIVE.** Demande de
Turquet (août 2026). La suppression n'effaçait déjà AUCUNE ligne de notes — le
message de confirmation le disait — mais elle effaçait la DÉFINITION du
devoir : ses exercices, son numéro, son titre. Les notes devenaient
orphelines, plus rien ne savait les lire, et elles quittaient d'un coup le
carnet, le bilan et le bilan de l'élève ; la moyenne de toute la classe
changeait. **Le message était vrai à la lettre et faux en pratique** — le
défaut que ce projet connaît sous « l'écran dit autre chose que la note ».
**Un devoir qui porte des notes est donc ARCHIVÉ** : il quitte la vue des
élèves et la liste de travail du professeur, mais reste une colonne du carnet,
marquée ⧉, et **il continue de compter dans les moyennes** (décision de
Turquet) — ranger un devoir ne doit pas changer la moyenne d'un élève. C'est
le bord qui dit vraiment « sans perdre les notes », et le contrôle compare les
moyennes AVANT et APRÈS : un contrôle qui vérifierait seulement que le drapeau
est posé passerait au vert sur un carnet vidé.
**Un devoir SANS aucune note est vraiment supprimé** (décision de Turquet) :
il n'y a rien à conserver, et sans cette règle la liste des archives se
remplirait des brouillons créés dans l'éditeur.
**Et l'archivage se DÉFAIT, en laissant MASQUÉ** : « Restaurer » remet le
devoir dans la liste sans jamais le republier aux élèves de soi-même. Sans ce
retour, archiver serait un aller simple — une autre façon de perdre un devoir.
**Le drapeau se perd par DEUX portes, et il fallait les deux** :
`ensureDevoir()` efface tout champ qu'elle ne nomme pas — c'est ainsi que
« bonus » s'était déjà perdu entre l'éditeur et l'écran de l'élève — et le
nettoyage de la Première (`clean`) est la seconde, où enregistrer un devoir
archivé l'aurait désarchivé sans un mot. Le défaut ne s'écrit jamais : un
devoir ordinaire, ou restauré, garde exactement la forme qu'il avait avant que
l'archivage n'existe.
**Une lecture ratée ARCHIVE au lieu de détruire.** Le compte des notes décide
du sort du devoir ; si la base ne répond pas, on ne sait pas compter, et un
doute se tranche du côté où rien n'est perdu.
**L'élève est écarté par `!archive` EN PLUS de `actif`**, alors qu'archiver
masque déjà : s'appuyer sur le seul `actif` ferait republier une archive au
premier drapeau remis à la main dans le JSON. Neuf sabotages, chacun
rougissant en nommant son défaut — et l'un d'eux a d'abord cassé la SYNTAXE au
lieu du comportement, ce qui ne prouve rien : un sabotage qui empêche la page
de se charger fait rougir tout le banc sans rien dire du contrôle visé.

**Une fiche de travail se fait DANS L'ORDRE ; un devoir reste tout ouvert.**
Les deux phrases sont deux décisions de Turquet, à un mois d'écart, et elles
ne se contredisent pas : à la maison chacun avance comme il veut, en classe le
professeur conduit la progression (demande de Turquet, août 2026 — « fixer
l'ordre des exercices et obliger les élèves à suivre cet ordre », pour les
fiches qu'il crée). La règle vit dans `GENRE_DEVOIRS` (`ordre:true` sur la
famille des fiches), comme toute différence entre les deux familles — écrite
ailleurs, elle aurait fini par fuir sur les devoirs.
**Le premier exercice non fait est le PROCHAIN** : il reste ouvert, tout ce
qui vient après lui est verrouillé (carte 🔒 grisée, rang écrit sur chaque
carte), et un exercice déjà fait se refait librement — « fait » est la
définition de la carte, `noteDevoirExo().fait`. **La carte et la porte
partagent la même définition, `dmVerrouille()`** — la leçon de
`memeBrouillon()` : ce que l'écran grise, `openTestDevoir()` le refuse, parce
qu'une carte se recrée par un vieux rendu et que la porte est l'entonnoir.
**L'ordre est l'ordre du tableau `exercices`** — celui-là même que la page de
l'élève lit — et l'éditeur le montre et le règle : un ruban « Ordre des
exercices de la fiche » avec des flèches ▲▼, sous la liste des exercices. Le
piège était en Seconde : sa relecture du formulaire (`readEditorIntoDevoir`)
réécrivait `exercices` dans l'ordre du MENU (`TEST_ORDER`) — l'ordre réglé
par le professeur aurait été écrasé à chaque enregistrement, sans erreur
nulle part. Pour une fiche elle PRÉSERVE l'ordre rangé et ajoute les nouveaux
cochés à la fin ; un devoir garde l'ordre du menu, comme avant. Un contrôle
par niveau tient les quatre bords (la définition, l'écran, la porte,
l'éditeur — et le débordement sur les devoirs), éprouvé par cinq sabotages,
chacun nommé. Le piège du SCRIPT DE VUE s'est remontré au passage : recopier
le rendu de l'éditeur dans l'écran visible duplique les ids, et
`getElementById` répond la copie — la flèche semblait morte alors que la page
était juste.

**Puis la fiche 13 de la Première s'est faite dans l'ordre qu'on veut.**
Demande de Turquet (novembre 2026) : « en première pour la fiche 13 de
travail, faire en sorte que les élèves puissent faire les exercices dans
l'ordre qu'ils veulent, donc aucun exercice ne doit être verrouillé ».
La règle tient dans `dmOrdreImpose()`, l'entonnoir que lisent la carte, la
porte (`dmVerrouille`) et la phrase de l'éditeur : une fiche dont le NUMÉRO
est dans `ORDRE_LIBRE_FICHES` (`[13]`) n'impose pas d'ordre — par numéro,
comme `POUCE_FICHES`, si bien que rien n'est à régler dans l'éditeur. Le ruban
▲▼ reste : il règle l'AFFICHAGE, et sa phrase dit « aucun n'est verrouillé ».
Le contrôle des fiches (`ordreDesFiches`) sème une fiche n°13 à côté de la
fiche ordonnée et tient quatre bords — la définition, aucune carte grisée, la
page qui ne dit plus « dans l'ordre », la porte qui ouvre le dernier
exercice ; la fiche n°1 reste verrouillée, le bord opposé. Éprouvé par
sabotage (la liste ignorée) : les quatre bords rougissent, chacun nommé.

**Un devoir demande une fois chaque exercice, et tous sont ouverts.** Il a su
un temps en demander plusieurs passages et en verrouiller un tant que les
précédents n'étaient pas faits ; c'est retiré, éditeur compris (décision de
Turquet, août 2026 — le verrou des FICHES, ci-dessus, est une décision
POSTÉRIEURE et ne vaut que pour elles). La leçon reste : la liste des exercices d'un devoir est
calculée par `exercicesDevoir()`, partagée par l'écran de l'élève, le total du
devoir et le tableau du professeur — deux calculs auraient donné deux totaux.
Et un réglage retiré ne doit pas emporter les notes qu'il a produites : les
notes écrites du temps des passages portent encore un champ `passe`, que
`dmBest()` ne regarde plus. Elles comptent donc toutes, la meilleure l'emporte,
comme partout ailleurs — les ignorer aurait fait disparaître d'un devoir des
notes réellement obtenues. Un devoir enregistré alors porte encore `rep` et
`verrou` : ils sont ignorés, et le prochain enregistrement les retire. Deux
contrôles tiennent les deux bords — que le réglage ne revienne pas par
l'éditeur, et que les vieilles notes se lisent toujours.

**La note d'une FICHE se lit SUR 20 — celle d'un devoir reste en points
bruts.** Demande de Turquet (septembre 2026) : « en Première et Seconde il
faut que les notes des fiches de travail soient sur 20 ». Une fiche est une
note de classe, celle qu'on reporte dans un bulletin — « 24 / 30 » obligeait
à convertir de tête. La note est RAMENÉE proportionnellement à l'affichage
(18 points bruts sur 30 → « 12 / 20 »), et rien ne change en base : les
notes par exercice restent sur 10, et le carnet des moyennes ramenait déjà
tout sur 20 pour moyenner — cette demande aligne simplement ce que le
professeur et l'élève LISENT sur ce que la moyenne comptait déjà.
**La règle vit dans `GENRE_DEVOIRS` (`sur20:true` sur la famille des
fiches)**, comme l'ordre imposé — écrite ailleurs, elle aurait fini par fuir
sur les devoirs — et UN SEUL entonnoir convertit (`dmNoteAff`) : la liste de
l'élève, la page de la fiche et le bilan du professeur le lisent tous. Le
POURCENTAGE des badges reste calculé sur les points bruts : il est invariant
par la conversion. **Et l'écran DIT la règle** (« La note de la fiche est
ramenée sur 20 », sur la page de la fiche et le bilan) : un élève qui lit
« 12 / 20 » sous des exercices notés /10 doit savoir pourquoi — l'écran ne
dit pas autre chose que la note.
Le contrôle tient quatre bords : la conversion PROPORTIONNELLE et jamais un
plafonnement (le témoin 18/30 les distingue — plafonné dirait 18/20), la
page et sa phrase, le bilan du professeur SANS aucun point brut résiduel, et
le bord opposé — un devoir garde « 18 / 30 » partout, sans la phrase. Le
contrôle historique de la liste des fiches a été RETOURNÉ (« Note : 8 / 10 »
attendu est devenu « 16 / 20 »). Cinq sabotages, chacun rougissant en
nommant son défaut — et l'un d'eux a d'abord traversé en montrant un trou du
CONTRÔLE : le bilan porte la note de l'élève ET la moyenne, la moyenne
convertie suffisait à faire trouver « 12 / 20 » pendant que la note de
l'élève restait brute — le bilan d'une fiche ne doit plus montrer AUCUN
point brut, et c'est ce bord qui attrape l'affichage débranché de
l'entonnoir.

**L'ordre des exercices d'un DEVOIR se règle en Terminale — l'affichage,
jamais un verrou.** Demande de Turquet (septembre 2026) : « en Terminale je
n'arrive pas à changer l'ordre des exercices dans les devoirs maison comme en
1ère ». La Terminale n'avait alors pas de fiches : ses devoirs étaient sa seule
famille, et son éditeur ne réglait pas l'ordre — pire, sa relecture du formulaire
(`readEditorIntoDevoir`) réécrivait `exercices` dans l'ordre du MENU
(`TEST_ORDER`) : le piège payé par la Seconde sur ses fiches, au même
endroit — un ordre réglé aurait été écrasé à chaque enregistrement et à
chaque changement de devoir, sans erreur nulle part. La relecture PRÉSERVE
donc l'ordre rangé et ajoute les nouveaux cochés à la FIN ; le ruban ▲▼ de la
Première est porté sous la liste des exercices, et cocher un mode le met à
jour (`dmExoCoche` — sans ce re-rendu, l'exercice tout juste coché
n'apparaîtrait dans le ruban qu'au prochain changement de devoir).
**Rien d'autre n'a bougé, et c'est ce qui rend le geste sûr** : la liste de
l'élève, la page du devoir, l'énoncé papier et le carnet itèrent déjà le
tableau `exercices` — l'ordre les suit d'eux-mêmes, et `ensureDevoir()` garde
ce tableau tel quel. **Et AUCUN verrou n'en découle** : « un devoir reste
tout ouvert » (la décision d'août 2026, ci-dessus) tient — l'ordre réglé est
celui de l'AFFICHAGE, l'élève fait les exercices comme il veut, et le
contrôle exige ce bord-là aussi : aucune carte verrouillée sur la page du
devoir. Quatre bords au contrôle — la relecture qui préserve et le nouveau
coché en dernier, les flèches rendues (un ruban vidé garderait son `#dmOrdre`
et resterait vert sans ce compte), le déplacement que l'enregistrement
emporte tel quel, et l'écran de l'élève qui suit l'ordre du tableau — éprouvé
par quatre sabotages, chacun rougissant en nommant son défaut.

**Et la Seconde a suivi — le ruban vaut pour les DEUX familles, le verrou pour
une seule.** Demande de Turquet (septembre 2026) : « en seconde je souhaite
pouvoir choisir l'ordre des exercices pour les devoirs maison comme en
terminale ». Le ruban ▲▼ existait déjà dans son éditeur depuis août 2026,
mais derrière un `if(dmGenre==='fiche')` : les devoirs n'y avaient pas droit,
et leur relecture du formulaire les rabattait sur l'ordre du MENU — le piège
que les fiches avaient déjà payé, au même endroit. Les trois gardes de genre
tombent ensemble (le ruban, la relecture, `dmExoCoche`) : n'en retirer qu'une
ne tient rien — un ruban sans relecture préservante affiche un ordre que le
premier enregistrement écrase, une relecture sans re-rendu laisse l'exercice
tout juste coché hors du ruban jusqu'au prochain changement de devoir.
**CE QUI NE CHANGE PAS EST LE VERROU, et c'est tout l'arbitrage** : il vit où
il a toujours vécu, `dmOrdreImpose()` — donc `GENRE_DEVOIRS` — et ne dit oui
que sur les fiches. L'ordre réglé sur un devoir est celui de l'AFFICHAGE, et
un devoir reste tout ouvert (la décision d'août 2026 tient). **La PHRASE du
ruban suit donc `dmOrdreImpose`, jamais `dmGenre` recopié** : celle des fiches
(« un exercice ne se débloque que lorsque le précédent est fait ») posée sur
un devoir ferait croire au professeur qu'il impose un ordre aux élèves —
l'écran dirait autre chose que la règle. Les deux bords ont leur contrôle.
**Le contrôle existait et n'était ATTEINT qu'en Terminale** : `ordreDesDevoirs`
n'était appelé que par les chemins d'ABANDON d'`ordreDesFiches`, si bien que la
Seconde et la Première, où celui des fiches réussit, ne le jouaient jamais —
un contrôle écrit, vert, et jamais joué. Il est chaîné dans TOUS les chemins,
et il se déclare : `ordreDevoirs` dans `tests/profils.js` (Seconde et
Terminale), deux sources — un profil qui le déclare devant une page sans cet
éditeur rougit, un niveau qui ne le déclare pas s'affiche « non applicable »
et son bord OPPOSÉ (aucun ruban sur un devoir, l'ordre du menu) reste tenu par
le contrôle des fiches, juste au-dessus. **La Première n'est pas dans la
demande et ne change pas** — le dire vaut mieux que le taire.
**Et le contrôle CLIQUE au lieu d'appeler** : il déclenche l'événement `change`
de la case, c'est-à-dire l'attribut `onchange` que le professeur déclenche,
puis compte les rangs RENDUS dans le ruban. Le premier jet appelait
`readEditorIntoDevoir()` à la main : la garde de `dmExoCoche` ne se voyait
alors nulle part, et le sabotage qui la remet serait resté vert. Sept
sabotages, chacun rougissant en nommant son défaut — et l'un d'eux a d'abord
échoué à se poser : la lacune « le cadre de pose inséré… » est écrite au mot
près dans le profil de la Seconde ET dans celui de la Terminale, donc l'ancre
désignait deux endroits. Un sabotage se pose sur une ancre PROPRE à sa cible,
la leçon d'{antecedents-droite}, retombée dans un fichier de profils.

**Les TRAVAUX FACULTATIFS sont la seconde famille de devoirs de la Terminale —
gérés comme les devoirs, rangés à part.** Demande de Turquet (septembre
2026) : « une case "travaux facultatifs" dans la page où l'on a les cases
"choisir un exercice", "faire un devoir maison" — je peux donner une fiche de
travail comme les DM mais avec un titre ; les fiches sont gérées de la même
manière que les DM ». C'est le motif de la Seconde et de la Première
(`GENRE_DEVOIRS`), porté tel quel : même écran élève, même éditeur, mêmes
notes, même carnet — et deux CLÉS de stockage, parce que le portail lit
`valeurs.devoirs` et publierait une fiche rangée dedans ; les fiches vivent
sous `valeurs.fiches`, et `persistDevoirs()` n'écrit que la clé de SA famille.
Le préfixe de l'identifiant dit la famille (`fc_`), la carte de l'accueil mène
à `openDevoirsEleve('fiche')`, le professeur bascule par un sélecteur en tête
de l'onglet « Devoirs & travaux », et une famille vide reçoit une fiche de
départ MASQUÉE — rien ne doit paraître aux élèves avant qu'il ne l'ait voulu.
**Ce qui NE vient PAS avec : l'ordre imposé et la note sur 20.** Les deux
différences que les fiches de la Seconde et de la Première portent
(`ordre:true`, `sur20:true`) ne valent pas ici — « gérées de la même manière
que les DM » : tous les exercices ouverts, la note en points bruts. C'est le
seul endroit où les deux moitiés du projet divergent sur la même famille, et
c'est pourquoi le contrôle compare désormais DEUX sources : `tests/profils.js`
déclare, pour chaque niveau, le titre de la famille, son badge, le libellé de
la note, `ordre`, `sur20` et `compacte` (la Terminale garde sa liste
historique qui recopie les exercices), et le banc exige de la page ce que le
profil dit — une famille que la page porte sans que le profil la déclare, ou
l'inverse, rougit ; un `ordre:true` sans `dmVerrouille()`, ou un
`dmVerrouille()` sur une famille déclarée sans ordre, rougit aussi. Avant, ce
contrôle citait « Fiches de travail » et « 16 / 20 » en toutes lettres et ne
pouvait que rougir sur la Terminale ou être tu. Le mot de la famille au carnet
(`dmMoyFamille`) reste « fiche » : les travaux facultatifs SONT des fiches, et
la fonction est le même texte dans les trois fichiers.

**Un élève connecté dans un autre onglet CHASSE la session du professeur, et
la base répond 42501.** Signalé par Turquet (septembre 2026) sur la première
fiche des travaux facultatifs : « Enregistrer » dit « fait », il va voir en
tant qu'élève, ne voit pas la fiche, revient, ré-enregistre — « new row
violates row-level security policy for table "parametres" ». Deux choses,
et aucune n'était un défaut des fiches. La session Supabase vit dans le
stockage du navigateur, UNE par projet et par origine : se connecter comme
élève — dans cet onglet ou un autre, c'est le même stockage — remplace celle
du professeur, et le tableau de bord resté ouvert écrit désormais sous le
compte de l'élève : `est_prof()` dit non, PostgREST répond 42501. Et la
fiche ne se voyait pas parce qu'une fiche naît MASQUÉE — le professeur
n'avait pas coché « Afficher aux élèves », et « Fiche enregistrée ✓ » ne le
disait pas. **La page dit désormais les deux** : un refus de politique
d'accès nomme la session remplacée et le chemin du retour (la page du
professeur — jamais son nom de fichier entre guillemets, un contrôle
l'interdit hors de `quitToHome()`), en gardant le message et le code bruts ;
toute autre erreur reste brute, sans accuser la session ; et « Enregistrer »
dit si le devoir ou la fiche est AFFICHÉ aux élèves ou MASQUÉ, avec la case
à cocher. La première version (v297) avait seulement fait parler la page —
« Enregistrement impossible » nu couvrait la session, le réseau et la base
d'un même mot —, et c'est ce message qui a nommé la cause : le diagnostic
d'abord, le remède ensuite. Deux sabotages, chacun rougissant en nommant son
défaut ; un troisième essai a rougi sur le CONTRÔLE voisin, celui des
adresses vers la page d'aiguillage, et il avait raison.

**Puis la page a REDEMANDÉ le mot de passe, sans quitter l'écran — les trois
niveaux.** Signalé par Turquet (octobre 2026) : « quand je crée une fiche ou
un devoir et que j'enregistre régulièrement mes choix, au bout d'un moment il
dit enregistrement impossible ». La cause est celle du paragraphe précédent,
et elle se présente de deux façons qui se ressemblent : la session remplacée
par un élève connecté dans le même navigateur, ou le jeton d'une heure qui
n'a pas pu se renouveler (ordinateur en veille, réseau coupé) — dans les deux
cas tout marche un moment, puis chaque « Enregistrer » échoue. Et le remède
de septembre n'était que la moitié d'un remède : la Terminale DISAIT la cause
(`dmRaison`), la Seconde et la Première n'avaient jamais reçu ce texte et
disaient encore « Enregistrement impossible » nu ; et dire la cause laissait
au professeur le travail de quitter le tableau de bord, de se reconnecter,
et de REFAIRE ses cases. **Désormais toute écriture du professeur passe par
`enProfesseur()`** : on écrit d'abord — la session est presque toujours
bonne, et une vérification préalable coûterait un aller-retour à chaque
enregistrement — ; si la base refuse POUR UNE RAISON DE SESSION (42501, un
PGRST30x, un 401, « JWT expired »), une boîte (`#reconnexionModal`) redemande
le mot de passe par-dessus l'écran, les cases cochées restent, et l'écriture
repart une fois, sous la session retrouvée. Toute autre erreur remonte telle
quelle : une panne réseau n'est pas un mot de passe à redonner. « Annuler »
rend une erreur `ANNULE`, que `dmRaison()` — enfin dans les trois fichiers —
sait dire : rien n'a été écrit. La boîte a la même frontière `form` que la
connexion du professeur, identifiant offert dedans, pour que Chrome n'aille
pas chercher le sien dans une case d'exercice. **Et le garde de la Première
a gagné les deux autres niveaux** : `loadConfig()` pose `CONFIG_ERREUR`
quand la relecture a échoué, et aucune écriture ne repart sur des valeurs
par défaut — réécrire après une lecture ratée aurait effacé l'autre famille,
les cours et les réglages. `maybeSingle()` plutôt que `single()` : une table
encore vide n'est pas une erreur. La Première, elle, écrit par six portes
(`saveDM`, `newDM`, `deleteDM`, `dmRestaurer`, `poserNoteDevoir`,
`saveSettings`) qui passent chacune sous `enProfesseur` ; la Seconde et la
Terminale n'en ont que deux (`persistDevoirs`, `saveSettings`), et un
contrôle exige que chaque fonction d'écriture connue y passe. Le double de
la base a appris la politique d'accès des réglages (`window.__faux.rls`) :
écrire y exige la session d'un compte de `professeurs`, sinon 42501 — éteint
par défaut, les bancs écrivent les réglages sans session depuis toujours. Le
banc jsdom tient cinq bords (le refus ouvre la boîte sans rien écrire, un
mauvais mot de passe la laisse ouverte et le dit, le bon fait repartir
l'écriture et referme, « Annuler » n'écrit rien, une panne ordinaire
n'ouvre rien), plus le chemin réel de `saveSettings()` ; et le banc
navigateur ouvre la boîte dans un vrai Chromium, par-dessus le tableau de
bord, le curseur dedans, et tape le mot de passe comme le professeur le
tapera.

**Puis le mot de passe a été GARDÉ DANS L'ONGLET, et la boîte n'est plus que le
dernier recours.** Demande de Turquet (octobre 2026), à la question « peut-on
mémoriser le mot de passe professeur pour l'envoyer directement quand il le
faut » : « oui, mémorise le mot de passe dans l'onglet ». Il vit dans
`sessionStorage` (`CLE_MDP_ONGLET`, la même clé dans `prof.html` et les trois
pages), posé à chaque porte où le professeur le tape — l'entrée de la page
d'aiguillage (le clic sur un niveau reste dans le même onglet, le mot de passe
suit), l'écran de connexion d'un niveau, la boîte elle-même — et retiré par
« Se déconnecter » sur la page d'aiguillage, ou par la fermeture de l'onglet.
`enProfesseur()` essaie d'abord `reconnexionSilencieuse()` : une connexion
avec le mot de passe gardé, l'appartenance à `professeurs` vérifiée, puis
l'écriture repart — sans boîte. Un mot de passe REFUSÉ par le serveur s'oublie
aussitôt (il a changé), et la boîte s'ouvre ; une cadence dépassée (429) ne
dit rien sur lui, il reste. Ce que cela ouvre, dit honnêtement : le mot de
passe est lisible dans les outils de développement de cet onglet tant qu'il
est ouvert. Ce que cela n'ouvre PAS : le navigateur gardait déjà, dans
`localStorage`, un jeton qui vaut le mot de passe tant qu'on n'est pas
déconnecté — la porte existait, on n'en a pas percé une seconde. Jamais
`localStorage` pour le mot de passe lui-même (il survivrait à l'onglet), jamais
la page (le dépôt est public, un contrôle l'interdit). Le banc jsdom tient le
texte (chaque porte garde, « Se déconnecter » oublie, `sessionStorage` et
jamais `localStorage`) et le chemin (avec le mot de passe gardé, une session
d'élève se rouvre par UNE connexion, sans boîte, l'écriture passe ; un mot de
passe gardé mais refusé s'oublie et la boîte s'ouvre ; la boîte garde le mot
de passe accepté) ; le banc navigateur vérifie que le mot de passe tapé sur
`prof.html` est bien arrivé dans l'onglet du niveau, et que la session
remplacée s'y rouvre en silence, avant d'éprouver la boîte l'onglet vidé.

**L'écran du bilan ne bouge plus quand le professeur pose une note.** Demande
de Turquet (septembre 2026) : « quand je modifie une note je souhaite que la
page réapparaisse exactement au même endroit ». Poser une note redessine le
bilan, et le bilan commençait par se réduire à « Chargement… » : mesuré en
Chromium, la page tombait de 8986 à 4346 px et le défilement était ramené de
8086 à 3446 — le professeur qui notait au bas de sa liste voyait tout partir.
Le navigateur finissait par le ramener à peu près, et c'est ce « à peu près »
qui trompait : la position revenait par l'ANCRAGE de Chrome, une heuristique
qui lâche dès que l'ancre disparaît avec le contenu — jamais par la page.
**ON NE VIDE PLUS UN ÉCRAN QU'ON VA REMPLIR AVEC LA MÊME CHOSE**
(`dmAttente`) : la boîte garde son contenu pendant la lecture et ne le
remplace qu'une fois le nouveau prêt. La hauteur ne bouge pas, donc rien ne
bouge — et c'est plus sûr que de rattraper le défilement APRÈS coup, qui
suppose de savoir où l'on était alors que le navigateur l'a déjà oublié.
**Le bord OPPOSÉ compte autant** : quand l'écran va dire AUTRE CHOSE — un
autre devoir, une autre famille —, garder l'ancien contenu ferait lire les
notes du devoir 1 sous le titre du devoir 2, et l'écran dirait autre chose
que la note. C'est une CLÉ posée sur la boîte qui départage les deux cas, et
une lecture ratée l'efface — sans quoi la tentative suivante repartirait sur
son propre échec au lieu d'attendre. Les DEUX boîtes la portent, le bilan et
le carnet des moyennes juste au-dessus : n'en réparer qu'une laisserait
l'autre coincée, et le sabotage l'a montré.
**Et le champ qui a le focus le garde** : le bilan est reconstruit à chaque
note posée, et le professeur qui passe d'une note à la suivante par Tab
voyait le clavier retomber sur la page. Le champ se repère par la CLÉ sous
laquelle sa note est rangée (`data-cle`) — jamais par son rang, que le rendu
recrée — et le focus n'est rendu que s'il était DANS cette boîte : ailleurs,
il appartient à ce que le professeur vient de cliquer, et le lui reprendre
serait pire que de l'avoir perdu.
**`poserNoteDevoir` ATTEND désormais son rendu.** Sans cela elle rend la main
pendant que le bilan se redessine encore, et qui l'attend mesure l'écran
d'AVANT — le premier contrôle s'y est pris, et il accusait la page de ne pas
relire la note qu'elle venait d'enregistrer.
**Deux bancs, la répartition habituelle.** jsdom mesure SANS minuteur :
`renderDevoirResultats` s'exécute jusqu'à sa PREMIÈRE attente avant de rendre
la main, et c'est là que la boîte se vidait — on l'appelle donc sans
attendre, on regarde ce qu'elle affiche, puis on attend ; aucune course. Le
NAVIGATEUR mesure ce que jsdom n'a pas, la hauteur et le défilement : un
observateur relève la hauteur de la page à CHAQUE changement de la boîte, si
bien que l'affaissement se voit même quand il ne dure qu'un tour de boucle —
retarder le double pour le rendre visible aurait fait mesurer l'attente au
lieu de la page. Il lui faut une page HAUTE (douze élèves, trois exercices) :
un devoir d'un seul exercice tient dans l'écran, et il n'y a alors rien à
déplacer — le contrôle le dit plutôt que de passer au vert.
**Deux pièges de SONDE s'y sont montrés, tous deux du banc**, et c'est la
règle « une mesure qui accuse la page se mesure elle-même d'abord » : sans
éditeur rendu, `readEditorIntoDevoir` relit du VIDE et efface les exercices
du devoir ; et un identifiant pris hors de `TEST_ORDER` n'a pas de case à
cocher, donc quitte le devoir au premier enregistrement. Dans les deux cas la
sonde accusait la page d'un défaut qui n'était que le sien.
**ET LE CONTRÔLE DE LA POSITION EST VIVANT, ce qui ne se devinait pas** :
l'écran vidé quand même ne le fait PAS rougir — l'ancrage de Chrome rattrape
la position finale, et c'est l'AFFAISSEMENT qui nomme alors le défaut. Ce
qu'il garde est le risque que le correctif introduit : `focus()` sur une case
hors de l'écran FAIT DÉFILER la page. Le focus envoyé sur le premier champ au
lieu du bon le montre — « la ligne notée est passée de 753 à 3107 px du haut
de l'écran » — et c'est le seul sabotage qui l'atteint.
Dix sabotages en tout, chacun rougissant en nommant son défaut : sept au
banc jsdom, trois que seul le navigateur voit. Et l'un d'eux a d'abord
frappé le VOISIN : le bloc d'erreur des MOYENNES n'est pas celui du BILAN,
et le sabotage restait vert à bon droit tant que l'ancre n'était pas propre
à sa cible — la leçon d'{antecedents-droite}, retombée telle quelle.

**Et la note du DEVOIR ENTIER est une note, elle aussi.** Elle est arrivée
par une autre branche le même jour, dans le même bilan et SANS clé : le
professeur qui la tapait perdait le focus à chaque note posée — exactement le
défaut signalé un étage plus bas, sur une famille de champs qui n'existait pas
encore quand le correctif a été écrit. Elle porte donc sa clé (`@dev|<élève>`,
qui ne peut pas se confondre avec le `<élève>|<exercice>` d'un exercice) et
`poserNoteDevoirEleve` ATTEND son rendu, comme `poserNoteDevoir`. Le contrôle
s'y est pris en défaut au passage : les deux familles partagent la classe
`dm-noteinput`, et la note du devoir vient AVANT dans le bilan — le contrôle
des exercices prenait donc SA clé pour celle d'un exercice, posait une note
dans le vide et accusait la page de ne pas la relire. Il vise
`.dm-noteinput:not(.dm-notedev)` désormais, et un onzième sabotage (la clé
retirée) rougit en nommant son défaut.

**Un exercice de devoir se refait, et la page DIT que seule la meilleure note
compte.** Demande de Turquet (octobre 2026) : « pour les devoirs maison, quand
un élève a fini, lui laisser la possibilité de le refaire et de ne compter que
la meilleure des notes ». Le CALCUL le faisait déjà, sur les trois niveaux :
aucun exercice fait ne se verrouille, chaque essai est enregistré, et la note
retenue est la meilleure — `dmBest()` côté élève, `dmMeilleur()` côté
professeur, et le meilleur des deux modes par `noteDevoirExo()`. Ce qui
manquait était la PHRASE : la page du devoir disait « Ton résultat se met à
jour à chaque essai », ce qui se lit « le dernier essai remplace le
précédent » — l'élève qui avait 9 n'osait pas refaire, de peur d'avoir 4.
Elle dit désormais « tu peux refaire chaque exercice autant de fois que tu
veux, seule ta meilleure note compte », en gras, sur la page du devoir comme
sur celle de la fiche (même calcul, même règle). La note POSÉE par le
professeur en Terminale prime toujours, refaire ne la change pas : c'est son
choix, et il n'a pas bougé.
**Le contrôle tient la phrase ET le calcul** (`meilleureNoteCompte`, banc
principal, les trois niveaux) : un essai à 90 % puis un PLUS RÉCENT à 40 %
laissent 9 / 10 sur la page et dans la liste, la carte de l'exercice fait
reste ouvrable, la phrase est écrite et l'ancienne a disparu. Le bord opposé —
un seul essai à 40 % s'affiche 4 / 10 — prouve que la page lit bien les
résultats : sans lui, un 9 venu de n'importe où passerait le contrôle.

**Un brouillon étiqueté d'un devoir vaut une NOTE PROVISOIRE — et le bilan le
dit « en cours ».** Signalé par Turquet (octobre 2026) : « en Seconde je n'ai
quasiment aucune note pour les fiches de travail alors qu'ils ont travaillé en
classe » — et « ils l'ont fait dans la fiche pourtant ». Le code
d'enregistrement était juste de bout en bout : depuis la fiche, chaque chemin
(fin normale, pause, tous les exercices Python) écrivait l'identifiant de la
fiche dans la note. Ce qui manquait n'était pas l'étiquette, c'était la FIN.
Pendant un exercice, la page écrit un brouillon automatique en base — la ligne
« en pause » de `recoveryPayload()`, étiquetée du devoir, avec le score en
cours, le tirage et les réponses validées. Une vraie note n'était écrite qu'à
deux moments : « Voir mes résultats » à la dernière question, ou le bouton
« Pause », qui pose une note partielle. Un élève qui ferme l'onglet à la
sonnerie ne passe par aucun des deux : quarante minutes de travail, un
brouillon qui le prouve, et la fiche disait « — / 20 ». Sur des exercices
Python, longs, à une ou deux questions, c'était la majorité d'une classe.
Pire : la légende du bilan disait « nombre d'exercices commencés » alors
qu'il ne comptait que les terminés — et l'export CSV écartait les brouillons
aussi, si bien que le professeur n'avait AUCUN moyen de voir le travail en
cours.
**La règle est celle de la pause, à un détail près** : un brouillon où rien
n'est validé ET aucun point gagné ne reçoit rien ; sinon le score en cours sur
le barème ENTIER. Le détail : une question à plusieurs parties (Python) ne
range sa réponse qu'à la dernière partie, mais son score avance à chaque
partie juste — un point suffit donc, là où la pause exigeait une réponse
rangée
(`dmNoteBrouillon`, le barème de chaque niveau : `maxScore` en Seconde, le
nombre de questions ailleurs — exactement ce que lit son `finishTest`). La
ligne rendue est une COPIE marquée `enCours`, la ligne de la base ne bouge
pas. **UN SEUL entonnoir, `dmCandidat`**, dit quelle ligne compte pour un
exercice d'un devoir dans un mode : l'écran de l'élève (`dmBest`) et le bilan
du professeur (`dmMeilleur`, texte identique dans les trois fichiers) le
lisent tous deux — deux définitions auraient donné deux notes. La copie morte
de la Première (`dmBestFor`, jamais appelée, l'ancienne règle recopiée) est
partie.
**L'ordre imposé des fiches ne s'en contente pas.** `noteDevoirExo` rend
maintenant `termine` (un essai mené au bout, ou mis en pause par le bouton) à
côté de `fait`, et `dmVerrouille` lit `termine` : un brouillon sur le premier
exercice ne débloque pas le deuxième. Sans cela, le verrou se serait ouvert
en silence à la première réponse validée — le bouton « Pause » ouvrait déjà,
mais il se clique. Et `provisoire` dit que la note retenue vient d'un
brouillon : l'élève lit « Note provisoire : 6 / 10 », le professeur une
cellule « Entr. en cours · 3/5 q · 60% » en pointillé, et la légende du bilan
dit la règle. En Terminale, une note POSÉE n'est jamais provisoire.
**Le contrôle tient les quatre bords** (`brouillonProvisoire`, banc principal,
les trois niveaux) : l'élève lit la note provisoire et un brouillon vide ne
reçoit rien ; le professeur lit la même note et « en cours » ; le verrou
reste fermé ; et le bord opposé, une note TERMINÉE à 80 % l'emporte et n'est
plus dite provisoire. Les brouillons déjà en base comptent dès la mise en
ligne : aucune réparation à jouer, la règle les relit tels qu'ils sont.

**La note enregistrée est celle qui s'affiche — et un banc la tient PARTOUT
(octobre 2026).** CLAUDE.md la rangeait parmi les trois règles « qui ne se
vérifient pas encore partout » : le contrôle des cases justes compare ce que
la page PEINT, il ne relit pas ce qui part en base. Turquet a demandé de la
tenir ; `tests/notes.js` le fait, sur CHAQUE exercice du menu des trois
niveaux (`npm run test:notes`, un travail « notes » par niveau dans
l'action). Chaque exercice est lancé par l'entonnoir de production d'un
devoir (`lancerDevoirExo`), dans un devoir posé en mémoire — deux questions,
un plafond de soutien réglé à 7, ni le défaut ni le maximum, pour qu'« ignorer
le réglage » et « le lire » ne se confondent pas —, puis mené sur une copie
vide jusqu'à « Voir mes résultats ». Juste avant ce clic, la séance est
rendue NON TRIVIALE : première réponse juste, dernière à 2 cases justes sur
7 ; une note 0/N partout ne mesurerait rien, les arrondis ne mordent que sur
des fractions. Le mode de la fin tourne d'un exercice à l'autre :
entraînement, soutien, évaluation.

**La fin directe.** Une copie vide n'atteint pas toujours la fin : une colonne
veut être coloriée, une rédaction refuse d'être vérifiée vide, une table de
multiplication se joue au clavier contre la montre. Là, le banc appelle
lui-même la fonction de fin de l'exercice, sur la même séance synthétique.
Laquelle : celle que le profil nomme (`notes.finDe`, rangé par fonction —
les familles qui partagent un moteur rangent leur identité sur `test.qId`,
`startAUGQ('diminuer-depart', …)`, et leur `finishAUGQ` n'écrit que
l'identifiant de la famille) ; sinon la SEULE `finish…()` qui écrit
l'identifiant en toutes lettres ; sinon celle du niveau (`notes.finDirecte`,
`finishTest`). Une fin mal choisie ne passe pas inaperçue : elle range la
note sous un autre identifiant, et le juge le dit. Bilan de la première
passe complète : Seconde 197 exercices sur 197 (69 par la fin directe),
Première 67 sur 67 (35), Terminale 52 sur 52 (17). `notes.horsAtteinte` est
vide aux trois niveaux.

**Ce qu'il a trouvé : 34 écarts en Terminale, aucun ailleurs — mais pour une
raison qui n'était pas une bonne nouvelle.**
* **Un double arrondi, sur TOUS les exercices d'entraînement.** `finishTest`
  calculait la note sur 10 à partir des points acquis, et le pourcentage
  enregistré à partir de la note DÉJÀ arrondie au centième : un exercice juste
  et un à 2 cases sur 7, sur 2, s'affichait « 6,4 / 10 » et se relisait
  partout ailleurs « 6,5 / 10 ». Le pourcentage part maintenant des points
  acquis, et l'écran lit le pourcentage (`note10 = pct / 10`) : un seul
  arrondi pour l'écran et pour la base.
* **Le soutien promettait une note que le carnet ne donne pas.** L'écran de
  fin affichait « 8 / 10 » ; `noteDevoirExo` en tire 80 % × 5 = 4 / 10.
* **{etude-convexite} et {etude-algo-convexite} enregistraient 35 / 1 et
  20 / 1.** Une étude de fonction compte ses CASES (`test.maxScore` = 102,
  « une étude de deux pages ne vaut pas un point », journal 14) : `test.score`
  y vaut le nombre de cases justes, et `finishTest`, qui note sur le nombre
  de questions, le rangeait tel quel dans la colonne `score` d'un total d'UN
  exercice. Le premier correctif fut le mauvais : réécrire `test.score` en 0
  ou 1 dans les études — le banc navigateur et le banc jsdom l'ont refusé
  d'une voix, des dizaines de contrôles y lisent la note EN CASES (« la copie
  de la fiche vaut 102 », « trois fautes valent 99 »), et ils avaient raison.
  La correction est dans la FIN : `parfaitsDe()` lit les exercices parfaits
  sur les réponses quand le barème du démarreur n'est pas d'un point par
  exercice (`maxScore` ≠ nombre de questions) ; les cases, elles, comptent
  par le crédit partiel de la réponse (`ptsExo`). Sans elle, la nouvelle
  borne du crédit partiel (`acquisDe`, jamais moins que les parfaits) aurait
  compté 100 % pour 35 cases sur 102. La NOTE DE PAUSE, qui relisait le même
  score brut, avait enregistré « 2700 % », relu « 270 / 10 » par le devoir ;
  elle et la note provisoire passent par `parfaitsDe` aussi.
* **Les historiques affichaient « 4 / 5 » à l'élève qui avait lu « 4,5 / 5 »**
  — la colonne `score` compte les exercices parfaits, la note est dans
  `details.note`. `noteDe(r)` la lit, avec le score pour les lignes d'avant ;
  l'export CSV aussi.

**Et la Seconde et la Première ne mentaient pas — parce qu'elles ignoraient
le crédit partiel des deux côtés.** Chaque question y montre sa note sur 1
(« 0,6 / 1 — 3 cases justes sur 5 », `afficherNoteExo`), mais la note finale
ne comptait que les questions parfaites : une séance à 4,6 / 5 question par
question s'enregistrait ET s'affichait 4 / 5. Cohérent, et faux. Turquet a
tranché trois questions (octobre 2026) :
1. **Le crédit partiel compte aux trois niveaux** — SUSPENDU en Seconde et en
   Première avant sa mise en ligne, voir plus bas. `noteFin()` (Seconde,
   Première) fait ce que faisait déjà la Terminale : la somme des `ptsRep`,
   jamais moins que les questions parfaites, jamais plus que le barème. Le
   score entier reste celui des questions parfaites ; la note part dans
   `details.note`, le pourcentage en découle. Les 38 fonctions de fin de
   chaque niveau (toutes sauf `tmFinir`) passent par elle. **Le partiel ne
   compte que là où une question vaut un point** (`acquisDe`, quatrième
   argument) : un barème posé par le démarreur (`test.maxScore`, les
   questions à plusieurs parties de Python) compte déjà ses parties dans le
   score. La note provisoire d'un brouillon (`dmNoteBrouillon`) et la note de
   pause de la Seconde suivent la même règle.
2. **L'écran de fin du soutien montre la note plafonnée** : « 4 / 10 », et
   dessous « En soutien, cet exercice compte pour 5 points sur 10 au plus »
   (`noteSoutienFin`, `plafondSoutien()` — le plafond de `dmReglageExo()`, 5
   hors devoir, exactement ce que lit `noteDevoirExo`). La carte de choix du
   mode le disait déjà (« Ne compte que pour 5 points ») ; l'écran de fin le
   contredisait.
3. **La note de pause et la note provisoire de la Terminale comptent le
   partiel**, bornées par le barème : plus de 270 / 10.

**Le contrôle tient ses bords, et les DIT.** Un exercice qui n'atteint pas sa
fin rougit s'il n'est pas déclaré (`notes.horsAtteinte`, raison comprise) ;
une déclaration qui ne sert plus rougit aussi, comme une fin déclarée pour un
exercice absent du menu. Il exige des notes non triviales sur au moins la
moitié des exercices menés : s'il n'en mesure aucune, il ne mesure rien.
**Le crédit partiel** se mesure partout où une question vaut un point : la
note enregistrée doit valoir 1,29, pas 1 ; les tables de multiplication s'en
dispensent (`notes.sansCreditPartiel` — un produit est su ou ne l'est pas),
et une dispense qui compte quand même rougit.

**Deux pièges du banc, chacun pris par un de ses bords.** `test` est un `let`
de la page, PAS une propriété de `window` : la première version injectait la
séance non triviale dans `window.test`, c'est-à-dire nulle part, et la fin
directe répondait « pas de séance ouverte » sur tout exercice — le bord
« chaque exercice atteint sa fin » l'a montré au premier passage. Et les
notes non triviales n'étaient comptées que sur les exercices SANS écart :
34 écarts en Terminale faisaient croire à un banc qui ne mesurait rien ; le
compte est désormais indépendant du verdict.

**Éprouvé par sabotage, chacun rougissant en nommant son défaut**
(`NOTES_EXERCICES` restreint le banc à quelques exercices, et le dit) : un
pourcentage enregistré décalé d'un point dans `finishFP` (« l'écran affiche
64 %, 65 % en base ») ; l'appel à `noteSoutienFin` retiré de l'écran de fin
(« en soutien, l'écran affiche 64 % au lieu de la note plafonnée, 4,5 / 10,
plafond 7 ») ; `acquisDe` qui ne compte plus le partiel (« note 1 / 2, le
crédit partiel vaudrait 1,29 », sur les trois exercices) ; le double arrondi
de la Terminale remis en place (« l'écran affiche 6,4 / 10, la base relira
6,5 / 10 ») ; une dispense de crédit partiel sur un exercice qui le compte,
et une dispense d'atteinte sur un exercice qui atteint sa fin ; et le banc
privé de sa séance non triviale (« 0 non triviale(s) sur 3 note(s) »). Un septième remet la colonne `score` sur
`test.score` dans `finishTest` : « etude-convexite — score 34 sur 1 en base ».
**Et le banc avait un angle mort, que ce défaut a montré** : sa séance non
triviale RÉÉCRIVAIT `test.score` (le nombre de réponses justes), effaçant
l'unité de l'exercice — un score en cases redevenait un score en questions,
et le défaut se cachait derrière le banc chargé de le trouver. Il l'AJUSTE
désormais d'un écart (+1 pour la réponse rendue juste, −1 pour celle rendue
fausse), sans en changer l'unité. **Un huitième a trouvé un trou du banc lui-même** : une dispense posée sur
« derivees », identifiant absent du menu de la Terminale, ne dispensait rien
et passait en silence — une déclaration qui survit à un renommage sans que
rien ne le dise. Toute déclaration du profil (`finDe`, `horsAtteinte`,
`sansCreditPartiel`) doit désormais nommer un exercice du menu, et ce bord-là
a été éprouvé à son tour.

**Puis la relecture adversariale de la pull request a SUSPENDU le crédit
partiel en Seconde et en Première, avant sa mise en ligne.** L'action était
verte, les trois bancs aussi ; une relecture à cinq angles, chaque constat
mis à l'épreuve par un sceptique qui le REPRODUIT dans un vrai Chromium, a
confirmé huit défauts sur neuf. Le cœur : le compte de cases de
`ptsEcran()`, écrit pour la note AFFICHÉE sous chaque question en
entraînement, ne tient pas comme base d'une note ENREGISTRÉE.
* **Les lignes vraies d'une feuille de calcul libre comptent comme cases
  justes.** Les `…PeindreLignes` peignent en `ok` toute égalité vraie en
  arithmétique, sans rapport avec la réponse : cinq lignes « 1 = 1 » par
  question, aucune question juste — 80 % enregistrés ({pourcentages-problemes},
  {synthese-pourcentages-redigee}, les synthèses libres, le devoir blanc).
* **Hors entraînement, une case laissée vide sort du dénominateur** : `mark()`
  ne peint pas une case vide, et `corTrainDec`/`corTrainFrac`, qui la
  remplissent en `sol`, ne servent qu'en entraînement. Quatre conversions
  justes sur neuf cases, le reste vide, en évaluation : 75 %, là où main
  donnait 0 %. Laisser vide rapportait plus qu'écrire faux.
* **Les retenues facultatives comptent**, et la retenue recopiée en bas d'une
  soustraction deux fois : une copie sans un seul chiffre du résultat, 38 à
  42 %.
* **Une pause après « Vérifier » fait compter la même question deux fois** :
  `snapshotTest` ne range pas `locked`, la reprise rouvre la question
  vérifiée, et la seconde vérification pousse une seconde réponse.
  `acquisDe` additionne sans rattacher une réponse à sa question : quatre
  reprises d'une question à 4 cases sur 5, 100 %.
Aucun de ces défauts ne se voyait au banc des notes : sa séance non triviale
pose elle-même le crédit des réponses. Il fallait la relecture pour regarder
COMMENT la page le calcule. **La décision prise ici** : cette pull request
part avec le crédit partiel de la Seconde et de la Première SUSPENDU — un
seul interrupteur, `CREDIT_PARTIEL_FIN`, dont le commentaire dit pourquoi ;
la note y reste celle des questions parfaites, comme sur main —, et le banc
le tient (`notes.creditPartielSuspendu`) en vérifiant l'INVERSE : aucune
note ne compte le partiel. Rendre le compte de cases sûr (les feuilles, les
cases vides, les retenues, la pause) puis lever la suspension est l'affaire
d'une seconde pull request. **La Terminale compte le partiel depuis plus
longtemps, avec son propre `ptsEcran`** : les mêmes questions s'y posent, et
la seconde pull request les y regardera — ce ne sont pas des régressions de
celle-ci.

**Trois autres constats ont été corrigés ici.** Les lignes de pause à
« 3600 % » déjà écrites en base par la Terminale jusqu'à la v385 donnaient
encore 360 / 10 à l'exercice et le maximum au devoir entier : la correction de
l'écriture ne les touchait pas. `noteDevoirExo`, l'entonnoir de toute note de
devoir, borne désormais le pourcentage à 0–100 à la LECTURE, et `noteDe` un
vieux score au total. Et deux trous du banc lui-même : la fin directe
rattrapait N'IMPORTE QUEL échec — un exercice qui plantait au démarrage, ou
dont « Voir mes résultats » n'enregistrait rien, était compté « mené », vert
(sabotage du relecteur : `nextASPQuestion` renvoyée au menu, banc vert) ;
elle ne rattrape plus qu'une copie qui refuse de se valider (« bloqué : … »).
Et une séance d'UNE question forçait sa seule réponse à « juste » — 100 %,
crédit partiel jamais mesuré, précisément sur les études de fonction dont
toute la note est du partiel ; elle reçoit maintenant sa réponse à 2 cases sur
7, et la Terminale mesure le partiel sur ses 52 exercices. Un exercice qui se
clôt sans « Voir mes résultats » (le calcul mental : un minuteur enchaîne)
n'a pas pu recevoir la séance du banc : il se déclare (`notes.sansSeance`).
Les trois bords neufs, éprouvés à leur tour : la fin de l'addition posée
renvoyée au menu (« clic sur « Voir mes résultats » sans écran de fin », rouge
au lieu d'un vert rattrapé) ; `CREDIT_PARTIEL_FIN` remis à vrai en Première
(« note 1,29 / 2 alors que le crédit partiel est suspendu ») ; et `acquisDe`
qui ignore le partiel d'une séance d'une question en Terminale
(« etude-convexite — note 0 / 1, le crédit partiel vaudrait 0,29 »).


**Puis l'inventaire a compté les cases de la Terminale, où le crédit partiel
est en ligne** (octobre 2026). Sept lecteurs ont relu chaque correction des
trois niveaux, dans un vrai Chromium, pour préparer la levée de la suspension ;
la Terminale passait d'abord, parce que son crédit partiel compte DÉJÀ.
* **Ses cases facultatives comptaient.** u, v, u′, v′ (`.dexp-facblock` :
  {derivee-exp-2}, {derivee-exp-quotient-2}, {etude-exponentielle}) étaient
  peints puis comptés par `ptsEcran` : une dérivée FAUSSE avec u, v, u′, v′
  justes valait 0,75 point, quand le commentaire de ces écrans promet
  « aucune influence sur la note ». Ils en sortent — 0,75 tombe à 0.
* **Ses miroirs comptaient en plus de la case qu'ils recopient** (`.dq-mirror`) :
  au {derivee-exp-quotient}, la saisie du dénominateur pesait trois fois, juste
  comme fausse ; à l'{etude-quotient}, deux fautes fantômes à chaque copie
  imparfaite (33 cases au lieu de 31). Ils en sortent.
* **La feuille de l'étude exponentielle est une réponse, et ne comptait pas** :
  la page annonçait « n / 47 » et comptait 50 cases, dont les quatre
  facultatives, sans la feuille. Elle compte désormais une fois, avec le
  verdict de la dérivée (`pts-case`, bleue ou rouge), comme celle du
  {suite-variation-recurrence} — 47.
* **Une copie blanche ne gagne rien** (décision de Turquet, octobre 2026) : aux
  limites graphiques, l'équation d'une asymptote attendue dont l'élève n'a pas
  ouvert la zone n'était pas comptée — le dénominateur dépendait de son choix.
  Elle compte maintenant comme une case non juste, sans couleur (`.pts-vide`,
  que `ptsEcran` lit).
* Les études de convexité rangent aussi `justes` à côté de `pts` et `cases`.
`ptsEcran` exclut donc `.pose-fac, .dexp-facblock, .dq-mirror, .hors-note`
(cette dernière : toute autre case peinte qui n'est pas une réponse), et compte
`.pts-vide`. **Un contrôle commun aux trois niveaux le tient** (banc principal,
section 4, « le crédit partiel ne compte que les réponses ») : il pose à
l'écran une réponse juste, une fausse, une montrée, une attendue non ouverte,
et quatre champs peints qui ne sont pas des réponses — attendu, 1 juste sur 4.
La Seconde et la Première, dont le crédit partiel reste suspendu, s'y déclarent
(`notes.creditPartielSuspendu`), et la déclaration rougira dès que leur compte
sera sûr. Éprouvé en remettant les miroirs dans le compte : « ptsEcran()
compte 2 juste(s) sur 5 case(s), au lieu de 1 sur 4 ». Deux sous-comptes de la Terminale restent pour la pull request
suivante, parce que la note y est trop BASSE et non gonflée : les réponses a)
et b) du {tvi-lecture-graphique}, qui ne comptent jamais, et les feuilles de
{derivee-exp-2} et {derivee-exp-quotient-2}, qui sont la réponse notée et
valent donc déjà 0 ou 1.

**Le DM sur papier se télécharge en PDF, sans aucune aide — et le professeur
reçoit le même** (Terminale, demande de Turquet, octobre 2026 : « quand un élève
demande un DM en version papier, donner un PDF avec uniquement l'énoncé et les
questions, sans aucune aide de plus ; l'élève doit pouvoir le télécharger pour
l'imprimer ; moi le professeur je reçois un message avec ce document »).
Le bouton de l'écran papier est devenu « 📥 Télécharger mon énoncé en PDF » :
la confirmation dit que le professeur en recevra le même exemplaire, la ligne
part dans les signalements (le « message » du professeur, inchangé), PUIS le PDF
se prépare et se télécharge ; « Télécharger à nouveau » le rend sans le refaire.
Côté professeur, la ligne « 📄 devoir sur papier » gagne « 📥 PDF de l'énoncé »,
et l'écran de l'énoncé un bouton de téléchargement.
**Le fichier n'est pas stocké, il est REFAIT** : le seau des captures n'accepte
que des images (migration 007), et l'ouvrir aux PDF demandait une migration à
jouer à la main. Le PDF du professeur sort du tirage exact envoyé, par le même
capteur (`dmEnonceHTML`) et le même rendu (`dmePdfFabriquer`) que chez l'élève.
**Le PDF est la photo de l'écran papier** : un titre (devoir, exercice), le
prénom, puis les questions. html2canvas rend chaque question en image, jsPDF les
pose sur des pages A4 — une question ne se coupe que si elle dépasse une page,
et alors sur une RANGÉE BLANCHE (`dmePdfCoupe`) : une coupe franche passait au
milieu d'une ligne de texte. La première question commence sous l'en-tête,
réduite jusqu'à 85 % s'il le faut, ou tranchée : sans quoi seize exercices à
une seule longue question (le 4.3.4, les suites…) laissaient une page 1 qui ne
portait que le titre.
Les deux bibliothèques (cdnjs, versions exactes) ne se chargent qu'au premier
PDF. **Piège** : html2canvas sérialise un SVG SEUL, sans la feuille de styles —
une courbe stylée par sa classe sortait noire et pleine ; les styles calculés
de chaque élément de dessin sont écrits dans son `style` avant le rendu.
**« Sans aucune aide »** se tient dans le capteur, donc partout à la fois (écran
papier, PDF, vue du professeur) : `DME_AIDES` retire indices (`[class*="hint"]`),
exemples de rédaction, liste de ce qui est attendu, notes de clavier, jetons et
modes d'emploi ; une aide écrite au milieu d'une phrase d'énoncé se marque
`<span class="aide-ecran">` (le « Rappel » de la formule de la tangente au
{tangente-exp}, « c'est l'IA qui lit ta rédaction »). Ce qui reste est la
structure de l'exercice — les étapes guidées d'une démonstration à compléter
SONT ses questions. Tenu par le banc principal (le « Rappel » absent, le bouton
du professeur présent) et par le banc navigateur, section 6 sexies ter : le PDF
réellement téléchargé (en-tête, pages) chez l'élève puis chez le professeur, les
bibliothèques servies depuis `node_modules` à la version que la page demande.
**Deux défauts de l'écran papier lui-même se sont vus en ouvrant les PDF**, et
ils étaient là avant : les pointillés avaient une largeur fixe (90 px) quelle
que soit la case remplacée, ce qui déplaçait tout ce qui l'entoure — ils
prennent maintenant la taille mesurée de la case, et une ligne de calcul
devient une vraie ligne d'écriture ; et l'ARBRE de probabilités n'avait pas de
branches — elles se dessinent à l'image suivante (`apfSuivreTraits`), après la
photo : `dmEnonceHTML` les pose avant de photographier (`apfTraits`). Les
pointes de flèche restent absentes (une photo ne porte aucun id, et le
`marker` en est un). **Le rendu se fait dans un cadre à part** (`dmePdfCadre`,
1 280 px de large pour que les règles `@media` soient celles d'un ordinateur
sur tous les appareils) : html2canvas recopie tout le document à chaque appel,
et dans la page une question coûtait la page entière — de 4 s à près d'une
minute à mesure que la séance avançait. Dans le cadre : 2 à 8 s pour tout le
PDF. Éprouvé sur les 63 exercices du menu qui savent s'énoncer sur papier (le
64e, {arbre-probabilites-bac-types}, le dit et rend le choix des modes, comme
avant).

**Puis le papier n'a plus gardé que l'ÉNONCÉ — et il tient deux fois moins de
place** (Terminale v423, Turquet, octobre 2026, devant le PDF du 5.6.1 : « dans
le pdf il y a encore l'aide à la résolution de l'énoncé, je ne veux que les
énoncés ; est-il possible que cela prenne moins de place, car c'est un PDF à
imprimer »). Retirer les aides NOMMÉES ne suffisait pas : en Terminale,
l'exercice guide par sa FORME — « lim Uₙ = … car … », la chaîne d'égalités à
compléter, le tableau dont il ne reste qu'à remplir les cases. Trois passes,
dans `dmEnonceQ`, sur l'écran affiché (elles lisent `getComputedStyle`) :
* **toute LIGNE qui porte une case part** — la ligne est le plus proche bloc
  qui n'est pas DANS un élément en ligne (le numérateur d'une fraction est un
  bloc ; s'y arrêter laissait « = × − × ») ; un tableau à compléter part entier ;
  garde : une « ligne » qui contient l'énoncé, un vrai dessin (`dmeFigure` : un
  svg de plus de 80 × 60 px — une parenthèse étirée n'en est pas un), une case à
  cocher ou un `.dme-garde` n'est pas une ligne, seule la case part ;
* **le texte FIXE du guidage part** (« On pose : », « Hérédité — on suppose… »,
  « Avec f(x) = …, on a : ») : une ligne sans case ne reste que si elle POSE
  quelque chose — une question (`DME_QUESTION` : une lettre « a) », « 2. »,
  « (3) », ou un verbe de consigne), une donnée (« Soit… », « On donne… ») — ou
  si elle porte un dessin, un tableau de données, un programme ; une ligne
  presque sans lettres (« ⟺ y = », « ; ; ») part toujours ; un conteneur qui
  mêlait texte fixe et cases est jugé APRÈS le départ de ses lignes ;
* **ce que l'écran dit et que le papier tait se marque** : `aide-ecran` (« en
  complétant », « Compléter : », « clique successivement… »), et ce que seul le
  papier dit, `papier-seul` (caché à l'écran) : là où la question n'existait que
  par ses cases, une consigne de copie la remplace — limites graphiques (une
  question par borne, le tableau à dresser au 2.3), droites horizontales et
  verticales, tangente lue sur le graphique, nombre de solutions, signe du 1er et
  du 2nd degré, signes et variations, suite arithmétique/géométrique, conjectures
  du 5.2.3, points à marquer au 3.5. `.dme-garde` protège ce qui doit rester :
  les formules du 6.1.4, les termes affichés du 5.2.3, les propositions du 5.4.1.
**La place** : ni cadre de carte ni étiquette « Énoncé » sur le papier, un filet
entre les questions, « Question 3 » au lieu de « Question 3 / 8 », le rendu à
880 px pour 186 mm (le texte imprimé à ~10 pt) : le 4.2.2 passe de 3 pages à 1,
les huit questions du 5.6.1 tiennent sur une page et un tiers. **Un dessin perdait ses id** — la règle « une photo ne porte
aucun id » vidait les `clipPath` et les marqueurs : les branches de l'arbre
n'avaient plus de pointes. Les id INTERNES à un svg sont renommés (suffixe
unique, `url(#…)` et `href` compris). Et html2canvas dessinait la courbe des
limites graphiques coupée de moitié : chaque svg devient une IMAGE de sa taille
affichée avant le rendu (`dmePdfSvgEnImages`). Restent, nommés : l'énoncé du
4.3.1 et du 4.1.6 parle encore d'un « tableau ci-dessous » qu'il ne montre plus
(la consigne se lit « dresse le tableau »), et l'heuristique ne connaît que les
63 exercices relus — un exercice ajouté demain se relit sur son PDF (le banc
navigateur, section 6 sexies ter, tient le 5.6.1 et le 4.2.2).

**Puis le papier du DM n°10 a gardé les restes de la chaîne, et un cadre bleu
en travers de l'énoncé** (signalé par Turquet, novembre 2026, sur le 7.1.1 —
les coordonnées lues dans l'espace). Deux défauts, aucun propre à l'exercice.
*Les restes* : `dmeLigneDe` cherche la LIGNE d'une case par l'affichage
CALCULÉ, et l'enfant d'une rangée flex est « blockifié » par le navigateur —
le groupe `.epc-grp`, écrit `inline-flex` dans la phrase, s'y lit `flex` et
passait pour une ligne à lui seul : le papier retirait chaque case avec son
groupe et gardait « et », les barres « ‾2 ; ‾2 ; ‾2 », la colonne « B − A »,
« AB = = ». La ligne se cherche maintenant par l'affichage ÉCRIT
(`dmeDisplayEcrit` : le parent rendu bloc le temps d'un calcul de style, puis
rendu tel quel). Le premier essai — « tout enfant d'une rangée flex est en
ligne » — était trop large : il prenait aussi une COLONNE de mise en page (la
figure à gauche, les questions à droite du 6.2) et le papier du `svd` y
regagnait une ligne à cases ; la comparaison avant/après des 78 exercices de
la Terminale l'a montré, et seuls deux exercices changent avec le critère
retenu, tous deux vers la règle : le 7.1.1, et le cube en quatre parties
(`ecd`), qui perdait de plus ses sous-questions k) à n) — `DME_QUESTION` ne
reconnaissait que les lettres a) à j). Il les reconnaît toutes ; et le cube
NOMME sur le papier les vecteurs, droites et longueurs que l'écran ne
nommait qu'en tête des lignes à cases (`papierSeul`), son mode d'emploi du
clic (`.ecb-aide`) rejoint `DME_AIDES`. *Le cadre* : le trait au marqueur
(`#cadres-marqueur`, octobre 2026) est une image de fond posée EN LIGNE sur la
carte de l'écran, mesurée pour l'écran ; le clone la gardait, et le style en
ligne l'emportait sur `.dme-corps .card{background:none}`. Le capteur retire
`.marque` et son dessin. Deux contrôles au banc navigateur (6 sexies ter) :
aucun élément de l'énoncé papier ne porte le cadre, et le 7.1.1 est un second
témoin du guidage (ni « = », ni « ; », ni « − » hors des dessins).
Et l'envoi refusé — « new row violates row-level security policy for table
"signalements" » — se NOMME : la règle n'accepte la ligne que si le compte
connecté est celui de l'élève, et `raisonRefusEleve()` relit la session pour
dire laquelle des trois causes connues est en jeu (plus de session ; la
session d'un AUTRE compte — le professeur connecté dans un autre onglet du
même navigateur, une seule session par navigateur ; ou la bonne session et
une fiche dé-reliée, `supabase/relier-comptes.sql`). Ce qui reste à la main :
savoir, sur le poste de Turquet, laquelle des trois était la bonne.

**Fusionner les deux comptes d'un même élève — la meilleure note par exercice
ET par mode.** Demande de Turquet (octobre 2026) : « en seconde regrouper les
deux comptes Clément en un seul compte au nom de "DELMONT Clément", en ne
prenant que les meilleures notes de chaque exercice si ils concernent une fiche
ou un DM ». `supabase/fusionner-eleves-2nde.sql` se colle dans l'éditeur SQL.
La règle est celle de la page, pas une autre : `dmMeilleur`/`dmBest` gardent le
plus haut pourcentage par exercice d'un devoir DANS UN MODE, et
`noteDevoirExo` compare ensuite le soutien (plafonné) à l'entraînement. Ne
garder qu'une ligne par exercice, tous modes confondus, aurait changé la note
— un soutien à 90 % écrasant un entraînement à 80 % ; le fichier garde donc la
meilleure de CHAQUE mode, et le carnet affiche après la fusion exactement ce
que la page aurait calculé sur les deux comptes réunis. Les notes posées à la
main vivent dans les réglages, sous « élève|exercice » : elles se réécrivent
au compte gardé, la plus haute l'emportant. Les pauses ne sont pas des notes :
une par exercice, mode et devoir, la plus récente. Tout ce qui est écarté est
COPIÉ d'abord dans `archives.fusion_eleves`, un schéma que PostgREST ne publie
pas — une table neuve dans `public` aurait été lisible par `anon` (les `grant`
d'office tiennent jusqu'au 30 octobre). Le compte gardé : celui qui a travaillé
le plus récemment, dont l'élève a le code en tête. Le compte de connexion de
l'autre est supprimé APRÈS la ligne de l'élève — `user_id` est en
`on delete cascade` : dans l'autre ordre, la suppression emportait la ligne,
et ses notes avec. Un motif qui désigne autre chose que deux comptes s'arrête
en rouge, en les nommant, sans rien bouger (« Clémentine » contient
« clement »). Le banc de la base (section 7) l'éprouve : sabotage du
partitionnement par mode et de la réécriture des clés, trois rouges.

**Le bilan de la classe et le détail par élève se rangent en COLONNES quand
l'écran le permet** (demande de Turquet, octobre 2026 : « utiliser plusieurs
colonnes si c'est possible en fonction des écrans pour réduire la hauteur de
la page »). Devoirs maison et fiches de travail, les trois niveaux.
Le tableau du bilan passe par `dmEnColonnes(box, entete, lignes, largeurMin,
parCol)` — même texte dans les trois fichiers, rangé dans le moteur des
moyennes que le banc compare au caractère près. Les lignes se coupent en
paquets CONSÉCUTIFS (l'ordre alphabétique se lit de haut en bas, colonne après
colonne), chaque paquet est un `<table class="tbl">` avec son en-tête, dans une
grille `.dm-cols` qui repasse les paquets l'un sous l'autre si l'écran
rétrécit. Le nombre de paquets se décide sur la largeur de la boîte AU RENDU,
avec au moins `parCol` lignes par colonne. Largeurs minimales : 300 px pour le
bilan de la Seconde et de la Première, 470 px pour celui de la Terminale (la
ligne porte le champ « Poser la note »), 560 px pour le détail d'un élève de la
Première (un tableau d'exercices). Les cartes du détail par élève de la Seconde
et de la Terminale vont dans `.dm-cartes`, en colonnes CSS de 440 px.
Une boîte sans largeur — cachée, ou le banc jsdom — garde UN tableau : les
contrôles qui lisent `#dmResults table` lisent toujours le premier paquet,
en-têtes compris. Mesuré dans Chromium sur 28 élèves : en Seconde, 4 colonnes
à 1400 px, 2 à 820 px, 1 à 390 px, sans débordement horizontal ; la hauteur du
bilan et du détail passe de ~9 000 px (téléphone) à ~2 900 px à 1400 px.

**La note d'un exercice s'affiche SUR 10, et rien d'autre (décision de
Turquet, octobre 2026 : « quand on finit un exercice, je veux que la note
soit uniquement affichée sur 10, et pas de pourcentage — tout le temps,
devoirs maison et fiches de travail compris »).** L'écran de fin écrivait
deux nombres dans son cercle : la note sur le nombre de questions
(« 4,5 / 5 ») et un pourcentage (« 90 % ») — sauf la Terminale, qui
écrivait la note sur 10 à la place du pourcentage en entraînement et en
soutien, et le soutien partout, qui y mettait la note plafonnée. Il n'y a
plus qu'UN nombre, dans `#resultScore` ; `#resultPct` n'existe plus.
* **Un seul entonnoir, `afficherNoteFin(percent)`**, aux trois niveaux, à la
  place de `noteSoutienFin` : `showResults()` et la fin du parcours de
  fractions (seule fin qui écrivait son écran elle-même) passent par lui.
  La note vaut `percent / 10` — exactement ce que `noteDevoirExo()` relira
  de la ligne ; en soutien, `percent × plafond / 100`, la note plafonnée,
  avec la phrase « compte pour N points sur 10 au plus » dessous.
* **Les lignes relues disent la même chose** (`noteSur10Ligne(r)`) :
  l'historique de « Mon espace » montrait « 4,5 / 5 » et un badge « 90 % » ;
  il montre un badge « 9 / 10 », plafonné pour une séance de soutien — le
  plafond de son devoir (`dmReglageExo(dm, id)`, qui prend maintenant un
  devoir et un exercice, ceux de la séance courante par défaut), 5 hors
  devoir. En Terminale, la page des devoirs de l'élève écrivait
  « Entr. 80% » / « Soutien 60% » sous chaque exercice : « Entr. 8 / 10 »,
  « Soutien 3 / 10 ». En Seconde et en Première, ces pages écrivaient déjà
  « Note : x / 10 ».
* **Les confettis d'un sans-faute** lisaient « note = total » sur
  `#resultScore` : un sans-faute de soutien affiche « 5 / 10 » et n'y avait
  plus droit. `afficherNoteFin` pose `data-parfait`, que `sansFaute()` lit
  d'abord.
* **Ce qui ne change pas, et c'est voulu** : les écrans du PROFESSEUR
  (détail par élève, bilan des devoirs, export) gardent leurs pourcentages ;
  la demande porte sur ce que l'élève lit. La colonne `percent` reste en
  base, inchangée : toutes les notes sur 10 en découlent.
* **Le banc des notes** (`tests/notes.js`) exige désormais un cercle qui ne
  contient QUE « x / 10 », sans « % », égal à percent / 10 (ou à la note
  plafonnée en soutien) ; l'accord entre le pourcentage et `details.note`
  reste vérifié sur la ligne. Éprouvé par sabotage : un « (64 %) » ajouté
  derrière la note en Terminale rougit les 75 exercices.

**Les fiches SNT sont la TROISIÈME famille de la Seconde — et l'accueil range
ses cartes dans l'ordre du travail.** Demande de Turquet, octobre 2026 : une
case « SNT » (Sciences Numériques et Technologie) qui montre à l'élève les
fiches construites par le professeur, « comme pour une fiche de travail mais
pour la partie SNT ». C'est une entrée de plus dans `GENRE_DEVOIRS` (`snt`) et
rien d'autre : mêmes règles que les fiches de travail (ordre imposé, note sur
20), sa propre clé `valeurs.snt` — ni le portail (`valeurs.devoirs`) ni la
page des fiches de travail ne la voient —, ses identifiants préfixés `snt_`.
Les tests `=== 'fiche'` qui choisissaient entre DEUX familles sont devenus
`genreValide()` / `genreDevoir()` et des champs de la table (`fem`, `tous`,
`recent`, `prefixe`, `onglet`) : avec une troisième famille, chaque
« sinon c'est un devoir » aurait rangé une fiche SNT chez les devoirs. Le
professeur la construit dans le même éditeur, onglet « SNT ».
Et l'ordre des cartes de l'accueil, sur les TROIS niveaux : « Devoirs à la
maison », puis la seconde famille (fiches de travail, travaux facultatifs en
Terminale), puis « SNT » en Seconde, puis « Choisir un exercice par thème » ;
« Reprendre les exercices à améliorer » reste en dernier. Le contrôle des
fiches (`fichesDeTravail`, banc principal) tient l'ordre (bord « 0 ter ») et
la famille SNT (« 3 bis » : la carte, la page qui ne montre qu'elle, le titre
retrouvé par l'identifiant, l'enregistrement qui ne touche ni `fiches` ni
`devoirs`) ; le profil de la Seconde la déclare (`snt`).

**« abs » à la place du zéro — fiches de travail et fiches SNT, en Seconde
et en Première.** Demande de Turquet, novembre 2026 : « en seconde et
première mettre abs si la note vaut zéro pour les fiches de travail et les
fiches de SNT ». C'est un drapeau de plus dans `GENRE_DEVOIRS` (`abs:true`
sur `fiche` et `snt`), lu par `dmAbs(fait, note)` — une fonction du moteur
des moyennes, donc le MÊME TEXTE dans les trois fichiers (ajoutée à
`MOTEUR_MOYENNES`) ; la Terminale, dont les « fiches » sont les travaux
facultatifs, ne porte pas le drapeau et sa ligne y est inerte. Une note
nulle — fiche pas faite, ou faite pour 0 — s'écrit « abs » dans le tableau
des moyennes, dans son fichier CSV et dans le bilan de la fiche (et, en
Seconde, sur la carte de l'élève). Le jour même, seconde demande : « la
moyenne ne doit pas compter les abs ». Un « abs » SORT donc de la moyenne :
celle de l'élève (dénominateur = colonnes moins ses « abs » ; que des « abs »,
pas de moyenne, « — »), celle de la classe par fiche, la moyenne générale
(les élèves sans moyenne en sortent), et la moyenne du bilan de la fiche — la
case « Ont commencé » de la Première, elle, compte toujours l'élève qui a
fait sa fiche pour 0. Dans un devoir à la maison, et en Terminale, la
décision du zéro n'a pas bougé : non fait = 0, compté. Un devoir à la
maison garde son 0. Contrôle (banc principal, `moyennesDevoirs`) : une ligne
à trois cases — 12, 0 fait, rien — doit se lire « 12|abs|abs » dans une
fiche, « 12|0|0 » dans un devoir, au tableau comme au fichier, moyenne
12 dans une fiche et 4 dans un devoir,
moyennes de classe 16|20|20 contre 16|10|10, le VRAI `dmMoyennes` tournant
avec un `dmNoteDevoir` remplacé le temps de la mesure.

**« nn » — non noté — aux devoirs à la maison n°1, 2, 3 et 5 de la
Seconde.** Demande de Turquet, novembre 2026 : « dans les devoirs à la maison
des secondes pour les devoirs à la maison n°1 ; 2 ; 3 ; 5 mettre nn si l'élève
a eu 0 ou moins de 10 / 20 ». Même chemin que « abs » : un réglage dans
`GENRE_DEVOIRS` — `nn:{nums:[1,2,3,5], seuil:10}` sur la famille `dm` de la
Seconde, et nulle part ailleurs —, lu par `dmAbs(fait, note, dev)`, qui rend
désormais le MOT à écrire (« abs », « nn » ou '') et prend le devoir pour en
lire le numéro. Le seuil se juge SUR 20 (le tableau passe `sur20`, le bilan
du devoir convertit ses points bruts) : 9,99 → « nn », 10 tout juste reste une
note ; pas fait → « nn ». Un « nn » sort de la moyenne, comme un « abs » —
c'est ce que « non noté » veut dire : moyenne de l'élève, de la classe par
devoir, générale, et moyenne du bilan du devoir. Il s'écrit au tableau des
moyennes, au fichier CSV et dans le bilan du devoir (ligne et carte de
l'élève) ; une phrase sous le titre du tableau dit quels devoirs sont
concernés (`dmNnPhrase`, ajoutée à `MOTEUR_MOYENNES`). Les numéros sont ceux
du devoir (`num`) : un devoir renuméroté change de règle avec lui. L'écran de
l'élève n'est pas touché. Contrôles : banc principal (`moyennesDevoirs` :
« 12|nn|nn » dans un devoir de la Seconde, et le seuil mesuré sur `dmAbs`
lui-même) ; banc navigateur (« 6 septies ter » : la ligne de Zoé, rien fait,
se lit nn|nn|nn|0|nn|0 dans le vrai tableau ; celle d'Émile, 10 / 20 au n°1,
10|nn|nn|0|nn|0). Le contrôle de la décision du zéro, qui sème des devoirs
n°1, 2, 4, met le réglage de côté le temps de sa mesure.

**Le bilan de l'élève, sur sa première page — toutes ses notes de devoirs et
de fiches (Seconde, v639, demande de Turquet, novembre 2026 : « en seconde
faire un bilan sur la première page de l'élève avec toutes les notes de DM et
toutes les notes de fiches de travail »).** Sous les boutons de l'accueil, un
encadré « Mon bilan » : une colonne par famille (devoirs à la maison, fiches de
travail en classe ; les fiches SNT n'y sont pas, la demande ne les nommait
pas), chaque devoir avec sa note — telle que la liste des devoirs l'écrit
(`dmNoteAff` : points bruts pour un devoir, suivis de leur valeur sur 20 ; sur
20 pour une fiche) —, « Pas fait » / « Pas faite », les marques « abs » et
« nn », et la **moyenne de la famille sur 20**. Un clic sur une ligne ouvre le
devoir. L'encadré reste caché tant qu'il n'y a rien à montrer, et aussi quand
la configuration ou les résultats n'ont pas pu être lus : sans les résultats,
chaque note dirait 0, et rien vaut mieux qu'un faux bilan.

**Aucun calcul neuf** : la note d'un devoir sort de `dmNoteDevoir()` —
l'entonnoir du carnet du professeur (meilleur essai, brouillon provisoire,
note posée, bonus) — et la moyenne suit `dmMoyennes()` : chaque note sur 20, un
devoir pas fait compte 0, « abs » et « nn » sortent. `dmAbs()` lit la famille
dans `dmGenre` (l'onglet du professeur) et son texte est comparé entre les
trois fichiers : `dmAbsDe()` le lui PRÊTE le temps d'un appel, puis le rend,
plutôt que d'en écrire une seconde copie.

**Le seul écart possible, nommé** : le carnet garde un devoir retiré (ou
archivé) dès qu'un élève QUELCONQUE y a une note ; l'élève ne lit que ses
propres lignes. Son bilan montre donc les devoirs qu'il voit et ceux où lui a
une note — un devoir retiré où il n'a rien, mais d'autres si, lui compte 0
dans le carnet et n'apparaît pas dans son bilan.

Contrôle : banc principal (« le bilan de l'accueil de l'élève donne la moyenne
du carnet du professeur ») — mêmes notes passées au bilan et à `dmMoyennes()`,
les deux moyennes doivent être égales et valoir celle calculée à la main (28/3
pour les devoirs avec un « nn », 14 pour les fiches avec deux « abs »), un
devoir archivé noté présent, un archivé vide absent, `dmGenre` rendu.
Exécuté dans Chromium (double de Supabase, quatre devoirs, trois fiches, à
1280 et 390 px de large) : moyennes 10,3 et 13,5 lues à l'écran, aucune
erreur, aucun défilement horizontal, le clic ouvre le devoir.

**« 0 » pour un devoir à la maison n°4 ou n°6 PAS FAIT (Seconde, v641,
demande de Turquet, novembre 2026 : « en seconde mettre 0 si le devoir maison
n°4 ou n°6 n'a pas été fait »).** Le carnet des moyennes comptait déjà 0 pour
un devoir pas fait hors « nn ». Mais le bilan du devoir chez le professeur
écrivait « — / 20 » et sortait l'élève de la moyenne du devoir, et le bilan
de l'accueil de l'élève écrivait « Pas fait ». Le réglage vit dans
`GENRE_DEVOIRS.dm.zero = {nums:[4,6]}`, et il est lu par `dmZeroPasFait()`. Aux n°4 et 6, un élève qui n'a
rien fait lit et fait lire « 0 / 20 » (le bilan du devoir, sa carte dans le
détail par élève, le bilan de l'accueil avec la marque « pas fait »), et ce 0
entre dans la moyenne du devoir. Les autres numéros ne changent pas. La liste
des devoirs de l'élève garde « À faire » : c'est l'invitation à le faire, et
le bilan de l'accueil dit juste en dessous ce qu'il compte.
Contrôle : banc principal, dans celui du bilan de l'accueil (`dmZeroPasFait`
vrai aux n°4 et 6, faux au 5, au 1 et pour une fiche ; le n°4 pas fait
s'écrit « 0 / 10 »). Exécuté dans Chromium (double de Supabase, deux élèves) :
au n°4, Anna 14 / 20 et Bob 0 / 20, moyenne du devoir 7 / 20 ; au n°7, Bob
« — / 10 » et moyenne 5 / 10, inchangés.

**« Mon bilan de notes » : un bouton 📊 de l'accueil, les notes par trimestre
— les trois niveaux (demande de Turquet, décembre 2026).** « Un bouton dans la
page d'accueil du niveau qui propose le bilan des notes […] les 3 trimestres
[…] que les devoirs maison, les fiches de travail et la SNT. On séparera les
devoirs maison obligatoires des autres. Quand ce n'est pas obligatoire ne pas
mettre 0 mais non noté avec nn. » Trimestres : août → 10 novembre, 11 novembre
→ 15 mars, 16 mars → 30 juin (juillet se range avec le 3e). La page
`scr-bilannotes` (`ouvrirBilanNotes`) remplace l'encadré que la Seconde avait
au bas de l'accueil ; la règle « aucun calcul neuf » décrite plus haut reste.

*Obligatoire ou pas* : rien ne le disait. L'éditeur d'un devoir a une case
« Devoir obligatoire » ; `dmFacultatif()` la lit. Défaut : obligatoire, sauf
les n°1, 2, 3 et 5 de la Seconde (la liste « nn » existante) ; les fiches de
travail de la Terminale ne le sont jamais (`facultatif:true`). Seul l'écart au
défaut s'écrit (`obligatoire:true/false`). `dmAbs()` rend « nn » pour un
travail non obligatoire pas fait ou nul — le MÊME mot dans le carnet du
professeur, sinon l'élève et lui liraient deux moyennes : en Terminale, une
fiche pas faite ne compte donc plus 0 dans le carnet des fiches.

*Le trimestre* : un devoir ne porte pas de date, mais son identifiant porte
celle de sa CRÉATION (`newDevoirId`). « dm_1 » n'en a pas : première note de
l'élève, sinon 1er trimestre. Un devoir préparé en avance se corrige dans
l'éditeur (« Trimestre du bilan », `trimestre:1|2|3`). Une année scolaire
passée ne s'affiche plus.

Contrôles : banc principal (« Mon bilan de notes » range… : bornes, familles,
moyennes égales à `dmMoyennes`, réglages gardés par `ensureDevoir`), textes
identiques dans les trois fichiers (`MOTEUR_MOYENNES`), banc navigateur
« 6 quinquies quater » (l'éditeur du professeur, puis le bouton de l'élève).

**Obligatoire ou facultatif : un choix visible, rétroactif, et que l'élève lit
— les trois niveaux (Seconde v864, Première v568, Terminale v722, demande de
Turquet, décembre 2026).** La case « Devoir obligatoire » de l'éditeur existait,
mais il fallait ouvrir chaque devoir, l'enregistrer, et l'élève n'en voyait rien
hors de son bilan. Deux boutons « Obligatoire | Facultatif » la remplacent
(`dmObligChoix`), dans l'éditeur ET dans une liste repliée de tous les devoirs
maison, archivés compris (`renderDmObligTous`). Le choix s'enregistre aussitôt
sur le seul champ `obligatoire` du devoir relu en base (`dmObligEnregistrer`) ;
deux clics rapprochés s'enregistrent l'un après l'autre, sans quoi le second
effacerait le premier. Rien n'est recalculé : moyennes et bilan lisent
`dmFacultatif()` à l'affichage, le changement vaut donc pour les notes déjà là.
En Seconde, un n°4 ou 6 rendu facultatif quitte la règle « zero »
(`dmZeroPasFait`). L'élève lit l'étiquette (`dmObligBadge`) sur le bandeau de
l'accueil, la liste et la page du devoir, avec une phrase sur la moyenne. Le
bilan dit « facultatifs » au lieu de « non obligatoires ». Contrôles : textes
identiques dans les trois fichiers, banc navigateur « 6 quinquies quater ».

**Le bilan écrit « Compte uniquement en bonus » sous « Devoirs maison
facultatifs » (Seconde v870, Première v575, Terminale v734, demande de Turquet,
décembre 2026).** Une ligne `.ba-bonus` sous le titre de la colonne
(`bilanNotesHTML`), aux trois niveaux. Et le calcul suit (« bonus dans la moyenne ») :
`dmMoyBonus()` ne prend une note facultative que si elle fait MONTER la moyenne,
de la meilleure à la moins bonne ; sans aucun devoir obligatoire, moyenne
ordinaire. Le carnet écrit entre parenthèses une note écartée ; le bilan ajoute
« Avec le bonus : … / 20 » sous la moyenne des obligatoires du trimestre. Devoirs
maison seulement : les fiches de la Terminale, toutes facultatives, gardent leur
moyenne. Contrôles : banc principal (« Mon bilan de notes » range… : `dmMoyBonus`,
le carnet, la parenthèse) et banc navigateur « 6 quinquies quater » (la mention).

**Les ÉVALUATIONS sont la troisième famille de la Première — à l'aveugle,
une tentative, la copie corrigée publiée par le professeur (v382, demande de
Turquet, novembre 2026).** « En première je veux pouvoir créer des
évaluations comme des fiches de travail […] l'élève ne peut réaliser les
exercices qu'en mode entraînement, on ne vérifiera pas les résultats à la
fin, ce sera un bouton valider, […] pas de correction au fur et à mesure. […]
à la fin l'élève peut voir la note et la correction quand je l'aurai décidé.
Il pourra signaler un problème […] je recevrai donc automatiquement la
correction et le commentaire de l'élève. »
**Le moteur des fiches, une ligne de plus dans `GENRE_DEVOIRS`** : `eval`,
rangée sous `valeurs.evaluations` (le portail ne lit que `devoirs`), préfixe
`ev_`, note ramenée sur 20, « abs », et `eval:true` qui dit tout ce qui
change. Les phrases qui disaient « fiche » ou « devoir » passent par
`dmMots(genre)` ; `dmGenreDe()` remplace les ternaires qui rabattaient tout
genre inconnu sur « dm ».
**Les exercices ne savent rien de l'évaluation, et c'est voulu.** Soixante
moteurs ont chacun leur vérification, leur verdict et leur correction :
recopier la règle dans chacun aurait laissé le soixante et unième parler.
L'exercice tourne EXACTEMENT comme en entraînement — même juge, même note,
`mode:'train'` dans la ligne — et le script `#eval-aveugle` (fin de fichier)
se pose par-dessus l'écran, branché par `show()` sur les seuls écrans d'une
évaluation (`enEvaluation()` : un `currentDM` en `ev_`, l'entraînement, hors
rejeu) : « Vérifier » s'écrit « Valider » ; dès que la question est corrigée
(`test.locked`, la définition que le banc de la pause tient sur chaque
exercice) et que l'écran offre sa suite (`suiteDeLEcran()`), l'écran corrigé
est PHOTOGRAPHIÉ puis la suite est appelée — dans le relevé d'un
`MutationObserver`, donc avant que le navigateur ne peigne. Une suite partie
d'une minuterie (le calcul mental) est photographiée et laissée à sa
minuterie : l'appeler aussi avancerait deux fois ; la feuille `#eval-aveugle-css`
cache alors les marques ✓/✗ et la réponse le temps du délai. L'écran de fin
dit « Exercice rendu », sans note (`evalFinExercice`), et l'aide par IA
disparaît (`iaBoutons`).
**La copie corrigée part avec la note** (`enregistrerResultat`, l'entonnoir :
`details.eval`, `details.copie` = une photographie par question, les valeurs
tapées recopiées en attributs, sans boutons ni identifiants — environ 5 Ko
par question au 2.1.3 ; une question de plus de 120 000 caractères n'est pas
gardée, et la correction retombe alors sur `details.misses`).
**Avant publication, rien ne se lit** : les notes d'évaluation sont rangées à
part (`mesEvals`) — l'historique, le bilan des thèmes et le rattrapage lisent
`mesResultats` et les y auraient montrées ; seul `dmBest` les lit. UNE
tentative : la carte d'un exercice rendu n'a plus de clic, et la porte
(`openTestDevoir`) refuse par la même définition (`evalEtatExo`). Le
professeur publie par un interrupteur à lui (« Notes et correction
publiées », `publie:true`, écrit aussitôt sur la seule évaluation montrée) ;
une fois publiée, un exercice non rendu se ferme.
**La copie se relit sur un écran à elle (`#scr-evalcopie`), par trois
portes** : l'élève depuis la page de l'évaluation publiée, le professeur
depuis le détail d'un élève (« Voir la copie »), et depuis un signalement :
envoyé de la copie, il emporte `_eval`, `_copie`, `_misses` et la note lue,
et la liste du professeur offre « Voir la copie corrigée » à la place de
« Rejouer l'écran ». **La copie est une donnée écrite par le navigateur de
l'élève**, et c'est le professeur qui l'ouvre, connecté : elle passe par
`evalNettoyer()` (balises actives retirées, attributs `on…`, adresses
`javascript:` effacés).
**Un défaut d'à côté s'est vu en écrivant** : en Première, `saveDM()`
recopiait chaque exercice sans `bonus` — la case « Bonus » se cochait, et
l'enregistrement l'effaçait, sur les devoirs et les fiches aussi. Recopié
désormais, et tenu par le banc. Et `dmMoyFamille`, du moteur des moyennes
commun aux trois niveaux, a gagné la ligne des évaluations dans les TROIS
fichiers (inerte en Seconde et en Terminale) : le contrôle les veut
identiques au caractère près.
**La boîte des cases vides (`#confirmer-vides`, arrivée sur `main` le même
jour) vaut aussi en évaluation**, puisque l'évaluation EST l'entraînement :
« Valider » avec des cases vides demande confirmation — et la boîte y parle
la langue de l'évaluation (« Valider quand même », « tu ne pourras plus
revenir sur cette question »). Exécuté dans Chromium : la boîte s'ouvre, le
geste « Valider quand même » passe à la question suivante et photographie la
copie, rien de corrigé ne reste à l'écran.
**Ce que la photographie ne couvre pas, et c'est nommé** : un exercice à
niveaux (le parcours du 1.6) qui fait recommencer un niveau raté, et les
tables de multiplication, qui reposent les produits ratés, montrent par
construction ce qui est faux — ils ne se prêtent pas à une évaluation.
Contrôle : banc navigateur, « 6 sexies quater » (déclaré par `evaluations`
dans `tests/profils.js`) — l'accueil, la page à part, la carte unique,
« Valider » sans aide, la suite immédiate, **aucune correction peinte à
aucune image** (un relevé par `requestAnimationFrame`), la fin « rendu », la
ligne et sa copie, l'historique muet, la porte fermée, la publication, la
copie nettoyée, le signalement, l'enregistrement qui garde bonus et
publication, la copie lue par le professeur. Quatre sabotages, chacun
rougissant en nommant son défaut : sans le passage automatique (35 images
peintes avec des cases `ok`), sans `evalNettoyer`, sans `bonus` dans
`saveDM`, sans la copie dans l'entonnoir. Banc principal : le sélecteur du
professeur compte trois familles, et l'ordre des cartes de l'accueil.

**Puis l'ordre des exercices d'une ÉVALUATION s'est réglé, comme sur une
fiche — l'affichage, jamais un verrou (v389, demande de Turquet, novembre
2026 : « je voulais aussi pouvoir changer l'ordre des exercices dans une
évaluation comme dans les fiches de travail »).** Le ruban ▲▼ de l'éditeur
était gardé par `dmGenre!=='fiche'` : il s'ouvre aux évaluations
(`evalOrdre`), avec sa phrase à elle. Rien d'autre n'avait à bouger :
`saveDM()` garde le tableau `exercices` dans l'ordre rangé, et la page de
l'élève (`renderEvalDetail`) l'itère — elle numérote désormais ses cartes
« 1. », « 2. »… pour que l'ordre se LISE. Le verrou des fiches
(`GENRE_DEVOIRS.fiche.ordre`) ne déborde pas : chaque exercice d'une
évaluation reste ouvert. Contrôle : banc navigateur, « 6 sexies quater » —
le ruban et ses flèches, l'ordre emporté par l'enregistrement, l'élève qui
lit les exercices numérotés dans cet ordre. Éprouvé par sabotage (le ruban
rendu aux seules fiches : « flèches : -1 »).

**Puis la note d'une ÉVALUATION est devenue PROPORTIONNELLE aux cases justes
(Première v387, demande de Turquet, novembre 2026).** Sur la copie d'un 4.1
(3/2 + 1/2) : la règle « dénominateur » choisie juste, 3 écrit au numérateur
(faux), 2 au dénominateur (juste), et les quatre cases de simplification
remplies en vert par la correction — la note affichait 0 / 10, parce que la
Première ne comptait que les questions parfaites (`CREDIT_PARTIEL_FIN`
suspendu). « Je veux une note proportionnelle au nombre d'erreurs. » Deux
gestes :
* **en évaluation seulement** (`enEvaluation()`), `acquisDe` compte le crédit
  partiel de chaque question (`creditPartielActif()`), c'est-à-dire la part de
  ses cases justes relue par `ptsEcran()`. La règle choisie dans la liste
  compte comme une case (choix de Turquet : « toutes les cases, règle
  comprise ») ; une case laissée vide compte fausse (`.sol` est au
  dénominateur). L'entraînement, les devoirs et les fiches gardent la note
  des questions parfaites : les réserves de l'en-tête de `CREDIT_PARTIEL_FIN`
  y restent vraies ;
* **la simplification que l'élève n'avait pas à écrire sort du compte** :
  sa fraction écrite ne se simplifie pas (3/2), la chaîne ne s'est jamais
  ouverte devant lui (`rvfMajSimp`), la vérification la montre sur la bonne
  réponse — ses cases reçoivent `.hors-note`, que `ptsEcran()` saute
  désormais. La copie de la capture vaut donc 2 / 3, soit 6,7 / 10.
Contrôle : banc navigateur, « 7 bis » de la section des évaluations — la
copie de la capture rejouée (`evaluations.proportionnelle`, `tests/profils.js`)
doit enregistrer `details.note` = 2/3 et 67 %. Les notes d'évaluation déjà
enregistrées ne sont pas recalculées : le professeur les pose à la main.

**Puis la copie corrigée a perdu ses décors MESURÉS — des cadres bleus en trop
et des flèches égarées (Première v390, novembre 2026).** Turquet relit la
copie d'un 4.2 {croiser-denominateurs} : une double barre bleue sur
l'énoncé, un trait bleu qui descend à gauche des cases, et les deux flèches
du croisement tombées sous la figure, en bas à droite. Deux décors posés sur
des positions MESURÉES dans la page de l'élève avaient été photographiés tels
quels : le cadre au marqueur (#cadres-marqueur) vit en images de fond en
style en ligne, taillées pour la carte d'origine — la carte de la copie n'a
plus sa taille ni ses marges, les bandes la barraient ; et les flèches
(`.crd-fleches`, `.pdt-`, `.atd-`, `.ddt-`, `.syn-`, `.qd-fleches`) tiennent
leur `position:absolute` d'une règle sous l'identifiant de leur hôte
(`#sfHost.crd …`), que la photographie retire exprès — la flèche retombait
dans le flux, sous la figure. `evalSansDecor()` retire l'un et l'autre, à la
photographie ET à la relecture (dans `evalNettoyer`) : les copies déjà
enregistrées le portent, et ce sont elles que les élèves lisent. Ni le cadre
ni la flèche ne disent rien de la réponse. Banc navigateur (section de
l'évaluation) : « la copie relue ne porte ni cadre au marqueur ni flèche
mesurée… », sur une copie d'avant le correctif glissée dans la ligne de note,
et sur la copie fraîchement photographiée.

**Une note que la base REFUSE ne se perd plus — et l'écran de fin le dit
(Première, v399).** Signalé par Turquet (novembre 2026) sur la fiche n°10 :
« j'ai bien fait l'exercice sur la fiche, et j'ai bien vu mes résultats, mais
cela n'a pas été pris en compte » — la carte du 4.2 disait « À faire », le 4.1
restait verrouillé. Le parcours, rejoué dans Chromium (source et page
publiée, entraînement et soutien), enregistrait parfaitement : le défaut
n'était pas dans la fiche. La seconde capture l'a nommé, sous l'écran de
fin : « Résultat non enregistré : new row violates row-level security policy
for table "resultats_1ere" ». La base avait REFUSÉ la note — la politique
`p_resultats_1ere_ecriture` exige que la ligne d'élève soit reliée au compte
de la session (`user_id = auth.uid()`). Deux causes le font, et la page ne
peut pas les distinguer d'avance : la session du navigateur n'est plus celle
de l'élève (un autre compte connecté dans un autre onglet — le professeur qui
teste en élève, le cas le plus probable ici —, ou un jeton qui n'a pas pu se
renouveler), ou la ligne de l'élève est DÉ-RELIÉE (01-infrastructure-supabase.md,
`supabase/relier-comptes.sql`). Le brouillon automatique avait été refusé de
même, d'où « À faire » et non « Note provisoire ».
Le défaut de la PAGE était ailleurs : un message de 2,6 secondes, puis
l'écran de fin et « Ce test a été ajouté à ton historique » — un mensonge, et
le travail perdu sans recours. Désormais (`envoiRate`) : la note refusée est
GARDÉE sur l'appareil (`localStorage`, clé `notesEnAttente_1ere`, cinquante au
plus), l'écran de fin porte un bandeau rouge (`#resultEnvoi`) qui le dit, avec
la cause quand on sait la dire — session d'un autre compte (`getSession()`
comparé à `courrielDe(cle)`), ou compte dé-relié (session juste, refus 42501 :
« préviens ton professeur ») —, la ligne « historique » se cache, et un bouton
« Réessayer l'envoi » sert quand la session est encore la sienne. Chaque
`chargerMesResultats()` commence par `envoyerNotesEnAttente()` : se
reconnecter, ouvrir son espace ou ses fiches renvoie les notes de CET élève
(celles d'un autre, sur un poste partagé, restent pour lui) et retire le
brouillon de l'exercice (`memeBrouillon`, la définition de `clearRecovery`),
sans quoi la carte proposerait de « reprendre » un exercice fini. La classe du
bandeau envoyé est `envoye`, jamais `ok` : le contrôle des encres (« 9 bis »)
lit toute règle `.ok` comme un verdict bleu.
Banc navigateur, « 6 quindecies bis » : la fin d'un exercice de fiche avec un
envoi refusé et une session d'un autre compte — le bandeau dit et nomme,
l'historique se tait, la note est gardée et rien n'est parti ; la session
revenue, la note part, le brouillon s'efface, l'exercice suivant s'ouvre. La
Seconde et la Terminale n'ont pas encore ce filet : déclaré dans leurs
`lacunes`. Ce qu'aucun banc ne voit : la vraie règle d'accès, et LEQUEL des
deux cas a frappé le compte « benoit » — la requête de lecture de
`supabase/LISEZMOI.md` (« Restaurer entièrement », étape 6) le dit pour le
dé-reliage.

**Puis la session de l'élève s'est ROUVERTE EN SILENCE avant l'envoi — et le
bandeau rouge n'est plus que le dernier recours (Première, v401).** Signalé
par Turquet (novembre 2026) sur une ÉVALUATION, le 1.11 : « Exercice rendu ✓ »,
puis « ta note n'a PAS été enregistrée — un autre compte s'est connecté dans
un autre onglet ». Le filet de la v399 tenait (la note gardée, renvoyée à la
reconnexion), mais pour une évaluation — une tentative, la copie corrigée
attendue par le professeur — c'est trop tard pour l'élève, qui croit avoir
rendu. La cause est structurelle : la session Supabase est UNE par
navigateur, partagée par tous les onglets ; le professeur qui ouvre son
tableau de bord à côté (ou un autre élève sur le même poste) prend la place.
Le remède est celui du professeur (`CLE_MDP_ONGLET`, plus haut) : le code de
l'élève est GARDÉ DANS L'ONGLET (`sessionStorage`, clé
`exercices-interactifs.1ere.eleve`, jamais `localStorage` ni la page), posé
par `connexionEleve()` au succès, retiré par `fermerSession()` (« Se
déconnecter ») et par la connexion du professeur dans l'onglet. Juste avant
chaque envoi — `enregistrerResultat()` et `envoyerNotesEnAttente()` —,
`assurerSessionEleve()` compare la session à `courrielDe(cle)` et, si elle
n'est plus la sienne, `reconnexionEleveSilencieuse()` s'y reconnecte ; la note
part. Ce que cela ouvre : rien — le jeton de `localStorage` vaut déjà le code
jusqu'à la déconnexion. Le prix, nommé : l'onglet de l'autre compte perd à son
tour la session ; celui du professeur se rouvre seul à sa prochaine écriture
(`reconnexionSilencieuse`), mais ses LECTURES entre-temps se font sous la
session de l'élève. Un code refusé (changé depuis) s'oublie, une cadence (429)
le garde. Un onglet ouvert AVANT la v401 n'a pas de code gardé : il retombe sur
le bandeau de la v399. Banc navigateur, « 6 quindecies bis », trois contrôles
de plus : le code est gardé à la connexion ; une session remplacée par un
autre compte (le double refusant l'insertion tant que la session n'est pas
celle de l'élève) n'empêche plus la note de partir, sans bandeau ; « Se
déconnecter » oublie le code. La Seconde et la Terminale n'ont ni le filet ni
la reconnexion.

**Puis le devoir a reçu l'option « Avec correction » — et l'élève sur papier
télécharge aussi sa correction, puis la RETROUVE** (Terminale v520, demande
de Turquet, novembre 2026 : « une option "avec correction" quand je crée un
devoir maison ; si l'élève demande la version papier en PDF, il peut avoir
aussi accès à la correction en PDF de l'exercice, présentée avec les mêmes
étapes que la version en ligne ; quand il revient sur ce devoir et sur cet
exercice, il retrouve son PDF avec l'énoncé et le PDF de la correction
associé »).
*L'option* : une case de l'éditeur (`#dmCorrection`), rangée `correction:true`
sur le devoir — et RECOPIÉE par `ensureDevoir`, sans quoi elle s'effaçait au
premier rechargement (le piège du drapeau « bonus »). Le défaut ne s'écrit pas.
*La correction est la photo de l'écran CORRIGÉ par la page* (`dmCorrigeHTML`,
`dmCorrigeQ`) : chaque question est rejouée, vérifiée comme en entraînement,
photographiée, chaque case devenue sa valeur à l'encre verte. Aucun exercice
ne déclare sa correction : les étapes sont celles de l'écran, à la lettre.
**Une vérification sur des cases vides ne corrige pas** — « Complète au moins
une case », mesuré sur 76 exercices sur 84. La correction se fait donc écrire
par TOURS : chaque case reçoit une réponse d'essai (« 0 », « 1 »… ; le choix
suivant d'un menu), la page vérifie, ce qu'elle marque `ok`/`sol` est retenu ;
au tour suivant l'écran est redessiné neuf, les réponses retenues posées, les
autres réessayées ; un exercice à étapes (le nombre de racines, puis le
tableau) passe ses étapes dans le même tour. Le tour retenu est corrigé
(`test.locked`) et sans rouge, sinon le moins rouge. **Une réponse d'essai
n'est jamais imprimée** : une case restée rouge devient un pointillé — ou
cède sa PLACE au badge quand la page a écrit la correction À CÔTÉ (badge
`.mf-cor` de `corrCase`, ou `.sol`, cherché jusqu'à trois niveaux
d'enveloppe) : au premier essai le 7.1.1 imprimait un pointillé devant chaque
badge, au second le 4.1.1 imprimait « ( ) e^(0,5x) » — la case retirée
d'entre ses parenthèses, le badge resté dehors. Une photo où la page n'a
RIEN corrigé (ni valeur, ni `sol`, ni `mf-cor`, ni trait `…-cor` d'une
figure) n'est pas une correction : la question le dit (« se fait avec ton
professeur ») au lieu de redire l'énoncé.
**Rien ne reste derrière la photo** : `REJEU` (aucune note), le mode, la
boîte des cases vides, `toast` (les réponses d'essai ne parlent pas à
l'élève) et `sb.functions.invoke` — l'IA qu'appellent certaines
vérifications, coupée : la page juge seule — sont rendus à la fin, et le
tirage avec eux. Un voile (« Préparation de la correction… ») couvre les
écrans rejoués.
*Retrouver* : `dmePapierRetrouver` relit la ligne d'envoi de CET exercice de
CE devoir dans les signalements (l'élève lit ses propres lignes, migration
008 ; aucune migration) et `dmeRevoir` la remet en place par le même chemin
que la vue du professeur (`dmeRestaurer`) : même tirage, aucun nouvel envoi,
le bouton de l'énoncé et celui de la correction. Le professeur a lui aussi
« 📥 PDF de la correction » sur l'énoncé d'un élève.
**Mesuré sur les 83 exercices qui s'énoncent d'emblée sur papier** : 72
écrivent leur correction. Restent sans correction, nommés : les rédactions que
seule l'IA relit ({limites-redaction}, {tvi-redaction},
{tvi-contre-exemples}, {suite-auxiliaire-redaction}, {recurrence-redaction}),
le tableau de signes d'un produit et d'un quotient ({signe-produit},
{signe-quotient-carre} : ils exigent TOUTES leurs cases avant de juger, même
en entraînement), {tvi-lecture-graphique}, {etude-exponentielle} (sa feuille
b), {suite-vocabulaire}, {arbre-probabilites} ; {espace-coplanaires} et
{espace-bac-cube} ont une ou deux questions sans correction. **Ce qu'aucun banc ne voit** : si une ligne d'envoi est supprimée
par le professeur (ou effacée par « J'ai lu » après une réponse), l'élève
retombe sur un nouvel énoncé, envoyé de nouveau. Banc navigateur, 6 sexies
ter : les deux bords (sans l'option, aucun bouton), l'option gardée par
`ensureDevoir`, le même énoncé retrouvé sans envoi, des valeurs sans rouge ni
bouton, l'état rendu, et un vrai PDF de correction.

**Puis les PDF du DM n°13 ont montré quatre défauts de MISE EN PAGE — trois
dans la photo elle-même, un dans l'écran** (Terminale v522, signalé par
Turquet, novembre 2026 : « il faut que ces erreurs ne se reproduisent plus
dans les prochains PDF d'énoncé ou de correction »). Chacun s'est reproduit
dans un vrai Chromium, PAR html2canvas (le rendu de l'écran par Chrome ne
montrait pas le troisième), avant d'être corrigé.
* *La formule en tête de ligne manquait* (exercices de bac en probabilités,
  « = P(M) × P_M(R) = … » sans « P(M ∩ R) ») : l'écriture de la probabilité
  se CHOISIT dans un petit menu, et la case est un `<button class="apc-slot">`.
  La photo retire tous les boutons. `dmCorrigeQ` imprime désormais tout
  bouton que la page a JUGÉ (`ok`, `sol`) comme une valeur ; un bouton rouge
  part, sa correction est à côté (`.mf-cor`).
* *Les ⟺ ne tombaient plus l'un sous l'autre* (la vérification d'une équation
  différentielle, au 8.1.1 comme dans l'exercice de bac sur les fonctions) :
  la grille `début | gauche | = | droite | après` a une cellule « après » VIDE
  sur ses premières rangées, et le ménage des cadres vides la retirait —
  chaque cellule suivante glissait d'un rang. `dmeMarquerCellules` marque,
  sur l'écran affiché avant le clonage, chaque enfant d'une grille avec le
  numéro de sa rangée ; `dmeViderCadres` garde une cellule vide, et ne retire
  qu'une rangée ENTIÈREMENT vidée (sans quoi l'énoncé papier du 8.1.1
  gagnait une bande blanche par question — mesuré : 719 px → 839 px, puis
  revenu à 719). Dans l'énoncé, une cellule qui porte une case se VIDE au lieu
  de partir. Premier essai du numéro de rangée par `offsetTop` : faux, une
  rangée centrée a des cellules de hauteurs différentes ; c'est le retour à
  gauche d'une cellule qui ouvre la rangée suivante.
* *L'accolade d'un système n'embrassait que sa première ligne* (cube de bac,
  énoncé et correction) : avant html2canvas, chaque svg devient une IMAGE
  (`dmePdfSvgEnImages`), et l'accolade `.edp-acc` tenait sa place — colonne
  1, rangées 1 à 3 — par sa CLASSE. L'image, sans classe, se plaçait d'office
  dans la première cellule libre : la rangée x prenait toute la hauteur de
  l'accolade, y et z tombaient dessous. L'image reçoit maintenant la place
  calculée du dessin dans sa grille ou sa rangée (`grid-row`, `grid-column`,
  `align-self`, `justify-self`, `order`, `flex`).
* *Les « = » de la résolution de ℓ* ({suite-bac-evolution}, partie B) :
  chaque ligne partait du bord, le « = » tombait où la gauche finissait —
  à l'écran comme sur la photo. Les quatre lignes sont devenues une grille
  `gauche | = | droite` (`.sbe-res`), la gauche calée à droite.
*Comparé* : l'énoncé papier des 87 exercices de la Terminale, avant et après,
sur un tirage figé (`Math.random` semé) — textes identiques ; seuls six
exercices à grille changent de structure, et leurs PDF gardent la même
hauteur. Banc navigateur, 6 sexies ter : des écrans FABRIQUÉS (une grille à
cellules vides et une rangée à vider, une case-menu jugée, un système rendu
comme pour le PDF) — ce qui vaut pour eux vaut pour tout exercice de la même
forme, sans rien déclarer — et les quatre « = » de {suite-bac-evolution} au même aplomb.
**Ce qu'aucun banc ne voit** : un alignement voulu mais jamais écrit (deux
lignes d'égalités hors de toute grille) ; il se voit en ouvrant le PDF.

**Puis la correction des probabilités a perdu ses aides et ses arbres à
trous — et tout arbre a retrouvé ses traits sur la page du PDF** (Terminale
v524, demande de Turquet, novembre 2026, à la suite du DM n°13).
* *Les phrases d'aide* : « « et », sans rien savoir d'avance… », « Ce que l'on
  SAIT (« sachant que… ») se met en indice… » — les `.apc-pourquoi` que la
  page écrit à la clôture — s'imprimaient dans la correction. Elles rejoignent
  `DME_AIDES` (énoncé et correction, tous les exercices qui en portent : le
  6.1.3, les exercices de bac, la partie probabilités et suites). La consigne
  « La page a écrit les probabilités sur l'arbre. Complète-le… » devient
  `aide-ecran`.
* *Les « … » de l'arbre* ({arbre-probabilites-bac-types}) : les bouts de
  chemin P(A ∩ V) et la branche encore inconnue (retrouvée à la question
  suivante) ne sont pas des cases, et restaient « … » même à la clôture. Ils
  portent `data-apt-v`, et `aptFeuillesCorr` les écrit à la clôture, à l'encre
  de la correction (`.apt-cor`, sans classe de verdict : la note ne les voit
  pas) ; dans l'arbre en x, le chemin qui passe par x s'écrit « 0,6x » ou
  « 0,6(1 − x) ». À l'écran aussi : la correction de l'écran est celle du PDF.
* *Les traits tombaient à côté* : branches, accolade et place des étiquettes
  sont calculées en pixels sur l'écran (`aptTraits`, `apfTraits`) ; le PDF met
  la grille en page à sa largeur, et l'accolade barrait « P(A ∩ S) = 0,368 ».
  La photo garde le nom de chaque id en `data-dme-id`, et `dmePdfRetracer`
  rappelle les mêmes fonctions DANS le cadre du PDF, chaque arbre dans sa
  question (deux questions portent les mêmes noms), `$()` détourné le temps
  de l'appel. Vaut pour tout arbre, énoncé et correction.
Banc navigateur, 6 sexies ter, sur le type 1 (un arbre, puis l'arbre en x) :
aucun « … », aucune phrase d'aide, et l'accolade à droite de chaque bout de
chemin qu'elle embrasse — ce dernier éprouvé par sabotage (`dmePdfRetracer`
neutralisé : l'accolade du premier arbre à 566 px, ses bouts finissant à
578 px, rouge).

**Dans la fiche de travail n° 13 (Première), une question vérifiée en coup de
pouce ne compte que les 3/4 de son point** (demande de Turquet, novembre
2026 : « quand on vérifie en mode coup de pouce une question, on ne compte que
le 3/4 des points de cette question »). Cette fiche seule, désignée par son
genre et son numéro (`POUCE_FICHES=[13]`, `pouceRetenueActive()`) : les autres
fiches, les devoirs, l'entraînement libre gardent le point entier. La retenue
se fait dans `noteFin()`, l'entonnoir des cinq exercices à coup de pouce
(3.13, 6.8, 6.9, 7.3, 8.1) : `pouceRetenue()` retire ¼ de ce que vaut chaque
question vérifiée en coup de pouce. Ce qui le dit vit dans la question
(`pouceDeQuestion`) et tient à la pause : `q.aide` au 8.1 et au 7.3 (revenir à
la rédaction AVANT la vérification le remet à false, APRÈS il pose `q.rejeu`
et laisse `aide`), `q.pouce` au 3.13 (figé à la vérification), `q.aide` ou `q.rejeu` au 6.9 (son
retour après la vérification remet `aide` à false et pose `rejeu`), `q.pouceVerif`
au 6.8, posé par `submitTrd` — au 6.8 la question entière (parties 1 à 5) vaut
un point, et un seul coup de pouce pris parmi elles la fait compter 3/4. Le
score entier reste celui des questions parfaites ; `details.note` et le
pourcentage portent la retenue, l'écran de fin la montre (« 7,5 / 10 »).
Exécuté dans Chromium sur les cinq exercices (v473) : coup de pouce cliqué
au vrai bouton, toutes les réponses justes, fiche n° 13 → n − ¼ par question
aidée ; fiche n° 12 et devoir n° 13 → n.

**Puis la Première a reçu le devoir maison SUR PAPIER, « exactement comme en
terminale »** (Première v479, demande de Turquet, novembre 2026). Le circuit
de la Terminale est recopié tel quel dans `premiere-specifique.html` (bloc
« LE DEVOIR MAISON SUR PAPIER, porté de la Terminale ») : la carte « 📄 Le
faire sur papier » de la page des modes, l'énoncé photographié sans aide ni
guidage, l'envoi confirmé au professeur par `signalements_1ere` (aucune
migration : la 008 donne déjà à l'élève la lecture de ses lignes), le PDF de
l'énoncé, l'option « Avec correction » de l'éditeur (`#dmCorrection`, recopiée
par `ensureDevoir`) et le PDF de la correction, l'énoncé RETROUVÉ au retour,
la ligne « 📄 devoir sur papier » du professeur avec « Voir l'énoncé complet »
et « 📥 PDF de l'énoncé ». **Un choix du DEVOIR MAISON seulement** : ni dans
une fiche (en classe, dans l'ordre), ni dans une évaluation (une tentative, à
l'aveugle) ; la case « Avec correction » n'apparaît que dans l'éditeur d'un
devoir. Quatre écarts avec la Terminale, tous nés de la forme des exercices de
la Première :
* *l'énoncé s'écrit `.mp-instr`* : le circuit ne reconnaissait que `.enonce`
  et `…prompt`, et l'énoncé des pourcentages partait avec le guidage — le
  papier du 2.1.4 ne portait plus que « Question 1 Question 2… » ;
* *les cartes à choisir* (`.pt-choix-btn` : « a 40 min, b 50 min… », « 📈 /
  📉 ») ne sont pas des cases : la correction par tours ne les touchait pas,
  « Vérifier » ne corrigeait rien, et trente exercices du thème 2 répondaient
  « se fait avec ton professeur ». Les tours les essaient comme une case
  (`dmcChoix`), une par tour, jusqu'à celle que la page marque `ok`/`sol` ;
* *une fraction à deux cases corrigée d'un seul badge* (« 40/100 » posé après
  la fraction entière) s'imprimait en pointillés PUIS sa valeur : l'enveloppe
  qui ne porte plus que des pointillés, suivie d'un badge, cède la place ;
* `DME_AIDES` gagne les aides de la Première (coups de pouce, `.pt-aide`,
  `.dvl-astuce`, `.ru-rappel`), `DME_QUESTION` ses verbes (« Retrouve »,
  « Range », « Colorie », « Simplifie »…), et les fonctions propres à la
  Terminale (arbres, réhydratation des courbes) ne s'appellent que si elles
  existent.

**Et la préparation de la correction faisait QUITTER LA PAGE — aux deux
niveaux.** `dmCorrigeHTML` fait défiler les écrans d'exercice sous son voile ;
à chacun, la garde du bouton « retour » (`#retour-navigateur`, novembre 2026)
se posait puis se retirait. `history.back()` est asynchrone : un second
retrait partait pendant que le premier était en route (`history.state` disait
encore « garde »), et la page reculait de DEUX entrées — l'élève qui
téléchargeait sa correction se retrouvait sur la page d'avant le site. Vu dans
Chromium dès le premier exercice porté, puis reproduit à l'identique en
Terminale sur le 4.2.2. Remède dans le script commun aux trois niveaux : la
garde ne bouge pas pendant un rejeu (`REJEU`), et un retrait ne part jamais
tant que le précédent est en route. Contrôle au banc navigateur (6 sexies ter,
les niveaux qui ont le papier) : « préparer la correction ne fait pas quitter
la page ».

**Mesuré dans Chromium sur les 86 exercices du menu de la Première** (énoncé
papier, puis `dmCorrigeHTML`) : 83 s'énoncent — les trois exercices
chronométrés (tables ×2, calcul mental) disent qu'ils ne savent pas
s'énoncer et rendent la page des modes, comme en Terminale ; aucun énoncé
vide ; 73 écrivent toute leur correction, {reunion-probabilites} 7 questions
sur 8. Restent sans correction, nommés : {fractions-decimales},
{fraction-pourcentage} et {pourcentage-colonnes} (colorier des parts : un
geste, pas une case), {pourcentage-synthese}, {synthese-augmentations},
{synthese-augmentations-dix}, {synthese-diminutions},
{synthese-diminutions-dix}, {synthese-pourcentages} — leurs questions disent
« se fait avec ton professeur ». Le banc jsdom (« le devoir sur papier… ») et
le banc navigateur (6 sexies bis et ter) lisent leur témoin dans le profil
(`devoirPapier`, `dmPdf`) : le 2.1.4 en Première, le 4.2.2 en Terminale ; les
bords propres à la Terminale (le 1.2 et son écran de niveau, le système
d'équations) s'y déclarent. **Ce qu'aucun banc ne voit** : la mise en page de
chaque PDF de la Première ; un exercice de la Première relu sur son PDF est
le seul juge de ce que l'heuristique garde.

**Puis l'écran papier de la Première n'a plus montré l'énoncé : les boutons
seuls, la correction proposée d'emblée** (Première v480, demande de Turquet,
novembre 2026, pour le DM n°4 : « que l'élève puisse télécharger le PDF de la
correction comme dans le DM n°13 de Terminale ; que les boutons télécharger
l'énoncé et télécharger la correction apparaissent sans voir l'énoncé à
l'écran juste après avoir cliqué sur le faire sur papier »).
*La correction d'un devoir* reste l'option « Avec correction » de l'éditeur :
elle se coche sur le devoir lui-même (la base, pas la page), et aucun banc ne
la coche à la place du professeur.
*L'écran* : la photo de l'énoncé reste dans `#dmeCorps` — le PDF en est la
mise en page (`dmePdfFabriquer` lit son `innerHTML`) — mais `hidden`, au
premier passage (`dmEnonceMontrer`) comme au retour (`dmeRevoir`) ; la vue du
professeur (`voirEnonceDM`) et les cartes d'un exercice à choix
(`papierChoix`) le gardent visible. Le bouton de la correction vient dès
l'ouverture quand le devoir a l'option.
*La correction avant l'énoncé* : une correction téléchargée sans envoi
laisserait au professeur une feuille dont il n'a pas l'énoncé. L'envoi
confirmé devient `dmeEnvoyer()`, appelé par le bouton de l'énoncé
(`dmePapier`, puis le PDF de l'énoncé) ET par celui de la correction
(`dmcPdf`, puis le PDF de la correction) ; une seule ligne part, un second
appel pendant l'envoi ne repart pas (`envoiEnCours`). La Terminale garde
l'énoncé à l'écran (non demandé).
Bancs : jsdom, « le devoir sur papier… » (profil `devoirPapier.boutonsSeuls`) —
l'énoncé caché, aucun bouton de correction sans l'option, le bouton d'emblée
avec elle, la correction refusée à la confirmation n'envoie rien ; navigateur,
6 sexies ter (`dmPdf.boutonsSeuls`) — corps de hauteur nulle mais plein, les
deux boutons visibles, la correction cliquée la première envoie l'énoncé puis
télécharge un vrai PDF.

**Puis la correction du papier a suivi les ÉTAPES DES COUPS DE POUCE** (Première
v481, demande de Turquet, novembre 2026, DM n°4 — 8.1, 7.3, 6.8, 6.9, 3.13,
5.3 : « je veux que la correction de l'exercice soit faite en utilisant les
étapes des coups de pouce, dans un PDF téléchargeable au même endroit »). Le
bouton reste le même ; c'est `dmCorrigeHTML` qui a changé, pour tous les
exercices (`pouce` d'office, `false` pour l'ancien geste).
*Pourquoi* : un exercice rédigé ne se corrige pas par tours — la page ne sait
pas écrire une rédaction — et la correction du 8.1 imprimait « rédige ton
calcul… 0 ». Son « Coup de pouce » montre la MÊME question en cases, que la
page corrige.
*Les gestes*, tous génériques, aucun exercice ne déclare rien :
* avant chaque tour, chaque bouton qui dit « Coup de pouce » est pris
  (`dmcPrendrePouces` ; jamais « Retirer », « Enlever ») ;
* une question rédigée (`q.redac`, le 5.3) se corrige par sa guidée — mêmes
  données, `redac` ôté le temps de la photo ;
* le badge de correction écrit À CÔTÉ d'une case fausse (`.mf-cor`, `.sol`)
  est relu comme sa réponse au tour suivant (`dmcBadgeNombre` ; l'option d'un
  menu dont le texte est celui du badge, la barre d'un contraire comprise) :
  les MIROIRS qui recopient la case (`.sui-mir` du 7.3) imprimaient « 0 » ;
* une case fausse SANS badge, ses cinq essais épuisés, est laissée VIDE au
  tour suivant (`marqueFracDec` n'écrit sa correction que dans une case
  vide : la fraction décimale du 8.1 restait en pointillés) — les essais
  D'ABORD : laissée vide trop tôt, une case que la page ne juge pas vide
  arrêtait les tours (premier essai : relier-fractions 0 → 10 pointillés) ;
* la photo retenue est celle qui imprime le moins de POINTILLÉS, puis le
  moins de rouges : le tour tout faux de relier-fractions est celui où la
  page écrit la correction de toute la ligne, calcul facultatif compris ;
  8 tours au lieu de 6 ;
* ce que les tours apprennent se range par l'IDENTIFIANT de la case
  (`dmcCles`), plus par sa place : au 6.8, dont les parties s'ouvrent une à
  une, une valeur apprise se posait dans une autre case (« x », « −5 ») ;
  12 tours aux coups de pouce au lieu de 6 ;
* une FICHE D'UN SEUL ÉCRAN (le 3.13 : neuf questions, un tableau) se
  photographiait neuf fois, à l'énoncé comme à la correction : une question
  dont l'écran ENTIER est celui de la précédente — son HTML sans le compteur
  ni le score, et les valeurs de ses cases — rejoint son bloc (`dmeGroupes`,
  `dmeEcranTexte`). La photo d'énoncé seule ne suffit pas (premier essai :
  la multiplication posée, l'écriture décimale ont leurs NOMBRES dans les
  rangées à cases, et dix questions distinctes s'y fondaient en une), ni le
  texte seul (« Ā ∩ B » et « Ā ∩ B̄ » : la barre est une classe). Les fiches
  des 3.2, 3.4, 3.10, 3.11 et 3.13 ne s'impriment plus sept à neuf fois ;
* la photo perd la pose facultative (`.pose-fac`, `.pt-opt` : « 0 − 0 »), les
  pastilles ✓/✗ des réponses d'essai (`.pbf-m`), la zone de rédaction de la
  question suivante (`.sfr-prompt`), les phrases « Bloqué ? Le bouton Coup de
  pouce… » (devenues `aide-ecran`) ; un menu à l'encre transparente (le
  `.pb-sel` du 3.13, montré par son `.pb-aff`) garde sa place invisible ; une
  valeur a la taille de sa case et l'encadré vert (`dmc-cadre`), un nombre
  s'écrit tel quel (« 4,82 », pas « 4, 82 ») ; la règle du 6.8 passe à la
  ligne sur la page au lieu d'y être coupée.
*Mesuré sur les 86 exercices du menu*, `main` contre la branche, même tirage
(`Math.random` semé) : les pointillés de la correction passent de 211 à 19,
les questions « avec ton professeur » de 3 à 1, 41 exercices s'améliorent,
aucun ne régresse. Mesuré dans Chromium sur les six exercices du DM n°4 : toutes les questions
corrigées, aucun pointillé, aucun miroir à la réponse d'essai ; PDF relus page
par page (le 3.13 tient sur deux pages au lieu de quatorze). Banc navigateur,
6 sexies ter (`dmPdf.pouce`, `dmPdf.ficheUnEcran`).

**Puis « Avec correction » s'est DÉCOCHÉE à l'enregistrement — en Première**
(v482, signalé par Turquet, novembre 2026, sur le DM n°4 : « quand je coche
avec correction et que j'enregistre le devoir, il décoche automatiquement »).
Le drapeau était recopié par `ensureDevoir` (le premier piège, celui du
« bonus ») et lu par `dmLireEntete` — mais `saveDM` relit chaque champ de
l'éditeur lui-même, puis écrit un objet `clean` construit champ par champ :
la case n'était ni lue ni recopiée. Le devoir partait sans `correction`, et
aucun élève ne voyait le bouton. Trois portes, donc, par lesquelles un drapeau
d'un devoir se perd : la normalisation (`ensureDevoir`), la lecture de
l'éditeur (`saveDM`), l'objet écrit (`clean`). Le banc de la v479 ne tenait
que la première. Banc jsdom, « les fiches se font dans l'ordre… » (la partie
de la Première, qui exerce le vrai `saveDM`) : cochée, enregistrée, relue
dans la base et dans l'éditeur ; décochée, effacée.

**Puis l'ÉNONCÉ papier du DM n°4 : tout l'exercice, et rien de l'écran**
(Première v483, signalé par Turquet, novembre 2026, PDF en main : « dans le
6.8 le PDF n'a pas les questions 3, 4 et 5 » ; « l'énoncé du 3.13 n'affiche
que le début » ; « dans le 5.3 la question 1 est mal sortie, et la question 2
avait des commentaires — il fallait juste mettre développer… » ; « dans les
énoncés en PDF je ne veux pas des commentaires ou remarques du site ou
d'aides éventuelles »). Cinq causes, chacune réglée là où elle naît :
* *la suite fermée à l'écran* (le 6.8, et les 6.3 et 6.5 qui partagent
  `renderTrd`) : `#trdSuite` est `hidden` tant que la droite n'est pas
  tracée, et la photo ne voit que ce qui se montre. Un bloc marqué
  `data-papier-montre` est déplié le temps de la photo (`dmEnonceQ`, mesures
  comprises), puis replié ;
* *ce que l'écran montre après un geste et qui DONNERAIT une réponse* : le
  dessin de la question 5 (la droite de la question 2), le tableau « pour
  mémoire » du 7.3 (les réponses de sa question 1) portent
  `.dme-hors-enonce` — retiré de l'énoncé seul, la correction le garde ;
* *les boutons « Coup de pouce »* posés devant chaque ligne du 3.13 faisaient
  prendre la fiche entière pour du guidage : l'énoncé ne gardait que ses deux
  premières phrases. Ils sortent de l'écran le temps de la photo (le même
  nœud y revient). Et un tableau qui porte les DONNÉES d'un exercice
  (`#fpbTab` des 3.10 à 3.13, le tableau du 7.3) reste sur le papier, ses
  cases vides : `.dme-garde` — la règle « un tableau à compléter, l'élève le
  dresse » vaut pour un tableau de signes, pas pour celui qui porte les
  effectifs. « Partie A » SEUL est un titre (`DME_QUESTION`) ;
* *le 5.3* : la méthode de l'écran (les termes rouge, bleu, vert, noir),
  l'exemple et le schéma à cases étaient l'énoncé, l'expression à
  développer n'y était pas. Sur le papier, une ligne `papier-seul` :
  « Développe et réduis A = (x + 4) × (2x + 2). », le reste `.dme-hors-enonce` ;
  la question rédigée (`sfrAfficher`, toutes les rédigées) : « Développe et
  réduis (2x + 3) × (2x − 1). » — « Calcule … » ailleurs —, sans « La
  question guidée est faite » ni « À toi de rédiger » ;
* *les remarques de l'écran*, partout : `dmeSansEcran` retire, phrase par
  phrase (une phrase entière, ou le seul membre qui parle de l'écran), la
  touche Entrée, « Clique », « Pour écrire x², tape… », les cases
  bleues/rouges, « la suite s'ouvre », « Vérifie à la fin », « une étape par
  ligne, jusqu'au résultat », « D'abord case par case »… Une phrase s'arrête
  au point et ne traverse qu'une balise en ligne, jamais un bloc. Les
  consignes de méthode du 6.8 (`.trd-consigne` : « Lis-le sur le repère :
  pars de… », « Clique sur le repère ») partent entières. L'écriture MathLive
  de « 10² + 10⁻³ » (8.1, question 10) sortait l'exposant de travers sur le
  PDF : le papier écrit le texte.
Mesuré dans Chromium sur les 86 énoncés du menu (avant/après, texte relevé) :
plus aucune de ces remarques, aucun énoncé vidé de sa question ; les six PDF
du DM n°4 relus. Banc navigateur, 6 sexies ter (`dmPdf.pouce`) : aucune
remarque d'écran sur les six énoncés, les questions 3 à 5 du 6.8, le tableau
et la Partie B du 3.13, « Développe et réduis A = » au 5.3.
**Ce qu'aucun banc ne voit** : une remarque d'écran tournée autrement que
celles de la liste ; elle se voit en ouvrant le PDF.

**Puis la correction du 5.3 : l'exemple en trop, les flèches à côté** (Première
v486, signalé par Turquet, novembre 2026, capture du PDF à l'appui). Les
flèches et les accolades du calcul littéral sont tracées en pixels sur l'écran
de l'élève (`dvlTrace`) ; la page du PDF a sa propre largeur (1280 px), et sur
un écran d'une autre largeur elles tombaient à côté — invisible au banc, dont
la fenêtre fait 1280 px : reproduit sur une fenêtre de 800 px. Le tracé
s'exécute maintenant dans une racine donnée (`dvlTraceDans`), et
`dmePdfRetracer` le rejoue dans chaque question du PDF, comme les arbres ; pour
cela, la valeur qui remplace une case dans la correction garde le nom de la
case (`data-dme-id`). L'exemple de la fiche (`.dvl-ex`) rejoint `DME_AIDES`,
la zone de rédaction ouverte sous une guidée vérifiée (celle de la question
SUIVANTE : `test.idx` y est déjà passé) ne passe jamais dans une correction, et
la correction passe aussi par `dmeSansEcran`. Banc navigateur, 6 sexies ter :
sur la correction du 5.3, chaque case visée par une flèche porte son nom, ni
exemple ni « À toi de rédiger ». **Ce qu'aucun banc ne voit** : le PDF fait
depuis un écran d'une autre largeur que celle du banc — vu ici à 800 px.

**Puis le PDF s'est ouvert dans UN SEUL ONGLET, au lieu d'un téléchargement**
(Première v489, demande de Turquet, novembre 2026 : « quand on télécharge le
PDF de la correction ou de l'énoncé, un onglet s'ouvre avec le PDF, et le PDF
s'ouvre en plus dans une fenêtre supplémentaire »). La page ne lançait qu'un
téléchargement (`<a download>`) : l'onglet et la fenêtre venaient des réglages
de chaque appareil (« ouvrir les PDF après téléchargement », le lecteur du
système). Plutôt que de demander à chaque élève de régler son navigateur, le
PDF s'ouvre maintenant dans un onglet, et l'élève l'imprime ou l'enregistre
depuis là.
* *L'onglet s'ouvre AU CLIC* (`dmeOuvrirOnglet`, « Préparation du PDF… ») :
  un `window.open()` après l'attente de la préparation (plusieurs secondes)
  est bloqué comme une fenêtre surgissante. Après la confirmation de l'envoi,
  `dmeEnvoyer` l'ouvre et le range (`dmeOngletPret`) ; le bouton le prend
  (`dmePrendreOnglet`) ou l'ouvre lui-même. Un échec le referme.
* *Sur ordinateur, une page autour du PDF* : un PDF ouvert tel quel par son
  adresse `blob:` n'a pas de nom, et « Enregistrer » depuis l'onglet
  l'appelait d'une suite de chiffres. La page porte un bandeau — le nom,
  « 📥 Enregistrer le PDF » (`download` = son vrai nom), « 🖨 Imprimer » — et
  le PDF dans un cadre. Au doigt (`pointer: coarse`), le PDF s'ouvre
  directement : le lecteur de la tablette sait l'enregistrer, et un PDF dans
  un cadre ne s'y lit pas toujours en entier.
* *Un navigateur qui refuse l'onglet* retombe sur le téléchargement d'avant.
* Les boutons disent « 📄 Ouvrir mon énoncé en PDF », « 📄 Ouvrir la
  correction en PDF ».
Banc navigateur, 6 sexies ter : les quatre PDF (énoncé de l'élève, du
professeur, correction, correction avant l'énoncé) se lisent dans l'onglet ;
l'onglet est détaché de la page (`opener` nul), le PDF y est dans le cadre, et
« Enregistrer » le nomme « enonce-….pdf ». **Ce qu'aucun banc ne voit** :
l'onglet sur une vraie tablette (le banc a une souris), et le comportement
d'un bloqueur de fenêtres réglé plus sévèrement que celui de Chrome.

**Et la Terminale a suivi : « fais pareil pour la terminale »** (Terminale v541,
Turquet, novembre 2026). Le bloc de la Première est recopié tel quel
(`dmeOuvrirOnglet`, `dmePrendreOnglet`, `dmeFermerOnglet`, `dmeTelecharger`
avec son bandeau « Enregistrer / Imprimer » sur ordinateur, le PDF direct au
doigt). Seule différence : la Terminale n'a pas `dmeEnvoyer` — l'envoi vit dans
`dmePapier`, qui ouvre l'onglet juste après la confirmation et le referme si
l'envoi échoue ; sa correction se télécharge sans envoi préalable, le bouton
ouvre donc l'onglet lui-même. Boutons et phrases disent « Ouvrir ». Le profil
de la Terminale déclare `dmPdf.onglet` : le banc navigateur (6 sexies ter) y lit
désormais les PDF dans l'onglet, comme en Première.

**Puis la COPIE du devoir sur papier s'est déposée, et l'IA en a marqué les
erreurs EN ROUGE** (Terminale v615, demande de Turquet, décembre 2026 : « pour
les devoirs maison papier, faire en sorte que les élèves puissent déposer des
photos avec un code barre, ou un fichier PDF, ou une image ; proposer à
l'élève de lui montrer ses éventuelles erreurs ou oublis en soulignant ou en
encadrant en rouge les problèmes, avec des commentaires »).
*Le dépôt* : sous les boutons de l'écran papier, une fois l'énoncé envoyé (et
à chaque retour sur l'exercice, `dmeRevoir`), le bloc `#dmcp` — jamais dans la
vue du professeur. Un seul `<input type="file" accept="image/*,application/pdf"
multiple>` : `#photo-telephone` y pose de lui-même le bouton du QR code (« le
code barre »), et chaque photo prise au téléphone devient une page de plus.
Un PDF se DÉCOUPE en images dans la page (pdf.js 3.11.174, cdnjs, chargé au
premier PDF, `isEvalSupported:false`) : le modèle lit des images, et la page
dessine ses marques sur CES images — aucun repère à traduire. Chaque page est
réduite à 1 600 px en JPEG ; huit pages au plus (`DMCP_PAGES`, la borne de la
fonction).
*La relecture se propose* : « 🔍 Me montrer mes erreurs ou oublis », sur un
clic. La fonction Edge gagne l'action `copie` : les pages, chacune annoncée
« Page k (L × H pixels) », l'énoncé exact (`#dmeCorps`, le tirage envoyé au
professeur) et la correction que la page sait écrire (`dmCorrigeHTML`, celle
du PDF de la correction, écrite une fois par écran) comme référence, avec la
consigne de ne pas la donner. Elle rend un JSON — un bilan, et par problème la
page, un rectangle EN PIXELS de l'image envoyée, « souligner » ou « encadrer »,
le type (erreur, oubli, imprécision), la question, un commentaire —
VALIDÉ champ par champ : une page qui n'existe pas ou un rectangle trop petit
passent dans la liste « Sans emplacement », un rectangle qui déborde est
borné. Les maths des commentaires s'écrivent en texte simple (aucun LaTeX : un
« \frac » dans du JSON se lit comme un saut de page). La page pose sur chaque
page relue un calque SVG (`viewBox` aux dimensions de l'image) : trait sous le
rectangle, ou cadre, en rouge (#d0021b), numéroté ; les commentaires
numérotés dessous, un clic épaissit la marque.
*Rien n'est rangé ni noté* : la copie ne part pas au professeur (le dire à
l'élève : « Ta copie n'est pas envoyée à ton professeur »), la fonction ne
journalise que « [copie, N page(s)] » et l'énoncé. Un quota propre de 10
copies par élève et par jour (`COPIE_DAILY_LIMIT`), en plus du quota commun.
Une fonction pas encore redéployée prend `copie` pour une définition : la page
reconnaît sa réponse et dit que la relecture n'est pas installée.
*Bancs* : `tests/fonction-ia.js` (les pages en blocs image annoncés, la
consigne, la validation des remarques — éprouvée en laissant passer une page
5 sur une copie de 2 —, le journal sans image, une réponse non JSON en erreur,
les gardes avant le modèle) ; banc navigateur, « 6 sexies ter bis » : le bloc
et son bouton QR code, une photo puis un PDF de deux pages devenus trois
vignettes, un fichier texte refusé, ce qui part (JPEG, dimensions, énoncé,
correction), le cadre et le trait EN ROUGE à l'endroit dit — éprouvé par
sabotage (encre bleue, trait posé en haut du rectangle : deux rouges).
**pdf.js n'est pas une dépendance du banc** : `pdfjs-dist` tire `canvas`
(natif, facultatif), que jsdom prendrait s'il le trouvait. Le banc le sert
s'il est installé à la bonne version (`npm install --no-save --omit=optional
pdfjs-dist@3.11.174`), et déclare le bord du PDF sinon — dans l'action, il est
donc déclaré. Ce qu'aucun banc ne voit : la justesse des rectangles rendus par
le vrai modèle sur une vraie écriture manuscrite (le message final dit à
l'élève que l'IA peut mal lire), et la fonction redéployée
(`supabase/LISEZMOI.md`).

**Puis l'erreur s'est désignée À L'ÉCRITURE PRÈS, et ses conséquences en
ORANGE (Terminale v622, décembre 2026).** Sur la première vraie copie, le
cadre rouge prenait les trois lignes de « 4x − 10 = 1 ; 4x = +11 ;
x = 11/4 » : l'élève voyait qu'il y avait un problème, pas OÙ. Turquet :
« c'est −10 qui est faux, il faudrait le mettre en rouge, et les conséquences
en orange, c'est-à-dire +11 et 11 sur les lignes suivantes ». La consigne
`COPIE_SYS` exige désormais le rectangle le plus serré autour de l'écriture
fautive seule (le terme, le nombre, le signe), jamais la ligne entière ; elle
la fait recopier dans `cite` (affichée « −10 » en rouge devant le
commentaire, ce qui désigne l'endroit même quand le rectangle est un peu
décalé) ; et elle demande dans `suites` les écritures qui ne sont fausses
QUE parce qu'elles en découlent, une par rectangle, sur la même page — ce ne
sont pas des remarques à part. La fonction valide `suites` comme les
rectangles : page de l'erreur seulement, bornées à l'image, les minuscules
écartées, six au plus (`COPIE_SUITES_MAX`). La page les entoure en orange
pointillé (`.dmcp-suite`, #f08a00), avec une légende sous la page (« En
rouge : l'erreur elle-même. En orange : ce qu'elle a entraîné… ») ; toucher
le commentaire fait clignoter l'erreur ET ses conséquences. Bancs :
`tests/fonction-ia.js` (une conséquence débordante bornée, une minuscule
écartée, celles d'une remarque sans page retirées — sabotage du filtre :
rouge ciblé) ; `tests/navigateur.js`, 6 sexies ter bis (le cadre orange
mesuré à l'endroit dit, sa couleur, la légende, « −10 » cité). Ce qu'aucun
banc ne voit : la PRÉCISION réelle du modèle sur une écriture manuscrite —
un rectangle serré autour de trois caractères demande plus que l'ancien
cadre de trois lignes, et seule une vraie copie le dira. Il faut redéployer
la fonction (`supabase/LISEZMOI.md`).
Le même jour, la relecture de la copie a cessé de réclamer une PHRASE DE
CONCLUSION (règle de Turquet pour toute relecture, décembre 2026 : une
réponse qui aboutit au résultat demandé est complète) : `COPIE_SYS` juge
« résultat faux ou absent », et un oubli n'est jamais une phrase qui redit le
résultat ; `tests/fonction-ia.js` le relit dans la consigne.

**Puis TOUT LE DEVOIR s'est fait sur papier, et la copie a reçu une NOTE
PROPOSÉE SUR 20** (Terminale v627, demande de Turquet, décembre 2026 : « pour
les devoirs maison, proposer pour l'ensemble des exercices du devoir maison un
mode papier, dès le début, avec l'énoncé de tous les exercices sur un PDF ;
l'élève pourra déposer sa copie sous la forme de plusieurs photos ; il aura la
possibilité d'avoir une vérification comme cela existe déjà, avec les erreurs
en rouge de façon précise et les conséquences en orange ; on lui proposera une
note sur 20 ; il pourra rajouter des photos au fur et à mesure ou effacer
certaines photos déjà envoyées, pour améliorer ses résultats » ; puis, le même
jour : « la correction se basera sur les modèles en ligne des exercices, avec
les étapes s'il y en a ; les indices que l'on mettra sur les photos des copies
se baseront aussi sur les modèles du site qui traitent des mêmes exercices »).
*La porte* : en tête de la page d'un devoir maison (jamais d'une fiche),
avant les cartes des exercices, « 📄 Faire tout le devoir sur papier »
(`dmtCarteHTML`). L'écran liste les exercices ; rien ne part avant le bouton
et sa confirmation (l'onglet du PDF s'ouvre au clic, comme pour un exercice).
*Rien de neuf sous le papier* : le devoir entier est la somme des papiers de
ses exercices. Chacun est tiré et envoyé au professeur exactement comme par
sa carte (`dmePayloadPapier`, mis en commun avec `dmePapier` ; une ligne par
exercice, `contexte.devoirEntier`), et un exercice déjà demandé sur papier
garde son tirage : l'exercice rouvert par sa carte retrouve le même énoncé,
sans nouvelle ligne. L'écran (`dmtMontrer`) refait chaque énoncé depuis son
envoi (`dmeRestaurer`, le chemin du professeur), un titre « Exercice k — … »
(`.dmt-titre`) devant chacun ; le PDF les lit dans l'ordre, et un titre ne
reste plus seul en bas d'une page (`dmePdfFabriquer` : il part avec la
question qui le suit). Un exercice qui ne tire qu'après un choix (le 6.1.5)
n'est pas mis sur le papier : l'écran le nomme, sa carte reste là. La
correction du devoir (option « Avec correction ») est celle de chaque exercice,
à ses étapes (`dmtCorrigeHTML`), écrite une fois par écran pour le PDF et la
relecture (`dmeCorrigeCourant`).
*La copie reste sur l'appareil* : les pages, la dernière relecture et les
notes proposées se rangent dans l'IndexedDB du navigateur (`copies-papier`,
clé élève|devoir|exercice, « * » pour le devoir entier) — jamais en base,
aucune migration. L'élève qui revient retrouve ses pages, en ajoute, en retire
(✕) ; la dernière relecture se remontre tant que les pages n'ont pas changé ;
l'historique des notes proposées dit s'il progresse. L'exercice seul en
profite aussi. Sur un autre appareil, la copie n'y est pas.
*Seize pages* pour un devoir entier (`DMCP_PAGES_DEVOIR`, la borne
`COPIE_PAGES_MAX` de la fonction), huit pour un exercice ; l'énoncé, la
correction et les modèles jusqu'à 30 000 caractères chacun (`COPIE_TXT_MAX`).
*Les modèles du site* : la correction de référence était déjà l'écran en
ligne corrigé, à ses étapes. S'y ajoute ce que l'écran en ligne MONTRE et que
le papier tait — les aides de chaque question (`DME_AIDES` : exemple de
rédaction, indice, astuce, rappel) et le modèle rédigé de l'exercice quand le
site en écrit un (`QIA_MODELES`) — : `dmeAidesExercice`, envoyé en
`modeles`, pour l'exercice seul comme pour le devoir entier. `COPIE_SYS`
demande que chaque indice nomme l'étape du modèle à revoir, sans la valeur
attendue, et n'invente pas d'autre méthode.
*La note sur 20* : la page envoie un barème (`dmtBareme` : chaque exercice sur
10) ; la fonction (`COPIE_NOTE_SYS`) demande les points de chaque exercice —
une erreur ne coûte que son étape, ses conséquences justes à partir d'elle ne
sont pas pénalisées deux fois, aucune phrase de conclusion — et les BORNE au
demi-point et à leur maximum ; un exercice sans points n'en reçoit pas. Le
total se calcule DANS LA PAGE (`dmtNoteSur20`), par `dmTotal()`, comme la note
du devoir : un bonus ajoute sans faire dépasser — un verdict arithmétique ne
se confie pas à un modèle. Un exercice sans points, et la note ne se propose
pas. Elle est affichée « proposée », détaillée par exercice, et n'est PAS
enregistrée : la note du devoir reste celle du professeur.
*Bancs* : `tests/fonction-ia.js` (barème et modèles dans la requête et la
consigne, points bornés — 7,3 → 7,5, 14 → 10, un exercice inconnu écarté —,
pas de note sans barème, une page de trop lue dans `COPIE_PAGES_MAX`) ; banc
navigateur, « 6 sexies ter ter » (profil `devoirEntierPapier`) : la carte en
tête du devoir et absente d'une fiche, rien d'envoyé avant la confirmation,
les énoncés sous leurs titres, une ligne par exercice, l'exercice à choix
nommé, la carte d'un exercice qui retrouve son énoncé, ce qui part à la
relecture (énoncé, correction et modèles de chaque exercice, barème), la note
calculée par la page, rouge et orange, rien d'enregistré, la copie retrouvée
puis une page retirée — la note éprouvée par sabotage (une somme brute des
points : 11,5 au lieu de 15, deux rouges ; le second exercice du banc est un
bonus exprès, sans quoi les deux calculs tombaient d'accord).
Ce qu'aucun banc ne voit : la justesse des points rendus par le vrai modèle sur
une vraie copie, et la fonction redéployée (`supabase/LISEZMOI.md`) — avant le
redéploiement, la relecture d'un devoir entier de plus de huit pages est
refusée, et la note dit qu'elle n'est pas encore installée.

**Puis la relecture d'une copie a donné des INDICES — pour corriger une
erreur, et pour finir une question.** Demande de Turquet (décembre 2026,
Terminale v631) : « dans les devoirs maison papier, quand un élève rend une
photo ou un fichier qui est évalué, donner des indices s'il y a des erreurs
ou si l'exercice n'est pas fini ». Deux champs nouveaux dans le JSON de
`COPIE_SYS` :
* `indice` sur chaque remarque — ce qu'il faut faire pour corriger : l'étape
  du modèle du site ou de la correction de référence à reprendre, la règle à
  appliquer, la vérification à faire ; jamais la valeur attendue ni la ligne
  corrigée. La page l'écrit sous le commentaire, sur fond ambre
  (`.dmcp-indice`, « 💡 Indice : »).
* `a_finir` — chaque question NON TRAITÉE ou INACHEVÉE (le résultat demandé
  pas atteint, une partie demandée absente ; jamais une phrase de conclusion
  manquante), avec un indice pour la commencer ou la continuer à partir de ce
  que l'élève a écrit, selon la méthode du modèle. La page les range dans un
  encadré à part, « 💡 Pour finir ton devoir » (`.dmcp-finir`).
Les oublis ne sont donc plus des remarques rouges (le 13 décembre, Turquet
avait demandé de ne plus « mettre les oublis dans les commentaires ») : la
consigne les envoie dans `a_finir`. La fonction accepte encore le type
« oubli » (une relecture rangée dans l'IndexedDB avant ce jour se remontre
telle quelle) ; une entrée de `a_finir` sans indice tombe, vingt au plus
(`COPIE_A_FINIR_MAX`). Le journal de la fonction garde les indices.
*Bancs* : `tests/fonction-ia.js` (la consigne demande `indice` et `a_finir`,
l'indice de chaque remarque rendu, une entrée vide ou qui n'est pas un objet
écartée) ; banc navigateur, « 6 sexies ter bis » (l'indice sous la remarque,
la question à finir avec le sien, un indice vide jamais affiché).
Ce qu'aucun banc ne voit : la qualité des indices du vrai modèle, et la
fonction redéployée — avant, la relecture marche comme avant, sans indice ni
« Pour finir ».

**Puis la relecture a cessé de commenter les OUBLIS et les lignes qui ne
servent pas, et la note s'est donnée PHOTO PAR PHOTO** (Terminale v634,
Turquet, décembre 2026, après le premier essai réel : « ne pas mettre les
oublis dans les commentaires, donner le nombre de points de la photo et la
note globale pour l'instant ; ne pas faire de commentaire sur une ligne qui
n'est pas indispensable à la résolution de l'exercice »).
*La consigne* (`COPIE_SYS`) : « Ne signale JAMAIS un oubli » — une question
non traitée, une justification ou un résultat qui manque ne reçoivent aucune
remarque, ils ne rapportent simplement pas de points ; « Ne commente QUE les
lignes INDISPENSABLES à la résolution » — une remarque à côté, une
vérification en plus, un essai abandonné ne sont jamais commentés, même faux,
et ne coûtent aucun point. Le type « oubli » sort du format ; une remarque
« oubli » rendue malgré tout est retirée par la fonction, et la page ne
l'affiche pas davantage (une fonction pas encore redéployée en rend encore).
Les libellés disent « mes erreurs », plus « erreurs ou oublis ».
*Les points* (`COPIE_NOTE_SYS`) se donnent page par page : `"points": [{page,
exercice, points}]`. La fonction les valide (page et exercice connus, demi-
point, chaque exercice borné à son barème, pages servies dans l'ordre) et en
déduit les points de chaque exercice (`notes`, 0 pour un exercice absent).
La page (`dmtNoteSur20`) affiche les points de chaque PHOTO, puis la NOTE
GLOBALE sur 20, comme la note du devoir (un bonus pèse le dixième et ne fait
pas dépasser 20) ; le détail par exercice n'est plus montré.
*Bancs* : `tests/fonction-ia.js` (les deux règles dans la consigne, l'oubli
retiré — sabotage du filtre : rouge —, les points par page bornés, les points
par exercice qui en découlent) ; banc navigateur, 6 sexies ter bis (l'oubli
d'une ancienne fonction non affiché — sabotage du filtre de la page : rouge)
et ter ter (photo 1 : 14 points, photo 2 : 0,9 point, 15/20). Il faut
redéployer la fonction : avant, la note dit qu'elle n'est pas encore calculée
par le serveur.
*Avec les indices de la v631* (fusionnés le même jour) : chaque remarque garde
son indice ; les questions non traitées ou inachevées ne sont jamais des
remarques, seulement des entrées de « Pour finir ton devoir », chacune avec
l'indice qui la commence. Le bilan n'en parle pas.


**Puis « ?devoir=15 » dans l'adresse a mené tout droit au devoir à la maison
n°15 (Terminale v636, demande de Turquet, décembre 2026 : « un code flash pour
arriver directement dans le devoir maison n°15 »).** Comme « ?page=themes » :
l'élève choisit son prénom et tape son code, puis `ouvrirEspaceSuite()` ouvre
le devoir (`devoirDuLien()`, `ouvrirDevoirDuLien()`), UNE fois par ouverture
(`pageDuLienFaite`). Seul un devoir de la famille « dm », actif, non archivé et
à exercices s'ouvre ; un numéro masqué, archivé ou inconnu mène à la liste des
devoirs — jamais à un devoir que la liste ne montrerait pas. Banc navigateur :
« « ?devoir=15 » dans l'adresse mène… » (le n°15 actif s'ouvre, masqué → la
liste), sur une liste de devoirs posée par le banc. La Seconde et la Première
ne l'ont pas.

**Puis un bouton « Indice » à côté de chaque question de l'énoncé complet —
et aucun dans le PDF** (Terminale v637, décembre 2026). Turquet : « quand on
affiche l'énoncé complet du devoir maison au début, mettre un bouton indice à
côté de chaque question pour aider l'élève à démarrer ; quand on donne le PDF,
on ne mettra pas ces boutons ». `dmtPoserIndices()` pose, sous le numéro de
chaque question de `#dmeCorps`, un `.dmt-ind` (le bouton et sa réponse) ; le
titre d'exercice porte `data-ex` pour savoir à quel exercice la question
appartient. Le clic demande à l'IA (action `conseil`, aucun redéploiement)
comment DÉMARRER cette question : l'énoncé de la question, et les aides du
site pour cet exercice (`dmeAidesExercice`, rejouées une fois par exercice et
gardées, l'écran remis à sa hauteur — `show()` remonte en haut) ; jamais le
résultat. Le piège était double : `#dmeCorps` est AUSSI ce que le PDF
photographie (`dmePdfFabriquer`) et ce que la relecture de la copie lit en
texte (`dmeBlocsTexte`) — les deux passent par `dmtSansIndices()`, sur un
clone ; l'écran garde ses boutons. Banc navigateur, 6 sexies ter ter : un
bouton par question, aucun dans le PDF ni dans l'énoncé relu, l'indice qui
part avec sa question et les aides du site, puis se masque. Le contrôle « même
énoncé par sa carte » compare désormais le texte sans les boutons.

**Puis les réponses de l'élève RECOPIÉES EN UN SEUL DOCUMENT, l'erreur en
rouge et ses conséquences en orange** (Terminale v637, décembre 2026).
Turquet : « présenter les réponses de l'élève dans un seul document, au format
le plus rapide et le plus facile à traiter pour toi, où tu pourras mettre les
erreurs en rouge précisément ainsi que les conséquences en orange ; chaque
réponse présentée avec son numéro d'exercice et le numéro de la question ».
Le format retenu : du TEXTE, que le modèle écrit sans effort et que la page
affiche sans rien deviner. La relecture (`action: "copie"`) rend un champ de
plus, `"copie"` : `[{exercice, question, lignes}]`, chaque ligne recopiée
fidèlement, l'écriture fautive de la remarque n° k entre `[[Rk]]` et
`[[/Rk]]`, chacune de ses conséquences entre `[[Ok]]` et `[[/Ok]]`. Les
marques sur les photos restent : le document s'y ajoute (`dmcpDocHTML`, sous
le bilan), et s'ouvre en PDF (`dmcpDocPdf`, par `dmePdfFabriquer`). Trois
bords : la fonction RENUMÉROTE les balises comme la liste rendue (une
remarque « oubli » ou vide est écartée, sa balise tombe et le texte reste —
sans quoi le rouge n° 3 désignait le commentaire n° 4) ; la page échappe le
texte d'abord, et seules les paires bien formées deviennent des couleurs ; et
`"copie"` est le DERNIER champ, le plus long — une réponse coupée par
`max_tokens` s'y ferme (`entier.lastIndexOf('"copie"')`) et garde bilan et
remarques, sans document. Bancs : `tests/fonction-ia.js` (consigne,
validation, renumérotation, coupure) ; banc navigateur, 6 sexies ter ter
(titres « Exercice k — Question n », rouge et orange mesurés, commentaire sous
la ligne, écriture de l'élève échappée, le PDF sans son bouton). Redéploiement
de `corriger-definition` nécessaire (`copieRecopiee`).
**Puis le PDF du DM n°15 n'a montré que la phrase d'accroche de ses deux
exercices — et ce n'étaient pas ces exercices qui étaient en cause, mais la
photo** (v638, signalé par Turquet, décembre 2026 : « quand tu affiches au
début il n'y a que les titres des deux exercices, puis le PDF n'a qu'une toute
petite partie des énoncés, avec des commentaires du site »). Le DM portait le
9.1.10 (bac, ln x / x, rédigé) et le 6.4.7 (le devoir « loi conditionnelle et
binomiale », rédigé) : deux exercices d'UN écran, toutes leurs questions dans
un seul formulaire, une feuille de rédaction après chacune. Mesuré sur la
photo (`dmEnonceHTML`) : 371 caractères sur 4 872 pour le 9.1.10, 935 sur
4 912 pour le 6.4.7. Quatre causes, toutes dans la photo, aucune dans les
exercices :

1. **Une feuille posée directement dans le formulaire remontait jusqu'à lui.**
   `dmeLigneDe` cherche la « ligne » d'une case — le premier bloc au-dessus
   d'elle — et la retire. La feuille `.dexp2-sheet` étant l'enfant direct du
   `.tg-form`, sa ligne était le formulaire ENTIER : toutes les questions
   partaient avec lui. Règle désormais : un bloc qui contient, hors de toute
   case, une ligne qui pose une question (`DME_QUESTION`) n'est pas la ligne
   de cette case — la case part seule. Et une feuille restée seule part sans
   pointillé (un pointillé de sa taille imprimait une grande boîte blanche).
2. **Les données d'un énoncé de probabilités ne posent pas de question**, et
   `dmeResteDe` les prenait pour du guidage : « On note : M l'événement… »,
   la liste des données, « Dans cette partie… On note X la variable
   aléatoire… » disparaissaient — le papier demandait « Justifier que X suit
   une loi binomiale » sans dire ce qu'est X. `.lbi-cons`, `.lbu-donnees`,
   `.lbt-evts` sont gardés (toute la famille des probabilités rédigées : le
   6.4.1, le 6.4.4 à 6.4.7 y gagnent leurs « Partie B » et leurs données) ; et
   « Partie A » SEUL compte comme une question (le titre `<h3>` d'une partie
   tombait, `DME_QUESTION` exigeant du texte après lui).
3. **Les consignes de l'écran passaient sur le papier** : « Rédige chaque
   réponse ; au-dessus de chaque champ, le bouton 📱… » (dans l'énoncé du 9.1.7
   au 9.1.10, désormais en `.aide-ecran`), « Construis l'arbre… Entrée ajoute
   une ligne… » (`.lbi-mode`), « Le bouton ➕ sous un nœud… » (`.lbr-cons`),
   « Construis ton tableau : … touche une case… » (`.lnw-instr`) rejoignent
   `DME_AIDES`. Deux `.lnw-instr` du 9.1.10 sont des DONNÉES (« On admet que
   f(x) = (a ln x + b)/x », « Dans toute la suite, f est définie sur
   [1 ; +∞[… ») : ils portent `dme-garde`.
4. **Le calque vide de l'arbre à construire** (410 px, aucune branche au
   départ) s'imprimait comme une figure : un grand blanc sous « Représenter
   les données à l'aide d'un arbre pondéré ». Un SVG sans tracé, dans un cadre
   sans texte, part ; un arbre de fiche a ses étiquettes et reste.

Et la PAGINATION du devoir entier laissait « Exercice 1 » seul sous l'en-tête
(page 1 blanche), puis « Exercice 2 » seul en haut de page : le titre ne
suivait sa question que si un tiers de page restait. Il part désormais avec
une question qui irait entière à la page suivante, et, posé sous l'en-tête
seul ou en haut d'une page neuve, il garde « seul » — la question qui le suit
se réduit (jusqu'à 85 %) pour tenir avec lui. Le DM n°15 tient en deux pages,
un exercice par page.

Comparé, au même tirage (`Math.random` figé), sur dix exercices dont la
photo avait bougé de plus de 5 % : sept identiques, trois qui gagnent leurs
titres de parties et leurs données et perdent les consignes d'écran (6.4.1,
6.4.2). Le PDF du DM n°15 a été fabriqué par `dmePdfFabriquer` et ses pages
relues en image. Le tableau à compléter du programme Python (6.4.7, partie C)
reste hors du papier, comme tout tableau à compléter (l'élève le dresse).

**Le document relu se télécharge en `.odt`, et l'élève redépose son fichier
corrigé** (Terminale v642, décembre 2026). Turquet : « je préfère que les
documents de l'élève qui sont analysés dans un devoir maison papier soient mis
au format odt pour que l'élève puisse corriger les erreurs ; il faudrait que
l'élève puisse déposer son fichier corrigé pour être réévalué. » Sous le
document recopié (v637), « 📝 Télécharger ce document à corriger (.odt) » :
le fichier se fabrique DANS la page, sans bibliothèque (`dmcpOdtFabriquer`,
une archive ZIP sans compression, `dmcpZip`, le `mimetype` en tête comme
l'exige le format). Un titre par réponse (style « Titre question »), ses
lignes, l'erreur au style de caractère « Erreur » (rouge, soulignée, son
numéro en exposant au style « Erreur num »), la conséquence au style
« Conséquence » (orange, pointillés), le commentaire et l'indice sous la ligne
(style de paragraphe « Commentaire IA »), les consignes et les questions à
finir au style « Consigne IA ». Ces styles sont NOMMÉS (dans `styles.xml`) :
un traitement de texte renomme les styles posés sur un paragraphe (P1, T1…)
mais garde leur parent — c'est ce qui permet de les reconnaître au retour.

Le retour : « 📄 Déposer mon document corrigé (.odt) » (`dmcpOdtDeposer`). La
page relit le `content.xml` (`dmcpOdtTexte`, décompressé par
`DecompressionStream` quand le fichier l'est — LibreOffice compresse), en
remontant la chaîne des styles : les paragraphes « Commentaire IA » et
« Consigne IA » ne repartent pas (les remarques de la relecture précédente
passeraient pour des écritures de l'élève), ni le numéro de l'erreur (« −9 »
suivi de « 1 » se relirait « −91 » — le premier essai l'a montré). Le texte
part à la MÊME relecture (action `copie`, champ `document`, aucune page) ; la
fonction ajoute `COPIE_DOC_SYS` (pas de localisation : page 0, les erreurs
seulement dans la copie recopiée) et rend `document: true` — une fonction pas
encore redéployée n'en rend rien, et la page le dit au lieu de montrer une
relecture de pages vides. La note sur 20 se calcule comme pour les photos, le
document comptant pour une page (`dmtNoteSur20(points, 1)`), sans la liste
« Photo k » ; elle entre dans l'historique. La dernière relecture d'un
document se remontre au retour (`ids: 'odt'`).

Éprouvé dans un vrai LibreOffice : le fichier fabriqué s'ouvre (converti en
PDF, l'erreur rouge numérotée, la conséquence orange, le commentaire en
italique) ; ré-enregistré par LibreOffice (compressé, ses propres styles
automatiques), il se relit à l'identique, sans les remarques ni les consignes.
Ce qu'aucun banc ne voit : un fichier enregistré au format `.odt` par Word ou
Google Docs (ils peuvent renommer les styles autrement — une remarque de l'IA
reviendrait alors avec le texte, sans fausser le reste), et la qualité de la
relecture réelle d'un document tapé.

**La correction du devoir sur papier montre ses fractions et ses tableaux,
sans l'essai de la page** (Terminale v643, décembre 2026 ; travail de la PR
1424, repris). Turquet, sur la correction du DM n°15 : « il manque toujours des
choses dans les cases ; il faudrait supprimer les réponses avec 0 et les
indices, pour n'avoir que les corrections avec l'énoncé de chaque question ».
Deux causes. Les cases vides des encadrés verts étaient des fractions (1/x,
a/x, 1/2, 1/e) et le tableau de variations : html2canvas peint le fond d'un
élément `inline-block` APRÈS les éléments en ligne atomiques qu'il contient
(une fraction en `inline-flex`, un tableau) — le fond vert de `.mf-cor` les
recouvrait dans le PDF, le navigateur les montrait. `dmePdfFondsDessous()`
rend `position:relative` tout cadre en ligne à fond ou bordure avant la photo :
html2canvas en fait une couche, fond d'abord ; la mise en page ne bouge pas.
Le contrôle (6 sexies ter) tient les deux bords sur le vrai html2canvas, et
se déclare non applicable en Première, qui n'a pas encore la fonction. Et le
« 0 » et le « Il manque… » étaient la feuille de rédaction d'ESSAI que la page
remplit pour écrire sa correction (`.lnw-sheet`, `.lnw-rem`) : `dmCorrigeQ` les
retire là où une correction est écrite (`.lnw-cor`).

**Puis la loi binomiale rédigée — et la règle est devenue celle de TOUTE
feuille rédigée** (Terminale v646, décembre 2026). Turquet, sur la Partie C du
même DM n°15 : « il y a toujours le 0 dans les réponses, et l'indice de
l'encadré jaune », puis « il faudrait retenir cette règle pour les prochaines
feuilles de correction à rédiger de cette manière ». Le correctif de la v643 ne
reconnaissait que les feuilles du logarithme (`.lnw-sheet`, `.lnw-rem`) ; la
loi binomiale rédigée, les arbres construits et les autres feuilles du thème 6
rangent leur remarque en `.lbi-rem`, d'`id` celui de la feuille suivi de
« -rem », et leur correction en `.lbr-cor`. `dmCorrigeQ` retire maintenant,
devant toute `.lnw-cor` ou `.lbr-cor`, la remarque et la feuille qu'elle
commente (reconnue par cet `id`). La forme est devenue une règle de CLAUDE.md
(« feuille → remarque → correction »), tenue par un contrôle en 6 sexies ter
qui passe les trois formes connues à `dmCorrigeQ` et vérifie qu'une feuille
jugée juste reste ; éprouvé des deux côtés (l'ancien code laisse « ESSAI » et
« REM » de deux formes sur trois). La Première n'a pas de feuille rédigée
corrigée : le contrôle s'y déclare non applicable.

**Le document à corriger passe en Word, ses formules dans l'éditeur
d'équations — et le PDF les montre empilées** (Terminale v647, décembre 2026).
Turquet, sur la question « est-il possible d'avoir des écritures
mathématiques dans un odt ? » : « mettre au format word avec l'éditeur
d'équation et en pdf ». Un .odt sait porter des formules, mais l'élève les
modifie dans la syntaxe de LibreOffice Math, et Word ou Google Docs les
reprennent mal ; les équations de Word (OMML) se modifient dans Word,
LibreOffice et Google Docs. Trois pièces :
- la fonction demande les formules des lignes de « copie » en LaTeX entre
  `\( \)`, les balises `[[Rk]]`/`[[Ok]]` HORS des formules, et rend sa commande
  à un `\frac` ou un `\times` écrit avec un seul antislash dans le JSON (au
  parse, `\f` devenait un saut de page, `\t` une tabulation : `latexLigne`) ;
- la page affiche chaque ligne par `conseilHTML` (fractions empilées, à
  l'écran comme dans le PDF, qui photographie l'écran), et fabrique le
  `.docx` sans bibliothèque (`dmcpDocxFabriquer`, `dmcpZip`) : chaque formule
  traduite du LaTeX en OMML (`dmcpOmml` — fractions, puissances, indices,
  racines, fonctions, symboles ; une commande inconnue s'écrit telle quelle),
  les formules qui se suivent réunies en UNE équation, chaque morceau à sa
  couleur (LibreOffice dessine « ¿ » après un « = » qui finit une équation :
  « 4x = » et l'erreur « −9 » coupés en deux équations le montraient), le
  numéro de l'erreur après l'équation ;
- le retour : `dmcpDocxTexte` relit `word/document.xml`, chaque équation
  rendue en LaTeX (`dmcpOmmlTex`), sans les paragraphes « Commentaire IA » ni
  « Consigne IA » (reconnus par l'identifiant du style ou par son NOM, qu'un
  logiciel qui renomme l'identifiant garde), sans le numéro de l'erreur, sans
  le texte supprimé d'une modification suivie. Un `.odt` se relit encore.

Éprouvé dans un vrai LibreOffice (il a fallu installer `libreoffice-writer`
et `libreoffice-math` dans le conteneur : sans le module des formules, les
équations disparaissent à l'ouverture, sans un mot) : le fichier s'ouvre,
fractions, exposants, indices, racine et ⟺ en équations ; ré-enregistré au
format Word par LibreOffice, il se relit à l'identique. Deux réserves :
LibreOffice ignore la couleur posée dans une équation (Word la montre) et
écrit « 0 ,88 » avec un blanc après la virgule. Ce qu'aucun banc ne voit : un
fichier ouvert et enregistré par Word lui-même ou par Google Docs.

**Le numéro de l'erreur devient une pastille, et « Me montrer mes erreurs »
ne remonte plus la page** (Terminale v650, décembre 2026). Sur l'exemple du
DM n°15 montré à Turquet, le numéro de l'erreur, écrit en exposant après la
formule fautive, se lisait comme un exposant : « u′(x) = x » devenait « x¹ »,
« 0,88ⁿ » devenait « 0,88ⁿ² ». À l'écran (et dans le PDF), le numéro est une
pastille rouge à côté de l'erreur (`.dmcp-t-num`) ; dans le fichier Word, le
chiffre cerclé ① ② (`dmcpRond`), au style « Erreur num » sans exposant.
Puis Turquet : « quand on appuie sur Me montrer mes erreurs, l'affichage
remonte en haut de la page ». La relecture prépare la correction de référence
et les modèles du site en rejouant les écrans des exercices, puis
`show('dmenonce')` — qui remet la page en haut. `dmcpRelire` garde la
position de l'élève et la rend après chaque étape ; le résultat vient à
l'écran quand il arrive. Contrôle (6 sexies ter ter), éprouvé des deux côtés :
sur l'ancien code, la page passait de 3033 px à 0 avant l'envoi.

**La copie d'un devoir sur papier est rangée aussi en ligne — migration 014**
(Terminale v651, décembre 2026). Turquet : « quand on revient sur un devoir
maison papier, peut-on retrouver les photos et les documents produits avec ? »,
puis « oui, fais la migration ». Jusque-là, la copie ne vivait que dans
l'IndexedDB de l'appareil. Le modèle est le Grand oral (013) : un bucket privé
`copies_papier`, le premier segment du chemin = l'identifiant de l'élève
(table `eleves`), puis le devoir et l'exercice (`_tout` pour le devoir
entier) ; dedans, chaque page en JPEG et `etat.json` — les pages, la dernière
relecture (le document relu compris) et les notes proposées. Une politique de
REMPLACEMENT en plus du Grand oral : `etat.json` se réécrit à chaque relecture.
Chaque `dmcpSauver` repart en ligne un instant plus tard (`dmcpPousser`) : les
pages pas encore envoyées, `etat.json`, puis les pages retirées effacées. À
l'ouverture, la copie de l'appareil et celle d'en ligne sont lues ensemble ; la
plus récente (`quand`) gagne, et une copie de l'appareil absente d'en ligne
(déposée avant la migration) y part. Le professeur la voit sous l'énoncé, depuis
la ligne « DM sur papier » des signalements (`dmcpProfCopie`) : pages par
adresses signées, dernière relecture, document relu en Word ou en PDF.
Un piège vu au premier essai : le délai de l'envoi était annulé en quittant
l'écran (`dmcpRetirerBloc`) — un élève qui part aussitôt après une
modification ne l'aurait jamais envoyée. Le délai est par copie et n'est plus
annulé. Sans la migration, le bucket n'existe pas : la copie reste sur
l'appareil, sans un mot de panne. Contrôles en 6 sexies ter ter : l'envoi, une
page retirée effacée, la copie retrouvée sur un appareil vidé, la vue du
professeur ; la migration elle-même ne se joue dans aucun banc.

**Puis les erreurs se sont montrées DÈS LE DÉPÔT, et ajoutées au document**
(Terminale v654, décembre 2026). Turquet : « quand on dépose un document,
immédiatement montrer les erreurs, et les incorporer au document Word et PDF
s'il est déjà créé ». La relecture part seule dès qu'une page est arrivée
(`dmcpAjouter` appelle `dmcpRelire`) ; un dépôt Word partait déjà seul ; « Me
montrer mes erreurs » reste, pour la redemander. Une copie en photos se relit
entière, comme avant : le document relu, donc son Word et son PDF, contiennent
toutes les pages. Mais une page déposée APRÈS un document corrigé ne doit pas
faire relire les photos que ce document corrige, ni perdre sa relecture : la
relecture d'un document garde la liste des pages déjà là (`pagesIds`), la page
nouvelle est relue SEULE, et `dmcpFusionner` l'ajoute — ses réponses rangées à
leur question dans l'ordre de l'énoncé (exercice, puis question, en ordre
numérique), ses remarques à la suite avec leurs numéros décalés dans les
balises `[[Rk]]`/`[[Ok]]`, ses points comptés en plus (page 1 : le document,
puis chaque page ajoutée, `pagesVues`), une question « à finir » retirée si la
page y répond. La fonction Edge n'a pas changé (elle refuse un document ET des
pages dans le même envoi). Une relecture de document d'avant la v654 n'a pas
`pagesIds` : une page ajoutée fait alors relire toutes les photos, comme avant.
Un PDF déjà ouvert dans un onglet ou un Word déjà téléchargé ne changent pas :
ce sont les suivants, fabriqués depuis la relecture, qui portent l'ajout. Les
bancs coupent la relecture au dépôt (`window.dmcpRelectureAuto=false`) là où
elle se clique ; contrôles en 6 sexies ter ter : la page relue sans clic et
seule, puis ajoutée au document, au Word et à la note.

**Puis les ARBRES PONDÉRÉS sont venus dans le document, son PDF et son Word**
(Terminale v654, le même jour). Turquet : « il faudrait mettre les arbres de
probabilités sur le PDF et le fichier Word construit ». L'IA recopiait un arbre
en lignes de texte, illisibles. Elle le recopie désormais en UNE ligne
`[[ARBRE]]` : chaque branche par son chemin depuis la racine (« A → B̄ ») et sa
probabilité après « : », une probabilité fausse dans ses balises `[[Rk]]`. La
fonction garde cette balise — elle retirait toute balise autre que `[[Rk]]` et
`[[Ok]]` — en tête de ligne seulement, et ne coupe pas la ligne d'un arbre à
400 caractères (1 500). La page la dessine (`dmcpArbreLire`, `dmcpArbreSVG`) :
un SVG aux attributs écrits, que html2canvas garde pour le PDF ; un contraire
`\overline{A}` porte un trait dessiné au-dessus (deux nœuds « A » et « Ā » ne
se confondent pas : la clé du nœud compte le trait — c'est le banc qui l'a
vu, l'arbre n'avait que deux branches). Le Word reçoit le dessin en image
(PNG fabriqué par un canevas, `dmcpArbresPng`, relié par `rIdArbrek`), puis la
ligne en texte « Arbre pondéré : … », que l'élève corrige et que la relecture
de son fichier lit ; la fonction sait la recopier en `[[ARBRE]]`. Au passage,
la relecture d'un Word perdait le trait des contraires : `m:bar` (et un accent
macron) redonnent `\overline{…}`. Contrôles : 6 sexies ter ter (le dessin, le
Word, la relecture) et `tests/fonction-ia.js`.

**Les consignes pour l'IA se récupèrent sur la page des devoirs à la maison (Terminale, décembre 2026).**
Demande de Turquet : un bouton « 🤖 Récupérer les consignes d'aide pour l'IA »
sur la page « Devoirs à la maison » (pas sur les fiches de travail :
`openDevoirsEleve` le cache pour `genreEleve === 'fiche'`). Il ouvre un
encadré qui télécharge UN SEUL fichier, `docs/consignes-ia/CONSIGNE-IA-TERMINALE.md`
— la consigne et, en Partie 3, les méthodes du site (les rappels `RAP_*`),
fusionnées le même jour à la demande de Turquet (« qu'il n'y ait qu'un seul
fichier, peut-être en zip ») : un seul `.md` plutôt qu'un zip, que plusieurs IA
d'élèves n'ouvrent pas. `METHODES-DU-SITE-TERMINALE.md` a été retiré. Si les
rappels du site changent, la Partie 3 ne suit pas toute seule : à régénérer.
Puis, le même jour, une carte sur l'ACCUEIL, juste à côté de « Voir les devoirs
à la maison » : « Les consignes pour que ton IA t'aide au mieux dans ton travail
à la maison » (`#iaConsignesCarte`). Elle déplie sous les cartes, sur toute la
largeur de la grille, une copie de l'encadré de la page des devoirs
(`iaConsignesAccueil()` recopie `#iaConsignesBoite`) : un seul texte à tenir.

**Puis la consigne a guidé un devoir ENTIER, et sa Partie 3 se régénère (Terminale, décembre 2026).**
Demande de Turquet, sur le DS2 (ln x / x, test de dépistage et loi binomiale) :
« que la consigne te dirige pour aider un élève à faire ce devoir ». Trois
manques, trouvés en jouant l'IA de l'élève sur ce devoir :
1. *Aucune demande « tout le devoir ».* La Partie 2 n'avait que « Relis mon
   devoir » et « Aide-moi pour la question … ». Nouvelle section 2.6
   « Aide-moi à faire ce devoir » : le plan (chaque question et le TITRE de sa
   méthode, sans résultat), où l'élève en est, une question à la fois comme en
   2.5, les résultats réutilisés d'une question à l'autre, la lecture graphique
   et la calculatrice (cohérence, jamais la valeur), un corrigé joint qui ne
   sert qu'à vérifier. En 2.2, un tableau « Où trouver la méthode » relie les
   questions fréquentes d'un devoir aux titres de la Partie 3 — tous vérifiés
   présents.
2. *La Partie 3 avait perdu l'écriture mathématique.* Recopiée à la main depuis
   le texte affiché, elle disait « P(A) = 1 − P(A) » (la barre de Ā perdue),
   « PA(B) », « 0,83n < 0,001 », et 48 lignes de LaTeX brut. Pour la question
   du seuil du DS2, l'IA lisait « 1 − 0,306n ». `docs/consignes-ia/generer-methodes.js`
   la régénère depuis les `RAP_*` de `terminale.html` (évalués dans `vm`) :
   A̅ (barre combinante), Uₙ, P_A(B), 0,306ⁿ, e^(2x), fractions en (a)/(b),
   (k parmi n), références `{identifiant}` remplacées par le nom de l'exercice.
   `--verif` échoue si le fichier n'est plus à jour ; aucun banc ne le lance
   encore (il toucherait `tests/`, donc les trois niveaux) : à relancer quand
   un rappel change. Les Parties 1 et 2 ne sont pas touchées par le script.
3. *34 rappels manquaient* : la Partie 3 n'avait pris que les rappels titrés
   `<b>…</b>`, pas ceux en `<h4>` (« Rappel de cours — … ») — les dérivées
   usuelles, limites et asymptotes, TVI, tangente, convexité : la moitié du
   DS2. Ils sont rangés dans « Suites et récurrence » et une nouvelle section
   « Étude de fonction : dérivée, limites, TVI, tangente, convexité » (89 en tout).

Et le script a trouvé un défaut de la page : `RAP_SVR`, `RAP_SVD` et `RAP_SSV`
écrivaient leur LaTeX avec UNE barre oblique dans un gabarit JavaScript —
`\(` devient `(`, `\f` un saut de page, `\r` un retour chariot : `rapMaths()`
ne trouvait aucun délimiteur et l'élève lisait « (f(x)=rac{3}{4-x}) » dans le
rappel des exercices de variation de suite (`svr`, `svd`, `ssv`). Barres doublées (v658), vu rendu
dans Chromium. Le générateur refuse désormais toute écriture non convertie
(« rac{ », `\(`), ce qui attrape la récidive dans un rappel recopié.

**Puis le PREMIER MESSAGE de l'IA s'est fixé (décembre 2026).** Demande de
Turquet : l'IA dit « Il manque l'énoncé. » s'il n'y est pas (une copie ou un
corrigé ne le remplacent pas), puis « À tout moment, tu peux déposer une photo
de ton travail pour que je l'analyse. » et « Tu veux de l'aide pour quelle
question ? » — sauf si l'élève a déjà nommé sa demande. Une photo déposée en
cours de route s'analyse aussitôt, en texte (2.3), sans ODT ni PDF. Section
« Ton premier message, et la suite » en tête de la Partie 2, sans numéro pour
ne pas décaler les renvois 2.3, 2.4 b, 2.5.

**Puis l'IA est devenue un PROFESSEUR PARTICULIER (décembre 2026).** Demande de
Turquet : qu'elle sache demander « Peux-tu me préciser ce que tu ne comprends
pas ? », analyse AVEC l'élève sa ou ses difficultés, puis propose une aide
détaillée selon la difficulté. Section « Comprendre la difficulté de l'élève »
(Partie 2, sans numéro) : la question, l'origine cherchée par petites questions
du plus en amont (énoncé, cours, méthode, calcul, rédaction, résultat d'avant),
la difficulté reformulée et confirmée, une aide propre à chaque origine (exemples
à d'autres valeurs, calcul d'entraînement plus simple, plan de justification),
la compréhension vérifiée, le retour à la question. La règle 6 de 2.3 tient :
jamais la réponse du devoir. 2.5 y renvoie avant la méthode, et quand l'élève
bloque deux fois.

**Puis l'aide s'est réglée sur la difficulté de l'élève — huit ajouts (décembre 2026).**
Demande de Turquet (« tout », sur huit propositions) : l'aide par paliers
(question ouverte, nom de la méthode, propriété et exemple à d'autres valeurs,
une étape intermédiaire — jamais de cinquième palier) ; les erreurs fréquentes
chapitre par chapitre, chacune avec sa remédiation (nommée, jamais corrigée) ;
le mini-exercice d'entraînement, seul cas où l'IA donne une correction ;
l'aide adaptée au profil (ne démarre pas, va trop vite, veut recopier, a du
mal à lire, découragé) ; la calculatrice touche par touche (TI-83 Premium CE,
NumWorks, Casio Graph 35+E II/90+E — chemins des modèles courants, l'IA
demande ce que l'élève voit s'ils diffèrent) ; les modèles de rédaction à
trous (TVI, binomiale, seuil, convexité, primitive, récurrence…) ; le bilan de
fin de séance. Et sous chaque méthode de la Partie 3, la ligne « S'entraîner
sur le site » : `generer-methodes.js` ouvre chaque exercice dans Chromium
(élève fictif, `loadConfig` neutralisé), lit le rappel qu'il affiche
(`RAPPELS_ID[id]` ou `RAPPELS[test.kind]`, comme `rappelHTML()`) et range son
numéro sous la méthode de même titre — les 113 exercices sont placés. Le
script lit désormais TOUTES les déclarations `const RAP_…` de la page (les sept
`RAP_DV*` du devoir de vacances vivaient après `RAPPELS` et manquaient) : une
section « Sujets de synthèse (devoir de vacances) » ferme la Partie 3, dont le
10.7, (a + b ln x)/x, le cousin de l'exercice 1 du DS2.

**Puis la calculatrice s'est réglée sur celles des élèves (décembre 2026).**
Turquet : TI-83 Premium CE et NumWorks, une Casio. Chemins revus sur sources :
le manuel officiel NumWorks (version 20 : application Probabilités et ses
« Type de bornes » X ≤ a, a ≤ X, a ≤ X ≤ b, X = a ; boîte à outils
binompdf(m, n, p) et binomcdf(m, n, p), la VALEUR en premier ; Grapheur,
« Régler l'intervalle »), la fiche Casio Éducation « loi binomiale, menu
statistique » (DIST → BINOMIAL, BINM sur la Graph 35+E II ; Bcd avec borne basse
et haute sur la Graph 90+E, une seule valeur sur la 35+E II), des fiches TI
(binomFdp, binomFRép, déf table, table). Le menu TABLE de la Casio, lui, n'est
écrit d'après aucune source.

**Puis « Choisis ton IA » : quatre boutons qui téléchargent la consigne et
ouvrent l'IA (Terminale, décembre 2026, v665).** Question de Turquet : « quelle
est la méthode la plus simple pour que l'élève utilise ce fichier ? » Un lien
vers une IA déjà réglée aurait évité tout fichier, mais les Gems de Gemini ne se
créent plus depuis le 17 novembre 2026 ; les « compétences » qui les
remplacent ne se partagent pas encore et sont réservées aux plus de 18 ans
(beaucoup d'élèves de Terminale en ont 17) ; un GPT range un fichier de 135 Ko
en connaissances, lues par morceaux ; un projet Claude ne se partage pas hors
d'une organisation. Le fichier ne passe pas non plus par l'adresse de l'IA
(135 Ko). Donc, dans `#iaConsignesBoite` (recopiée sur l'accueil) : ChatGPT,
Claude, Gemini, Le Chat (`IA_ADRESSES`, `iaOuvrir()`, `#ia-choix`) — le clic
télécharge la consigne PUIS ouvre l'IA dans un nouvel onglet, dans le même
geste (sinon l'onglet est bloqué) ; l'élève joint le fichier avec 📎, la phrase
sous les boutons le lui dit. Le lien de téléchargement porte aussi
`target="_blank"` : un navigateur qui ignorerait `download` ouvre le fichier à
côté, sans quitter le site. Piège de banc : sur `file://`, Chromium ignore
`download` et la page NAVIGUE vers le fichier ; le contrôle (banc navigateur,
7 ter) sert donc la page en http (`servirRacine()`), comme le site, et exige le
téléchargement, l'onglet de gemini.google.com et l'élève resté sur l'accueil.

**Puis l'IA s'ouvre avec un premier message : le menu (Terminale, décembre
2026, v669).** Turquet, devant ChatGPT ouvert et vide : « il faudrait que l'IA
affiche : dépose un énoncé, demande de l'aide sur une question de l'énoncé,
dépose ta réponse pour que je te donne un avis ». La consigne ne passe pas par
l'adresse ; un message court, si : `IA_MESSAGE` part dans `?q=` (ChatGPT,
Claude, Le Chat — `IA_ADRESSES` finissant par « = ») et est copié dans le
presse-papiers pour tous (Gemini n'a pas de paramètre : l'élève colle). Il dit
à l'IA, si le fichier n'est pas joint, de ne répondre que le menu, précédé de
« Joins d'abord avec 📎 le fichier… ». Et la consigne (Partie 2, « Ton premier
message ») commence par le même menu, une fois jointe. Contrôle (banc
navigateur, 7 ter) : le message copié porte les trois choix, et l'adresse de
ChatGPT porte exactement ce message. Aucun banc ne voit si chaque IA lit
vraiment son `?q=`, ni si elle l'envoie seule ou l'écrit seulement.

**Puis « sur Gemini rien ne se passe » : l'encadré dit de coller (Terminale,
décembre 2026, v670).** Gemini ne lit aucun `?q=` : il s'ouvre vide, le message
n'est que dans le presse-papiers, et la phrase sous les boutons ne suffisait
pas. Turquet a vérifié que Ctrl + V le fait bien apparaître. Le clic écrit
donc, dans l'encadré du bouton cliqué (`.ia-choix-info`, `IA_INFO` ; il existe
deux encadrés, page des devoirs et accueil, d'où `bouton.closest(…)` plutôt
qu'un identifiant), un message vert : pour Gemini, « clique dans « Demander à
Gemini » et colle-le… Connecte-toi à ton compte Google pour pouvoir joindre le
fichier » — sans compte, Gemini peut refuser les fichiers ; pour les autres,
« envoie-le ; s'il n'apparaît pas, colle-le ». Contrôle (banc navigateur,
7 ter) : après le clic sur Gemini, le message est visible et dit de coller.

**Puis des images dans les cartes de l'accueil, et l'aide IA sur sa page
(Terminale, décembre 2026, v672).** Turquet a fourni deux images : l'élève à la
tablette avec le robot pour l'aide IA, l'élève qui écrit dans son cahier pour
les devoirs à la maison — « dans les boutons ». Elles vivent dans
`dessins/terminale/` (`accueil-aide-ia.webp`, `accueil-devoirs.webp`, 520 px,
25 et 33 Ko), le premier dossier de dessins de la Terminale : le profil le
déclare (`dessins` dans `tests/profils.js`), sans quoi le banc principal
rougit. Elles se posent en tête de carte (`.choice.avec-img .choice-img`,
16/10, recadrées). Et la carte de l'aide IA n'ouvre plus l'encadré sous elle :
« affiche le résultat dans une nouvelle page » — l'écran `scr-aideia` (inscrit
dans `ecransHorsExercice`), l'image en tête, l'encadré recopié de
`#iaConsignesBoite` au premier passage sous le même identifiant
(`#iaConsignesAccueil`), « ← Accueil ». Contrôle (banc navigateur, 7 ter) : les
deux images de l'accueil sont chargées, la carte ouvre `scr-aideia` avec son
image et ses quatre boutons.

**Puis, sur l'iPad de Turquet, le PDF ne venait pas : au doigt, plus d'autre
onglet** (Terminale v723, Première v569, décembre 2026). « Je n'arrive pas à
télécharger le PDF, sans doute parce que je suis sur une tablette » — tout le
devoir comme un seul exercice. Sa copie d'écran montre la vue intégrée de
l'iPad (croix en haut à gauche). Deux causes probables, déduites et non
reproduites (aucun iPad ici) : l'onglet « Préparation du PDF… » passe devant la
page, que la tablette endort, et la préparation s'arrête ; et la vue intégrée
n'affiche pas une adresse `blob:` dans un autre onglet. Au doigt
(`dmeAuDoigt()` : `pointer: coarse`, ou un iPad qui se présente comme un Mac),
`dmeOuvrirOnglet` n'ouvre donc rien : un panneau dans la page (`#dmePret`)
annonce la préparation, puis propose « 📤 Enregistrer, imprimer ou envoyer » (la
feuille de partage, `navigator.share`, qui veut un geste : d'où le bouton) et
« 📥 Télécharger ». Énoncé, correction, copie relue, et le Word de la Terminale,
passent tous par là ; l'ordinateur garde son onglet et son bandeau. Piste
écartée par la mesure : la question la plus haute fait 5,3 millions de pixels,
loin de la limite de 16,7 d'un iPad ; les images rendues libèrent tout de même
leur mémoire au fur et à mesure (`cv.width=0`). Contrôle : banc navigateur,
6 sexies ter (aucun onglet, un vrai PDF nommé remis au partage, le
téléchargement). Aucun banc ne voit la vraie feuille de partage d'un iPad.

**Et le PDF du DM n°16 perdait ses questions** (mêmes versions, vu en ouvrant le
PDF fabriqué pour le correctif précédent). `DME_QUESTION` reconnaissait « a) »,
« 2. », « (1) », pas « 1) » : dans les 10.1 à 10.7, chaque question « 1) … »,
« 2) a. … » passait pour du guidage et partait du papier ; et au 10.5, la donnée
sans numéro (« 60 % de la population est vaccinée… ») partait aussi. La règle
admet « 1) » (Terminale et Première), et une ligne `.dvc-q>.apf-cons` n'est
jamais du guidage. Comparés à tirage identique, avant et après : neuf énoncés
papier changent en Terminale (les sept du thème 10, et les deux « Synthèse
proba », qui perdaient eux aussi des questions), aucun en Première. L'énoncé se
refait depuis les questions rangées : un devoir déjà envoyé le retrouve complet.
Contrôle : `dmPdf.guide`, sur `vacances-suite` et `vacances-vaccin`.

**Puis, sur l'iPad de Turquet, la consigne pour l'IA restait introuvable : au
doigt, deux gestes** (Terminale v727, décembre 2026). « Je n'arrive pas à trouver
les fichiers consigne », avec ChatGPT. Le bouton téléchargeait et ouvrait l'IA
dans le même clic : l'application ChatGPT passait devant le site avant que
l'iPad ait enregistré le fichier (cause déduite de ses copies d'écran, aucun
iPad ici). Au doigt (`dmeAuDoigt()`), le bouton d'une IA ouvre donc trois étapes
dans l'encadré (`.ia-doigt`) : « 📤 Enregistrer la consigne » (feuille de
partage, « Enregistrer dans Fichiers » ; un lien de téléchargement si l'appareil
ne partage pas de fichier), « Ouvrir ChatGPT », puis où retrouver le fichier
(« Récents », ou la recherche). « Télécharger seulement la consigne » suit la
première étape. L'ordinateur ne change pas. Contrôle : banc navigateur, 7 ter.
Aucun banc ne voit la vraie feuille de partage d'un iPad.

**Puis chaque devoir maison a demandé d'abord : EN LIGNE ou SUR PAPIER**
(Terminale v730, Turquet, décembre 2026 : « pour chaque devoir maison proposer
l'option sur papier ou en ligne sans mettre la liste des exercices ; en ligne,
on fait comme d'habitude ; papier, un bouton pour récupérer l'énoncé en PDF et
un autre pour déposer ses exercices résolus ; il n'y a que la présentation qui
change »). La carte d'un devoir (`dmtCarteDevoir`) ne nomme plus aucun
exercice : « En ligne » mène à `ouvrirDevoirDetail`, inchangée sauf sa carte
« tout sur papier », retirée ; « Sur papier » à `dmtOuvrir`. L'accueil, le bilan
et « ?devoir=15 » passent par `ouvrirDevoirChoix` (la même carte, seule) ; la
« Sortie » d'un exercice revient, elle, à la page en ligne. L'écran papier a
deux boutons (`dmtHautPoser`) : l'énoncé en PDF, et le dépôt, éteint tant que
l'énoncé n'est pas tiré. L'énoncé à l'écran et ses « Indice » sont repliés sous
« Voir l'énoncé à l'écran » ; le bloc de la copie se déplie au clic, ou seul si
une copie attend. Cet écran est partagé avec le papier d'UN exercice et la vue
du professeur : `dmtHautVider()`, appelée par `dmcpPoser` et `dmcpRetirerBloc`,
rend visible ce que le devoir entier avait replié. Le devoir de vacances (thème
10), qui n'est pas dans la base, offre le même choix (`dmtDev`,
`DMT_VACANCES`). Les fiches de travail gardent leur liste. Piège du banc : la
carte des vacances est la PREMIÈRE de la page, un sélecteur sans `.dl-card`
cliquait son bouton. Banc : « 6 sexies ter ter ».

**La couleur d'une erreur se met DANS la formule, elle ne la coupe jamais**
(Terminale v745, décembre 2026). Turquet, sur la photo d'une dérivée de
quotient : l'IA avait bien lu g′(x) = (3eˣ(eˣ + 1) + 3eˣ × eˣ)/(eˣ + 1)², le
document montrait « \(g′(x) …+❶3eˣ × eˣ(eˣ + 1)² ». L'erreur était le « + » du
numérateur ; `dmcpTagsHorsMaths` refermait la formule à chaque balise, donc au
milieu du `\frac` : deux moitiés de LaTeX sans accolades. Le Word était coupé
de même, et l'élève redéposait une formule cassée. La consigne donnée au modèle
(« les balises restent hors des formules ») ne pouvait pas être tenue pour une
erreur à l'intérieur d'une fraction. `dmcpBalisesEnMarques` recolle d'abord une
formule que le modèle a coupée lui-même (accolades ou `\left` encore ouverts),
puis change chaque paire de balises en caractères privés, que `dmcpTexMarques`
traduit en `\class` de MathLive (écran, PDF) et `dmcpOmml` en couleur de runs
(Word ; le numéro suit l'équation, comme avant). L'exposant garde sa base et le
numéro passe après lui ; une paire à cheval sur deux groupes perd sa couleur,
jamais la formule ; une formule jamais refermée se referme. La fonction Edge n'a
pas changé. Banc : « 6 sexies ter ter », treize endroits, qui rougit sur
l'ancienne fonction — l'ancien contrôle ne posait l'erreur qu'à CÔTÉ d'une
fraction. Ce qu'aucun banc ne voit : la marque sur la PHOTO, dont le modèle
estime les pixels (il avait souligné le « + » voisin, dans eˣ + 1).

**La marque sur la photo désigne d'abord LAQUELLE des écritures semblables**
(fonction Edge, décembre 2026 ; aucune page ne change). Sur la même photo, l'IA
avait souligné le « + » de (eˣ + 1), pas le « + » faux qui sépare les deux
termes. L'échelle n'y était pour rien : une page de 1600 px tient dans la
résolution de Haiku 5.5 (2576 px, 4784 jetons), ses pixels sont ceux de l'image.
C'est la consigne qui ne demandait que « + ». Le modèle écrit maintenant
"ligne" — toute la ligne, l'écriture fautive entre ⟦ et ⟧ — AVANT x, y, l, h
(il écrit de gauche à droite : l'ordre des champs compte) ; un signe seul se
souligne avec le terme qui le suit, une cible assez grande pour une position
estimée ; les balises de la copie recopiée se posent DANS la formule (la page
sait le faire depuis la v745) et chaque remarque doit y avoir la sienne. "ligne"
ne sort pas de la fonction. Éprouvé sur la photo de Turquet (marque effacée)
avec le même modèle, hors de la fonction déployée : ancienne consigne, deux
essais, deux fois le mauvais « + » ; nouvelle, quatre essais, quatre fois le bon
terme, dont deux où le trait part un peu trop à gauche. Une seconde copie d'essai, déjà
bien marquée, le reste. L'exemple de la consigne n'est PAS la formule de la
photo, sinon l'essai se jouait d'avance. Banc : `tests/fonction-ia.js`. À
redéployer (`supabase/LISEZMOI.md`, 5 bis).
