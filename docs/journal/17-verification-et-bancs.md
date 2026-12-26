# Vérification, bancs de test et numérotation des sections

Chronique du projet — pourquoi cette règle existe, ce qu'elle a coûté,
par quel sabotage elle a été éprouvée. Les règles qui valent à chaque
tour vivent dans `CLAUDE.md` ; ce fichier garde le détail et les preuves.

---

**La même erreur, huit fois, n'est pas huit mesures.** Une poussée a échoué huit
fois de suite sur `could not read Username`, et le message a été relu huit fois
comme s'il était neuf. Il ne l'était pas : il décrit ce que git constate au tout
dernier maillon — « je n'ai pas d'identifiant à présenter » — et ne dit rien de
la cause. Celle-ci était trois maillons plus haut, hors du dépôt : aucun compte
GitHub n'était lié au compte claude.ai. L'installation de l'application GitHub
côté dépôt, elle, était parfaite, si bien que la vérifier ne pouvait qu'innocenter
la mauvaise moitié de la chaîne.
Ce qui a fini par trancher, ce sont les outils qui contrôlent l'autorisation
EN AMONT et savent la nommer : `list_repos` répond `no GitHub account linked`,
`create_session` répond `github_repo_access_denied`. Ils ont été essayés en
dernier ; ils auraient dû l'être au deuxième échec. La règle : quand une erreur
revient à l'identique, cesser de la reproduire et changer de couche — remonter
la chaîne jusqu'au maillon capable d'expliquer, au lieu d'interroger celui qui
ne sait que constater. C'est la règle 3 appliquée au diagnostic : une
vérification qui ne prouve rien ne prouve pas davantage en la répétant.

**Deux bancs jsdom ne se lancent pas EN MÊME TEMPS.** `verifier.js` écrit ses
contrôles dans `ctrl<i>.js` sous le dossier temporaire du système, et deux
exécutions parallèles — `test:secondes` et `test:premiere` lancés côte à côte
pour gagner du temps, septembre 2026 — se prennent ces fichiers l'une à
l'autre : la seconde s'arrête sur « ENOENT … unlink /tmp/ctrl1.js », un échec
qui ressemble à un défaut de la page et n'en est pas un. `npm test` les
enchaîne, exprès. Une campagne de sabotage, qui relance le banc en boucle, se
joue seule sur la machine, sans banc à côté — sans quoi un banc interrompu
fait rougir un sabotage qui ne mesurait rien.

**Un bug trouvé devient un contrôle.** Sinon il reviendra. Les trois pannes qui
ont motivé ce banc de test y sont chacune couvertes par une ligne.

**Une clé écrite deux fois dans `tests/profils.js` ne casse rien — elle
gagne.** C'est un objet littéral : la seconde écrase la première, `node --check`
passe, et l'objet est parfaitement valide. Un `suivant` ainsi doublé a fait
attendre le banc navigateur sur un sélecteur absent de l'écran : quarante tours
de boucle, vingt minutes, et pas un mot — la boucle retombait chaque fois sur
« valider ». Deux gardes désormais : le banc s'arrête au premier tour si le
sélecteur « suivant » ne désigne rien, et un contrôle lit le SOURCE du profil
en suivant la profondeur des accolades pour nommer la clé en double. Trouvé en
nettoyant : `main` en portait déjà deux, arrivées par un script de restauration
qui réinsérait des entrées déjà présentes.

**Un NUMÉRO de section du banc ne désigne qu'une section — et un en-tête qui
n'imprime pas son titre est pire qu'un titre absent.** Les numéros
(« 6 vicies ter », « 11 quater ») ne pilotent rien : ils servent à RETROUVER
une section, dans la sortie du banc et dans les paragraphes de ce fichier qui
la citent. Trois étaient ambigus, et aucun ne cassait quoi que ce soit —
c'est pour cela qu'ils ont vécu des mois. « 6 octodecies » désignait la
récurrence rédigée ET {placer-image} ; « 6 vicies ter » le 4.6 ET
{solutions-graphique} ; et « 6 vicies quater » vivait dans l'en-tête de
{synthese-fonction} sans qu'aucun `titre()` ne l'imprime — ses quatre
contrôles se rangeaient donc sous le titre de la section d'AVANT (« 6 quater
ter. LES TROIS FORMES DU TABLEAU DE VARIATION »), pendant que ce même numéro
était imprimé, lui, par {ecrire-solutions}. **Un contrôle qui s'affiche sous
le nom d'un autre est pire qu'un contrôle sans nom** : le jour où il rougit,
on va corriger l'exercice qu'il ne mesure pas.
Les numéros GARDÉS sont ceux que `CLAUDE.md` citait déjà (le 4.6 garde
« 6 vicies ter », {ecrire-solutions} « 6 vicies quater ») ; les trois autres
sections ont pris le numéro libre suivant — {synthese-fonction}
« 6 vicies quinquies », {solutions-graphique} « 6 vicies sexies »,
{placer-image} « 6 vicies septies » —, et les deux citations concernées ont
suivi le jour même.
**La famille des « 6 … » n'est PAS remise dans l'ordre d'exécution, et le dire
vaut mieux que de le taire** : ses quarante-cinq numéros ont été attribués au
fil des demandes, si bien que « 6 quindecies » tourne entre « 6 sexies » et
« 6 septies ». Les remettre en ordre aurait réécrit vingt-et-une citations de
`CLAUDE.md` — sa mémoire — pour zéro gain de lecture : la sortie se lit de haut
en bas, pas par numéro. Ce qui est réparé est l'AMBIGUÏTÉ, qui trompe ; pas le
désordre, qui ne trompe personne.
**Et c'est un contrôle qui tient les bords, parce que la vigilance ne les
tiendra pas** : le banc navigateur lit sa PROPRE source au démarrage (section
« 0 ») et relève les numéros IMPRIMÉS par `titre()` comme ceux ANNONCÉS par un
en-tête de commentaire. **Il lit dans les DEUX SENS, et il a fallu les deux —
chacun laisse passer ce que l'autre attrape.** Un titre doit être annoncé par
l'en-tête JUSTE AU-DESSUS de lui : ce sens nomme la moitié renommée seule, et
l'ambiguïté d'origine (le titre d'une section annoncé par l'en-tête de la
précédente). Et tout en-tête doit IMPRIMER son titre : ce sens-là seul voit un
titre retiré — le sabotage l'a montré en restant VERT dans l'autre sens, à bon
droit, un en-tête devenu muet ne se distinguant plus d'un sous-bloc.
**Le premier jet ne tenait que ce second sens, et il a rougi sur du code
JUSTE** — « 1 bis » (dans la section 1) et « 12 » (dans la section 11) sont des
SOUS-BLOCS : leurs contrôles appartiennent à bon droit à la section qui les
entoure, et elle imprime son titre. Un essai faux se reconnaît à ce qu'il
rougit sur une page juste. Ils sont donc NOMMÉS dans le contrôle plutôt que de
faire taire le bord — la règle des exemptions du projet —, et un cinquième
contrôle exige que chaque nom désigne encore un en-tête, sans quoi une
exemption survivrait à ce qu'elle protégeait.
**Deux en-têtes ont dû gagner leur numéro pour que la mesure existe** : « 9
bis » et « 10 » portaient leur doctrine en commentaire mais pas leur numéro sur
la première ligne, et leur titre était donc rattaché à l'en-tête de la section
d'avant. Le filet d'un en-tête s'écrit « ===== » ici et « ---- » là : le
contrôle accepte les deux plutôt que d'imposer une convention de plus.
**Et il a resservi le jour même, sur `main`** : deux branches ont numéroté leur
section « 6 tricies ter » à trente-neuf minutes d'écart — le print de la Seconde
puis le vocabulaire des suites — et `main` s'est retrouvé ROUGE sur ses TROIS
bancs navigateur, un échec par niveau, sans qu'une seule page soit en cause. Le
contrôle avait fait exactement ce pour quoi il existe : nommer l'ambiguïté avant
qu'un contrôle ne s'affiche sous le nom d'un autre. Le numéro revient à qui l'a
pris EN PREMIER, le second prend le suivant (« 6 tricies quater »), et la
citation de `CLAUDE.md` suit le jour même — sans quoi la doctrine désignerait une
section qui n'existe plus.
**C'est la collision qu'aucune branche ne peut voir seule**, et c'est ce qui la
distingue de toutes les autres : le contrôle lit la source du banc, chaque
branche n'avait qu'UN de ces numéros, et les deux bancs étaient donc verts à
bon droit. Le défaut n'existe que sur `main`, et il s'y voit à la première
fusion. La règle qui en découle : au moment de refusionner `main`, on relit les
numéros de section comme on relit les numéros d'exercice et `APP_VERSION` —
c'est la même famille de collisions, et elle se règle de la même façon.
**Et elle a resservi seize secondes plus tard** : « 6 tricies quinquies »,
pris le même jour par la suite à la différence (Terminale) et par le
programme à deux lignes (Seconde), deux fusions à seize secondes d'écart. La
règle a tranché sans qu'on ait à réfléchir — le premier garde le numéro, le
second prend « 6 tricies sexies », la citation de `CLAUDE.md` suit — et c'est
la troisième fusion de suite à porter cette collision : ce n'est pas un
accident, c'est ce que produit un dépôt où plusieurs branches ajoutent une
section le même jour.
**Et la réparation s'est heurtée à la même chose** : deux sessions ont corrigé
ce numéro le même quart d'heure, chacune sur sa branche, et la seconde fusion
n'a plus rien apporté que son paragraphe — écrit à côté du premier, il racontait
deux fois le même épisode, ce que ce paragraphe-ci répare. Sur un `main` rouge,
on regarde d'abord si quelqu'un est déjà en train de le réparer.
Un dernier bord le garde honnête — il compte ce qu'il a trouvé et le DIT s'il
n'a rien à mesurer : une expression régulière qui cesserait de reconnaître les
titres le rendrait vert sur un banc entièrement dupliqué. Cinq sabotages,
chacun rougissant en nommant son défaut (un numéro imprimé deux fois, un
en-tête privé de son titre, une moitié renommée seule, la lecture des titres
débranchée, un sous-bloc déclaré qui n'existe plus).

**Un contrôle qui ne s'applique pas se déclare, il ne se retire pas.** Les trois
fichiers ne savent pas faire les mêmes choses : `tests/profils.js` dit pour
chacun ce que le banc doit piloter, et la liste `lacunes` de son profil énumère
ce qui lui manque. Ces manques s'affichent à chaque exécution. Un contrôle
supprimé en silence rend le banc vert sur un fichier qu'il ne vérifie plus.

**Une fonction déclarée deux fois au niveau global ÉCRASE la première, sans
une erreur.** Octobre 2026 : en reconstruisant {python-input-reponse} sur
`main` après une collision de noms avec {python-input}, un renommage
automatique (`pyi` → `pyn`) a laissé passer `ctxPyi` — le « P » majuscule.
La page déclarait donc deux `ctxPyi` ; la seconde gagnait, et le contexte
envoyé au modèle pour {python-input} devenait celui de l'exercice voisin.
Aucune erreur au chargement : c'est le contrôle propre de {python-input},
qui lit ce contexte, qui a planté. Le banc principal relit maintenant les
déclarations en colonne 0 (les fonctions locales, indentées, ne se heurtent
pas) et refuse tout doublon. Ceux qui préexistaient en Première (`fmtNote`,
`qiaEstExemple`, `qiaEstRedaction`) et en Terminale (`fmtNote`) sont une
dette nommée (`fonctionsEnDouble` dans `tests/profils.js`) — la liste ne
grandit jamais, et le second bord rougit dès qu'un doublon y est résolu sans
être retiré. Éprouvé par sabotage : `ctxPyi` remis en double rougit en le
nommant.

**Le MathLive en cache ne se lit qu'entier — et c'est le banc qui accusait la
page** (octobre 2026). Au premier lancement de `npm run test:navigateur` sur
un conteneur neuf, la Seconde est sortie en rouge sur trente contrôles :
« Unexpected token '}' », `<math-field>` jamais enregistré. La page était
saine (la CI, verte ; la Seconde relancée seule, verte). Le défaut était dans
le banc : `tous-navigateur.js` lance les trois niveaux EN MÊME TEMPS, chacun
voulait MathLive dans `tests/.cache/`, et curl écrivait directement à la place
définitive. Le fichier existait dès le premier octet : un second banc le
croyait prêt et lisait un MathLive coupé. La CI n'y est pas exposée — chaque
niveau y a sa machine.
Reproduit avant d'être corrigé : trois processus décalés de 0,3 s sur un cache
vide, curl bridé à 300 ko/s — deux sur trois lisaient 196 340 caractères au
lieu de 842 568. Le cache vit désormais dans `tests/mathlive-cache.js` : on
télécharge dans un fichier temporaire propre au processus, on le vérifie, puis
on le RENOMME (atomique : jamais un fichier à moitié écrit), et
`tous-navigateur.js` le remplit une fois avant de lancer les trois. La même
course rejouée : trois fois 842 568.
Un second bord s'est montré en éprouvant le premier : « entier » ne veut pas
dire « long ». Le seuil de 100 000 caractères laissait passer le fichier coupé
au quart, qui pèse le double. La lecture exige donc aussi que `node --check`
relise le module jusqu'au bout — éprouvé sur un fichier coupé à 196 340 et à
50 000 caractères : les deux sont retéléchargés.

**Les contrôles des « mineures » techniques et d'accessibilité (octobre 2026).**
La course sur le cache MathLive (T4) était déjà réglée (`tests/mathlive-cache.js`,
paragraphe précédent). Ce qui s'ajoute : au banc principal, la structure de la
page (`<html lang="fr">`, `<meta charset>` dans les 1 024 premiers octets,
`<head>`/`<body>` écrits), le code de connexion masqué sans être un mot de
passe, et les conteneurs du verdict, du score et du « Bravo » dans une région
`aria-live` (lu sur la page chargée, toutes familles confondues). Au banc
navigateur, § 1 : la page ouverte en `file://` se lit en UTF-8, en français, en
mode standard, et `#loginPin` est masqué ; § 5 : à 390 px les commandes du bas
tiennent sur une ligne, en libellés courts, cibles de 24 px au moins ; § 9,
greffés sur la visite de tous les exercices : les textes des graphiques à
12 px au moins (un indice d'étiquette de 14 px ou plus à 10), aucune
graduation sous le nom d'une courbe, toute enveloppe défilante d'un tableau
focusable. Les deux contrôles universels qui pourraient n'avoir rien à mesurer
le DISENT (« le contrôle ne mesure rien ») ; la Première, sans tableau
défilant, se déclare dans `tests/profils.js` (`defilants.aucun`), et la
déclaration rougit le jour où elle devient fausse.

**Le clavier du 6.7 se clique STABLE, lui aussi.** À la première exécution de
l'action GitHub sur l'intégration des constats mineurs (octobre 2026), le
banc navigateur de la Terminale a rougi sur « les touches ≤ ≥ < > = du
clavier à l'écran écrivent dans la ligne du {recurrence-redaction} » :
« touches trouvées : le lt gt », « = » et « ≥ » introuvables, la ligne lue
« ≤<> ». Trois passages locaux étaient verts, et le même contrôle était vert
sur `main` la veille : un runner chargé, et un clavier dont les deux couches
étaient encore en construction au moment du clic — 800 ms après le ⌨️, 200 ms
après la bascule, des DÉLAIS FIXES. La section 11 sexies avait appris la
même chose un mois plus tôt (« le clavier de la tablette est stable avant
qu'on le mesure ») : on attend que la couche visible garde le même jeu de
touches d'un quart de seconde au suivant, six secondes au plus, à
l'ouverture et après chaque bascule. Le contrôle exige toujours que les
cinq touches existent et écrivent ; il dit en plus « le clavier changeait
encore après 6 s » quand c'est ce qui l'a privé d'une touche. « Flake » n'est
pas un diagnostic : la cause est un délai fixe, et le correctif est
l'attente de l'état.

**Puis les trois bancs jsdom ont joué de front, chacun dans son dossier
temporaire.** La règle « deux bancs jsdom ne se lancent pas EN MÊME TEMPS »
tenait à un seul fichier : les scripts de la page, écrits dans
`/tmp/ctrl<i>.js` pour `node --check`, portaient le même nom d'un processus à
l'autre, et le second effaçait ce que le premier relisait. Elle coûtait cher :
`npm test` enchaînait les trois niveaux — une minute et demie, vingt-deux,
quatre —, et l'action GitHub faisait de même dans un seul travail, vingt-sept
minutes avant de pouvoir fusionner, pendant lesquelles `main` avançait (treize
pull requests par jour en octobre 2026) et le contrôle de version rougissait :
plus de deux reprises de `main` par livraison, comptées sur cinq jours
(décision de Turquet, octobre 2026 : « fais pareil pour le temps des
contrôles »). `verifier.js` écrit désormais ces fichiers dans un dossier
`mkdtemp` propre au processus, effacé à la fin ; `tests/tous.js` lance les
trois niveaux ensemble et recrache leurs sorties dans l'ordre, comme le banc
navigateur ; l'action donne une machine à chaque niveau (`controles
(secondes.html)`), au lieu d'une étape. L'attente tombe de la somme des trois
au plus long d'entre eux. Éprouvé sur l'ancien code, la Première et la Terminale
lancées à la même seconde : la Première meurt en section 1 sur « erreur
JavaScript non rattrapée → ENOENT: no such file or directory, unlink
/tmp/ctrl0.js » pendant que la Terminale passe ses sept scripts — le rouge
accuse une page qui n'a rien ; sur le nouveau, les trois niveaux lancés
ensemble par npm test finissent verts, chacun avec ses fichiers.

**Puis la Seconde a rendu dix minutes à chacun de ses deux bancs — mesurées
contrôle par contrôle, jamais devinées.** Le relevé horodaté du banc jsdom
(chaque ligne préfixée du temps écoulé depuis la précédente) a donné, sur
27,6 minutes, 14 minutes à un seul contrôle, « aucune séance ne pose deux fois
la même question » — 7 160 séances démarrées dans la fenêtre jsdom qui venait
d'encaisser toute la section 4 —, et 2,3 minutes de plus aux fractions
irréductibles, 900 séances dans la même fenêtre. Or une fenêtre FRAÎCHE
démarre les 183 exercices du menu en 7,8 s par tour, soit cinq minutes pour
quarante tours : la fenêtre usée démarrait un exercice près de trois fois plus
lentement. Les trois contrôles qui rejouent des séances (contexte de chaque
exercice, séances sans doublon, fractions irréductibles) tournent donc dans
une fenêtre neuve (`rejouerDansUneFenetreNeuve`, `tests/verifier.js`) : le
rejeu des séances passe de 839 à 295 s, les fractions de 138 à 60 s, le banc
de 27,6 à 16,5 minutes — mêmes 904 contrôles verts, mêmes quarante tours.
Côté navigateur, le relevé montrait 118 ouvertures de page (une par section),
chacune LANÇANT son propre Chromium puis attendant 3,5 s à plat : six à sept
secondes par ouverture, 93 lignes de plus de quatre secondes qui cumulaient
1 103 s sur 1 312. Le navigateur est lancé une fois pour tout le banc, chaque
ouverture reçoit un contexte neuf (rien n'est partagé d'une section à l'autre,
et c'est le contexte que `s.nav.close()` ferme), et l'attente est devenue une
CONDITION — page chargée, double de Supabase en place, `<math-field>`
enregistré — suivie de 400 ms de répit : la première ouverture passe de 7,1 à
1,3 s, le banc de 21,9 à 16,6 minutes, 625 contrôles verts. Ce qui reste, et
le dire vaut mieux que de le taire : la visite de tous les exercices de la
section 9 (459 s, des attentes fixes de 300, 650 et 700 ms par exercice et
par mode, que des conditions pourraient remplacer sans que rien ne le mesure
encore), le schéma à cases de {pourcentages-problemes} (178 s, 600 rendus), et
le rejeu des séances lui-même, cinq minutes pour quarante tours. Toutes les
durées ici sont celles d'une machine qui jouait deux bancs à la fois ;
l'action GitHub, une machine par banc, fera mieux.

**Puis l'action a donné la mesure propre, et le répit s'est allongé à 1,2 s.**
Sur la pull request #626, une machine par banc : jsdom de la Seconde 7 min 07
au lieu de 21 min 40, Première 1 min 35, Terminale 4 min 16 ; navigateur de
la Seconde 15 min 50 au lieu de 20, Première 9 min 48, Terminale 8 min 33 —
l'action entière en seize minutes au lieu de vingt-sept. Mais sur la machine
de la session, les trois bancs navigateur joués de front avec le banc jsdom,
le 4.6 de la Première a rougi une fois : « 1/2 + 1/2 × 3/2 = 10/8 = 5/4, tapé
au clavier, est compté faux ». Le script module de la page pose, APRÈS
l'enregistrement de `<math-field>` que l'attente de condition guette, des
réglages différés par `setTimeout` — les raccourcis de frappe à 0 et 350 ms,
le menu, l'ajustement du clavier jusqu'à 620 ms. À 400 ms de répit, sur une
machine chargée, la frappe partait avant les raccourcis ; l'ancien délai de
3,5 s les couvrait sans le savoir. Le répit passe à 1,2 s : les 118
ouvertures de la Seconde coûtent 1,6 minute de plus qu'à 400 ms, et 4,5 de
moins qu'avant. Une attente de condition n'attend que ce qu'elle nomme — ce
que le script fait ensuite, différé, reste à couvrir par le répit, et c'est
écrit à côté de lui.

**Un banc qui s'arrête AVANT son verdict sortait VERT (octobre 2026).** Les
contrôles asynchrones de `tests/verifier.js` s'enchaînent par rappels ; qu'un
seul attende une promesse qui ne se résout jamais — ici la boîte du mot de
passe du professeur, ouverte dans un jsdom dont l'origine opaque refuse
`sessionStorage`, et que personne ne vient remplir —, et la chaîne s'arrête
là : Node se vide, sort avec le code 0, le verdict final n'est jamais imprimé,
et `tests/tous.js` lisait ce 0 comme « passe ». Trois niveaux « verts » après
150 lignes au lieu de 1 000, et seul le compte des lignes l'a montré. **Le code
de sortie n'est 0 que si le verdict a été rendu** : un écouteur `exit` pose
`exitCode = 1` et le dit quand `verdictRendu` est resté faux. Le défaut de la
page, lui, était vrai aussi : là où `sessionStorage` est refusé, le mot de passe
reste désormais en mémoire de la page (`mdpOngletMemoire`).

**Un banc jsdom qui ne rend jamais la main garde chaque nœud retiré (octobre
2026).** L'action a refusé la pull request du 8.1.11 (l'antécédent par une
translation) sur `controles (secondes.html)`. Le banc s'est arrêté avec
« FATAL ERROR: … JavaScript heap out of memory » après onze minutes, alors que
le contrôle du 8.1.11 était passé en 0,7 s, neuf minutes plus tôt. Les autres
pull requests sur la même base passaient.

La mesure, refaite sur la machine de la session avec la limite de l'action
(`node --max-old-space-size=4096`) :
- la branche du 8.1.11 déborde au même contrôle que l'action ;
- `main` seul tient, de justesse ;
- la mémoire résidente monte de 0,18 à 4,35 Go au fil du banc, dont 1,3 Go
  pendant les seuls contrôles du 8.5 et du 8.6, qui dessinent une cible par
  nœud.

Ce n'est pas une fuite de la page. Deux cents démarrages du 8.1.11 retiennent
118 Mo PENDANT la boucle, mais 0,5 Mo une fois la main rendue (le 8.1.9 :
208 Mo, puis 27). Un `MutationObserver` ne reçoit ses relevés qu'au retour de
la main, sous forme de microtâche, et chaque relevé garde en vie les nœuds
qu'un `innerHTML` vient de RETIRER. La page a sept observateurs posés sur
`document.body`. Le banc, lui, enchaîne ses contrôles synchrones sans jamais
rendre la main : tous les écrans redessinés depuis le dernier contrôle
asynchrone restaient en mémoire. Chaque exercice ajouté rapprochait la
Seconde des 4 Go ; le 8.1.11 est celui qui a franchi la ligne.

Le correctif est dans le banc, pas dans la page. Le harnais (`tests/
harnais.js`, script injecté avant ceux de la page) enveloppe `MutationObserver`
et tient la liste des observateurs branchés. `evaluer()` (`tests/
verifier.js`, par où passe chaque contrôle) appelle `__viderObservateurs()`
après chaque évaluation. Cette fonction délivre à chaque observateur ce qui
l'attend (`takeRecords()` puis son rappel), comme le navigateur au retour de
la main, sur cinq tours au plus si un rappel en déclenche d'autres.

Mesuré :
- 200 démarrages du 8.5 retiennent 5,9 Mo ;
- le banc entier plafonne à 2,5 Go de mémoire résidente au lieu de déborder ;
- aucun contrôle n'a changé de verdict.

Le prix est nommé : les rappels des observateurs tournent désormais à la fin
de CHAQUE contrôle, et non plus au prochain contrôle asynchrone, des centaines
de contrôles plus loin. C'est plus près de ce que fait un navigateur.

**Et le même mur, de l'autre côté, le même jour.** La pull request du 8.2.15
({somme-trois-vecteurs}) a débordé elle aussi (« heap out of memory » sur
`controles (secondes.html)`). Son contrôle tirait d'abord 200 séances par
`TESTS[…].start()`, 200 figures posées dans le DOM : il tire désormais par
`stvBuildQuestions()`, sans dessin. Faute de cause trouvée, elle avait d'abord
relevé le tas du banc jsdom à 6 Go dans `controles.yml`. Le correctif du
paragraphe précédent, fusionné entre-temps, rend ce relèvement inutile : il
a été retiré avant la fusion, et `controles.yml` est celui de main. Rejoué en local
sous `--max-old-space-size=4096`, avec cet exercice (alors 8.2.13) : 938 contrôles passés, 2,6 Go
de mémoire au plus haut.

**Un contrôle qui TAPE au clavier attend que la case ait le focus, puis relit
ce qu'elle contient** (octobre 2026). Le « 6 terdecies bis » du banc
navigateur — la simplification par étapes de la Première, tapée dans les vraies
cases MathLive — rougissait au hasard sur l'action : deux pull requests qui ne
touchaient que la Terminale (#759, #763) ont vu une copie juste comptée fausse,
puis verte à la relance. La cause s'est montrée en REPRODUISANT, jamais en
relançant : avec le processeur de Chromium ralenti six fois
(`Emulation.setCPUThrottlingRate`), une saisie sur quatre fautait — le « 3 »
destiné à `spf-pn` tombait dans `spf-b2`, qui lisait « 23 ». L'assistant
`tape` donnait le focus, attendait 60 ms et tapait : sous charge, MathLive met
plus longtemps à prendre le focus, et les touches partaient encore dans la case
précédente. Désormais il attend que la case AIT le focus (`activeElement`, ou
`hasFocus()` d'un champ MathLive), relit sa valeur, retape une case vidée en cas
d'écart, et NOMME l'écart s'il persiste après trois saisies. Mesuré : zéro faute
sur six séances à ×6, puis six à ×12 ; l'attente du focus a suffi, aucune
reprise n'a servi. Le jugement de la page reste mesuré à l'identique — seule
la vitesse de la machine est sortie du contrôle.

**Puis le clavier de la Terminale, dans la même veine — sans que le défaut se
laisse reproduire, et c'est dit.** Le contrôle « les touches ≤ ≥ < > = du
clavier à l'écran écrivent dans la ligne du {recurrence-redaction} » avait
rougi une fois sur l'action (#756 : « touches trouvées : le lt gt eq », « ≥ »
introuvable juste après « ≤ »), vert à la relance. Ralenti six puis seize fois,
le processeur de Chromium n'a jamais fait fauter l'ancien assistant (treize
séances) : la cause reste inconnue, et le correctif est DÉFENSIF, sans
prétendre plus. `cliquerCap` cherchait la touche d'un seul coup d'œil, 140 ms
après le clic d'avant ; il la cherche désormais jusqu'à 4 s, et une touche qui
écrit n'est comptée qu'une fois son symbole arrivé dans la ligne aplatie. Une
touche trouvée mais sans effet vaut `'muet'` et se nomme dans le message
(« cliquées sans rien écrire : ge ») — distincte d'une touche absente, qui
reste `false`. Le contrôle exige `=== true` pour chacune.

**Puis le tas du banc jsdom est remonté à 6 Go dans l'action, en MARGE** (octobre 2026,
décision de Turquet : « monte la mémoire à 6 Go »). La pull request du
{regle-parallelogramme} avait débordé deux fois (« heap out of memory » sur
`controles (secondes.html)`, aucun contrôle en échec) AVANT que le correctif des
`MutationObserver` ci-dessus n'arrive sur main ; mesuré alors sous
`--max-old-space-size=4096`, `main` montait à 4308 Mo. Turquet a demandé le
relèvement à ce moment-là, et il est gardé : `controles.yml` lance
`node --max-old-space-size=6144 tests/verifier.js` (la machine de l'action a
16 Go). Ce n'est plus le remède — le correctif des observateurs l'est, et le
banc plafonne autour de 2,5 Go —, c'est une marge : un débordement qui
reviendrait se lirait dans la mémoire mesurée, pas dans un banc mort. Ce n'est
pas non plus une licence : un contrôle relit un SVG comme du texte plutôt que
de redessiner des centaines de figures (la leçon du 8.1.9).


**Et un contrôle qui CHERCHE une touche du clavier à l'écran attend qu'elle
soit rendue, jamais un délai fixe.** Le bloc « 11 decies » (le clavier C des
feuilles de rédaction, Première) ouvrait le clavier, attendait 600 ms, puis
cherchait la touche « clavier B » : sur l'action GitHub, où le banc partage
la machine avec d'autres travaux, MathLive a rendu le clavier après ce délai
et le contrôle a rougi — « aucune touche « clavier B » sur le clavier rendu »
sur `synthese-generale-libre`, vert en local, vert sur les deux passages
précédents du même banc (novembre 2026, PR 1015). `toucheRendue(noms, ms)`
relit les touches toutes les 150 ms jusqu'à 3 s, et les trois endroits du bloc
qui attendaient à l'aveugle passent par lui. Même famille que le piège
précédent : un délai fixe mesure la machine, pas la page.

**Un contrôle qui cherche un cas rare par tirages doit en tirer assez — et le compte se mesure.**
Le contrôle du 8.4.15 de la Seconde (`coordonneesDevoirFractions`,
`tests/verifier.js`) tirait au plus 30 séances pour trouver, à la
question a), une chaîne au même dénominateur sans entier, puis lisait
`c0.id`. Mesuré sur 3 000 tirages dans Chromium : 89,7 % des questions a)
n'en ont pas — 0,897³⁰ ≈ 3,8 % : une action « Contrôles » sur vingt-six
rougissait au hasard sur « Cannot read properties of undefined (reading
'id') », sur des pull requests qui ne touchaient pas la Seconde (la 3.13 de
la Première, novembre 2026). 300 tirages : 0,897³⁰⁰ ≈ 10⁻¹⁴. La recherche
voisine (`c0b`, 36 % de tirages sans) était déjà sûre à 30.

**L'action ne rejoue plus que les niveaux qu'une pull request touche (novembre 2026).**
Le 29 novembre, dix pull requests ouvertes de front ont fait attendre un
lancement de « Contrôles » 3 h 24 : seize travaux par lancement, une vingtaine
de machines pour tout le compte, et chaque fusion forçait les neuf autres à
reprendre `main` et un nouvel `APP_VERSION`. Trois remèdes, le même jour :
`concurrency` annule le lancement dépassé d'une PR (jamais sur `main`) ; Turquet
ne garde que trois PR actives, une session orchestre la file ; et le travail
`perimetre` (`outils/perimetre.js`) dit aux bancs lourds — jsdom, navigateur,
notes, pause — quels niveaux rejouer. La règle penche vers « tout » : une page,
son `.webmanifest`, ses `dessins/<niveau>/` → ce niveau ; `docs/` et les `.md`
→ aucun ; tout le reste (`tests/`, `outils/`, `.github/`, `supabase/`, `sw.js`,
`prof.html`, un fichier inconnu), une poussée sur `main` ou une erreur de git →
les trois. Sur les 66 fusions précédentes, 24 ne touchaient qu'un niveau et la
documentation : celles-là passent de seize travaux longs à sept. Les travaux
hors périmètre démarrent quand même et sautent leurs étapes : leur NOM reste
sur la pull request, vert, si bien qu'une règle de protection qui l'exigerait
ne bloque pas. Le prix, nommé : un défaut d'une page qui ne se montrerait que
sur une AUTRE page non touchée (rien de tel n'est connu, les pages ne partagent
aucun code) ne se voit plus qu'à la poussée sur `main`, qui rejoue tout.
Le même jour, la file s'est mise à se tenir toute seule : une session qui a
fini compte les lancements « Contrôles » en file ou en cours sur des pull
requests ; à trois ou plus, elle pousse sa branche sans PR, prévient Turquet
et se réveille toutes les 30 minutes pour recompter. Pourquoi 30 : une
session en attente n'est abonnée à aucune PR des autres et ne peut pas être
prévenue qu'une place se libère ; plus souvent, elle se réveillerait pour
rien (une PR met de toute façon 30 à 60 minutes à passer) ; plus rarement,
une place resterait vide (décision de Turquet). On compte les LANCEMENTS, pas
les PR ouvertes : des PR anciennes restent ouvertes sans rien faire tourner,
et une PR mise en pause dont les contrôles ont été annulés ne prend pas de
place.

**Puis l'action a tenu la file elle-même (29 novembre 2026, l'après-midi).**
Écrite dans CLAUDE.md, la règle « une PR active par niveau » a été manquée six
fois dans la journée (#1248, #1249, #1251, #1252, #1254, #1255) : des sessions
lancées avant la règle, et deux lancées après qui l'avaient lue sans
l'appliquer au moment d'ouvrir leur PR. Chaque fois, 20 à 30 minutes de bancs
lourds pour rien avant qu'une session d'orchestration ne les annule. Le
travail `file` (`outils/file-pr.js`) lit les lancements « Contrôles » de PR en
file ou en cours (API GitHub, jeton de l'action en lecture), calcule le
niveau de chaque PR par `perimetre.js`, et échoue si un lancement PLUS ANCIEN
d'une autre PR tient un de ses niveaux ou si trois PR plus anciennes sont
actives ; les quatre matrices lourdes en dépendent. Le plus ancien gagne,
jamais le plus récent : la PR qui tient la place n'est jamais bloquée par
celle qui arrive. Une PR de documentation seule ne bloque ni n'est bloquée.
Sur une erreur de l'API, il laisse passer avec un avertissement : bloquer
toute la file sur une panne réseau ferait plus de mal que la règle. Dix cas
d'essai (`--essai`) rejoués en tête du travail ; éprouvé sur l'état réel de
16 h 40 (une PR de Seconde et une de Terminale actives) : Seconde refusée,
Terminale refusée, Première acceptée, trois niveaux refusés, documentation
acceptée, la PR qui tenait la place acceptée.

**Et le périmètre a montré son prix le jour même — puis l'a payé moins cher.**
#1256 (Terminale seule) a changé une ligne de l'éditeur ligne par ligne
(`mlFeuille`), commun aux trois pages : son action n'a rejoué que la
Terminale, verte ; les contrôles « … identique à celui de la Terminale, au
caractère près », qui vivent dans les bancs de la Seconde et de la Première,
n'ont pas tourné. Le défaut est entré dans `main`, et c'est #1249 (Seconde) qui
l'a trouvé en reprenant `main`. C'était le prix nommé à la création du
périmètre, mais il était mal placé : ce n'est pas « un défaut d'une autre
page », c'est un bloc commun modifié du seul côté de la Terminale. Désormais,
quand la Terminale est touchée, le banc jsdom de la Première rejoue aussi
(`jsdom=` de `perimetre.js`, ≈ 5 minutes) : il compare les mêmes blocs que la
Seconde, sans ses 45 minutes. Une PR de Seconde ou de Première seule n'en a pas
besoin : son propre banc compare déjà sa page à la Terminale.

**Les réglages de Claude Code ne prennent plus la file (24 décembre 2026).** #1509
et #1511 ne touchaient que `.claude/settings.json`, fichier
« inconnu » du périmètre : les trois niveaux rejoués, une heure chacune, et les
trois accueils (#1510) attendant derrière. `.claude/` compte maintenant comme la
documentation. Le même jour, la règle de fusion de ce fichier ne jouait pas :
`pulls/:*` vaut `pulls/ *` (une espace exigée), et ne reconnaît pas
`pulls/1510/merge`. Elle s'écrit `pulls/*/merge *`, et la fusion se lance seule,
jamais au milieu d'autres commandes. Cinq cas d'essai de plus (`--essai`).

**La consigne pour l'IA suit les exercices — et l'action le tient (Terminale,
décembre 2026).** Question de Turquet : « quand je rajoute des exercices sur le
site en Terminale, il faudra mettre à jour les consignes, non ? » Oui : la
partie 3 de `docs/consignes-ia/CONSIGNE-IA-TERMINALE.md` (les méthodes, et sous
chacune les numéros « S'entraîner sur le site ») se régénère depuis
`terminale.html` par `node docs/consignes-ia/generer-methodes.js`, mais rien ne
forçait à le lancer : un exercice ajouté, un thème renuméroté, et la consigne
téléchargée par les élèves proposait des numéros faux, sans que rien ne
rougisse. Le travail « navigateur (terminale.html) » de l'action « Contrôles »
joue désormais `generer-methodes.js --verif` (Chromium y est déjà installé)
avant le banc navigateur ; `outils/perimetre.js` range `docs/consignes-ia/`
dans la Terminale, pour qu'une retouche à la main de la consigne soit relue
elle aussi. Seizième point de « Ajouter un exercice » dans CLAUDE.md. Éprouvé
par sabotage : le nom du 5.3.1 changé dans `TESTS`, `--verif` sort en 1
(« CONSIGNE-IA-TERMINALE.md n'est pas à jour ») ; la page remise, il passe. Les
parties 1 et 2 (erreurs fréquentes, calculatrice, rédactions à trous) restent
écrites à la main : aucun contrôle ne dit qu'un thème nouveau y manque.

- **Un identifiant ne sert qu'une fois dans tout le document (décembre 2026).** Le
  10.6 de la Terminale est resté faux de la v696 à la v697 : cinq cases de son
  tableau de signes portaient le numéro de cinq cases « à la place de x », deux
  modifications croisées que rien ne reliait. Aucun banc ne l'a vu, une copie juste
  n'étant pas écrite pour chaque exercice. Turquet a demandé le contrôle :
  `releverDoublons()` compare, sur chaque exercice et dans les deux modes, les
  identifiants de l'écran ouvert à ceux de TOUT le document, à l'ouverture puis en
  fin de visite, une fois la question vérifiée. Il a trouvé cinq doublons déjà en
  place : le 7.2 de la Première (`sui-t1`, `sui-t2` : ouvert après un 7.1 quitté à sa
  question 1, il lisait les cases du 7.1 — réellement compté faux), les pointes de
  flèche de deux tableaux de variation partagés (`tviSVG`, `tvi3SVG`, suffixe par
  écran), celle du schéma du 8.4.10 de la Seconde (`ArrSch`), et le bouton
  `dvdNext` partagé par deux écrans du développement. La visite n'ouvre les
  exercices que dans un seul ordre : un doublon entre deux écrans se voit quand le
  second s'ouvre, et la correction vaut dans les deux sens. Le 7.3 garde exprès la
  rédaction du 7.2 derrière son coup de pouce : `renderSuiTest` ne la vide pas.

**`decode()` attend sans fin une image « lazy » qui n'est pas à l'écran (décembre
2026).** La visite de la section 9 restait bloquée au 10.2.2 de la Seconde, sans
un mot, sur un Chromium plus récent que celui de l'action : ses dessins portent
`loading="lazy"`. Les deux relevés de dessins les passent en `eager` avant de les
attendre, et l'attente est bornée à 10 s — un dessin absent est toujours signalé,
par son `naturalWidth` nul.

**Une valeur « fausse » écrite en dur doit être impossible, pas seulement
improbable (26 décembre 2026).** Le contrôle du pas à pas du thème 10 de la
Terminale refusait toute case qui acceptait « 77 ». Or, au 10.5, le nombre
d'échecs n − k vaut 77 quand le tirage donne n = 100 et p = 0,23 : la page
acceptait à juste titre, et le contrôle rougissait au hasard, sur une pull
request qui n'y touchait pas (la #1535). La valeur est devenue 7919, relue sur
63 tirages des sept exercices : aucune case ne l'accepte.

**Les rejeux : chercher à la machine les contrôles qui rougissent au hasard
(26 décembre 2026).** `npm run test:rejeux -- <page>` rejoue chaque contrôle du
banc principal sur d'autres tirages et nomme (`⚄`, avec sa ligne) celui dont la
réponse change. Éteint d'office, jamais dans l'action. L'outil a été éprouvé en
remettant le « 77 » d'avant : avec 4 secondes par contrôle il ne le voit PAS, un
tirage sur soixante demande plus de temps ; en visant le contrôle —
`REJEUX=400 REJEUX_MS=400000 REJEUX_LIGNE=<ligne>` — il le trouve, une fois sur
59. Un passage sans `⚄` ne prouve donc pas qu'un contrôle est sûr : c'est quand
un contrôle a rougi sans raison qu'on vise sa ligne. Deux pièges de l'outil,
trouvés en l'essayant : un contrôle qui laisse un état derrière lui (une fenêtre
déjà détachée) échoue à CHAQUE rejeu, ce n'est pas le hasard, il est écarté ; et
le budget se compte par ligne APPELANTE, sans quoi tous les contrôles à promesse
se partageaient quatre secondes. `REJEUX_DEPUIS=1200` reprend un banc coupé,
`REJEUX_PROMESSES=1` ne rejoue que les contrôles à promesse.
