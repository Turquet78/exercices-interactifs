# Terminale — logarithme népérien (thème 9)

## {ln-etude-fonction} (9.1.1, v535) : l'étude de ln(ax + b) + cx + d

Demande de Turquet (novembre 2026) : « faire un exercice comme le 4.4.2, dans
le nouveau thème logarithme népérien ; il faudra étudier une fonction de la
forme ln(ax + b) + cx + d avec −b/a entier et (−b + 1)/a entier aussi ; on ne
fera que les questions b, c et d ; il y aura un graphique au début ; la dérivée
sera présentée avec toutes les étapes comme dans le 4.1.1 ; le tableau avec la
dérivée doit être complété comme dans le 4.4.2 ; la dérivée sera mise au même
dénominateur avant le tableau de signes ». Nouveau thème 9 « Logarithme
népérien », partie 1 « Étude de fonction ».

**Les deux conditions fixent a et c.** −b/a et (1 − b)/a entiers : leur
différence 1/a l'est aussi, donc a = ±1. f′(x) = a/(ax + b) + c s'annule là où
ax + b = −a/c ; pour qu'elle s'annule en (1 − b)/a — là où ln(ax + b) = 0, ce
que la seconde condition annonce —, il faut c = −a. Alors
f′(x) = (−x + xs)/(ax + b), xs = (1 − b)/a, et le maximum
M = f(xs) = ln 1 − a·xs + d est entier. f est concave : l'extremum est
TOUJOURS un maximum, le tableau toujours « + puis − ». Le tirage porte
(a, b, M) — b de −3 à 3, M dans {−2, −1, 1, 2, 3} —, d = M + a·xs s'en déduit ;
la séance montre les deux visages a = 1 et a = −1, en ordre mélangé, b jamais
le même. La bonne réponse n'est jamais rangée : `lnfAns()` recalcule tout.

**Trois parties, chacune prise à l'exercice qui la traite :**

* 1 — f′ en cases MathLive, la chaîne du 4.1.1 : on pose u(x) et u′(x), la
  formule (ln u)′ = u′/u, la substitution u′/u + c, puis le MÊME
  DÉNOMINATEUR (a + c × (ax + b))/(ax + b), puis la forme réduite (la cible
  révélée, « Démontre que », comme au 4.4.2). Le juge (`lnfDerVerdicts`) lit
  chaque LIGNE entière d'abord — sa valeur est-elle f′ ? —, ce qui accepte
  toute écriture équivalente ; sinon chaque case contre ce qu'elle porte, la
  paire c × (ax + b) dans l'ordre que l'on veut, le facteur 1 omis devant la
  parenthèse d'une ligne juste. Les signes de c s'écrivent DANS la case (aucun
  « + » imprimé devant) : « 1/(x − 3) + −1 » ne se lit pas.
* 2 — le tableau du 4.4.2 (`efTableHTML`, `efSyntHTML`, `efArrowChange`,
  `lnfTab`) : bornes de l'ensemble de définition, racine, signes du
  numérateur, du dénominateur (strictement positif sur I) et de f′, flèches,
  « maximum atteint en x = ». Les ids ef-* sont partagés avec cinq autres
  écrans : les SIX rendus se vident mutuellement (`lnfForm` ajouté aux cinq
  listes), le piège du tableau fantôme.
* 3 — la valeur du maximum, la ligne du d) du 4.4.2 : M = f([ ]) = ln(…[ ]…) …,
  M = ln([ ]) [±…] (le nombre avec son signe, « + » au pavé), ln 1 = [ ], M = [ ].

**Le graphique** (`lnfGraphSVG`) : la courbe tracée depuis f, l'asymptote
verticale en pointillés, la fenêtre élargie jusqu'à l'axe des ordonnées et
calée sur le maximum (de M − 4,5 à M + 1,5, l'axe des abscisses toujours
dedans), quadrillée à l'unité.

**Essayé dans Chromium** : une copie faite des corrections de la page est
parfaite (29 cases sur 29) ; une copie où une seule case est remplie (fausse)
reçoit ses 28 corrections en vert, la fausse en rouge avec sa correction à
côté. Un défaut vu à la première capture : les corrections des cases en texte
de la partie 3 restaient grises — la règle `.tg-in.sol` est propre à chaque
écran (`#scr-lnf .tg-in.sol`).

### Puis la dérivée comme la fiche « ln dérivée » (v536)

Demande de Turquet (novembre 2026), avec la fiche « 2/(2x + 1) − 3 =
2/(2x + 1) − 3×(…)/1×(…) = ……/(2x + 1) = ……/(2x + 1) » : « demande la dérivée
d'abord de ln(ax + b), en écrivant la formule (ln u)′ avant ; puis mettre
directement f′(x) = …/… ; puis demander de dériver cx + d ; et ensuite demander
f′(x) et terminer le calcul comme sur le pdf joint ; on précisera si on souhaite
que la case soit un développement ou une réduction ; mettre en rouge quand les
cases sont fausses et en bleu sinon ».

La partie 1 n'a plus « On pose u, u′ » ni la ligne (a + c × (…))/(…) :
(ln u)′ = u′/u est écrite par la page, puis (ln(ax + b))′ = □/□, (cx + d)′ = □,
f′(x) = □/□ □ (le nombre avec son signe), puis la ligne de la fiche, écrite par
la page sauf les deux parenthèses — a/(ax + b) ∓ 1 × (□)/1 × (□) —, puis
= □/(ax + b) « ← développe le numérateur » et = □/(ax + b) « ← réduis le
numérateur ».

**Chaque case se juge SEULE** (`lnfDerVerdicts`) : plus de ligne jugée en bloc,
qui pouvait peindre en bleu une case fausse prise seule. Une fraction se juge
d'abord en entier (1/(x − 3) comme −1/(−x + 3)), sinon numérateur et
dénominateur chacun contre le sien. Le numérateur DÉVELOPPÉ doit valoir
−x + xs et s'écrire sans parenthèse ni produit (`lnfSansParenthese`) ; le
RÉDUIT, en plus, n'a qu'un terme en x et une constante (`lnfReduite`) :
« 1 − x + 3 » est juste dans la première case, faux dans la seconde.

Essayé dans Chromium : la copie faite des corrections est parfaite (28 cases sur
28) ; en soutien, des frappes réelles — 1 et x − 2 dans la fraction, −1, +1,
« 1 − x + 3 » dans les deux numérateurs — se peignent à la sortie de chaque case :
bleu, rouge, bleu, rouge, bleu, rouge.

### Puis f(x) rappelée au-dessus du maximum, des flèches des x vers les cases (v538)

Demande de Turquet (novembre 2026) : « dans la question 3, rappeler
l'expression de f(x) en présentant comme dans l'exercice de 1ère 1.10 avec des
flèches qui partent précisément des x pour arriver précisément sur les cases
correspondantes ». Le 1.10 de la Première est l'écriture décimale d'une somme,
sans flèches ; la présentation décrite est celle du 6.6 {image-second-degre}
(isdSchema, isdTrace) : c'est elle qui est reprise.

La première ligne de la question 3 devient une grille de huit colonnes
(`.lnf-grille`) : f(x) = ln( [signe] x [+ b )] [signe] x [+ d] au-dessus de
M = f(□) = ln( [signe] □ [+ b )] [signe] □ [+ d]. Chaque x est dans la MÊME
colonne que sa case, son signe dans la colonne d'avant : la flèche tombe
droite. Un SVG posé par-dessus (`lnfTrace`) tire chaque flèche du bas du x
(`#lnf-x1`, `#lnf-x2`) au haut de sa case (`lnf-d2`, `lnf-d3`), sur les
positions RENDUES ; il se retrace au rendu, aux polices chargées, au
redimensionnement (`ResizeObserver`, `resize`). Mesuré dans Chromium : centre
du x et centre de la case au même pixel, a = 1 et a = −1, à 1100 px comme à
390 px.

### Puis des parenthèses hautes autour des cases de la question 3 (v539)

Demande de Turquet (novembre 2026) : « dans la question 3 je veux que les
parenthèses puissent mieux encadrer les cases verticalement ». Les parenthèses
qui entourent une CASE — f(□), ln(… □ …), ln(□) — sont désormais hautes
(`.lnf-par`, KaTeX_Main à 2,1 em, étirée de 12 %, centrée sur la case), comme
celles de la grille du 8.1.1 ; celles de la ligne f(x), autour d'un x, restent
ordinaires. Les flèches n'ont pas bougé : centre du x et centre de la case au
même pixel, a = ±1, à 1100 et 390 px.

## {ln-etude-carre} (9.1.2, v540) : l'étude de ax(ln x)²

Demande de Turquet (novembre 2026) : « faire le même exercice que le 9.1.1
avec une fonction de la forme f(x) = (ax + b) ln(x)² ; les abscisses des
extremums doivent être entières ou de la forme ln e avec e entier » — lu
comme e^k, k entier.

**La condition fixe b = 0.** f′(x) = ln x × (ax ln x + 2ax + 2b)/x : x = 1
annule toujours ln x ; la seconde racine x = e^k demande
a e^k (k + 2) + 2b = 0, soit b = −a e^k (k + 2)/2 — entier seulement pour
k = −2, b = 0 ; une racine entière n ≥ 2 voudrait ln n rationnel. Reste
f(x) = ax(ln x)², f′(x) = a ln x (ln x + 2), extremums en e⁻² (valeur
4a e⁻²) et en 1 (valeur 0). |a| de 2 à 4 (la ligne « signe de a » du
tableau ne lit jamais « signe de 1 ») ; la séance pose a > 0 et a < 0, en
ordre mélangé.

**Trois parties, celles du 9.1.1 :**

* 1 — la dérivée d'un produit comme au 4.1.1 : u et v posés par la page,
  u′(x) = □, (w²)′ = 2 × w′ × w écrite, v′(x) = 2 × □ × □ (1/x et ln x,
  dans l'ordre que l'on veut, la paire jugée d'abord en entier),
  f′(x) = □ × □ + □ × □ (la ligne jugée en entier, sinon par paires libres,
  les deux produits échangeables), « = □ ← simplifie par x » (la valeur de
  f′, sans fraction), « = ln(x) × (□) », « = □ ln(x)(ln(x) + □) ».
* 2 — le tableau du 4.4.2 : signe de a, de ln x, de ln x + 2, de f′ ; les
  deux racines et les deux abscisses de la synthèse sont des champs
  MathLive (la chaîne de efTableHTML/efSyntHTML, ses `<input>` remplacés au
  rendu), jugés comme des nombres : e^{−2}, 1/e², \exponentialE^{−2}.
* 3 — f(x) rappelée au-dessus de f(e⁻²), les flèches des deux x vers leurs
  cases (le schéma et `lnfTrace` du 9.1.1, partagés), puis ln(e⁻²) = □,
  f(e⁻²) = a × e⁻² × (□)² = □ e⁻², f(1) = □.

**Le juge lit ln.** `compileExprExp` ne le lisait pas : `compileExprLn`
écrit « ln » en un jeton « £ » que l'analyseur commun `exprLire` lit
désormais (ln(…), ln x, ln^2 x), et « e » seul en constante.
`compileExprExp` refuse toujours « £ » : son alphabet n'a pas changé. Les
comparaisons se font sur des x positifs (`LNQ_PTS`), jamais sur les points
négatifs de `cmpFns`.

**Essayé dans Chromium** : une copie juste — e écrit \exponentialE, 1/e²,
ln x sans parenthèses, les facteurs dans l'autre ordre — est parfaite, aux
deux visages ; une copie d'une seule case fausse reçoit ses corrections en
vert et sa case fausse en rouge, la correction à côté. Les hôtes du tableau
partagé (ids ef-*) se vident désormais à sept.

### Puis les parenthèses de la dérivée, et la règle pour tout le site (v543)

Demande de Turquet (novembre 2026) : « la même chose pour les parenthèses dans
la dérivée ; appliquer cette consigne pour tous les nouveaux exercices du
site ». Les parenthèses de « 1 × (□) / 1 × (□) » (le même dénominateur) sont
hautes à leur tour. La classe `.lnf-par` devient la classe commune `.par-case`,
posée dans les trois pages — voir `11-aides-et-interface.md`, « Une parenthèse
qui entoure une case est à sa hauteur ».

Le contrôle universel a attrapé, à sa première exécution dans l'action
(v555), trois exercices du thème arrivés entre-temps sur `main` : les
parenthèses de « ( □ ) × □/□ » au 9.1.4, de « − ( □ ) × □ » au 9.1.6 et de
« x × (□) / Q × (□) » au 9.1.5 étaient des parenthèses de texte. Elles
passent en `.par-case` ; aucun des trois n'entre dans la liste des
antérieurs.

### Puis v′(x) = □/□ en fin de ligne (v550)

Demande de Turquet (novembre 2026), avec une capture de la ligne
« v′(x) = 2 × □ × □ » : « pour v′(x) écrire = …/… à la fin de la ligne ».
La ligne finit par « = □/□ » (`lnq-v3`, `lnq-v4`) : la fraction se juge
d'abord en entier — 4 ln x / 2x passe —, sinon le numérateur contre 2 ln(x)
et le dénominateur contre x ; la correction écrit 2 ln(x) / x.

### Puis la dérivée présentée comme la fiche « présentation f′(x) », comme au 9.1.5 (v624)

Demande de Turquet (décembre 2026), après la même retouche au 9.1.5 : « fais
pareil pour le 9.1.1 ». La partie 1 prend la grille du 9.1.5 (`lncd-grille`,
les flèches de `lnfTrace`) :

    f(x)  = ln(ax + b)       ± x + d
              ↓                ↓
    f′(x) = □/□              □            (c, avec son signe)
    f′(x) = □/□  ±  1 × (□)/(1 × (□))     ← même dénominateur ax + b
    f′(x) = □/(ax + b)                    ← développe
    f′(x) = □/(ax + b)                    ← réduis

Les lignes « (ln(ax + b))′ = », « (cx + d)′ = » et « f′(x) = □/□ □ »
disparaissent : la ligne fléchée les remplace. La dérivée de ln se recopie
toute seule au même dénominateur (`LNF_MIR` : `lnf-s1`, `lnf-s2`, miroirs de
`lnf-n1`, `lnf-dn1`) ; `lncMiroirs` sert les deux exercices, selon `test.kind`.
`lnf-s3` n'existe plus. Essayé dans Chromium sur a = 1 et a = −1 : copie juste
toute bleue, 4 cases justes sur 25 comptées sans les miroirs ; en soutien, la
dérivée fausse rougit avec ses deux miroirs, qui restent en lecture seule.

## {ln-demontrer-egalite} (9.2.1, v537) : démontrer une égalité avec ln

Demande de Turquet (novembre 2026), avec la fiche « Démontrer que ln 8 +
ln 10 + ln(1/40) = ln 2 » : « créer un exercice avec des exemples comme dans
le pdf ; on proposera à l'élève de le faire avec des étapes données comme
dans l'exemple au début de l'exercice, ou sans étape, et l'élève devra écrire
des égalités dans un champ de saisie jusqu'à la réponse ; on acceptera toute
égalité correcte, l'élève pourra sauter des étapes ». Nouvelle partie 2
« Propriétés algébriques » du thème 9.

**Six familles, une par exemple de la fiche, dans son ordre** — la séance les
pose toutes, une fois chacune, sur des nombres tirés (`lndGenFam`, par
`distinctes()`) :

| famille | forme | la fiche |
|---|---|---|
| `mod` | ln 2^p + ln 10 + ln(1/(5·2^k)) = (p + 1 − k) ln 2, k ≥ 2 | le modèle (p = 3, k = 3) |
| `pui` | ln c^p + ln c^r − ln(c^s) = (p + r − s) ln c, c ∈ {2, 3} | le a) |
| `let` | ln(a^m/b) + ln(b^n/a^k) = (n − 1) ln b + (m − k) ln a | le b) |
| `exp` | ln(e^p) − ln(e^r) = p − r | le c) |
| `rac` | ln(e^p √e) − ln(1/e^t) = p + 1/2 + t | le d) |
| `sqr` | ln(c^p) + ln(√c/c) + ln(1/c^q) = (p − q − 1/2) ln c, c ∈ {2, 3, 5} | le réel a |

k ≥ 2 au modèle : avec k = 1, ln(1/10) annule ln 10 et il ne reste rien à
démontrer — vu à la première capture.

**Deux façons, au choix de l'élève**, par deux boutons en tête de la
question ; le choix (`test.lndMode`) vaut pour la suite de la séance et
voyage dans la pause :

* **Avec les étapes** — la chaîne à trous du modèle de la fiche
  (`lndAns().lignes`) : des cases de nombres (exposants compris, `tx-se`),
  la paire ln(2) + ln(5) dans l'ordre que l'on veut (la paire `grp`, jugée
  dans l'ordre qui donne le plus de cases justes), une case accepte « 1/2 »,
  « 0,5 » ou « ½ » ; puis la forme finale dans une case MathLive.
* **Sans étape** — la feuille commune `mlFeuille` (mode calcul, chaque ligne
  préfixée de « = ») : chaque ligne — chaque membre si l'élève écrit
  « A = B » d'un trait — doit VALOIR l'expression de départ, et la dernière
  doit être écrite sous la forme de l'énoncé. La feuille n'a aucun id :
  ses lignes voyagent dans `test.lndLignes`, comme au 6.11. La feuille
  entière est UNE réponse (`pts-case`) ; les lignes se colorent une à une
  (bleu juste, rouge faux), à la sortie de la feuille en soutien.

**Le juge ne croit aucune écriture.** `lndLire` lit le LaTeX de MathLive en
un arbre (ln, √, \frac — `\frac12` compris —, puissances, e, a, b, la
multiplication sous-entendue ; « ln 2^3 » est ln(2³)), `lndEval` le calcule,
en trois couples (a, b) > 0 pour la famille à lettres. `lndForme` dit si une
écriture est FINIE : un nombre seul (ou un quotient) pour `exp` et `rac` ;
sinon des ln dont chaque argument est un atome de la cible (le nombre
premier, ou a, b), jamais deux fois le même, sans √ ni puissance.
« 2(ln b − ln a) » et « (−ln 3)/2 » sont finies ; « ln 8 », « ln 2 + ln 2 −
ln 2 » et « ln(b²/a²) » sont justes mais pas finies — l'élève qui s'arrête
là lit en soutien « tes égalités sont justes — continue jusqu'à la forme de
l'énoncé ».

**Essayé dans Chromium** : une copie juste des étapes du modèle vaut 18
cases sur 18 ; une copie à une case juste sur 7 reçoit ses corrections
vertes, la fausse rouge avec sa correction à côté ; en « Sans étape », une
ligne fausse rougit seule, la juste bleuit, et la conclusion attendue
s'écrit en vert sous la feuille.

### Puis les parenthèses ont encadré les cases, et la même case en dessous s'est remplie seule (v538)

Demande de Turquet (novembre 2026) : « faire en sorte que les parenthèses
encadrent mieux les cases verticalement ; quand une case est remplie et que
c'est la même pour la suite, la remplir automatiquement ».

* **Les parenthèses** qui touchent une case (`ln( [ ] )`, `( [ ] )`) sont
  des `span.lnd-par` à 1,75 em, posés par `lndParens` sur le texte des
  étapes : elles couvrent la hauteur de la case au lieu de s'arrêter à
  mi-hauteur.
* **Les miroirs** (`A.miroirs`, clé `m` dans `lndAns`) : une case qui reprend
  INCHANGÉ un terme d'une ligne du dessus est un `<input readonly
  class="dq-mirror">` recopié à chaque frappe (`lndMiroirs`), hors note et
  hors de `#confirmer-vides`, comme à la Seconde (le 9.x des équations).
  Après la vérification, un miroir suit la couleur de sa source juste, et
  prend la correction verte si la source est fausse ou vide. Seul le modèle
  en a : « p ln 2 + ln(2) + ln(5) » des lignes 3 et 4 recopie la ligne 2, et
  l'exposant k de « ln 2^k » recopie celui de « ln(5 × 2^k) ». Une case dont
  la ligne APPLIQUE une propriété (ln 2³ → 3 ln 2, ln e^p → p) n'est jamais
  un miroir : ce passage est ce que l'élève apprend. Le modèle passe de
  17 cases notées à 10, plus la forme finale.
### Et la v540 : deux retouches du 9.2.1 avaient pris la même v538

La lecture de « 3^{^4} » (pull request 1225) et les parenthèses avec les
cases recopiées (pull request 1226) ont été fusionnées l'une après l'autre,
chacune en v538 : deux pages différentes portaient le même numéro. La v540
les réunit (la v539 a été prise entre-temps par les parenthèses du 9.1.1), et les bancs de la Terminale ont été rejoués sur la page
réunie.

## {ln-resoudre-equation} (9.3.1, v542) : résoudre une équation avec ln

Demande de Turquet (novembre 2026), avec la fiche « Résoudre ln(2x − 1) = 0
sur ]0,5 ; +∞[ » : « créer un exercice dans ln, comme le pdf ; les solutions
seront entières et relatifs ; on fera comme dans le 9.2.1, un mode avec étape
ou sans étape ; pour le mode sans étape on acceptera toutes les équations
équivalentes, et on pourra sauter des étapes ». Puis, en cours de route : « on
ne peut pas avoir de résultat entier en fait » — e^k ne l'est pas. Ce qui est
entier relatif : la solution de ln(ax + b) = 0, et pour les deux autres
modèles les nombres de l'énoncé et l'exposant k. Nouvelle partie 3
« Équations » du thème 9.

**Trois familles, une par exemple de la fiche**, deux fois chacune (6
questions, `lnrGen` par `distinctes()`) :

| famille | forme | solution |
|---|---|---|
| `z` | ln(ax + b) = 0, a ∈ {2, 3, 4, 5, −2, −3} | x = (1 − b)/a, entier non nul |
| `p` | c ln(x + b) + d = 0, d = −ck, c de 2 à 5 | x = −b + e^k, k ∈ {±1, ±2, ±3} |
| `m` | c ln(−x + b) + d = 0 | x = b − e^k |

**L'ensemble de résolution est calculé** (`lnrAns().domH`) : la fiche écrit
]−∞ ; −1[ au troisième exemple, là où −x + 1 > 0 donne ]−∞ ; 1[. Une borne
non entière s'écrit en décimal court (0,5) ou en fraction.

**Avec les étapes** — la chaîne de la fiche, « ⟺ » en tête de ligne, des
cases de nombres (exposants en `tx-se`) : e^(ln(ax + b)) = e^□, ax + b = □,
ax = □, x = □ ; ou c ln(u) = □, ln(u) = □/□ = □, e^(ln u) = e^□, u = e^□,
x = □ + e^□ (et −x = □ + e^□, x = □ − e^□ pour la famille `m`). La fraction
se juge EN ENTIER (`lnrVerdictsEtapes`) : toute fraction qui vaut k est
juste ; sinon chaque case contre la sienne.

**Sans étape** — la feuille commune (`mlFeuille`, mode calcul, préfixe
« ⟺ ») ; ses lignes voyagent dans `test.lnrLignes`. Le juge
(`lnrJugerLigne`, `lnrEquivPaire`) : `lndLire` lit chaque membre — il
accepte désormais la lettre x —, g = gauche − droite doit s'annuler en la
solution et NULLE PART AILLEURS sur l'ensemble de définition : 900 points,
serrés près de la borne finie (10^−4 à 10^3), et un zéro ou un changement de
signe loin de la solution trahit une équation non équivalente. « A = B = C »
se lit maillon par maillon : deux membres sans x doivent être égaux
(« ln(x − 2) = 2/2 = 1 », comme sur la fiche). La dernière ligne est finie
quand elle est « x = … » sans x ni ln à droite — un entier écrit pour la
famille `z`.

**Essayé dans Chromium** : six copies justes faites des corrections de la
page valent 6 sur 6 ; une copie fausse reçoit ses corrections en vert. Sur la
feuille : « −2x + 13 = 1 », « x = 6 » justes et finies ; « x = 7 » fausse ;
« (x − 6)² = 0 » juste (équivalente sur l'ensemble) ; « x = 12/2 » juste mais
non finie ; « x = 2 − e¹ » fausse pour 2 ln(x − 2) − 2 = 0 ;
« e² = −x + 5 » juste (membres dans l'autre sens).

### Puis un calcul et son résultat dans une case, et l'exposant 1 laissé vide (v548)

Demande de Turquet (29 novembre 2026), avec la capture d'une case « +8=9 » :
« accepter que l'élève écrive 1+8=9 dans une case ; l'élève peut aussi écrire
une division en mode fractionnaire dans une case avec son résultat ; les cases
pourront donc s'agrandir ; retenir cette règle pour les résolutions d'équation
à l'avenir ».

* **Les cases de nombre des étapes** (hors exposants et hors la fraction
  ck/c) sont des champs MathLive (`x.mf`, `.lnr-mf`) : la fraction s'y
  empile, la case grandit (`#cases-math-grandissent`).
* **Le juge** (`lnrValeur`) coupe la saisie à chaque « = » et calcule chaque
  membre (`lndLire`, sinon `lndNombre`) : la case ne vaut que si TOUS les
  membres sont égaux, puis cette valeur est comparée à l'attendue. « 1 + 8 =
  9 » et « \frac{9}{-3} = -3 » sont justes ; « 1 + 8 = 10 » et « +8 = 9 »
  (8 ≠ 9) sont faux. Les cases en texte (exposants, fraction) lisent les
  mêmes chaînes.
* **L'exposant 1 laissé vide est juste** (e¹ = e, la règle de la note
  « exposant 1 » appliquée au 9.3.1) — à la vérification seulement, jamais
  en direct ; la case porte `data-facultatif`.

Essayé dans Chromium : « 1 − 3 = −2 » et « −2/2 = −1 » (fraction empilée)
bleuissent, la case grandit ; une question à k = 1 dont les exposants restent
vides est parfaite ; aucune erreur dans la page.

### Et une panne du mode « Sans étape » trouvée en reprenant main (v548)

En fusionnant `main` (29 novembre 2026), l'essai du 9.3.1 a planté :
« LET.indexOf is not a function ». Le 9.3.2 avait donné à `lndLire` un second
paramètre (`lettres`), et trois appels écrivaient `M.map(lndLire)` — `map`
passe l'INDEX en second argument : 0, qui n'est pas `null`, devenait la liste
des lettres. Toute ligne contenant une lettre (x, a, b) faisait planter le juge
du mode « Sans étape » des 9.2.1, 9.3.1 et 9.3.3 — vérifié sur la page en
ligne, v546. `lndLire` ne prend plus pour liste qu'une CHAÎNE (sinon « abex »),
et les trois appels passent la ligne seule (`m=>lndLire(m)`).

## {ln-signe-derivee} (9.1.3, v543) : le signe de f′ avec ln ou exp

Demande de Turquet (novembre 2026), avec la fiche « tableau de signe avec ln
ou expo » (f′(x) = ln x, ln x − 1, −ln x − 1, −2 ln x + 1, ln(2x + 1),
ln(−2x) − 1) : « créer un exercice dans ln comme le pdf ; on alternera une
fonction avec expo dans la dérivée avec une fonction avec ln dans la
dérivée ; on tracera la courbe de f′(x), et on demandera de compléter
logiquement avec l'aide de la courbe ou sans l'aide de la courbe les tableaux
de signe et de variations ; quand une équation n'a aucune solution ou que
c'est ℝ, ne pas mettre les étapes inutiles qui sont dans la fin des
résolutions ». Partie 1 « Étude de fonction » du thème 9, après le 9.1.2 (né le même jour dans une autre session).

**Six questions, ln et exp alternés** (`LNS_FAM`, tirées par `distinctes()`) :

| | famille | exemple |
|---|---|---|
| 1 | `L1` ±ln x + q | −ln x + 1 |
| 2 | `E1` ±e^x + q | −e^x + 5 |
| 3 | `L2` p ln x + q, \|p\| = 2 ou 3 | −2 ln x + 1 (le d) de la fiche) |
| 4 | `E0` p e^(cx) + q qui ne s'annule jamais | −2e^(2x) − 3 |
| 5 | `Lu` ±ln(ax + b) + q, \|a\| = 2 ou 3 | ln(−2x) − 1 (le f) |
| 6 | `E2` p e^(cx) + q, c ∈ {2, 3, −1, −2} | 2e^(3x) − 6 |

La question ne porte que (t, p, q, a, b, c) ; `lnsAns` recalcule tout : les
lignes à trous, la racine, les signes, les flèches.

**La chaîne de la fiche, une équivalence par ligne.** Les signes ≥ et ≤ sont
IMPRIMÉS comme sur la fiche (le sens change à la division par un négatif) ;
les « … » sont des cases MathLive. Côté ln : p ln u ≥ □, ln u ≥ □,
e^□ ≥ e^□, □ ≥ □ (puis □ ≥ □ pour ln(ax + b), le sens changé si a < 0), « car
eˣ est une fonction [croissante ▾] sur ℝ ». Côté exp, le miroir : p e^(cx) ≥ □,
e^(cx) ≥ □, ln(□) ≥ ln(□), □ ≥ □, « car ln est une fonction [croissante ▾]
sur ]0 ; +∞[ ». Une étape inutile n'est pas écrite : q = 0 saute « p ln u ≥ □ »,
p = 1 saute la division.

**Aucune solution, ou ℝ : la chaîne s'arrête** (la famille `E0`). Dès
e^(cx) ≥ k avec k ≤ 0 : « Or e^(cx) > 0 pour tout réel x : cette inéquation
[est vraie pour tout réel x / n'a aucune solution ▾] » — sans ln, sans
racine ; le tableau n'a que −∞ et +∞, un signe, une flèche.

**Le juge ne croit aucune écriture.** `lnsLire` passe le LaTeX à `lndLire`
(ln, e, fractions, racines — le juge du 9.2.1), x pris pour une variable ;
une case d'expression (ln x, −2x + 3, e^(3x)…) se juge en quatre x de
l'ensemble de définition, une case de nombre (e^(1/2), (e − 1)/2,
ln(3)/3…) par sa valeur exacte : toute écriture équivalente est juste, une
valeur approchée ne l'est pas — l'aide le dit (« les valeurs exactes »).

**La courbe de f′, au choix** : deux boutons « Avec la courbe de f′ » /
« Sans la courbe » (`test.lnsCourbe`, gardé pour la séance et dans la
pause) ; les cases sont les mêmes, la courbe ne fait que montrer le signe.
Asymptote en pointillés côté ln, fenêtre resserrée pour e^(cx) avec |c| ≥ 2
(sinon la courbe n'est qu'un trait vertical).

**Le tableau a ses ids propres** (`lns-r0`, `lns-s*`, `lns-a*`,
`lnsArrowChange`) : il reprend le dessin du 4.4.2 (`lv-vartbl2`,
`svArrowSVG`, `efSign`) mais jamais ses ids `ef-*` partagés — aucun tableau
fantôme à vider. La racine s'écrit dans une case MathLive du tableau.

**Essayé dans Chromium** : sur une séance tirée (−ln x + 1, −e^x + 5,
−2 ln x + 1, −2e^(2x) − 3, −ln(−2x + 3), 2e^(3x) − 6), la copie faite des
corrections de la page est parfaite à chaque question (12, 12, 12, 5, 13,
14 cases). À la première capture, les cases d'exposant posées dans un
`<sup>` restaient sur la ligne (le conteneur flex ignore `vertical-align`) :
e^□ se lisait « e □ » — elles sont relevées par `.lns-exp` ; et la courbe de
2e^(3x) − 6 n'était qu'un trait vertical sur la fenêtre de ±3.

### Puis 𝒞f′ écrit à côté de la courbe, et une valeur approchée acceptée dans le tableau (v547)

Demandes de Turquet (novembre 2026) : « dans le 9.1.3 il faudrait bien écrire à
côté de la courbe qu'il s'agit de f′ », puis, capture à l'appui (1.2 rougi
devant ln 4), « dans les tableaux de variation accepter une valeur approchée à
2 dixièmes près ».

**L'étiquette 𝒞f′** (`lnsEtiquette`) se pose sur la figure, dans un cartouche
du fond de page, à côté d'un point de la courbe pris vers la droite : la
boîte doit rester dans le cadre, loin des deux axes et de la courbe elle-même
(échantillonnée). Sans place collée à la courbe, la place libre la plus proche
d'elle. Le graphique porte aussi une légende au-dessus : « Voici la courbe
𝒞f′ de la fonction dérivée f′ ». Essayé sur 24 courbes tirées dans Chromium :
chacune a son étiquette ; le premier jet en laissait deux sans (courbes
raides), et posait le cartouche sur le « 3 » de l'axe.

**La tolérance de 0,2 ne vaut que pour la case du tableau** (`tol` sur
`lns-r0`) : 1.2, « 1,2 » et ln 4 sont justes pour ln 4 ≈ 1,386, 1.1 ne l'est
pas ; dans la chaîne, 1.39 pour ln 4 reste faux — les étapes demandent la
valeur exacte, et l'aide le dit des deux côtés.

### Puis la division écrite, et l'exposant 1 qu'on n'écrit pas (v547)

Demande de Turquet (novembre 2026) : « quand il y a une division à faire pour
trouver ln ou exp, écrire les étapes : ln … > …/… équivaut à ln … > … ; de
plus accepter que si l'exposant est 1 de ne rien mettre ; retenir la règle
pour le 1 en exposant dans tous les exercices ».

**La division** : dès que le coefficient p de ln u (ou de e^(cx)) vaut 2, −2, 3
ou −3, une ligne s'ajoute entre « p ln u ≥ □ » et « ln u ≤ □ » :
« ln u ≤ □/□ » (`FR`, cases `fn`/`fd`), le sens déjà changé si p < 0, comme
sur la fiche. La fraction se juge d'abord en entier — −2/−2, 2/2, 4/4 sont
justes pour 1 — sinon chaque case contre la sienne (−q en haut, p en bas). Pas
de ligne de division pour p = −1 (la fiche écrit −ln x ≥ … ⟺ ln x ≤ …), ni
quand q = 0 (rien à diviser).

**L'exposant 1** (`exp1`) : la case d'exposant dont la valeur attendue est 1
peut rester vide — elle est jugée juste à la vérification, jamais en direct
(une case vide qui bleuirait en soutien donnerait la réponse), et porte
`data-facultatif` pour que la boîte « Il reste des cases vides » ne la compte
pas. L'aide le dit : « un exposant égal à 1 peut ne pas s'écrire ». Essayé
dans Chromium sur −2 ln x + 2 : toutes les corrections, l'exposant 1 laissé
vide, « Excellent ! » ; −2/2 dans la fraction : le numérateur bleu, le
dénominateur rouge.

### Et les deux règles des nouveaux exercices (v547)

À la fusion avec le 9.3.2, les deux règles posées le même jour par Turquet pour
tout nouvel exercice ont été appliquées au 9.1.3. **Les parenthèses de
« ln(□) ≥ ln(□) » ont la hauteur des cases** (`span.lns-par`, comme `lne-par`
au 9.3.2 ; la classe commune `.par-case` n'est pas encore dans `main`). **Une
case de nombre accepte un calcul suivi de son résultat** (`lnsMembres`) :
« 6/2 = 3 » est juste, « 6/2 = 4 » est faux — chaque membre doit valoir la
réponse ; dans le tableau, chaque membre à 0,2 près (« ln 3/3 = 0,37 »). Les
cases d'expression (ln x, 3x…) restent jugées en un seul morceau. La case de
la racine, dans sa colonne étroite, déborde par-dessus ses voisines plutôt que
de couper ce qu'elle porte (`#lns-r0`, vu à la capture : « ln 3/3 = » coupé).

## {ln-etude-produit} (9.1.4, v544) : l'étude de (ax + b) ln x + c

Demande de Turquet (novembre 2026) : « faire le même exercice que le 9.1.1
avec une fonction de la forme f(x) = (ax + b) ln(x) + c ; les abscisses des
extremums doivent être entières ».

**La condition fixe b, et l'extremum.** f′(x) = a ln x + (ax + b)/x s'annule
en un entier n si b = −a·n(ln n + 1) : avec a et b entiers, seulement pour
n = 1. Donc b = −a, f(x) = a(x − 1) ln x + c, un seul extremum, en x = 1, qui
vaut c. a > 0 : un minimum (m) ; a < 0 : un maximum (M). Le tirage porte
(a, c) — a de ±1 à ±3, c dans {−2, −1, 1, 2, 3} — ; la séance montre les deux
visages, en ordre mélangé, c jamais le même. `lnpAns()` recalcule tout.

**Le signe de f′ sans dérivée seconde** : a ln x et (ax + b)/x = a(x − 1)/x
ont tous deux le signe de a(x − 1) ; deux termes de même signe ont une somme
de ce signe. Le tableau du 4.4.2 porte ces trois lignes (`lnpTab`), la racine 1.
Le même dénominateur du 9.1.1 n'est pas repris : x ln x au numérateur ne se
signe pas mieux.

**Les trois parties du 9.1.1** :

* 1 — (uv)′ = u′v + uv′ écrite par la page, u(x) = ax + b et v(x) = ln x
  posés ; u′(x) = □, v′(x) = □/□, (c)′ = □, f′(x) = □ × ln x + (□) × □/□, puis
  f′(x) = a ln x + □/x, le numérateur sans parenthèse ni produit
  (`lnfSansParenthese`). Chaque case se juge seule (`lnpDerVerdicts`), une
  fraction d'abord en entier (2/(2x) vaut 1/x).
* 2 — le tableau et la phrase de synthèse (minimum ou maximum, en x = 1) ;
  `lnpForm` rejoint les listes d'hôtes qui se vident (ids ef-* partagés).
* 3 — f(x) rappelée au-dessus de m = f(□) = (a × □ + b) ln(□) + c, des
  flèches des x vers les cases (la grille et `lnfTrace` du 9.1.1, sept
  colonnes), puis m = □ × ln(1) □, ln(1) = □, m = □.

**Le graphique** (`lnpGraphSVG`) : l'axe des ordonnées est l'asymptote, la
fenêtre est calée sur l'extremum (de c − 1,5 à c + 4,5 pour un minimum).

**Essayé dans Chromium** : la copie faite des corrections est parfaite (27
cases sur 27) pour a = 1 et a = −3 ; « (2x − 2) × 1 » au numérateur final est
rouge.

Les parenthèses qui entourent une case de la question 3 sont les parenthèses
hautes du 9.1.1 (`lnf-par`, venues de `main` en v539 pendant la revue) : la
même présentation sur les deux exercices.

**Devenu le 9.1.3 à la fusion de `main`** : une autre séance a publié pendant
la revue le 9.1.2, {ln-etude-carre} (ax(ln x)², moteur `lnq`). Les deux
moteurs se branchent aux mêmes endroits (listes d'hôtes à vider, `lnfTrace`,
`efArrowChange`, DISPATCH, `testScreens`) : la fusion a été refaite sur la page
de `main`, `lnp` ajouté à côté de `lnq` partout, et chaque rendu vide l'hôte de
l'autre.

**Puis devenu le 9.1.4** : le 9.1.3, {ln-signe-derivee} (le signe de f′ avec ln ou exp), a été publié pendant la mise en pause de cette pull request — la file des contrôles saturée, trois pull requests actives à la fois. Le moteur `lns` n'a pas de tableau ef-* : rien de plus à vider.

### Puis le 9.1.4 a changé de fonction : m(ax + b) ln(ax + b) + px + k, et le 9.1.6 est né sur son écran (v553)

Demande de Turquet (novembre 2026) : « en terminal dans le 9.1.4 est-il
possible d'avoir une dérivée qui soit un produit ou un quotient ou de la forme
c ln(ax + b) − d », puis « changer le 9.1.4 avec
f(x) = (c/a)(ax + b) ln(ax + b) − (c + d)x + k et créer un exercice comme le
9.1.4 avec f(x) = (a ln x + b)/x, forme courante au bac ».

**Le 9.1.4.** Avec c/a = m entier, la fonction s'écrit
f(x) = m(ax + b) ln(ax + b) + px + k, p = −(c + d) : aucune fraction dans
l'énoncé. g(x) = (ax + b) ln(ax + b) a pour dérivée a ln(ax + b) + a, donc
f′(x) = c ln(ax + b) − d. Elle s'annule en x₀ = (e^(d/c) − b)/a, ENTIER
seulement si d = 0 — on prend d = c·t : la première question a t = 0 (x₀
entier, f′(x) = c ln(ax + b)), la seconde t = 1 (x₀ = (e − b)/a). La valeur
se simplifie : f(x₀) = −m e^t + m(1 + t)b + k. Une question donne un minimum
(m > 0), l'autre un maximum. a ∈ {1, 2}, b ≠ 0 (impair si a = 2, pour que
(1 − b)/a soit entier), m ∈ {±1, ±2}, k ∈ {−2, −1, 1, 2, 3}.

**Le 9.1.6 {ln-etude-quotient}.** f(x) = (a ln x + b)/x sur ]0 ; +∞[ :
f′(x) = (a − b − a ln x)/x². Avec b = a(1 − t), t ∈ {−1, 0, 1, 2} :
l'extremum est en e^t (1/e, 1, e, e²) et vaut a/e^t. Deux questions, un
maximum (a > 0) et un minimum, t différents ; |a| ∈ {1, 2, 3}.

**Un moteur, deux identités.** Le 9.1.6 partage le moteur et l'écran du 9.1.4
(scr-lnp), comme le 9.1.5 celui du 9.1.1 : kind 'lnk', `startLNK`, son
identifiant, son rappel (`RAP_LNK`), ses questions d'aide. La question porte
sa famille (q.fam = 'p' ou 'k') : `lnpAns` choisit le modèle, le rendu et le
juge n'en savent rien.

**Les trois parties.**
1. La dérivée case par case : pour le produit, u′, v′ = u′/u en fraction,
   g′ = u′v + uv′ puis simplifiée, (px + k)′, et f′ réduite — le terme
   constant avec son signe (absent quand d = 0) ; pour le quotient, u′ = a/x,
   v′ = 1, le numérateur u′v − uv′, puis f′ = (…)/x², le numérateur réduit,
   sans fraction, sans produit, sans parenthèse hors de celles d'un ln(…)
   (`lnpSansPar`). Une fraction se juge d'abord entière (4/(2x) vaut 2/x).
2. Le signe de f′ résolu comme au 9.1.3 : f′(x) > 0 ⟺ …, le sens imprimé
   (il change à la division par un négatif), une étape inutile non écrite
   (c = 1, ou t = 0) ; pour le quotient, « car x² > 0 sur I ». Puis le
   tableau du 9.1.3 aux ids lnp-* (`lnpTableHTML`, `lnpArrowChange`) — le
   9.1.4 ne porte plus les ids ef-* partagés, `efArrowChange` ne le connaît
   plus — et « f admet un minimum/maximum ».
3. La valeur exacte : x₀, puis ax₀ + b et ln(ax₀ + b) (ou ln x₀ et
   a ln x₀ + b), puis f(x₀).

**Le juge est celui du 9.1.3** (`lnsJuger`, `lndEval`) : toute écriture
exacte équivalente est juste (« e^1 », « (e + 1)/2 » comme « ½e + ½ »,
« 2e^(−1) » comme « 2/e »), une valeur approchée ne l'est pas — sauf dans le
tableau, à 0,2 près. Une case de nombre accepte « calcul = résultat ».

**Essayé dans Chromium** : quatre séances de chaque exercice tirées, la copie
faite des corrections de la page est parfaite à chaque question (24 à 26
cases au 9.1.4, 20 ou 21 au 9.1.6) ; une valeur finale fausse rougit seule.
Les écritures ci-dessus éprouvées une à une, et « 2/x × x − 2 ln x » refusé
comme numérateur réduit.

### Puis la dérivée du 9.1.6 a pris la présentation de la fiche (v556)

Demande de Turquet (novembre 2026, fiche « dérivée ln présentation ») : « que
la dérivée soit présentée comme sur le pdf avec u′ et v′ alignés
verticalement sur u et v, et la même présentation que le pdf pour les étapes
de calculs ». La partie 1 du 9.1.6 (le 9.1.4 n'a pas bougé) :

    u(x) = □        v(x) = □
    u′(x) = □       v′(x) = □
    f′(x) = [(□) × (□) − (□) × (□)] / (□)²
          = □ / (□)²     ← développer
          = □ / (□)²     ← réduire

u et v ne sont plus donnés : l'élève les écrit (`lnp-k1`, `lnp-k2`). u′ est
UNE case (« 2/x » s'y écrit en fraction), plus deux cases empilées. Les deux
grilles (`.lnk-uv`, `.lnk-calc`) alignent u′ sous u, v′ sous v, et les « = »
l'un sous l'autre ; chaque case de la grille u/v est dans sa cellule
(`.lnk-c`), et chaque case entre parenthèses dans un `.dexp-pwrap` : le badge
d'une case fausse se pose après la parenthèse, sans décaler la grille. Les
trois (□)² valent x.

**Le juge.** Développé (`lnp-s7`) : égal au numérateur, sans parenthèse, ni
produit, ni fraction (`lnpSansPar`) — « 2/x × x − (2 ln x + 1) × 1 » rougit.
Réduit (`lnp-s5`) : en plus, pas plus de termes que la réponse
(`lnpTermes`, `termes` : 1 si t = 0, 2 sinon) — « 2 − 2 ln x − 4 » rougit.
Le développé recopié directement réduit est juste.

**Essayé dans Chromium** : quatre séances tirées, la copie faite des
corrections est parfaite à chaque question (25 ou 26 cases) ; les deux
sabotages ci-dessus rougissent seuls, la correction verte écrite à côté.

### Puis u′ et v′ se sont alignés sous u et v dans TOUTE dérivée de produit ou de quotient du thème (v556)

Demande de Turquet, dans la même séance : « que u′ = et v′ = soient alignés
verticalement avec tous les u = et v = dans les exercices de dérivation avec
ln quand il y a un produit ou un quotient ». La grille du 9.1.6 (`.lnk-uv`,
`.lnk-c`, `.lnk-lab`, désormais communes à la page) porte aussi le 9.1.2 et le
9.1.4 : u(x) et v(x) en haut, DONNÉS comme avant (ils étaient dans la phrase
d'introduction), u′(x) et v′(x) dessous, chaque case dans la colonne de sa
fonction. Au 9.1.2, v′(x) = 2 × □ × □ = □/□ tient dans la cellule de v′ ; la
formule (w²)′ passe au-dessus de la grille. Aucun identifiant de case n'a
changé, ni aucun juge. Mesuré dans Chromium : la case de u′ commence au pixel
de u, celle de v′ au pixel de v, dans les trois exercices ; une case fausse
pose sa correction à côté sans décaler la colonne.

## {ln-etude-fonction-carre} (9.1.5, v549) : l'étude de ln(ax + b) + cx²

Demande de Turquet (novembre 2026) : « faire le même exercice que le 9.1.1
avec une fonction de la forme f(x) = ln(ax + b) + cx² ; les abscisses des
extremums doivent être entières ». Partie 1 du thème 9, après les 9.1.1 à 9.1.4.

**Les abscisses entières fixent b et c.** f′(x) = a/(ax + b) + 2cx s'annule
là où 2acx² + 2bcx + a = 0 : produit des racines r1·r2 = 1/(2c), somme −b/a.
Des racines entières imposent c = 1/(2P), P = r1·r2 — jamais un c entier
(|r1·r2| serait < 1) —, et b = −a(r1 + r2). Le tirage porte (a, r1, r2),
a = ±1 ; Q = |P|, σ le signe de P : f(x) = ln(ax + b) + σx²/(2Q),
f′(x) = N(x)/(Q(ax + b)), N(x) = σax² + σbx + aQ = σa(x − r1)(x − r2),
Δ = (r1 − r2)². `lncAns()` recalcule tout.

**Deux visages, un de chaque par séance, en ordre mélangé :**

* P < 0 (`LNC_UN`) : racines de signes contraires, f concave, UNE SEULE est
  dans I — l'élève calcule les deux, ne garde que celle de I dans le tableau.
  C'est le piège voulu (« n'y écris que les racines qui appartiennent à I »).
* P > 0 (`LNC_DEUX`) : les deux racines du côté de I (négatives si a = 1),
  toutes deux dans I : un maximum et un minimum, trois intervalles.

La valeur en r : f(r) = ln|r′| + r/(2r′), r′ l'autre racine ; « Or ln 1 = □,
donc M = □ » ne s'ajoute que si ln 1 apparaît.

**Le même écran que le 9.1.1** (kind `lnc` — `lnq` était pris, à la même
heure, par le 9.1.2 {ln-etude-carre} : deux exercices écrits en parallèle
avaient choisi le même kind et les mêmes noms de fonctions, et la seconde
déclaration aurait écrasé la première en silence ; `DISPATCH lnc:['lnf',renderLNF]`,
le patron du 6.3.2 sur l'écran du 6.1.5) : `renderLNF` et `checkLNF` aiguillent
sur `test.kind`. La partie 1 suit la fiche « ln dérivée » : (ln(ax + b))′ =
□/□, (σx²/(2Q))′ = □, f′(x) = □/□ □, puis a × □/((ax + b) × □) ± x × (□)/(Q × (□)),
puis le numérateur développé et réduit (`lncReduite` : un terme par degré, sans
parenthèse). Partie 2 : Δ, x1 < x2, puis le tableau du 4.4.2 (`lncTab`) et une
phrase d'extremum par racine de I, la nature choisie (`lncSyntHTML`). Partie 3 :
les valeurs EXACTES (`lncExact`, fraction ou entier, sans tolérance).

**Une flèche ne traverse pas un trait de fraction.** Dans la grille de la
partie 3, x²/(2Q) empilé faisait passer la flèche du x à sa case à travers le
dénominateur (vu à la première capture) : la grille écrit (1/(2Q)) x², et la
ligne du dessous (1/(2Q)) × (□)². Les parenthèses autour des cases sont
hautes (`lnf-par`), comme celles du 9.1.1 depuis la v539.

Essayé dans Chromium : les copies faites des corrections de la page sont
parfaites (32 cases sur 32 pour un maximum, 44 sur 44 pour deux extremums,
a = 1 et a = −1) ; une copie à une case remplie, fausse (Δ = 7), la reçoit en
rouge avec 16 en vert à côté, et les 29 autres corrections en vert.

### Puis la dérivée présentée comme la fiche « présentation f′(x) » (v610)

Demande de Turquet (décembre 2026), avec la fiche f(x) = ln(−x + 1) − x²/4 :
« présenter la première question sur la dérivée comme le pdf joint ; on
remplira automatiquement les cases du dessous qui doivent être les mêmes ».
La partie 1 devient une grille de cinq lignes, colonne par colonne (libellé,
premier terme, signe, second terme, indication) :

    f(x)  = ln(ax + b)        σ x²/(2Q)          ← une flèche de chaque terme
    f′(x) = □/□               σ □/(2Q)              vers sa dérivée (lnfTrace)
    f′(x) = □/□               σ □/Q              ← simplifie
    f′(x) = □ × □/((□) × □)   σ □ × (□)/(Q × (□)) ← même dénominateur
    f′(x) = □/(Q(ax + b))                       ← développe et réduis

La page écrit les dénominateurs 2Q, Q et Q(ax + b), comme la fiche ; l'élève
écrit 2x (`lnc-c2`), puis x (`lnc-h1`). **Les cases du dessous qui sont les
mêmes se remplissent toutes seules** (`LNC_MIR`, `lncMiroirs`) : la dérivée de
ln recopiée deux fois (□/□ de la ligne simplifiée, puis le premier facteur du
numérateur et le (□) du dénominateur au même dénominateur), x recopié devant
« × (□) ». Miroirs en lecture seule, `.dq-mirror` (hors note, hors de
`#confirmer-vides`), recopiés à chaque frappe ; leur verdict est celui de leur
source, et `checkLNF` ne les compte ni dans « il te manque » ni comme case
remplie, et ne les rouvre jamais en soutien. Les cases dont le sens a changé
ont pris des ids neufs (`lnc-c2`, `lnc-h1`, `lnc-q*`, `lnc-u*`) : un brouillon
de l'ancienne présentation ne remet rien dans une case qui ne veut plus dire
la même chose.

Essayé dans Chromium (a = 1, Q = 4 et a = −1, Q = 6) : les miroirs suivent la
frappe, une copie juste est toute bleue, les flèches tombent sur les deux
fractions ; en soutien, une dérivée de ln fausse rougit avec ses deux miroirs,
qui restent en lecture seule.

## {ln-equation-produit} (9.3.2, v545) : ln(u) + ln(v) = …, le trinôme et Δ

Demande de Turquet (novembre 2026), avec la fiche « Résoudre ln(−x + 2) +
ln(x) = 0 sur ]0 ; 2[ ⟺ ln[(…)×(…)] = 0 ⟺ (…)×(…) = … ⟺ … = … ⟺ … = 0 ⟺
x = … avec Δ = … » et sa « Question 2 : ln x + ln(x − 10) = ln 3 + ln 7 » :
« créer un exercice dans ln, comme le pdf ; les solutions seront entières et
relatives ; on fera comme dans le 9.2.1, un mode avec étapes ou sans étape ;
dans les étapes on écrira si on attend un développement ; pour le mode sans
étape on acceptera toutes les équations équivalentes, et on pourra sauter des
étapes ». Deuxième exercice de la partie 3 « Équations » du thème 9, après le 9.3.1 :
les deux exercices ont été écrits le même jour par deux sessions, sous le même
identifiant ; celui-ci a pris {ln-equation-produit} et le numéro 9.3.2.

**La forme** : ln(a₁x + b₁) + ln(a₂x + b₂) = 0, = ln K ou = ln p + ln s, sur
l'intervalle I où les deux ln existent — donné par l'énoncé, comme sur la
fiche. a₁, a₂ = ±1 : le produit est un trinôme de coefficient ±1, ses racines
sont entières dès que Δ est un carré de la bonne parité. `lneCandidats`
énumère toutes les équations dont au moins une racine est dans I, aucune
au-delà de 12 en valeur absolue (b de −6 à 6). La Question 2 de la fiche
elle-même n'en fait pas partie : x² − 10x − 21 = 0 a Δ = 184, ses racines ne
sont pas entières.

| famille | second membre | I | ce qu'elle montre |
|---|---|---|---|
| `zero` | 0 | borné | Δ = 0, racine double — la fiche, ]0 ; 2[ ; avec a = ±1 c'est le SEUL visage possible de « = 0 » (11 équations) |
| `som` | ln p + ln s | non borné | une racine dans I, l'autre écartée — la Question 2 |
| `int` | ln K | borné, Δ > 0 | une ou deux solutions dans I |
| `mix` | ln K ou ln p + ln s | l'un ou l'autre | |

**Avec les étapes** — la chaîne de la fiche, chaque ligne nommant ce qu'elle
attend à droite : ln[(□) × (□)] = ln(□) « ← ln a + ln b = ln(a × b) », puis
(□) × (□) = □ « ← ln A = ln B ⟺ A = B » (ou « ln A = 0 ⟺ A = 1 »), puis
□ = □ « ← **développe** le membre de gauche », □ = 0 « ← passe tout dans le
membre de gauche, puis **réduis** », Δ = □, x₁ = □ et x₂ = □ (x₀ quand Δ = 0),
et S = {□} « ← ne garde que les racines qui sont dans I ». Toutes les cases sont des champs MathLive.
Chaque case se juge seule (`lneVerdictsEtapes`) : un facteur vaut u ou v
(la paire dans l'ordre que l'on veut, « 2 − x » pour « −x + 2 ») ; le
DÉVELOPPÉ vaut u × v et n'est qu'une somme de monômes (`lneMonomes` : une
parenthèse qui porte une somme le refuse) ; le RÉDUIT vaut λ(u × v − K), un
terme par degré — λ libre, si bien que « x² − 2x + 1 = 0 » est juste là où
la fiche attend « −x² + 2x − 1 = 0 », et Δ est alors attendu à λ² près.

**Sans étape** — la feuille commune (`mlFeuille`), chaque ligne préfixée de
« ⟺ » (`test.lneLignes` voyage dans la pause, comme au 9.2.1). Une ligne est
juste quand l'équation qu'elle écrit est ÉQUIVALENTE sur I : vraie en chaque
solution, fausse en une grille de points de I écartés des racines (41 points
d'un intervalle borné ; 46 d'une demi-droite, jusqu'à 211 unités du bord).
Les membres sont lus par `lndLire`, celui du 9.2.1, ouvert à d'autres lettres
(`lndLire(lx, 'xe')` ; son défaut, « abex », est celui du 9.3.1) ; « A = B = C » demande que
les trois membres soient égaux. Une ligne peut écrire « … ou … » (union),
« ⟺ » à l'intérieur (chaque morceau jugé), « Δ = … » (le Δ du trinôme, ou
λ²Δ pour λ entier ; un membre en a, b, c est la formule, sauté), « x₁ = … »
(une racine du trinôme, même hors de I), « S = {…} ». La dernière ligne doit
donner les solutions : « x = n », « x = n ou x = m », « S = {…} » — ni plus,
ni moins : « x = −3 ou x = 3 » est juste sur ]2 ; +∞[ (−3 n'y est pas) mais
n'est pas la conclusion.

**Le mot « ou » a son bouton.** Tapé au clavier, il se colle aux lettres
(« −1oux », vu à la première capture) : le bouton « ou » insère
`\text{ ou }` dans la ligne où était le curseur et remet le champ en mode
mathématique — sans ce `mode='math'`, « x = 4 » tapé ensuite s'écrivait dans
le texte. Le juge lit aussi « ou » tapé lettre à lettre.

**Essayé dans Chromium** : une copie juste des étapes vaut 11 cases sur 11
(Δ = 0) ; une copie où seule la case Δ est remplie, fausse, la rougit avec
100 à côté, et les douze autres reçoivent leur correction en vert ; en « Sans
étape », trois lignes tapées au clavier (« −x² + 4x + 5 = 5 », « −x² + 4x
= 0 », « x = 0 ou x = 4 » par le bouton) sont bleues et la question parfaite ;
une ligne « x = 100 » seule rougit, et « S = { … } : x = … » s'écrit en vert
sous la feuille.

### Puis les deux règles des nouveaux exercices (v546)

Avant la fusion, deux règles posées le même jour par Turquet pour tout nouvel
exercice ont été appliquées. **Une case de nombre accepte un calcul suivi de son
résultat** (« 4 + 21 = 25 », règle des résolutions d'équation, venue du 9.3.1) :
K, Δ et les racines sont des champs MathLive, et `lneMembresNombre` lit chaque
membre de la chaîne. Tous doivent valoir la réponse, si bien que « 4 + 21 = 26 »
est faux. **Une parenthèse qui entoure une case a la hauteur de la case** : les
parenthèses et le crochet de « ln[(□) × (□)] » sont des `span.lne-par`, comme
`lnd-par` au 9.2.1. La classe commune `.par-case` annoncée n'était pas encore
dans `main` à la fusion.

### Puis les espaces, et « x = −1 ou x = 5 » qui conclut (v552)

Demande de Turquet (29 novembre 2026), capture à l'appui : « il faut pouvoir
écrire des espaces et accepter x = −1 ou x = 5 ⟺ x = 5 comme manière aussi de
conclure ». La ligne s'affichait « x = −1oux = 5 » et la question était
comptée fausse : −1 n'est pas dans I = ]3 ; +∞[.

**La barre d'espace écrit une espace** dans la feuille « Sans étape » : la
feuille commune prend l'option `espace:true`, qui pose `mathModeSpace = \;`
en mode calcul comme en rédaction (les autres feuilles de calcul n'ont pas
changé). `lnePrep` lit `\;`, `\:`, `\,`, `\ `, `\quad` comme une espace.

**Une ligne de valeurs conclut quand ses valeurs DANS I sont les solutions** :
« x = −1 ou x = 5 » sur ]3 ; +∞[ équivaut à x = 5, elle est donc la
conclusion — l'équivalence sur I étant la règle de ce mode. Ce que le
paragraphe ci-dessus disait de « x = −3 ou x = 3 » sur ]2 ; +∞[ est renversé.
« x = 4 ou x = 5 » reste fausse (4 est dans I et n'est pas solution).
**Et une valeur de I qui n'est pas solution rougit la ligne**, même quand
elle tombe entre deux points de la grille : « x = 5 ou x = 6 » passait pour
une équation équivalente (6 n'est sur aucun des 46 points), elle est fausse.

Les cas (« x = 5 », « x = −1 ou x = 5 » écrite par le bouton, lettre à
lettre ou entre des `\;`, « … ⟺ x = 5 », « (x − 1)(x − 3) = 8 » espacée,
« x = 5 ou x = 6 », « x = 4 ou x = 5 », la racine double du 9.3.2 avec une
valeur hors de ]0 ; 2[) ont été joués dans Chromium sur `lneJugerLigne`.
Ils ne sont pas devenus un contrôle de `tests/verifier.js` : un banc partagé
touché fait de la PR une PR des trois niveaux, qui passe seule dans la file —
à ajouter avec la prochaine PR des bancs.

Essayé dans Chromium : « x=-1 ou x=5 » tapé au clavier, espaces comprises,
s'écrit `x=-1\;ou\;x=5` et la question est parfaite.

## {ln-resoudre-exp} (9.3.3, v546) : résoudre e^(…) − k = 0 avec ln

Demande de Turquet (novembre 2026), avec la fiche « Résoudre e^x − 2 = 0 sur
ℝ ; e^(x−3) − 2 = 0 ; e^(−2x) − 3 = 0 » : « créer un exercice dans ln, comme
le pdf ; on fera comme dans le 9.2.1, un mode avec étapes ou sans étape ; pour
le mode sans étape on acceptera toutes les équations équivalentes, et on
pourra sauter des étapes ». Troisième exercice de la partie 3 « Équations » du thème 9, après le 9.3.1 (ln(…) = k, on passe à l'exponentielle) et le 9.3.2 (ln(…) + ln(…) = 0), arrivés sur main pendant que cette pull request attendait la file : ici on fait le chemin inverse, on prend le ln.

**Quatre familles** (`lnxGenFam`), la séance de six questions dans l'ordre
x, xb, ax, xb, ax, axb, par `distinctes()` — k ∈ {2, …, 8, 10} :

| famille | équation | étapes de la fiche | solution |
|---|---|---|---|
| `x` | e^x − k = 0 | e^x = □, ln(e^x) = ln(□) | x = ln k |
| `xb` | e^(x−c) − k = 0 | … puis x − c = ln(□) | x = c + ln k |
| `ax` | e^(ax) − k = 0 | … puis ax = ln(□) | x = ln k / a |
| `axb` | e^(ax+b) − k = 0 | … puis ax + b = ln(□), ax = ln(□) ∓ □ | x = (ln k − b)/a |

La fiche écrit « e^x = …… » sous e^(x−3) − 2 = 0 : une coquille, la page écrit
e^(x−3) = □. La quatrième famille n'est pas sur la fiche : c'est la suite
naturelle des trois exemples, une seule question par séance.

**Deux façons, comme au 9.2.1** (`test.lnxMode`, gardé pour la séance et la
pause) : « Avec les étapes » — des cases de nombres (le k, le b de la
dernière ligne sans son signe, que la page écrit), puis x = [case MathLive] ;
« Sans étape » — la feuille `mlFeuille`, chaque ligne préfixée de ⟺, les
lignes voyageant dans `test.lnxLignes`.

**Le juge des équations** (`lnxJugerLigne`, `lnxEquivalente`) : une ligne
« A = B » (ou « A = B ⟺ C = D ») est lue par `lndLire` — qui lit désormais la
lettre x, sans rien changer au 9.2.1 où elle donne NaN, donc faux — et elle
est acceptée si elle est ÉQUIVALENTE à l'équation de départ : la solution x₀
la vérifie, g = A − B n'est pas identiquement nul, et le balayage de
[−15 ; 15] (pas de 0,025) ne trouve aucune autre annulation — une valeur
nulle loin de x₀, ou un changement de signe qu'une dichotomie confirme
(un saut d'asymptote ne compte pas). « (x − 3)² = (ln 2)² » est rejetée (deux
solutions), « 0 = 0 » aussi, « 2x = 6 + 2 ln 2 » acceptée. La ligne est FINIE
quand elle s'écrit x = valeur EXACTE : un membre « x » seul, l'autre sans x ni
e et avec un ln ; « x = 3,69 » est rejeté, « x = ln(2e³) » est juste mais pas
fini. La case finale des étapes (`lnxJugerFinal`) suit la même règle ; une
valeur approchée à 0,01 près y reçoit en soutien « donne la valeur exacte ».

**Essayé dans Chromium** : une copie faite des corrections est parfaite aux six
questions (3, 4, 4, 4, 4, 6 cases) ; une copie à une case juste, une fausse et
les autres vides reçoit le bleu, le rouge avec sa correction à côté, et les
corrections vertes ; en soutien « sans étape », des frappes réelles
(e^x = 10, Entrée, x = ln 10) se peignent en bleu à la sortie de la feuille, et
« Vérifier » rend « Bravo ! » ; une ligne « x = 2 » rougit seule. Un défaut vu
à la première capture : « −2 x » s'écrivait avec un blanc — chaque morceau de
texte de la ligne était un élément flex séparé ; ils sont regroupés
(`.lnx-t`).

**Puis les deux règles arrivées pendant l'attente (v546).** Deux règles de
Turquet, valables pour tout nouvel exercice, ont été posées le même jour sur
d'autres exercices, sans être encore codées sur `main` :
* une parenthèse qui touche une case est aussi haute qu'elle — ici
  `ln⁽□⁾` s'écrit avec `.lnx-par` (1,75 em), propre à l'écran faute de classe
  commune sur `main` ;
* une case de résolution d'équation accepte un calcul suivi de son résultat
  (`lnxChaineVaut`) : « 2 + 2 = 4 » est juste si CHAQUE membre vaut la valeur
  attendue, « 2 + 2 = 5 » est faux ; la case grandit (`field-sizing: content`).
  La case finale MathLive lit de même « x = 3 + ln 2 = ln 2 + 3 » membre par
  membre, le x de tête mis à part.

### 9.3.1 — « = » tapé après une fraction sort du dénominateur (v551, novembre 2026)

Demande de Turquet sur capture : « 15/−3 = −5 » dans la dernière case. Le
#1253 avait déjà fait des cases de nombres des champs MathLive (un calcul suivi
de son résultat, `lnrValeur`) et rendu facultatif l'exposant 1 de e — mais
au CLAVIER, « −15/−3=5 » tapé d'un trait s'écrivait « \frac{15}{-3=5} » :
MathLive range le « = » dans le dénominateur où se trouve le curseur, et la
case rougissait sur une copie juste. Un `beforeinput` sur chaque `lnr-mf`
(`renderLNR`) envoie le curseur en fin de case avant d'écrire « = », dès que
la case contient une fraction. Éprouvé dans Chromium : 4 cases justes sur 4,
« −\frac{15}{-3}=5 ».

**Puis l'éditeur ligne par ligne est redevenu le même aux trois niveaux** (Seconde v762, Première v491). La ligne `opts.espace` de `mlFeuille` n'avait été écrite qu'en Terminale : le contrôle « l’éditeur ligne par ligne est identique à celui de la Terminale » rougissait sur `main` pour la Première et la Seconde. La même ligne, commentaire compris, est recopiée dans les deux pages. Aucun exercice de ces deux niveaux ne passe `espace`, donc rien n'y change à l'écran.

## La synthèse du logarithme népérien, et son bouton dans chaque exercice du thème (Terminale v563, décembre 2026)

**La demande** (Turquet, avec sa fiche « Synthèses sur le logarithme
népérien » en PDF) : « faire une feuille de synthèse à l'aide du pdf, en
couleur et présentée au mieux, pour que les élèves puissent synthétiser les
résultats ; faire un bouton Synthèse qui affichera cette page dans tous les
exercices de la partie logarithme népérien ».

**Le bouton** « 📘 Synthèse » se pose dans l'en-tête de l'écran (`show()`, à
côté du numéro et du nom) pour tout exercice dont l'identifiant est dans le
thème 9 de `THEMES` (`synLnDispo`) : un exercice ajouté demain au thème l'a
sans rien déclarer, et aucun autre thème ne l'a.

**La feuille** (`ouvrirSynLn`, `#synLn`, une surimpression construite au
premier clic ; Échap, ✕ ou un clic hors de la carte la ferment) suit la fiche
en cinq blocs de couleur : 1. les propriétés algébriques (bleu), 2. ln et exp
réciproques et les valeurs à connaître (violet), 3. les dérivées (vert),
4. les deux courbes et les quatre tableaux — variation et signe de eˣ et de
ln x (orange), 5. les limites (rouge), avec un « À retenir ». Tout est écrit
à la main en HTML et en SVG (fractions empilées, parenthèses `.par-case`,
x en italique arrondi), sans MathLive ni réseau. Ajouts à la fiche : la
droite y = x et la symétrie des courbes, les conditions (a, b > 0 ; x > 0),
un exemple de (ln u)′, la règle eᴬ = k ⟺ A = ln k. Dans le tableau de
variation de ln, la flèche s'interrompt autour du « 0 » qu'elle traverse.

**Une erreur de la fiche corrigée** : elle écrivait « ln(1) = ln(e⁰) = 1 » ;
la feuille écrit 0 (et le contrôle l'exige).

**Vu dans Chromium** à 1280 et 390 px : le bouton dans les dix exercices,
absent d'un exercice du thème 2, la feuille sans débordement. Premier jet :
les exposants des pastilles restaient sur la ligne — un `<sup>` dans un
conteneur `inline-flex` est un élément flex, `vertical-align` ne s'y applique
pas ; les pastilles sont passées en `inline-block`.

**Contrôle** : « 11 sexvicies » du banc navigateur.

## Le bouton « 💡 Indice » des feuilles « Sans étape » (9.2.1, 9.3.1, 9.3.2, 9.3.3 — v562)

Demande de Turquet (décembre 2026) : « en terminale, quand c'est sans étape,
mettre un bouton indice qui explique ce qui ne va pas dans ce qui est tapé, ou
qui explique l'étape suivante ; l'élève peut sauter des étapes » — « c'était
pour le 9.2.1, et faire la même chose pour les 9.3.1, 9.3.2 et 9.3.3 ».

**Un juge local, sans IA** (bloc `L'INDICE DES FEUILLES « SANS ÉTAPE »`,
après `lnxConseilCtx`), sur les arbres que lit `lndLire` ; le bouton
(`iseZone(kind)`) est sous la feuille, son texte dans `#<kind>IseTxt`. Il
s'efface à la frappe suivante (`iseBrancher`), disparaît à la vérification
(`iseFermer`), et ne compte pas dans la note.

* **La première ligne fausse** est entourée d'orange (`.ise-vise`), et
  l'indice dit pourquoi : ligne illisible, « = » manquant, solution perdue,
  solution en trop (« x = 6 … n'est pas solution de l'équation de départ »),
  vraie pour tout x. L'erreur est **reconnue** quand elle l'est : la chaîne
  des étapes justes est rejouée depuis la ligne d'avant (`isePas`, `iseApres`)
  — l'élève a pu en sauter — et chaque faute typique de chaque étape
  (`iseFautes` : signe d'un terme qui change de membre, multiplier au lieu de
  diviser, soustraire le facteur, ln A = 0 lu A = 0, ln A = B lu A = e × B ou
  A = B, e^A = B lu A = B ou A = B/e) est comparée à la ligne de l'élève par
  ses solutions, calculées sur toute la droite (`iseRacines(…, true)` : une
  faute peut sortir de l'ensemble de définition). Les fautes qui ont la forme
  de la ligne (avec ou sans ln, avec ou sans e^) passent en premier. Au 9.3.2,
  le trinôme écrit avec + K au lieu de − K est une erreur de signe ; Δ, une
  racine, S et une ligne à « ou » fausses ont leur rappel.
* **Au 9.2.1**, une égalité fausse donne son **écart** à la ligne d'avant,
  écrit avec les ln de la question (`iseEcart` : « 6 ln 2 de trop », « il lui
  manque 2 », « 8 ln a de trop »), et la propriété que l'élève appliquait —
  celle dont la trace a disparu entre les deux lignes (`iseTraits`).
* **Sinon, l'étape suivante**, depuis la dernière ligne juste (ou l'énoncé) :
  le terme sans x à passer de l'autre côté, le facteur à diviser, ln à
  enlever par l'exponentielle, l'exponentielle par ln, et ce que cela donne
  (« Tu obtiens 2 ln(x + 3) = 2 » — `iseOp` calcule 0 + 2 et 2/2) ; au 9.3.2,
  regrouper les ln, ln A = ln B ⟺ A = B, développer, tout passer à gauche,
  réduire, Δ avec les a, b, c du trinôme de l'élève, les racines, garder celles
  de I ; au 9.2.1, le premier ln à transformer (« 40 = 2³ × 5 », ln(1/b) =
  −ln b, ln(e^n) = n, √a = a^½), puis regrouper.

Essayé dans Chromium sur une soixantaine de feuilles (justes, fausses, étapes
sautées) des quatre exercices. Un défaut trouvé ainsi : `iseOp('/', 2, 2)`
rendait 0 (la soustraction était calculée avant la division) — l'indice
annonçait « ln(x + 3) = 0 » au lieu de 1.

## La photo d'une rédaction, dans les quatre feuilles « Sans étape » (v564, décembre 2026)

Demande de Turquet (6 décembre 2026) : « dans les exercices de la partie
logarithme népérien, quand un élève décide de rédiger sa réponse, est-il
possible de lui demander de déposer une photo s'il le souhaite et de lui mettre
en remarque ce qui ne va pas ou ce qu'il manque ; il a toujours le droit de
sauter quelques étapes », puis : « on s'aidera de la partie avec étapes pour
répondre à l'élève ».

**Où.** Sous la feuille « Sans étape » des quatre exercices qui en ont une —
le 9.2.1 {ln-demontrer-egalite}, le 9.3.1 {ln-resoudre-equation}, le 9.3.2
{ln-equation-produit}, le 9.3.3 {ln-resoudre-exp} : un encadré pointillé
« 📷 Tu as rédigé sur ta feuille ? … » et le bouton « 📷 Déposer une photo de
ma rédaction » (`lnPhotoHTML`, un `<input type="file" accept="image/*">`
caché derrière). Sur tablette et téléphone, le système propose l'appareil
photo ou la galerie. Le mode « Avec les étapes » n'en a pas : rien n'y est
rédigé.

**Facultatif, et jamais noté.** La feuille à l'écran reste la réponse jugée ;
la photo ne donne que des remarques, dans l'encadré, rendues par
`conseilHTML` (LaTeX et balises [OK]/[KO] colorées comme partout en
Terminale). L'encadré porte `.dexp-hint` : la photo du circuit papier le
retire avec les autres indications.

**La référence est la chaîne « Avec les étapes »** (`lnPhotoRef`) : l'énoncé,
les propriétés de la question (`lndAstuce`, `lnrAstuce`, `lneAstuce`,
`lnxAstuce`, aplaties en texte), puis chaque ligne de `A.lignes` avec chaque
case remplie de sa bonne valeur (`lnPhotoChaine` — exposants en ^(…),
fractions empilées en (n)/(d)), jusqu'à la conclusion. Le 9.3.2 n'a pas de
`A.lignes` : sa chaîne est écrite depuis `lneAns` — ln(uv) = …, uv = K, le
développé, le trinôme réduit, Δ, les racines, les solutions dans I. Le
modèle juge la photo contre cette chaîne mais accepte un autre chemin juste,
et ne reproche JAMAIS une étape sautée quand la ligne suivante est juste
(consigne `PHOTO_SYS` de la fonction).

**La photo** est réduite dans la page (`lnPhotoReduire` : 1600 px de côté,
fond blanc, JPEG 0,85 — quelques centaines de Ko) puis envoyée à
`corriger-definition`, **action `photo`** (`image` en base64, `media_type`,
`question` = l'énoncé, `attendu` = la chaîne). La fonction refuse avant le
modèle un type qui n'est pas une image, une chaîne qui n'est pas du base64,
plus de `PHOTO_MAX` caractères ; elle envoie un bloc `image` puis le texte,
à l'effort « medium », et ne range JAMAIS l'image : la ligne de
`corrections_ia` dit `ensemble = photo`, « [photo] » et l'énoncé. Rien n'en
va dans le brouillon de pause.

**Essayé dans Chromium** (banc navigateur ouvert à la main, `ouvrir`/
`connecter`) : sur chacun des quatre exercices en « Sans étape », l'encadré se
montre, une image de 3000 × 2000 déposée part réduite (action `photo`,
`image/jpeg`), la chaîne envoyée est juste (par exemple ln(2x + 7) = 0 ⟺
e^(ln(2x + 7)) = e^(0) ⟺ 2x + 7 = 1 ⟺ 2x = −6 ⟺ x = −3), et la réponse
du faux modèle s'affiche, LaTeX rendu, [KO] en rouge. **Le banc de la
fonction** (`tests/fonction-ia.js`) joue l'action : l'image part en bloc
« image » avant le texte, les remarques reviennent intactes, le journal ne
porte jamais l'image, et un PDF, du texte, une image trop lourde ou absente
n'atteignent pas le modèle — éprouvé par sabotage (la garde du type retirée,
l'image écrite au journal : deux contrôles rouges).

**Ce qu'aucun banc ne voit.** La qualité réelle des remarques de Haiku 5.5 sur
une vraie photo d'écriture manuscrite : aucune n'a été relue par le vrai
modèle. Et la fonction DÉPLOYÉE : tant qu'elle n'est pas redéployée
(`supabase/LISEZMOI.md`, 5 bis), le bouton répond « Écris d'abord ta
définition. » — l'ancienne fonction ne connaît pas l'action `photo`.
Une PR qui touche la fonction Edge touche un fichier partagé : elle contrôle
les trois niveaux et passe seule dans la file.

### Puis « Aide synthèse », sous l'énoncé (Terminale v568)

Demande de Turquet : « mettre le bouton synthèse sous l'énoncé, on
l'appellera : aide synthèse ». Le bouton quitte l'en-tête de l'écran : il
devient « 📘 Aide synthèse », dans un `.syn-sous` posé juste après l'élément
`.enonce` de l'écran (`synLnPoser(sec)`, appelée par `show()`). L'énoncé d'un
écran du thème 9 est un élément fixe dont seul le contenu change : le bouton,
posé une fois, ne bouge plus d'une question à l'autre ; il est caché
(`hidden`) si l'exercice ouvert n'est pas du thème 9 — deux exercices
partagent parfois un écran (le 9.1.5 celui du 9.1.1, le 9.1.6 celui du
9.1.4). Vu dans Chromium à 1280 et 390 px : sous l'énoncé dans les dix
exercices, absent d'un exercice du thème 2. Le contrôle « 11 sexvicies »
exige désormais le bouton visible, nommé « Aide synthèse », juste sous
l'énoncé.

### Puis la photo en vignette, et l'appareil photo au doigt (v569)

Demande de Turquet (6 décembre 2026) : « je souhaite voir la photo en petit à
l'écran ; si on est sur tablette ou téléphone, l'appareil photo doit s'ouvrir
quand on clique sur déposer photo ».

**La vignette** (`lnPhotoVignette`) : la photo RÉDUITE, celle qui part à l'IA,
s'affiche sous le bouton (150 px au plus de côté, `.lnph-img`) dès qu'elle est
prête, avant la réponse ; un toucher l'agrandit à la largeur de l'encadré, un
autre la rapetisse. Elle ne vit que dans l'écran : ni brouillon, ni base — un
redessin de la question l'efface, comme la réponse.

**L'appareil photo** : sur un pointeur tactile (`(pointer:coarse)`, la règle
de la page pour la tablette), `lnPhotoChoisir` pose `capture="environment"`
sur la case de fichier avant de l'ouvrir — le système ouvre directement
l'appareil photo arrière, sans proposer la galerie ; sur ordinateur,
l'attribut est retiré et le choix d'un fichier reste.

**Essayé dans Chromium** : sur ordinateur, la case s'ouvre sans `capture` ;
sur une tablette simulée (820 × 1180, toucher), `(pointer:coarse)` est vrai et
la case s'ouvre avec `capture="environment"` ; la vignette fait 150 × 101 pour
une photo 3000 × 2000, 744 px de large une fois agrandie. **Ce qu'aucun banc ne
voit** : l'ouverture réelle de l'appareil photo d'une tablette — Chromium ne
fait que recevoir l'attribut.

## Le bouton « 💡 Indice » aussi dans le mode « Avec les étapes » (9.2.1, 9.3.1, 9.3.2 — v570)

Demande de Turquet (6 décembre 2026) : « dans les exercices 9.2.1, 9.3.1 et
9.3.2, mettre un bouton indice aussi dans le mode avec étape, qui fonctionne
comme le bouton indice du mode sans étape ».

**Le même juge, pas un second.** `iseEtapesLignes` écrit chaque étape comme
une ligne de feuille : son texte (le HTML de `A.lignes` mis en LaTeX par
`iseHtmlTex` — `<sup>` en `^{…}`, × en `\times`), ses cases remplies de ce que
l'élève y a écrit (`lndNombre` au 9.2.1, `lnrValeur` au 9.3.1 — la fraction
n/d en `\frac`, l'exposant 1 vide lu e¹ = e —, au 9.3.2 les champs MathLive
tels quels, une case de nombre réduite à son résultat), la case finale du
9.2.1 en dernière ligne, les deux racines du 9.3.2 en deux lignes de la même
étape. Puis `iseIndiceLND` / `iseIndiceEq` rendent l'indice, sur les étapes
complètes jusqu'à la première qui ne l'est pas : la première étape fausse et
pourquoi (écart « 2 ln 3 de trop », solution perdue ou en trop, faute
reconnue), ou l'étape suivante et ce qu'elle donne. « La ligne 2 » s'y dit
« l'étape 2 », et la ligne d'avant de l'étape 1 est l'énoncé.

**Ce que le mode à cases sait de plus.** Les **cases** fausses de l'étape sont
entourées d'orange, pas toute la rangée (`r.L.vise`) ; une étape qui reste
vraie sans être celle qu'on attend (ln(10 × 1) pour ln(2 × 5)) est dite par le
juge des étapes (`…VerdictsEtapes`) ; une case illisible ou un calcul faux
dans une case (« 4 + 21 = 26 ») est nommé ; dans l'étape en cours, encore
incomplète, une case déjà écrite et fausse s'entoure avant l'étape suivante.
Le bouton est sous la dernière étape (`iseZone`), l'indice s'efface à la
frappe (`iseBrancher` écoute le formulaire), disparaît à la vérification
(`iseFermer`), et ne compte pas dans la note.

**Un défaut du juge commun, trouvé en l'essayant** : après
« e^(ln(4x − 7)) = e⁰ » (l'étape 1 du 9.3.1), l'étape suivante proposait de
reprendre le ln des deux membres. `isePas` connaît désormais e^(ln X) = X
(opération `eln`, e⁰ écrit 1) — la feuille « Sans étape » en profite.

Essayé dans Chromium sur trois questions de chacun des trois exercices :
étapes vides, début juste, tout juste, une case fausse, une case illisible,
l'exposant 1 laissé vide, l'effacement à la frappe, la zone cachée après
« Vérifier ».
**Puis « S = {…} » a cessé d'être réclamé, et la photo s'est RECOPIÉE dans la
feuille (v571, décembre 2026).** Deux demandes de Turquet sur le 9.3.1 :
« il n'est pas obligatoire d'écrire S = {…} dans la résolution, surtout quand
c'est une photo, car il dit que c'est obligatoire » ; puis « dans les exercices
où il y a une photo, il faudrait compléter les champs de saisie avec ce que l'on
voit sur la photo, en passant à la ligne si ce sont des calculs équivalents ».
La feuille à l'écran n'exigeait déjà rien (`lnrJugerLigne` : « x = nombre »
finit) ; c'était le modèle de la photo, à qui la consigne parlait de
« conclusion manquante » et dont la référence finissait sur « S = {…} ». Deux
remèdes, aux deux bouts : `PHOTO_SYS` (fonction Edge) dit la notation
ensembliste FACULTATIVE — un contrôle de `tests/fonction-ia.js` le tient — et,
parce que la fonction ne se met jamais à jour toute seule, la référence
envoyée par la page le redit (`LN_PHOTO_SANS_S`, 9.3.1 et 9.3.2) et ne cite
plus « S = {…} » : la règle vaut dès la publication.
La transcription suit le même chemin : la consigne part avec la référence
(`lnPhotoConsigneLignes`) — le modèle écrit, après ses remarques, la balise
`@@LIGNES@@` puis les lignes de l'élève en LaTeX, une par étape, FIDÈLES,
erreurs comprises ; `lnPhotoSeparer` les coupe du texte affiché (balises
[OK]/[KO], `\( \)`, puces et ⟺ de tête retirés ; pour le 9.2.1, le « = » de
tête), `lnPhotoPoser` les pose dans la feuille « Sans étape » de l'exercice
ouvert (9.2.1, 9.3.1, 9.3.2, 9.3.3), une ligne de saisie chacune, et le
brouillon de pause les garde (l'événement `input` de chaque ligne). Une
feuille déjà écrite n'est jamais écrasée : un bouton « Les remplacer par ce
qui est écrit sur la photo » le propose. Rien n'est jugé : « Vérifier » reste
le geste de l'élève. Exécuté dans Chromium sur le 9.3.1 : quatre lignes
recopiées, le brouillon les tient, le bouton remplace. **Ce qu'aucun banc ne
voit** : la qualité réelle de la lecture d'une photo manuscrite par le modèle,
et qu'il écrive bien la balise — sans elle, rien n'est recopié et la réponse
reste celle d'avant.

## {ln-etude-fonction-carre-redigee} (9.1.7, v584) : l'étude de ln(ax + b) + cx², rédigée

Demande de Turquet (décembre 2026) : « créer un exercice comme le 9.1.5 mais en
mode rédigé, avec des cases de champs de saisie qui acceptent la rédaction
d'une dérivée avec ln ou le calcul exact de l'extremum ; pour le tableau de
variation et de signe de f′(x), faire en sorte que l'élève puisse créer son
propre tableau en fixant le nombre de lignes et de colonnes, et en le
complétant ensuite, en plaçant les facteurs de f′(x) aussi dans le tableau ;
il ne sera pas demandé de justifier les racines du second degré ; pour chaque
question l'élève pourra déposer une photo, traduite dans le champ de saisie ou
dans le tableau ».

**La fonction est celle du 9.1.5** (`lncGen`, `lncAns`, `lncGraphSVG`) : un
visage à une racine dans I, un visage à deux, en ordre mélangé. Écran propre
(`scr-lnw`, kind `lnw`), trois parties :

* **1 — la dérivée**, dans une feuille (`mlFeuille`, mode calcul, sans
  préfixe) : une égalité ou une chaîne d'égalités par ligne. Une ligne
  commence par ce qu'elle calcule — f′(x) =, u(x) =, u′(x) =, v(x) =,
  v′(x) =, (ln(…))′ =, (x²/4)′ =, f(x) = — ou par « = » (elle continue la
  précédente). `lnwJugerLigne` calcule chaque membre en cinq points de I et
  le compare à ce que la tête annonce (une dérivée (E)′ par différence
  centrée, ce qui accepte n'importe quelle expression E) ; une ligne sans tête
  est une égalité, juste si ses membres sont égaux. Une formule à lettres
  ((ln u)′ = u′/u) n'est pas jugée : ni bleue ni rouge. Finie quand une ligne
  juste de f′(x) s'arrête sur UNE fraction au numérateur développé et réduit
  (`lnwFracFinale`, `lnwPolyDev` : une somme de monômes, au plus un par degré).
* **2 — le tableau construit** (`lnwTab*`) : l'élève choisit le nombre de
  valeurs de x (bornes comprises, 2 à 6) et le nombre de facteurs (1 à 5),
  clique « Construire le tableau », écrit les valeurs de x et chaque facteur
  (champs MathLive), et touche les cases : + / − / rien, 0 / || / rien,
  ↗ / ↘ / rien. Refaire le tableau à d'autres dimensions garde ce qui tient.
  Le juge (`lnwJugerTab`) : la ligne de x contre [borne, racines dans I,
  borne] ; le PRODUIT des facteurs doit valoir N × D (f′ = N/D a le signe de
  N × D) — ou N/D — à une constante positive près, si bien que le découpage
  est libre (le trinôme entier, ou σa(x − r1)(x − r2) ; 6(x + 2) ou x + 2) ;
  chaque signe et chaque 0 se lit sur le facteur de SA ligne, aux valeurs que
  l'élève a écrites ; f′ et les flèches sur f′. Aucun Δ n'est demandé.
  Le tableau compte pour UNE case de la note (`.pts-case` autour, cellules dans
  un `.hors-note`) : trois parties, un tiers de point chacune.
* **3 — la valeur exacte de chaque extremum**, dans une feuille :
  f(r) = ln(…) + … = …, chaque membre égal à f(r) ; une valeur finale exacte
  (`lnwExacte` : pas de x, chaque ln porte un nombre différent de 1). Une
  valeur approchée est nommée comme telle.

**La photo, par question** (`lnPhotoHTML('p1'|'p2'|'p3')`, le circuit du
v564) : `lnwPhotoRef` donne la référence de la question, `lnwConsigne` la
transcription — des lignes LaTeX avec leur tête pour p1 et p3, recopiées dans
la feuille par `lnPhotoPoser` ; pour p2, UNE ligne JSON (valeurs de x,
facteurs avec leurs signes et leurs 0, ligne de f′, flèches) que
`lnwPhotoTableau` pose dans le tableau. Un tableau ou une feuille déjà
commencés ne sont remplacés que sur un clic. La fonction Edge n'a pas changé.

**Essayé dans Chromium** (banc ouvert à la main) : une copie juste — u(x),
u′(x), la formule à lettres, f′(x) en trois égalités, le tableau à trois
facteurs σa(x − r1), x − r2 et Q(ax + b), les valeurs exactes — est parfaite
(3 cases sur 3) ; une copie au numérateur faux et à une flèche inversée a sa
ligne et sa flèche en rouge, ses corrections en vert (feuille et tableau),
0,3 / 1. La photo, réponse du modèle simulée : deux lignes recopiées dans la
feuille de la question 1, un tableau 4 × 1 posé à l'écran.
**Ce qu'aucun banc ne voit** : la lecture réelle d'un tableau dessiné à la
main par le modèle — qu'il écrive bien la ligne JSON.

### Toute dérivée juste et simplifiée finit la question 1 (v587)

Demande de Turquet (décembre 2026) : « dans le 9.1.7, accepter toutes les
dérivées correctes qui ont un résultat simplifié, même si ce n'est pas la forme
demandée par l'exercice ». La question 1 n'exigeait plus seulement UNE fraction
au numérateur développé (`lnwFracFinale`) : `lnwFormeSimple` accepte aussi
* un quotient ou un produit de facteurs simples — nombres, polynômes développés
  et réduits, leurs puissances : −(x − 2)(x + 1)/(2(x − 1)), ½ × (2 − x)(x + 1)/(x − 1) ;
* une somme réduite : au plus un monôme par degré, au plus UN terme à x au
  dénominateur : 1/(x − 1) − x/2.
Restent non finies : un numérateur encore à développer (2 − x(x − 1)), deux
fractions à x au dénominateur, deux termes de même degré, 2 × 2 non calculé.
La justesse, elle, ne change pas : chaque ligne est toujours calculée en cinq
points de I. La remarque « termine par… » et la consigne du modèle (photo)
disent « une écriture simplifiée ».

**Essayé dans Chromium** : dix écritures jugées par `lnwFormeSimple` (six
simplifiées acceptées, quatre refusées), puis l'exercice ouvert, une ligne
f′(x) = (x + 3)(x + 1)/(3(x + 4)) écrite dans la feuille : la question 1 est
juste, la feuille bleue ; un numérateur au signe faux reste rouge.

### Puis « 💡 Indice » et « 📘 Aide synthèse » au-dessus de chaque question, et une remarque à la sortie du champ (9.1.7, v588)

Demande de Turquet (8 décembre 2026) : « dans le 9.1.7, mettre un bouton
indice pour chaque question au-dessus du champ de saisie, plus le bouton aide
synthèse ; l'indice aidera l'élève pour la prochaine étape qu'il doit faire
dans le champ de saisie ; quand le champ de saisie est quitté, donner une
information sur ce qu'il manque ou ce qui ne va pas, en dessous du champ ».

**Au-dessus de chaque champ** (la feuille de la dérivée, le tableau, la feuille
des extremums) : `lnwAideHTML(cle)` pose « 💡 Indice » et le bouton
« 📘 Aide synthèse » (`synLnBoutonHTML`, le même que sous l'énoncé, qui reste).
Le texte de l'indice s'écrit sous les deux boutons, au-dessus du champ.

**Un seul juge, local, sans IA** : `lnwAnalyse(cle)` lit les juges de la note
(`lnwJugerP1`, `lnwJugerTab`, `lnwJugerP3`) et rend la première chose fausse
(ligne ou case entourée d'orange, `.ise-vise`), ou ce qui manque, avec l'étape
suivante et ce qu'elle donne. Fautes RECONNUES, comparées par leurs valeurs en
cinq points de I : à la dérivée, la partie ln (u′ oublié, 1/x, le signe,
absente) croisée avec la partie x² (le 2 de 2x oublié, le signe, x² au lieu de
2x, absente) — restreintes à la partie qu'annonce la tête de la ligne
((ln(…))′ = … ne se voit pas reprocher le terme en x²) —, le même dénominateur
à moitié fait (le numérateur non multiplié par Q ou par (ax + b), un
dénominateur Q ou ax + b seul, les numérateurs et dénominateurs additionnés),
un bon dénominateur au numérateur mal développé ; à la valeur d'un extremum,
une abscisse qui n'en est pas une, le signe du terme en x², r² non divisé par
2Q, le carré oublié, le signe de b dans le ln. Le tableau se lit dans l'ordre :
dimensions, ligne de x (les racines de N données sous la forme factorisée,
celles de I à garder), facteurs, signes, 0 et ||, flèches.

**À la sortie d'un champ** (`lnwRemarquer`, sur le `focusout` qui quitte la
feuille ou la zone du tableau) : la même analyse s'écrit SOUS le champ, dans
l'encadré de remarque déjà là (`lnwRem-p1`, `lnwTabRem`, `lnwRem-p3`) — rouge
pour ce qui ne va pas, ambre pour ce qui manque (`.lnw-rem-info`), bleu quand
c'est complet (`.lnw-rem-ok`) — sans le résultat de l'étape suivante, que seul
l'indice donne. Ni l'indice ni la remarque ne colorent une case ni ne comptent
dans la note ; tous deux s'effacent à la frappe, les indices se cachent à la
vérification, rien en évaluation.

**Essayé dans Chromium** (banc ouvert à la main) sur les deux visages
(une racine dans I, deux) et a = ±1 : feuille vide, u(x) seul, u′ oublié, le 2
de x² oublié, le même dénominateur raté, la fraction non développée, la
dérivée finie ; le tableau non construit, trop court, sans facteurs, un signe
faux ou vide ; l'extremum non commencé, au signe faux, non simplifié. La
remarque apparaît après un vrai clic hors de la feuille, l'indice et la
remarque s'effacent à la frappe, les trois zones se cachent après « Vérifier ».

## {ln-etude-quotient-redigee} (9.1.8, v601) : l'étude de (a ln x + b)/x, rédigée

Demande de Turquet (9 décembre 2026) : « en terminale, créer un exercice comme
le 9.1.6 mais présenté comme le 9.1.7 ».

**La fonction est celle du 9.1.6** (`lnkGen`, `lnpAnsK`) : f(x) = (a ln x + b)/x
sur ]0 ; +∞[, b = a(1 − t), l'extremum en e^t (1/e, 1, e, e²), un maximum et
un minimum, t différents. **La présentation est celle du 9.1.7** : le même
écran (`scr-lnw`), le même moteur (`lnw*`), sous un kind à lui, `lnv` — comme
le 9.1.6 roule sur l'écran du 9.1.4 —, avec son rappel (`RAP_LNV`) et ses
questions d'aide. La question porte `fam:'k'` ; `lnwA(q)` aiguille vers
`lnvAns(q)`, qui donne au moteur ce qui change, et le moteur ne lit plus ces
choses en dur quand elles sont données (le 9.1.7 n'a pas bougé) :

* `pts` — les cinq points de I où chaque ligne se calcule ;
* `aux` — u(x) = a ln x + b, u′(x) = a/x, v(x) = x, v′(x) = 1 ;
* `xAtt`, `xsTxt` — la ligne de x attendue, 0 | e^t | +∞, et son écriture ;
* `prods` — les produits de facteurs admis : N × x², f′, ou N seul (x² > 0
  sur I, une ligne de x² omise ne change aucun signe) ;
* `formeSimple` — `lnvFormeSimple` : la question 1 est finie sur UNE fraction
  sur x² (ou k x²) au numérateur réduit — au plus un nombre et UN terme en
  ln x —, ou un nombre fois cela : (2 − 2 ln x)/x², −2 ln x/x²,
  2(1 − ln x)/x² ; pas (2 − ln x − ln x)/x², ni deux fractions, ni
  (2/x × x − 2 ln x)/x².

**L'indice et la remarque** (`lnvAnalyse`, p1 et p3 ; p2 reste celui du 9.1.7,
ses textes pris à la famille — x² > 0, N = 0 ⟺ ln x = t ⟺ x = e^t, les
valeurs d'essai arrondies au dixième). Fautes reconnues à la dérivée, sur une
ligne de f′(x) : uv′ − u′v (le signe contraire), v au lieu de v², u′ = a au
lieu de a/x, un « + » au lieu du « − », u′/v′, et le « − » qui ne porte que
sur a ln x ; un bon dénominateur au numérateur mal développé. À la valeur :
une abscisse qui n'est pas e^t, multiplier par e^t au lieu de diviser,
ln(e^t) pris pour e^t, la division oubliée. Les corrections vertes :
`lnvCorrP1` (u, v, u′, v′, puis la formule), `lnvCorrTab` (N, x², f′, f),
`lnvCorrP3` (f(e^t) = (a × t + b)/e^t = la valeur).

**Essayé dans Chromium** (banc ouvert à la main) : six questions sur trois
séances, la copie juste — u, v, u′, v′, f′(x) en deux égalités, le tableau à
deux facteurs, f(e^t) en une ligne — est parfaite ; une copie au numérateur
retourné et au signe de f′ faux a sa ligne rouge (« ton numérateur a le
signe contraire »), son tableau à revoir, ses corrections en vert, la séance
finit à 6,7 / 10. Sept écritures jugées par `lnvFormeSimple` (trois acceptées,
quatre refusées). Une pause avec une ligne et un tableau à un facteur
(1 − ln x seul), puis « Continuer » : le kind, la question, la ligne et le
tableau reviennent. Le 9.1.7 ouvert à côté : ses points, sa ligne de x et ses
indices inchangés. **Ce qu'aucun banc ne voit** : la lecture d'une photo
manuscrite par le modèle, comme au 9.1.7.

### Puis ses indices ont suivi la règle du 9.1.7 : la méthode, jamais le résultat (v601)

Fusionné après « les indices disent la MÉTHODE » du 9.1.7 (même jour), le
9.1.8 a repris la même règle pour ses textes propres : plus de « u′(x) = a/x »,
de « tu obtiens f′(x) = … », de « x = eᵏ » ni de « f(eᵏ) = … » dans un indice
ou une remarque. Ils disent « écris u′(x) = …, la dérivée de a ln x + b »,
« résous a ln x + b − a = 0 en isolant ln x, puis passe à l'exponentielle »,
« lis cette valeur de x dans ton tableau », « calcule d'abord le ln avec
ln(eᵏ) = k ». Les fautes reconnues restent nommées (« u′(x) n'est pas a »,
« on divise par x, on ne multiplie pas »). La correction après « Vérifier »
ne change pas.

## {ln-etude-carre-redigee} (9.1.9, v614) : l'étude de ax(ln x)², rédigée

Demande de Turquet (11 décembre 2026) : « en terminale, faire un exercice comme
le 9.1.2 mais en mode rédigé comme le 9.1.7 ».

**La fonction est celle du 9.1.2** (`lnqGen`, `lnqAns`, `lnqTab`,
`lnqGraphSVG`) : f(x) = ax(ln x)² sur ]0 ; +∞[, |a| de 2 à 4, a > 0 puis
a < 0 en ordre mélangé ; f′(x) = a ln(x)(ln(x) + 2), extremums en e⁻² (valeur
4a e⁻²) et en 1 (valeur 0). **La présentation est celle du 9.1.7**, par le
chemin du 9.1.8 : le même écran (`scr-lnw`), le même moteur (`lnw*`), sous un
kind à lui, `lnz`, avec son rappel (`RAP_LNZ`) et ses questions d'aide. La
question porte `fam:'q'` ; `lnwA(q)` aiguille vers `lnzAns(q)`, qui donne au
moteur ce qui change :

* `pts`, `aux` — u(x) = ax, u′(x) = a, v(x) = (ln x)², v′(x) = 2 ln x/x ;
* `xAtt`, `xsTxt` — 0 | e⁻² | 1 | +∞ (e^{−2} ou 1/e² écrits, lus comme des
  nombres) ;
* `prods` — f′ seul, à une constante positive près : a, ln x, ln x + 2 en
  trois lignes, ou a omis s'il est positif, ou −ln x et −(ln x + 2)… ;
* `formeSimple` — `lnzFormeSimple` : ln x tient lieu de variable ; un
  polynôme réduit en ln x (au plus un terme par degré, un seul nombre par
  terme) — 3(ln x)² + 6 ln x —, ou un produit de tels facteurs —
  3 ln(x)(ln(x) + 2), ln x(3 ln x + 6). Pas 3(ln x)² + 3x × 2 ln x/x, ni
  3(ln x)² + 2 × 3 ln x ;
* les textes du tableau, que le moteur prend quand ils sont là (le 9.1.7 et
  le 9.1.8 n'ont pas bougé) : `racinesTxt` (f′ est un PRODUIT, ln x = 0 et
  ln x + 2 = 0), `facsTxt`, `facteursTxt`, `xSuiteTxt`, `domH`.

**L'indice et la remarque** (`lnzAnalyse`, p1 et p3 ; p2 reste celui du
moteur) disent la méthode, jamais le résultat d'une étape, comme au 9.1.7
(v600). Fautes reconnues à la dérivée : (w²)′ sans w′ (le 1/x oublié), sans
w (le ln x oublié), (w′)², un terme du produit oublié (u′v ou uv′), u′v′, le
« − » au lieu du « + », u′ faux, le signe contraire. À la valeur : une
abscisse qui n'est pas celle d'un extremum, ln(e⁻²) non calculé, le carré
oublié, (−2)² pris négatif, le facteur x oublié, ln 1 pris pour 1. Les
corrections vertes : `lnzCorrP1` (u, v, u′, v′, la formule, la forme
factorisée), `lnzCorrTab` (les lignes de `lnqTab`), `lnzCorrP3`.

**Essayé dans Chromium** (le banc ouvert à la main, `ouvrir`/`connecter` du
banc navigateur) : une séance de deux questions — la copie juste de la
première (u, v, u′, v′, f′ en deux lignes, le tableau à trois facteurs, f(e⁻²)
et f(1) chacun en une ligne) est parfaite, 3 cases sur 3 ; la seconde, v′ sans
le 1/x et le carré de ln(e⁻²) oublié, a sa faute en rouge dans la case et la
ligne suivante en orange, les trois corrections en vert, et la séance finit sur
l'écran des résultats. Huit écritures de f′ jugées par `lnzFormeSimple` (six
acceptées, deux refusées) ; un tableau à deux facteurs, a omis, 1/e² écrit :
juste ; −ln x à la place de ln x : refusé. Les indices relus à chaque étape
(feuille vide, u et v seuls, v′ faux, f′ non simplifiée, « − » au lieu du
« + », u′v′, la valeur d'un seul extremum, ln 1, x oublié, f(2)).
**Ce qu'aucun banc ne voit** : la lecture d'une photo manuscrite par le
modèle, comme au 9.1.7.

### Puis l'indice de la dérivée donne la formule de ((ln x)²)′ (9.1.9, v616)

Demande de Turquet (12 décembre 2026) : « dans le bouton indice de la dérivée,
donner la formule de la dérivée de (ln x)² ». L'indice de la question 1
(`lnzAnalyse`, champ `formule`) finit toujours, tant que la dérivée n'est pas
démontrée, par « 📐 Formule : ((ln x)²)′ = 2 × (ln x)′ × ln x = 2 × 1/x × ln x
= 2 ln x/x ». `lnwIndice` l'ajoute sous le texte de l'indice ; la remarque
écrite à la sortie du champ ne la porte pas — c'est une aide qu'on demande.
C'est une exception nommée à la règle « la méthode, jamais le résultat »
(v600) : la formule est un résultat de cours, pas une étape du calcul de
l'élève.

Exécuté dans Chromium : le bouton cliqué sur une feuille vide, après u et v,
sur une ligne fausse (v′ sans le 1/x) — la formule est sous l'indice à chaque
fois ; sur une dérivée juste, l'indice dit seulement « ✓ » ; la remarque de la
ligne fausse et l'indice de la question 3 ne la portent pas.

### Puis deux déclarations sur une même ligne se jugent chacune (9.1.7, 9.1.8, 9.1.9, v621)

Signalé par Turquet (12 décembre 2026), copie d'écran du 9.1.9 : une rédaction
recopiée depuis une photo portait « u′ = 3   v′(x) = ln x/x » sur UNE ligne —
v′ faux (le 2 oublié), et rien en rouge. Le juge (`lnwJugerLigne`) coupait la
ligne aux « = » : le membre du milieu, « 3   v′(x) », ne se lisait pas, et un
membre illisible qui contient u ou v rend la ligne NEUTRE (ni bleue ni rouge)
— la règle qui laisse passer « f′(x) = u′v + uv′ ». La faute disparaissait.
Même défaut sur « u(x) = 3x  v(x) = (ln x)² », et sur « f(1) = 0  f(e⁻²) = … »
à la question 3. Et « u′ = 3 » seul, sans (x), restait neutre lui aussi.

* `lnwTete` lit u, u′, v, v′ sans « (x) » comme avec ;
* `lnwSepTete(m, A)` trouve, dans un membre illisible, une tête reconnue par
  `lnwCible` (u, v, u′, v′, f′(x), f(x), f(c)) précédée de ce qui se lit seul
  et ne finit pas par un opérateur ; `lnwAvantTete` retire ce qui sépare
  (blancs, `\quad`, « et », « ; », « , »). « u′v + uv′ » ne se coupe jamais :
  le membre entier ne se lit pas, mais « u′v + u » non plus ;
* `lnwJugerLigne` coupe la ligne là et juge chaque morceau (`lnwJugerLigne1`,
  l'ancien juge) ; la ligne est rouge si un morceau l'est, la faute marquée
  dans SON morceau (un membre coupé, `coupe`, ne colore que ce qui précède la
  tête suivante) ; `r.lx` devient le morceau fautif, si bien que le pourquoi
  (`lnzPourquoiP1`…) parle de v′ ; la ligne suivante enchaîne sur le dernier
  morceau ; la dérivée finale et les valeurs des extremums se cherchent dans
  chaque morceau (`segs`).

Le moteur est commun aux trois exercices rédigés (9.1.7, 9.1.8, 9.1.9) : les
trois sont corrigés. Les autres feuilles rédigées de la Terminale (9.2.x,
9.3.x, 6.4.2) enchaînent des lignes « = … » ou « ⟺ … » sans têtes nommées ;
aucun autre juge ne lit u(x), v(x) (grep sur les trois pages).

Exécuté dans Chromium, 9.1.9 en entraînement, « Vérifier » : « u(x) = ax
v(x) = (ln x)² » bleue ; « u′ = a   v′(x) = ln x/x » avec ln x/x en rouge ;
« u′ = a + 1   v′(x) = 2 ln x/x » avec a + 1 en rouge. Le juge seul : les deux
déclarations justes, « … et … », « f(1) = 0   f(e⁻²) = … » justes ;
« f′(x) = u′v + uv′ » toujours neutre.

## La photo d'une rédaction vient du téléphone, au-dessus du champ (v591, décembre 2026)

Demande de Turquet : « quand on peut déposer une photo pour une rédaction,
mettre le bouton prendre une photo avec le téléphone au-dessus du champ de
saisie, à côté de synthèse et indice s'ils y sont déjà ; on supprimera le cadre
avec déposer une photo en dessous du champ de saisie. On ne déposera plus de
photo depuis un fichier de l'ordinateur. »

Le cadre pointillé (`.lnph`, sa phrase « 📷 Tu as rédigé sur ta feuille ? » et
le bouton « Déposer une photo de ma rédaction ») a disparu des sept écrans qui
l'avaient : 9.2.1, 9.3.1, 9.3.2, 9.3.3 en « Sans étape », les trois parties du
9.1.7 rédigé, les questions du 6.4.2 (loi binomiale rédigée). Le bloc
`lnPhotoHTML` ne garde que la case cachée, la vignette et la relecture ; il est
en `display:contents`, ses boutons rejoignent la rangée qui l'accueille, la
vignette et la relecture passent dessous, sur toute la largeur (`order:9`).

* **Sur ordinateur**, le seul bouton est « 📱 Prendre la photo avec mon
  téléphone », que `#photo-telephone` pose après la case cachée (le QR code) —
  le contrôle universel « chaque case de dépôt d'image a son bouton » le tient
  sans rien déclarer. Aucun bouton n'ouvre plus le choix d'un fichier
  (`lnPhotoChoisir` ne fait rien hors d'un pointeur tactile).
* **Au doigt**, « 📷 Prendre la photo de ma rédaction » (`.lnph-tact`, montré
  par `pointer:coarse`) ouvre l'appareil photo arrière, comme avant ; le
  bouton du téléphone y est caché par `#photo-telephone`.
* **Où il se pose** : 9.2.1 et 9.3.x, dans `.syn-sous`, à côté de « 📘 Aide
  synthèse » sous l'énoncé — `lnPhotoHisser(formId)`, après chaque rendu du
  formulaire, retire l'ancien bloc et y monte le nouveau (le mode « Avec les
  étapes » n'en a pas) ; sans `.syn-sous`, il reste dans sa rangée
  `.lnph-haut`, au-dessus de la feuille. 9.1.7 : dans la rangée « 💡 Indice ·
  📘 Aide synthèse » de chaque partie ; cette rangée ne se cache plus d'un
  bloc (évaluation, après « Vérifier ») : seuls Indice et Synthèse
  (`.lnw-ise-b`) se cachent, la photo reste. 6.4.2 : dans la rangée des
  symboles ≤ ≥ ≈ (`.lbr-outils`, les symboles dans `.lbr-syms`), au-dessus de
  chaque feuille ; l'Indice y reste dessous.

### Puis une ligne « = … » juste ne rougit plus derrière une ligne fausse (9.1.7, v595)

Question de Turquet (9 décembre 2026), sur une copie de f(x) = ln(−x + 6) +
x²/10 : « la deuxième ligne de la dérivée est correcte non ? pourquoi la
mettre en rouge ? ». La ligne 1, f′(x) = −1/(−x + 6) + 2x/20, est fausse
(2x/20 = x/10, il fallait x/5) ; la ligne 2, « = (−1)×5/((−x+6)×5) +
x(−x+6)/(5(−x+6)) », vaut f′(x). Elle rougissait quand même : une ligne qui
commence par « = » se jugeait contre le DERNIER membre de la ligne d'avant,
donc contre la valeur fausse. Le message ne nommait que la ligne 1, et la page
peignait deux lignes.

Désormais (`lnwJugerLigne`) : derrière une ligne fausse qui annonçait une
cible (f′(x), u(x), f(2)…), une ligne « = … » est juste si elle vaut la ligne
d'avant OU la cible annoncée ; la chaîne repart alors de la cible. Seule
l'erreur rougit, et la question reste fausse (`faux` compte la ligne 1).
Exécuté dans Chromium sur la copie de la capture : bad, ok, ok (avant : bad,
bad, ok) ; « = −1/(−x+6) + x/10 » derrière la même ligne 1 reste juste,
comme la suite logique de la ligne écrite.

### Puis l'erreur rougit une seule fois : les lignes qui en découlent sont ORANGE (9.1.7, v597)

Demande de Turquet (9 décembre 2026) : « quand un élève fait une faute à une
ligne, il faudrait juste rougir la faute et mettre en orange les écritures des
lignes suivantes qui dépendent de cette erreur, pour faire comprendre que ce
n'est qu'une seule erreur dans le calcul de la dérivée ».

`lnwJugerLigne` : derrière une ligne fausse (ou orange), une ligne qui vaut la
valeur FAUSSE de la ligne d'avant — « = … », ou une tête réécrite (f′(x) = …)
— prend l'état `suite` : classe `lnw-suite` (bord, fond et texte orange),
jamais comptée comme une faute (`faux` ne compte que `bad`), et la question
reste fausse. Une ligne « = … » qui revient à ce que la chaîne annonçait reste
juste, bleue (v595) ; une ligne qui ne vaut ni l'un ni l'autre est une
seconde faute, rouge. Le message ajoute « Les lignes en orange en découlent :
elles continuent correctement ton calcul, mais à partir de cette erreur —
corrige la ligne rouge, c'est la seule faute. » (`lnwSuiteMot`, sous la
feuille et dans la remarque à la sortie du champ). L'orange s'efface à la
première frappe dans la feuille. Vaut aussi pour la question 3 (même juge).

Exécuté dans Chromium : f′(x) = −1/(−x+6) + 2x/20, puis trois lignes qui
continuent x/10 → rouge, orange, orange, orange (capture de l'écran après
« Vérifier ») ; la copie de la v595 → rouge, bleu, bleu ; une ligne à x/7
derrière la faute → rouge, rouge ; une copie juste → bleu, bleu.
Piège rencontré : une ligne « = … » derrière une faute se comparait déjà à la
valeur fausse et sortait BLEUE ; le premier essai, branché seulement sur
« pas ok », ne la voyait pas — l'état `suite` se décide avant.

### Puis la FAUTE se colore dans le calcul, pas la ligne (9.1.7, v598)

Demande de Turquet (9 décembre 2026) : « est-il possible de ne mettre en rouge
que l'erreur dans le calcul et pas la ligne ? ainsi que pour le orange ? ».

Le juge (`lnwJugerLigne`) dit désormais OÙ est la faute : `marque`, le premier
membre qui ne vaut pas la cible (pour une ligne orange, chacun de ses
membres), et les termes auxquels le comparer — f′(x) annonce les siens,
a/(ax + b) et ±x/Q ; sinon ceux du membre d'avant (`termesDernier`).
`lnwMarquer` coupe ce membre en termes (+ et − hors de toute parenthèse,
accolade ou crochet, `lnwCoupe`) ; un terme qui vaut un terme de la cible est
juste, les autres se colorent DANS la case MathLive (`applyStyle`, rouge
#dc2626 pour la faute, orange #ea580c pour la suite) ; si aucun terme ne
s'apparie, ou s'il n'y en a qu'un, tout le membre se colore. La ligne prend
`lnw-marque`, sans fond ni bord ; la plage introuvable dans la case rend la
couleur à la ligne entière (`bad`, `lnw-suite`), comme en v597.

La couleur ne touche jamais ce qui est jugé ou rangé : tout se lit en
`getValue('latex-unstyled')` (`lnwValSans` : le juge, le brouillon `noter`),
`F.lire` (le texte envoyé au modèle) retire `\textcolor`, et la première
frappe dans la feuille efface les couleurs, le curseur gardé (`lnwDecolorer`).
Piège rencontré : `mlDexp.toPlain` lit `\textcolor{#ea580c}{…}` en
« \textcolor#ea580c(…) » — la couleur partait à l'aide par l'IA.

Exécuté dans Chromium, écran après « Vérifier » : f′(x) = −1/(−x+6) + 2x/20
→ seul 2x/20 en rouge ; puis « = −1/(−x+6) + x/10 » → x/10 en orange ;
« = −10/(10(−x+6)) + x(−x+6)/(10(−x+6)) » → le second terme seul en orange ;
la fraction réduite → toute en orange ; 1/(−x+6) au lieu de −1/(−x+6) → ce
terme seul en rouge ; la copie qui revient à f′(x) → la faute rouge, les
lignes suivantes bleues. Une frappe dans la ligne 1 : couleurs effacées, le
caractère au bout de la ligne, le brouillon sans `\textcolor`.

### Puis la faute se colore dès qu'une ligne est quittée (9.1.7, v600)

Demande de Turquet (9 décembre 2026) : « quand un élève quitte un champ,
vérifier automatiquement et mettre en rouge et en orange comme c'est le cas
quand on vérifie à la fin de l'exercice ». Jusqu'ici, hors soutien, quitter la
feuille n'écrivait que la remarque (`lnwRemarquer`) : les couleurs
n'arrivaient qu'avec « Vérifier ».

`lnwMarquerFautes(cle)`, sur chaque `focusout` d'une ligne (p1, p3), y compris
d'une ligne à l'autre : la feuille est jugée, et seules les fautes et leur
suite se colorent (`lnwMarquer`, rouge et orange comme en v598). Aucune ligne
juste ne bleuit, la feuille ne prend pas de verdict, rien n'est compté. La
ligne où le focus vient d'arriver n'est jamais colorée (la règle « aucune
autre case ne rougit tant que celle qu'on écrit n'est pas validée ») ; une
frappe efface tout (`lnwDecolorer`). Pas en évaluation, qui reste à l'aveugle.

Exécuté dans Chromium, en entraînement : focus ligne 1 → ligne 2 : 2x/20 en
rouge, la ligne 2 intacte ; feuille quittée : x/10 en orange et la remarque ;
une frappe dans la ligne 1 : couleurs effacées, le caractère en place. En
évaluation : rien ne se colore, aucune remarque.

### Puis les indices disent la MÉTHODE, jamais le résultat d'une étape (9.1.7, v600)

Demande de Turquet (9 décembre 2026) : « dans le 9.1.7, quand on donne des
indices, il ne faut pas donner la solution complète des étapes des calculs ».
Les indices (« 💡 Indice ») et les remarques sous le champ écrivaient les
résultats : « u′(x) = −1 », « tu obtiens f′(x) = −1/(−x+6) + x/5 », les deux
fractions au même dénominateur toutes faites, « (x²/10)′ = 2x/10 = x/5 », la
factorisation du trinôme et ses racines, « écris 5 » dans la ligne de x,
f(r) substitué puis sa valeur exacte.

Chaque message dit désormais la règle ou le geste, sans le résultat :
« écris u′(x) = …, la dérivée de −x + 6 » ; « dérive chaque terme avec
(ln u)′ = u′/u et (x²)′ = 2x, puis remplace u et u′ » ; « multiplie le
numérateur ET le dénominateur de chacune par ce qui manque » ; « développe le
produit, puis regroupe les termes de même degré » ; « la dérivée de x² est 2x,
et le dénominateur 10 ne change pas en dérivant » ; « cherche les racines du
trinôme (Δ, ou la calculatrice) » ; « lis cette valeur de x dans ton tableau
de la question 2 » ; « calcule d'abord le nombre dans le ln, puis simplifie la
fraction ». Ce que l'énoncé écrit déjà (f(x), I, la fraction de f′(x) à
démontrer) peut encore être cité. La correction écrite après « Vérifier »
(`lnwCorrP1`, `lnwCorrP3`, le tableau) ne change pas : c'est la correction,
pas un indice.

Exécuté dans Chromium sur f(x) = ln(−x + 6) + x²/10 : l'indice et la remarque
relus à chaque étape — feuille vide, après u(x), après u′(x), faute 2x/20,
u′ oublié, question 3 vide, tableau vide — aucun ne contient le résultat
d'une étape.

### Puis le 9.1.8 a suivi : la faute colorée dès la ligne quittée (9.1.8, v603)

Demande de Turquet (décembre 2026) : « dans le 9.1.8 fais pareil que pour le
9.1.7 ». Le 9.1.8 (kind `lnv`) roule sur le moteur du 9.1.7 et avait déjà ses
indices « méthode, jamais résultat » (v601) ; mais trois portes du moteur ne le
connaissaient pas. `lnwMarquerFautes` sortait sur `test.kind!=='lnw'` — rien ne
se colorait à la sortie d'une ligne — et, comme `lnwPeindreFeuille`, lisait la
question par `lncAns()` (la famille du 9.1.7) au lieu de `lnwA()` : sur une
question `lnv`, les points de comparaison et f′ étaient ceux d'une autre
fonction, et la coloration par termes retombait sur la ligne entière. Enfin la
cible « f′(x) = » comparait les termes à a/(ax + b) et ±x/Q, ceux du 9.1.7 ;
`lnvAns()` porte maintenant `termesFp` (at/x² et −a ln x/x², f′ écrite en
somme), que `lnwCible` prend quand il est là.

Une limite nommée : une ligne du 9.1.8 est le plus souvent UNE fraction
(u′v − uv′)/v² ; elle n'a qu'un terme, et c'est le membre entier qui se colore.
Ne rougir que le terme fautif du numérateur demanderait de comparer les termes
du numérateur à ceux d'un numérateur de référence, qui dépend du dénominateur
choisi par l'élève.

Exécuté dans Chromium (entraînement puis évaluation) : u′(x) = a écrit au lieu
de a/x — la ligne 1 rouge dès qu'on passe à la ligne 2, les lignes suivantes
orange une fois la feuille quittée, tout effacé à la première frappe, rien en
évaluation.

### La synthèse se télécharge en PDF (v604, décembre 2026)

La fenêtre « Synthèse — le logarithme népérien » porte « ⬇️ Télécharger en
PDF » à côté de « ✕ Fermer » (`synPdfTelecharger(this,'ln')`), comme celle de
la loi binomiale : un fichier `synthese-logarithme-neperien.pdf` de deux pages
A4. Le récit, le choix de la bibliothèque et l'essai :
`20-terminale-probabilites.md`, « La synthèse se télécharge en PDF ».

**Aucune phrase de conclusion n'est exigée par la relecture d'une photo ou d'une copie (décembre 2026).**
Sur une photo juste du 9.1.9 (f′(x) = 3 ln x (ln x + 2) démontrée), le modèle
écrivait en rouge « Il manque une phrase de conclusion, par exemple : « Pour
tout x de I, f′(x) = … » ». Décision de Turquet : « ne pas demander de phrase
de conclusion dans les exercices ». La règle `PHOTO_SANS_PHRASE` part avec
CHAQUE relecture (`action:'photo'`, `action:'copie'`), dans la référence : elle
vaut dès la publication de la page. `PHOTO_SYS` et `COPIE_SYS` de la fonction
Edge disent la même chose (« résultat manquant ou faux » au lieu de
« conclusion manquante ») — effectif au prochain redéploiement. Le résultat
demandé, lui, reste exigé : le seuil « au moins N » du 6.4.2 est la réponse,
pas une phrase qui la redit.

### La photo ne commente plus (Terminale v628, décembre 2026)

Demande de Turquet, devant le 9.1.9 : « dans tous les exercices de Terminale où
l'on peut prendre en photo la réponse à une question, ne pas mettre de
commentaire, c'est-à-dire supprimer le cadre jaune, et laisser la traduction de
la photo dans le champ de saisie avec les éléments en rouge et en orange s'il y
en a ». Toutes les photos de la Terminale passent par `lnPhotoEnvoyer` (9.1.7 à
9.1.9, 9.2.1, 9.3.x, 6.4.2, 6.4.5, 6.4.6, l'arbre compris) : les remarques du
modèle (`T.texte`) ne s'affichent plus, le cadre `mp-feedback conseil` n'est
plus posé. Seule la transcription sert (`lnPhotoRecopier`, `lnwPhotoTableau`,
`abrPhotoArbre`, `lbuPhotoArbre`) ; une fois posée, `lnPhotoRecopiee()` clique
le « Vérifier » sans note de `#verifier-evaluer` (entraînement) : la faute en
rouge, ce qui en découle en orange, rien de compté. En soutien la correction en
direct s'en charge ; une feuille déjà écrite garde son bouton « remplacer ».
Une photo sans transcription dit seulement qu'elle n'a pas pu être lue.

## {ln-bac-ln-x-sur-x} (9.1.10, v629) : l'exercice de bac sur ln x / x, rédigé

Demande de Turquet (13 décembre 2026), sur la partie A d'un exercice de bac
(« Exercice 3 — fonctions logarithme et exponentielle, suites ») : « fais-moi
un exercice sur ln en Terminale dans étude de fonction, en mode rédigé ; la
1re question sur la limite sera une conjecture de limite et donner l'asymptote
éventuelle avec son équation ; les questions 2 b et c deviendront étudier les
variations de f ; les questions 3 a et b deviendront démontrer que f(x) = 0,01
admet une unique solution sur [e ; +∞[, qu'on appellera α, donner une valeur
approchée de α à 10⁻² près ; créer une question 4 : a) démontrer que
F(x) = ½(ln x)² est une primitive de f, b) étudier la convexité de F ».

**f(x) = ln x / x sur [1 ; +∞[, sans tirage** : c'est l'exercice du bac,
une seule question par séance (`test.questions=[{fam:'b', k:0.01}]`), notée
par parties — chaque feuille et le tableau sont une `.pts-case`, le crédit
partiel de la Terminale donne un sixième de point par partie juste.
L'écran et le moteur sont ceux du 9.1.7 (`scr-lnw`, `lnw*`), sous le kind
`lnb` ; `lnbAns()` part de `lnvAns({a:1, t:1})` — le 9.1.8 a déjà ce visage —
et change l'intervalle (points de jugement dans [1 ; +∞[, ligne de x
1 | e | +∞).

| Partie | Question | Juge |
|---|---|---|
| p0 | 1. limite conjecturée, asymptote | en mots : une ligne « lim … = 0 » (ou « f(x) tend vers 0 »), une ligne « y = 0 » ; « horizontale » facultatif, une limite en −∞, une asymptote verticale ou une autre valeur rougissent |
| p1 | 2 a. f′(x) = (1 − ln x)/x² | celui du 9.1.8 (`lnwJugerP1`, `lnvAnalyse`, `lnvCorrP1`) |
| p2 | 2 b. variations | le tableau construit (`lnwJugerTab`), facteurs 1 − ln x et x² (x² omis permis) |
| p4 | 3. TVI et α | en mots, six éléments : continue, strictement décroissante (ou monotone), f(e) = 1/e (≈ 0,37 accepté), la limite 0, 0,01 placé entre (0 < 0,01 ≤ 1/e, ou 0,01 ∈ ]0 ; 1/e]), α ≈ 647,28 à 0,01 près ou un encadrement d'amplitude ≤ 0,02 qui le contient ; aucune phrase de conclusion |
| p5 | 4 a. F′ = f | `lnwJugerLigne`, têtes F′(x), F″(x), F(x) ajoutées (`A.cibles`) ; finie sur ln x / x (ou 1/x × ln x, ou « = f(x) ») après au moins une étape — « F′(x) = f(x) » seul ne démontre rien |
| p6 | 4 b. convexité | F″(x) calculé (une égalité, « = f′(x) » vaut son expression), puis « convexe sur [1 ; e] » et « concave sur [e ; +∞[ », crochets libres |

Les parties en mots se rédigent dans une feuille `mode:'redaction'`
(`lnwFeuilleHTML(cle, nom, 'redaction')`, `data-mode`) avec une rangée de
symboles (`lnbOutilsHTML` : lim, ∞, →, α, ≈, ∈, ≤, ≥, crochets). Chaque ligne
est lue en texte (`lnbTexte` : `lbrPlain`, sans accents, `\lbrack` → [),
coupée en propositions (`lnbMorceaux`, les intervalles à l'abri de leur « ; »),
et chaque affirmation chiffrée y est jugée : bleue, rouge, ou neutre quand la
ligne ne dit rien de vérifiable. Les mots se reconnaissent malgré les fautes
(`lbiLev`, 2 fautes ; « décroissante » à 1 faute près, sinon « croissante » y
passerait) — une borne plus courte que les 4 caractères de la règle des mots
entiers : ce sont des radicaux cherchés dans une phrase. Une ligne « strictement
croissante » rougit, sauf limitée à [1 ; e].

**Ce que le moteur a gagné, sans rien changer aux 9.1.7 à 9.1.9** :
`lnwFeuilles` devient un objet ouvert et `lnwCreerFeuilles` crée chaque
`.lnw-sheet` posée par le formulaire ; `lnwTete` lit F″ (`^{\prime}^{\prime}`,
la double puissance de MathLive) ; `lnwCible` prend `A.cibles` ;
`lnwJugerFeuille` passe chaque ligne par `A.prepLigne` (`lnbPrep` : un membre
« f(x) » ou « f′(x) » vaut son expression, des mots avant la tête sont ôtés) ;
`lnwIseFermer` et `lnwMarquerFautes` parcourent toutes les parties ;
`checkLNW` renvoie à `checkLNB`. Les tests à trois kinds (photo, conseil)
passent par `lnwKind()`.

Piège rencontré : le filtre « pas d'inégalité » des égalités de p6 cherchait
`\le` — que contient `\left`. Toute ligne F″(x) = … restait neutre ; la copie
juste de la convexité était refusée. Le filtre lit désormais `\le` comme un mot
entier.

**Exécuté dans Chromium** (le banc ouvert à la main) : une copie juste — la
limite par `\lim`, « la droite d'équation y = 0 est asymptote horizontale »,
u, v, u′, v′, f′(x), le tableau à deux facteurs, la démonstration du TVI en
quatre lignes, F′(x) = ½ × 2 × 1/x × ln x = ln x/x = f(x), F″ et les deux
intervalles — est parfaite, 6 parties sur 6 ; la même autrement écrite
(« f(x) tend vers 0 », « continu », « strictment décroisante »,
0 < 0,01 < 1/e, 647,27 < α < 647,28, u et u′ puis F′(x) = 1/x ln x, « F′ = f
donc F″ = f′ ») aussi ; une copie fausse partout (limite +∞, y = 1, un « + »
dans f′, une flèche, « strictement croissante », f(e) = e, α ≈ 647,3,
ln x/(2x), « convexe sur [e ; +∞[ ») a chaque faute en rouge avec sa raison,
la correction en vert sous chaque question, 0 / 6. Les indices relus : la
méthode, jamais le résultat. **Ce qu'aucun banc ne voit** : la lecture d'une
photo manuscrite en mots par le modèle (consigne `lnbConsigne`).

### Puis la partie A, d'après un PDF (9.1.10, v630)

Demande de Turquet (13 décembre 2026), un PDF « Partie A » : « rajoute une
partie A à l'aide du pdf ». La courbe de f et sa tangente en A(1 ; 0)
(pointillés, passant par (0 ; −1)) sont dessinées (`lnbGraphSVG`) ; cinq
questions avant celles de la v629, qui deviennent la partie B :

1. lire f(1) et f′(1) sur le graphique ;
2. avec f(1), déterminer b, pour f(x) = (a ln x + b)/x ;
3. démontrer f′(x) = (a − b − a ln x)/x² ;
4. avec f′(1), déterminer a ;
5. une équation de la tangente en 1 : y = x − 1.

**Le PDF écrivait « f′(x) = a + b + a ln x »** : c'est faux pour
(a ln x + b)/x ; l'exercice demande (a − b − a ln x)/x², et Turquet en a été
prévenu.

Cinq feuilles de calcul (a1 à a5), jugées par `lnbJugerABX` : une égalité par
ligne, la tête (f(1), f′(1), f(x), f′(x), u, v, u′, v′, a, b, y) annonce une
fonction de (x, a, b) ; chaque membre se lit avec les lettres a et b
(`lndLire(…,'abex')`) et se calcule en cinq triplets (x, a, b). Un membre qui
porte a ou b doit valoir la tête pour TOUT a et b — f(1) = (a ln 1 + b)/1 = b ;
un membre sans lettre la vaut aux valeurs vraies a = 1, b = 0 — f(1) = 0,
f′(1) = 1, b = 0. Aux questions 4 et 5, b = 0 est connu : « f′(1) = a − b = a »
est juste (mode `b0`) ; à la question 3, non — (a − a ln x)/x² y est faux. La
tangente (« y = f′(1)(x − 1) + f(1) = x − 1 ») se juge aux valeurs vraies,
f′(1) et f(1) remplacés dans les membres par leur expression (`lnbSubst`), la
dernière écriture développée. Chaque question demande sa conclusion
(f(1) = 0 et f′(1) = 1 ; une étape avec la lettre puis b = … ; f′(x) en une
fraction sur x² au numérateur développé, `lnbForme3`, après au moins une étape ;
a = … ; y = … développé). Indices (la méthode), remarques, corrections vertes
et photo, comme les autres parties ; l'exercice compte onze parties.

Piège rencontré : la condition « la tangente est développée » appelait
`lnwDeg` sur la somme x − 1, qui ne lit que les monômes et rendait null — la
tangente juste n'était jamais finie. `lnwPolyDev` seul suffit.

**Exécuté dans Chromium** : une copie juste de la partie A (f(1) = 0,
f′(1) = (0 − (−1))/(1 − 0) = 1, f(1) = (a ln 1 + b)/1 = b, b = 0, u, u′ et
f′(x) en deux membres, f′(1) = a − b = a = 1, y = f′(1)(x − 1) + f(1) = x − 1)
a ses cinq questions justes ; une copie fausse partout (f(1) = 1, f′(1) = 2,
f(1) = a + b, b = 1, le numérateur a + b − a ln x, a = 0, y = x + 1) a chaque
ligne en rouge, sa remarque et sa correction en vert.
