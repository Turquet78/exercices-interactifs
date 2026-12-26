# Vérifications automatiques

## Lancer les tests

```bash
npm install     # une seule fois, installe jsdom
npm test        # vérifie les TROIS niveaux, de front (un processus chacun)
```

Un seul niveau à la fois :

```bash
npm run test:premiere
npm run test:secondes
npm run test:terminale
```

Et dans un **vrai navigateur**, où un élève fictif fait réellement un exercice :

```bash
npm run test:navigateur              # les trois niveaux
npm run test:navigateur:secondes     # un seul
```

Et le **banc des notes**, dans le même vrai navigateur : chaque exercice du
menu mené jusqu'à son écran de fin, la note enregistrée comparée à la note
affichée :

```bash
npm run test:notes                   # les trois niveaux, de front
npm run test:notes:secondes          # un seul
```

Et le **banc de la pause** : une question corrigée, mise en pause puis
reprise, ne se rejuge pas :

```bash
npm run test:pause                   # les trois niveaux, de front
npm run test:pause:secondes          # un seul
```

Et un outil **à la main**, jamais dans l'action : les **rejeux**. Quand un
contrôle rougit sans raison sur une pull request, chaque contrôle du banc
principal est rejoué jusqu'à 60 fois (4 secondes par ligne au plus), et celui
dont la réponse change s'affiche avec sa ligne (`⚄`). Compter une demi-heure
par niveau, bien plus en Seconde :

```bash
npm run test:rejeux -- terminale.html
# un seul contrôle, par sa ligne, avec tout son temps — un défaut rare ne se voit qu'ainsi
REJEUX=400 REJEUX_MS=400000 REJEUX_LIGNE=32311 node tests/verifier.js terminale.html
```

Et un banc qui ne charge aucune page — il ne lit que le dépôt et `git` :

```bash
npm run test:version  # les numéros de version, comparés à ceux de `main`
```

La commande affiche une ligne par contrôle et se termine par un verdict. Elle
renvoie le code 0 si tout passe, 1 sinon — ce qui permet de la brancher sur une
action GitHub pour bloquer une fusion qui casserait quelque chose.
`.github/workflows/controles.yml` contrôle les trois fichiers, chacun dans
son propre travail, en parallèle — sur une pull request, seulement ceux qu'elle
touche : `outils/perimetre.js` lit les fichiers changés (une page, son manifeste,
ses dessins → ce niveau ; la documentation et `.claude/` → aucun ; tout le reste, `tests/`
compris → les trois). Les travaux des niveaux hors périmètre s'affichent verts
en sautant leurs étapes. Sur `main`, toujours les trois.

## À quoi ça sert

Les applications sont des fichiers HTML uniques de plusieurs milliers de lignes,
sans étape de compilation. Rien ne signale une erreur avant qu'un élève ne tombe
dessus. Ces tests chargent la page dans un navigateur simulé et **cliquent
réellement** sur les boutons.

Trois pannes ont motivé leur écriture, toutes invisibles à la relecture :

| Panne | Symptôme | Ce qui manquait |
|---|---|---|
| v43 | les boutons d'aide ne faisaient rien | `window.__fenetresDetachees` non initialisé |
| v44 | les fenêtres s'ouvraient, puis plus rien | `$` ignorait les fenêtres détachées |
| v46 | `25/100` s'affichait « 10025 » | la feuille de styles MathLive |

Chacune passait la vérification de syntaxe sans broncher. Le banc de test les
détecte toutes les trois.

## Trois fichiers, un seul banc : les profils

Les trois niveaux ne se ressemblent pas. La Seconde n'a pas de fenêtre
« Question à l'IA ». La Terminale place ses boutons d'aide en ligne au lieu
d'une rangée, et sa `liveCheckCurrent` est vide parce que la correction du
soutien passe par `submitAnswer`. Chaque fichier a ses propres générateurs.

`tests/profils.js` déclare, pour chaque fichier, ce qu'il sait faire : quel
exercice le banc doit piloter, quel sélecteur trouve les boutons d'aide, quels
contrôles s'appliquent. **Ajouter un niveau, c'est ajouter un profil.**

Un contrôle inapplicable s'affiche `○ non applicable` avec sa raison, et le
manque correspondant est répété en fin d'exécution sous « CE QUE CE NIVEAU N'A
PAS ENCORE ». C'est délibéré : un contrôle retiré en silence est pire que pas de
contrôle du tout, parce qu'il rend le banc vert sur un fichier qu'il ne vérifie
plus.

Une erreur JavaScript imprévue fait désormais **échouer un contrôle** au lieu
d'interrompre le banc. Avant, un `ReferenceError` parti d'un `setTimeout` tuait
le processus avant tout verdict : c'est ainsi que la Seconde et la Terminale
n'ont jamais pu être vérifiées jusqu'au bout, alors même que la famille 1 y
signalait déjà de vrais défauts.

## Ce qui est contrôlé

**1. Structure** — syntaxe de chaque bloc `<script>`, équilibre des accolades de
chaque bloc `<style>`, existence de tous les écrans visés par `show()`,
définition de toutes les fonctions appelées depuis un attribut `onclick`,
**examen de `error` sur chaque appel Supabase** (y compris les appels dont le
retour n'est même pas recueilli — ceux-là échappaient au contrôle précédent),
et **arrondi des durées** avant envoi vers une colonne `integer`. Le
**manifeste d'application** de la page aussi — le fichier `<page>.webmanifest`,
sa page de départ, ses icônes PNG aux tailles annoncées, trois identités
distinctes — le bloc qui ne le déclare qu'aux écrans tactiles, et le service
worker `sw.js` qu'il enregistre avec (il répond hors connexion, ne met rien
en cache).

**2. Démarrage** — la page se charge sans erreur JavaScript, le numéro de
version est lisible, et chaque exercice de `TESTS` a bien une fonction de
démarrage.

**3. Boutons d'aide** — l'exercice témoin s'affiche, les boutons d'aide
apparaissent en mode soutien, la fenêtre « Question à l'IA » s'ouvre
**détachée** (le cas qui a échoué trois fois, car sur ordinateur c'est le chemin
par défaut), la réponse s'affiche dans le dialogue, le bouton Soutien produit un
conseil, le contexte envoyé au modèle existe, et les styles de fraction sont
présents.

**4. Exercices** — la correction en direct colore les cases au bon moment, la
pause conserve le devoir maison et restaure les saisies, sa durée part entière,
« Recommencer » relance le bon exercice, chaque exercice possède son rappel de
cours, et les générateurs produisent des milliers de questions conformes.

## Le banc navigateur

`npm test` charge les pages dans jsdom : un DOM sans mise en page, sans MathLive,
sans un pixel calculé. Il attrape beaucoup, mais pas ce qui ne se voit qu'à
l'écran — et c'est précisément ce qui a causé la panne v46, où `25/100`
s'affichait « 10025 ».

`npm run test:navigateur` (`tests/navigateur.js`) ouvre un vrai Chromium, exécute
le **vrai** MathLive, connecte un élève en cliquant sur la pastille de son
prénom puis en tapant son code, fait l'exercice question par question et
regarde ce qui s'affiche. Il vérifie
notamment qu'une fraction se rend bien **numérateur au-dessus du dénominateur**,
en comparant les positions à l'écran : la panne v46 y est enfin couverte pour de
bon, et non plus par la seule présence de la feuille de styles.

Il vérifie aussi ce que jsdom ne peut pas montrer : qu'un exercice mené jusqu'au
bout n'écrit **qu'une** note, avec une durée entière et le bon identifiant ; que
l'élève est **prévenu** quand la base refuse l'enregistrement ; et que la page ne
déborde pas latéralement sur un écran de téléphone.

**Aucun test ne touche la vraie base.** La requête vers supabase-js est
interceptée et remplacée par `tests/faux-supabase.js`, qui tient les lignes en
mémoire et journalise chaque opération. Le projet Supabase des élèves n'est
jamais contacté, et aucune note fantôme ne peut apparaître dans leur progression.
Poser `window.__faux.panne = true` fait échouer les écritures suivantes : c'est
ainsi qu'on vérifie que l'application le dit à l'élève.

MathLive est servi depuis une copie locale (`tests/.cache/`, ignorée par git),
téléchargée à la première exécution. Si le téléchargement échoue, les contrôles
de rendu se déclarent « non applicable » au lieu de passer au vert sans rien
vérifier.

## Le banc des notes

`npm run test:notes` (`tests/notes.js`) tient une règle que CLAUDE.md rangeait
parmi celles « qui ne se vérifient pas encore partout » : **la note enregistrée
est celle qui s'affiche.** Le contrôle des cases justes compare ce que la page
peint ; celui-ci relit ce qui part en base, sur **chaque exercice du menu** des
trois niveaux.

Chaque exercice est lancé par l'entonnoir d'un devoir (`lancerDevoirExo`),
dans un devoir que le banc pose en mémoire — deux questions, un plafond de
soutien réglé à 7 —, puis mené à « Voir mes résultats » sur une copie vide.
Juste avant la fin, la séance est rendue **non triviale** : la première réponse
juste, la dernière à 2 cases justes sur 7. Là où une copie vide ne se valide
pas (une colonne à colorier, une rédaction, une table au clavier), le banc
appelle lui-même la fonction de fin de l'exercice — la seule `finish…()` qui
écrit son identifiant, sinon celle que `notes.finDe` lui donne, sinon celle du
niveau (`notes.finDirecte`).

Il compare, exercice par exercice : une seule note finale en base, son
étiquette, le score affiché et la note de la ligne (`details.note`), le
pourcentage et la note sur 10, et **en soutien la note que le devoir en
tirera** — pourcentage × plafond. Et il exige que **le crédit partiel compte** :
la séance vaut 1 + 2/7 de point, la note enregistrée aussi. Ses dispenses se
déclarent dans `tests/profils.js`, raison comprise (`notes.horsAtteinte`,
`notes.sansCreditPartiel`, `notes.sansSeance`), et une dispense qui ne sert
plus rougit. En Seconde et en Première, le crédit partiel est **suspendu**
(`notes.creditPartielSuspendu`) : le banc y vérifie l'inverse, qu'aucune note
ne le compte. La fin directe ne rattrape qu'une copie qui refuse de se
valider ; un exercice qui plante, ou dont la fin n'enregistre rien, rougit.

Pour éprouver un sabotage sans mener tout un niveau :
`NOTES_EXERCICES=fraction-pourcentage,pourcentage node tests/notes.js premiere-specifique.html`
— le banc dit alors que ce n'est pas le verdict du niveau.

## Le banc de la pause

`npm run test:pause` (`tests/pause.js`) tient un défaut trouvé en octobre 2026
dans les trois niveaux : une question vérifiée puis mise en pause rouvrait
déverrouillée, avec dans ses cases les corrections que la page venait d'écrire.
Revérifiée, une copie fausse devenait parfaite, et la question comptait deux
fois.

Sur chaque exercice du menu, en entraînement : « Vérifier » sur une copie vide
(puis des zéros, une phrase dans les rédactions, une proposition et un segment
cliqués si la page refuse), puis le **vrai** geste de l'élève — `pauseTest()`,
l'écran des modes du devoir, la reprise. Exigé : aucune réponse ni aucun point
de plus ; la question passe à la suite en le disant (« Question déjà corrigée
: on passe à la suivante. »), ou reste verrouillée ; et au plus un brouillon
inséré par pause, aucun après le retour au menu. Un exercice que le banc ne sait
pas mener à une question corrigée se déclare, raison comprise
(`pauseReprise.horsAtteinte`).

Une question dont le bouton « Question suivante » n'apparaît qu'après un autre
geste (un programme Python à exécuter d'abord, une minuterie) nomme sa suite
dans sa correction : `marquerSuite('nextXxx')`.

## Le banc des numéros de version

`npm run test:version` (`tests/version.js`) ne charge aucune page : il compare
chaque fichier HTML à celui de `main` et exige que son `APP_VERSION` dépasse
le sien **dès que les octets diffèrent**. Une page inchangée n'a rien à
incrémenter : une branche qui ne touche qu'un banc passe sans rien bouger.

Il existe pour une collision qu'**aucune branche ne peut voir seule**. Deux
branches parties du même `main` incrémentent du même cran ; la première
fusionnée pose le numéro, la seconde porte alors la MÊME valeur sur la MÊME
ligne — `git` ne voit aucun conflit, les bancs sont verts des deux côtés, et
`main` se retrouve avec deux livraisons sous un seul numéro. C'est arrivé en
septembre 2026 sur la Terminale (v327).

Il **récupère `main` avant de lire** : une référence en retard manquerait
justement la collision qu'on cherche. Hors ligne il se rabat sur le
`origin/main` déjà présent, en le disant ; jamais sur la branche locale `main`,
en retard par nature. Il n'impose aucune profondeur — un `--depth=1` tronquerait
l'historique du dépôt qui le lance. **Sans référence, il refuse de mesurer** et
sort en échec,
comme le banc de la base quand PostgreSQL manque : un banc vert faute de
référence serait pire que pas de banc du tout. Pour passer outre en
connaissance de cause : `SANS_VERSION=1`.

Il compare à `main` **au moment où il tourne**. Si `main` avance ensuite, son
verdict devient périmé : rejouer l'action, ou reprendre `main` dans la branche,
le remet à jour.

## Ce que les bancs ne savent pas faire

Une classe de bug reste mal couverte : **une référence à une globale qui n'existe
pas**. `testName` de la Seconde renvoyait à `FRAC_INFO`, défini seulement en
Première ; tout identifiant hors de `TESTS` levait une `ReferenceError` et cassait
la liste entière qui l'affichait. Le contrôle « les fonctions d'affichage
encaissent une donnée inconnue » couvre les sept fonctions qu'il nomme, pas la
classe entière : le même défaut ailleurs lui échapperait.

Le vrai filet est le banc navigateur, qui voit toute erreur JavaScript **sur le
chemin qu'il parcourt**. Le risque résiduel porte donc sur ce que le parcours ne
traverse pas : écrans professeur, export CSV, liste des devoirs. En ajouter le
parcours fermerait ce trou.

## Ajouter un contrôle

Un bug trouvé devrait toujours devenir un contrôle, sinon il reviendra. Ouvrez
`tests/verifier.js`, ajoutez une ligne `verifier('ce qui doit être vrai',
condition, 'détail en cas d\'échec')` dans la section qui convient. Si le
contrôle a besoin d'exécuter du code dans la page, passez par
`verifierEval(w, intitulé, code, juge)` : une exception y devient un échec
lisible au lieu d'une pile.

Si le contrôle ne vaut que pour certains niveaux, ajoutez le réglage
correspondant dans `tests/profils.js` plutôt qu'un `if` sur le nom du fichier —
et, pour les niveaux qui ne l'ont pas, écrivez la raison dans leur liste
`lacunes`.

## Éprouver le banc lui-même

Un banc qui ne dit jamais « non » ne prouve rien. Pour vérifier qu'il détecte
encore, cassez volontairement une copie du fichier — retirer un `{error}`,
supprimer une accolade fermante d'un bloc `<style>`, effacer le bloc
`<style id="ml-static-css">`, appeler une fonction inexistante dans une fonction
de rendu — puis relancez : chacune de ces quatre mutations doit produire un
échec nommé, et le banc doit toujours rendre son verdict.

Le fichier `tests/harnais.js` s'occupe du chargement. Il remplace MathLive, qui
est un module ESM distant que le navigateur simulé n'exécute pas, par un élément
`<math-field>` minimal exposant `value`, `getValue` et `setValue`. **Sans cette
substitution, toute lecture de `.value` renvoie `undefined` et les tests
remontent de faux échecs** — l'erreur a été commise, d'où cet avertissement.
