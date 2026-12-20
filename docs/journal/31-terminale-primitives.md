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
