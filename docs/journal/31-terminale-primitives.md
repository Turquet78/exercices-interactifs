# Terminale — primitives et intégrales (thème 11)

## {primitives-tableau} (11.1.1) : le tableau des dérivées et des primitives

Demande de Turquet (décembre 2026), avec la fiche « primitives » (trois
tableaux à compléter) : « en terminale créer un thème primitive et intégrale,
y mettre l'exercice basé sur le pdf joint. On fera des propositions pour les
cases à remplir. »

**Un thème neuf, une partie, un exercice.** Thème 11 « Primitives et
intégrales », partie 1 « Primitives » : 11.1.1. La partie existe pour que les
intégrales viennent se ranger à côté sans renuméroter. Le moteur est le kind
`prm`, l'écran `#scr-prm`, calqué sur le 6.1.4 (`cqp`, des listes à choisir).

**Les trois tableaux de la fiche, une question chacun** (`dmNbQuestions(3)` ;
un devoir qui en demande plus fait reboucler les tableaux, lignes et
propositions remélangées — `distinctes()` les distingue par l'ordre) :

| Question | Colonne donnée | Case à choisir | Les cinq lignes |
|---|---|---|---|
| 1 | f(x) | f′(x) | eˣ, ln x, x²/2, −1/x, 2√x |
| 2 | f(x) | f′(x) | eᵘ, ln u, u²/2, −1/u, 2√u |
| 3 | F(x) (colonne « Primitives ») | f(x) | eᵘ, ln u, u²/2, −1/u, 2√u |

**Les propositions.** Chaque case est un `<select>` qui offre les cinq bonnes
réponses du tableau et cinq leurres tirés des erreurs attendues : le u′
oublié (eᵘ, 1/u, u), le 2 de √ resté au dénominateur (1/(2√x), u′/(2√u)), le
signe de −1/u (−1/x², −u′/u²), la puissance dérivée comme un polynôme
(x eˣ⁻¹, u eᵘ⁻¹), x² dérivé sans le 1/2 (2x). L'ordre des dix propositions
et celui des cinq lignes sont tirés avec la question (`ro`, `oo`) ; la
question ne range que ces indices et le numéro du tableau `t`. Les options
écrivent x et u avec les caractères 𝑥 et 𝑢 (règle de l'italique dans un
`<option>`).

**Le juge** : la valeur d'une option est l'indice de la proposition ; une case
est juste si c'est celle de sa ligne. Comme au 6.1.4 : une case vide ne
rougit pas (elle reçoit la correction verte), le soutien peint en direct à
chaque choix et bloque sur une case rouge, une erreur reçoit son explication
(`pq` de la ligne, trois au plus), et la correction s'écrit en vert à côté de
la case fausse (`corrCase`, libellé de l'option). Le crédit partiel compte
les cases justes (`ptsExo()`).

**Un piège d'affichage, vu en ouvrant la page** : la cellule de la fonction
donnée était d'abord un `inline-flex` ; ses enfants y deviennent des items
flex, et le `<sup>` de eˣ tombait sur la ligne (« e x »). La cellule est
redevenue du texte en ligne, seule la fraction (`.prm-fr`) est un bloc
empilé.

**Rappel de cours** `RAP_PRM` (« Dérivées et primitives »), rangé dans la
consigne pour l'IA sous une section « Primitives et intégrales »
(`generer-methodes.js`).

**Le prime de f′, remonté (v667).** La colonne des dérivées écrivait
f′(x) en police KaTeX avec le ′ nu, qui tombait à mi-hauteur du f (capture
de Turquet). Il s'écrit désormais `<span class="prime-k">′</span>` — la règle
est générale, voir `docs/journal/11-aides-et-interface.md`.

**Puis la fiche a pris sa forme (v668), en quatre demandes de Turquet le même
soir.**

- **« Les symboles racine carrée sont discontinus, ou la barre du dessus
  n'existe pas. »** Le glyphe √ suivi d'une barre en bordure ne se rejoignent
  jamais : la hauteur du glyphe dépend de la police. Le radical est désormais
  dessiné, un crochet SVG qui finit exactement sur la barre (`.prm-rc`,
  `RC(…)` dans le petit langage des propositions, `prmRac()` pour les
  explications). Dans une `<option>`, rien ne trace de barre : d'où la suite.
- **« Mettre les réponses en écriture fractionnaire, proposer moins de
  réponses pour chaque case. »** Une `<select>` n'écrit que du texte. La case
  est devenue un bouton qui montre le choix dessiné (fraction empilée,
  radical, prime monté) et ouvre un menu de QUATRE propositions propres à sa
  ligne : la bonne (`ch[0]`) et trois leurres faits des erreurs attendues. La
  `<select>` reste, cachée sous le bouton (`opacity:0`, `!important` : les
  règles `select.ok/.sol` de la page la faisaient réapparaître après la
  vérification) — la note (`ptsEcran`), la pause, `corrCase` et les gardes
  communes la lisent comme avant ; un `MutationObserver` recopie ses classes
  sur le bouton (`prmSync`), et la correction de `corrCase` est réécrite en
  fraction puis posée SOUS la case (à côté, elle débordait sur le tableau
  voisin).
- **« Pour la question 3, donner f(x) et proposer des solutions pour
  F(x). »** Le tableau des primitives donne u′eᵘ, u′/u, u′u, u′/u², u′/√u et
  fait choisir F. (La demande d'y joindre le tableau 2 corrigé a été retirée
  par Turquet aussitôt après.)
- **« Regrouper les 3 tableaux en une seule question, côte à côte. »** Une
  question de quinze cases (`dmNbQuestions(1)`) ; `q.ro[t]` et `q.oo[t][j]`
  rangent l'ordre des lignes et des propositions de chaque tableau. Sur un
  écran étroit, les tableaux passent l'un sous l'autre (`flex-wrap`).

## {primitive-formules} (11.1.2, v667) : choisir la ligne du tableau, puis écrire F

Demande de Turquet (décembre 2026), avec la fiche « primitive 2 » : « en
terminale dans le thème primitive et intégrale, mettre l'exercice basé sur le
pdf joint. L'élève pour chaque question devra choisir la bonne ligne du
tableau donnant les formules, avant de rédiger sa réponse. » Écrit le même
jour que le 11.1.1, dans une autre session qui créait le même thème : il se
range après lui, dans la même partie « Primitives ».

**Les deux pages de la fiche, chacune avec son tableau.** La page 1 —
« quand ce n'est pas de la forme u × v ou u/v », une primitive de f(ax + b)
est F(ax + b)/a — a deux lignes : ① e^(ax+b) → e^(ax+b)/a, ② 1/(ax+b) →
ln(ax+b)/a ; ses huit questions sont quatre formes, avec ou sans
coefficient : e1, i1, e2 (k e^(ax+b)), i2 (k/(ax+b)), a et b tirés (a = −1
comme au c) de la fiche). La page 2 — « quand c'est de la forme u × v ou
u/v » — a cinq lignes, u′e^u, u′/u, u′ × u, u′/u², u′/√u ; la séance en pose
une par ligne (u1 à u5), u tiré parmi x² + c, x³ + c, −x² + c, e^x + c,
e^(2x) + c et ln x (le ln x / x du ③, la forme du 9.1.10). Neuf questions :
la page 1 puis la page 2, chacune dans un ordre tiré, par distinctes().

**Le choix de la ligne vient d'abord, et c'est une réponse.** Le tableau
s'affiche, ses lignes se cliquent (ou Entrée, au clavier) ; la case
« F(x) = » n'existe pas tant que la bonne ligne n'est pas trouvée. Une
mauvaise ligne rougit, un indice dit la forme de f (« un quotient dont le
dénominateur est un carré ») et l'élève rechoisit ; la bonne se peint en
bleu, l'indice nomme u. La PREMIÈRE ligne cliquée est une case (.pts-case) :
juste, elle compte juste ; fausse, elle compte fausse, et la bonne trouvée
ensuite est .hors-note — une primitive juste après un mauvais choix vaut
0,5 / 1, et la question n'est pas parfaite. L'état du choix vit dans
test.priChoix (indice de la question, lignes fausses, bonne trouvée) : la
pause, la reprise et l'indice de signe redessinent l'écran tel quel.

**Le juge dérive.** F est lue par lndLire (lettres x et e ; ln, √, fractions,
puissances) puis dérivée numériquement aux points du domaine : juste si
F′ = f partout. « + C », « + k » en fin d'écriture sont permis ; ln|u| se lit
ln(u), les points étant pris où u > 0. F′ = c × f se nomme : c = a, « tu as
oublié de diviser par a » ; c = 2 au ③, « diviser par 2 » ; c = −1, le
signe ; un autre c, le coefficient qui manque.

**Le premier essai refusait des corrections justes.** Les points de calcul
étaient pris entre −2,6 et 2,9 pour tout le monde : pour 1/(−2x − 5), le
domaine x < −2,5 n'en gardait qu'un, ou aucun, et la correction de la page
était refusée. La page 1 prend désormais ses points là où ax + b vaut 0,4 …
4, du bon côté de la racine quel que soit le signe de a. Le banc principal
le tient sur soixante séances tirées (« {primitive-formules} : la primitive
se juge en la dérivant »), avec 2F refusée, ln|u| lu, et les deux oublis
nommés.

**Vérifier sans avoir choisi de ligne.** En soutien, la page redemande la
ligne, toujours. En entraînement et en évaluation, elle la redemande UNE
fois (« Vérifier encore sans choisir montre la correction ») ; au second
« Vérifier », l'élève renonce : la bonne ligne et une primitive s'écrivent
en vert, la question compte 0. Sans cette sortie, le banc de la pause, qui
ne sait pas trouver la bonne ligne, n'atteignait aucune question corrigée —
et un élève qui ne la trouvait pas non plus n'avait d'autre geste que de
cliquer les lignes une à une.

**Puis la page 1 a perdu son « ce n'est pas », et le coefficient est venu
ensuite (v678).** Demande de Turquet (décembre 2026) : « pour les premières
questions ne pas écrire “quand ce n'est pas de la forme u × v ou u/v”,
seulement écrire quand c'est de la forme f(ax + b) ; il faudrait d'abord
évaluer sans coefficient devant pour les primitives de la forme f(ax + b),
puis mettre la forme avec un coefficient : c f(ax + b) ». Le titre dit
« Quand c'est de la forme f(ax + b) » ; la séance pose e1 et i1 (ordre tiré),
puis e2 et i2 sous le titre « Quand c'est de la forme c f(ax + b) — une
primitive de c f(ax + b) est c F(ax + b)/a », avec SON tableau
(`PRI_TAB['1c']` : c e^(ax+b) → c e^(ax+b)/a, c/(ax+b) → c ln(ax+b)/a), puis la
page 2. `A.tab` nomme le tableau ; `A.partie` reste 1 pour le juge et ses
messages. Le banc principal tient l'ordre et le tableau sur soixante tirages.

**Puis a négatif, et le mot « Rappel » (même PR, v678).** Seconde demande de
Turquet : « ajouter aussi des questions avec a négatif, écrire “Rappel :”
devant la primitive de f(ax + b) est … et devant quand c'est de la forme
u × v … ». Chaque groupe de la page 1 pose maintenant ses deux formes avec
a > 0 (a ∈ {2 … 5}), puis les deux avec a < 0 (a ∈ {−1 … −5} ; types `e1n`,
`i1n`, `e2n`, `i2n`) : treize questions. Les titres disent « … — Rappel : une
primitive de f(ax + b) est … » et « Rappel : quand c'est de la forme u × v ou
u/v ». Le banc principal tient les signes de a, question par question.
