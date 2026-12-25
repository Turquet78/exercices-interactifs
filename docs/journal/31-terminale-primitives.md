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

**Puis le même ordre et une case d'une seule taille (v679).** Deux demandes
de Turquet : « mettre les formules dans le même ordre dans chaque tableau, et
faire en sorte que les cases aient une dimension unique qui ne changera pas
durant l'exercice ».

- **Un seul tirage d'ordre pour les trois tableaux.** Les lignes se répondent
  d'un tableau à l'autre (eˣ, eᵘ, u′eᵘ ; ln x, ln u, u′/u ; …) : `prmGen` tire
  une permutation et la recopie dans `q.ro[0..2]`. `q.ro` garde un ordre par
  tableau, si bien qu'une pause d'avant se reprend telle quelle.
- **La case mesure 6,4 em × 3,5 em, toujours** (`box-sizing:border-box`,
  `width`/`height` et non plus `min-width`/`min-height`) : vide, remplie,
  juste, fausse ou corrigée, les quinze boutons gardent la même taille. Mesuré
  dans Chromium, polices KaTeX chargées : les 60 propositions tiennent toutes
  dedans (la plus large, u e^(u − 1) ; la plus haute, u′u²/2), et la taille ne
  change ni au choix ni à la vérification.
- **Le piège déjà vu, revenu à la première capture** : pour centrer le choix,
  `.prm-btn-v` était d'abord un `flex` — le `<sup>` de eˣ tombait sur la ligne
  (« e x ») et les espaces de « x ln x » disparaissaient, comme la cellule de
  la fonction donnée au premier jour. Le choix reste du texte en ligne
  (`display:block; text-align:center`).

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
ensuite (v680).** Demande de Turquet (décembre 2026) : « pour les premières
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

**Puis a négatif, et le mot « Rappel » (même PR, v680).** Seconde demande de
Turquet : « ajouter aussi des questions avec a négatif, écrire “Rappel :”
devant la primitive de f(ax + b) est … et devant quand c'est de la forme
u × v … ». Chaque groupe de la page 1 pose maintenant ses deux formes avec
a > 0 (a ∈ {2 … 5}), puis les deux avec a < 0 (a ∈ {−1 … −5} ; types `e1n`,
`i1n`, `e2n`, `i2n`) : treize questions. Les titres disent « … — Rappel : une
primitive de f(ax + b) est … » et « Rappel : quand c'est de la forme u × v ou
u/v ». Le banc principal tient les signes de a, question par question.

**Puis la question 2 a rappelé f(x) (v728).** Demande de Turquet (25 décembre
2026) : « dans l'énoncé de la question 2, rappeler l'expression de f(x) ». Le
tableau sépare la fonction, écrite en haut, de la case « F(x) = » : la consigne
2 dit maintenant « Écris une primitive F de la fonction f définie par
f(x) = … » (`.pri-frap`, jamais coupée à la ligne).

## Trois exercices plus visuels (11.1.3 à 11.1.5, v677)

Demande de Turquet (21 décembre 2026) : « as-tu des idées pour travailler les
formules de primitives de façon plus belle et plus interactive ? ». Six pistes
ont été proposées ; Turquet en a retenu quatre — 1, 2, 3 et 5. Les pistes 1
(colorier u et u′) et 2 (le facteur qui manque) forment un seul exercice, le
11.1.4. Les trois exercices viennent après le 11.1.2, dans la partie
« Primitives » : aucun numéro existant ne bouge.

**Une couleur pour u, une pour u′, et aucune n'est bleue.** u est en ORANGE,
u′ en VIOLET : le bleu dit « juste » depuis août 2026, et un u′ bleu à côté
d'une case juste aurait dit autre chose (même raison que le liseré violet de
{croiser-denominateurs}).

### {primitives-cartes} (11.1.3, kind `prc`) : les cartes qui se retournent

Deux paquets de cinq cartes, un par question (`dmNbQuestions(2)`) : les
primitives usuelles (eˣ, 1/x, x, 1/x², 1/√x), puis celles de la forme u′ × …
(les cinq lignes du tableau 3 du 11.1.1). Le recto montre f et quatre
propositions dessinées, dans le petit langage du 11.1.1 (`prmHTML` : FR, RC,
le prime monté) ; un clic RETOURNE la carte (rotation 3D, `.prc-ret`, coupée
par `prefers-reduced-motion`). Le verso montre le choix — bleu et ✓ s'il est
juste, rouge et ✗ sinon, la bonne réponse en vert dessous — et la
DÉRIVATION qui le prouve (« car (−1/u)′ = u′/u² »), u′ en violet (`UP` dans
la chaîne `der`, remplacé après `prmHTML`).

La carte est la réponse (`.pts-case`, ok / bad / sol). En entraînement et en
évaluation, le choix est définitif ; en soutien, une carte rouge porte
« ↺ Réessayer », et la question ne passe qu'avec cinq cartes justes.
« Vérifier » retourne en vert les cartes restées faces cachées : une copie
vide se valide, comme le veut le banc des notes. La question ne range que des
indices (`t`, `ro`, `oo`) ; les choix vivent dans `test.prcEtat`.

**Vu en ouvrant la page** : dans un bouton `display:flex`, « ln <i>x</i> »
s'écrivait « lnx » — le texte devient un élément flex anonyme dont l'espace
final est retiré. Le contenu de chaque proposition est enveloppé d'un
`<span>` (comme les options du 11.1.1).

### {primitive-u-facteur} (11.1.4, kind `pru`) : colorier u et u′, le facteur qui manque

Six questions, les cinq formes (u′eᵘ, u′/u, u′u, u′/u², u′/√u) dans un ordre
tiré, puis une au hasard. u parmi x² + c, x³ + c, x⁴ + c, eˣ + c (x⁴ écarté de
la forme eᵘ : e^(x⁴) déborde) ; le coefficient affiché m fait k = m/d
(f = x e^(x² + 3) : k = 1/2 ; f = 6x e^(x² + 3) : k = 3).

1. **Colorier.** f est écrite en morceaux cliquables (`A.pieces`, rôles `d`,
   `u`, `n`) : le facteur devant, les DEUX termes de u — la constante
   comprise —, et des morceaux qui ne sont ni l'un ni l'autre (le e de
   l'exponentielle, le carré du dénominateur). Deux pinceaux, « Tout
   effacer », « ✔ Mon coloriage est prêt ». Juste : la forme apparaît en fondu
   (« f est de la forme u′ × eᵘ avec u(x) = … ») et la suite s'ouvre. Faux :
   les morceaux mal coloriés s'entourent de rouge, un indice dit où est u.
   La PREMIÈRE validation est la réponse (le badge `.pru-badge.pts-case`),
   comme la première ligne cliquée du 11.1.2.
2. **Le facteur.** u′(x) = □, puis f(x) = □ × u′(x) × …(u(x)). Sous la ligne,
   la courbe de f et, en pointillés violets, celle de l'écriture de l'élève —
   k × (SON u′) × G(u) — redessinée à chaque frappe (`pruTracer`) : « les deux
   courbes se confondent » quand l'écriture est égale à f. La figure est
   cachée en évaluation : elle donnerait k.

**Le bouton du coloriage ne commence ni par « Valider » ni par « Vérifier »**
(« ✔ Mon coloriage est prêt »). Nommé d'abord « Valider le coloriage », il
précédait « Vérifier » dans l'écran : le banc de la pause, qui clique le
premier bouton « Vérifier / Valider / Corriger », validait le coloriage en
boucle et n'atteignait jamais la question corrigée — et la boîte
#confirmer-vides l'aurait pris, elle aussi, pour la vérification.
3. **F(x) = □**, jugée par `priJuger` (le juge du 11.1.2 : F dérivée aux
   points du domaine). L'oubli de k se nomme.

Les cases u′ et k acceptent un calcul suivi de son résultat (« 2/4 = 1/2 »),
chaque membre jugé (`pruVaut`). Vérifier sans coloriage juste : le soutien le
redemande toujours, l'entraînement et l'évaluation une fois, puis montrent
tout en vert (la sortie du 11.1.2, sans laquelle le banc de la pause
n'atteint aucune question corrigée).

### {primitive-courbes} (11.1.5, kind `prg`) : les courbes de f et de F

Cinq questions. f est un polynôme de degré 1 ou 2 à racines entières
(f = s(x − r₁)(x − r₂)), sa courbe en bas. En haut, trois candidates, une à la
fois (onglets ① ② ③ dans trois couleurs) : F + C, et deux leurres tirés
parmi −F (le sens renversé), f′ (dériver au lieu de primitiver — degré 2
seulement), F(x − 1) (la bonne forme au mauvais endroit) et f elle-même.
L'élève fait GLISSER le point sur la candidate (`pointerdown`/`pointermove`,
`touch-action:none`) : la tangente se trace et un point de la couleur de la
candidate se pose en bas, à la hauteur de la pente. Les points laissés
PEIGNENT la dérivée de la candidate ; celle qui repeint exactement la courbe
de f est la primitive. « ▶ Parcourir » fait le geste en 2,6 s. Deux listes :
la courbe de F, et le sens de variation de F là où f > 0. Après la
vérification, la bonne courbe se montre et ses pentes se peignent en entier.

La question ne range que des nombres (coefficients de f, C, leurres, ordre) ;
les traces ne se gardent pas à la pause — elles se refont d'un geste.

**Le banc principal** les tient sur soixante séances tirées
(« {primitives-cartes}, {primitive-u-facteur}, {primitive-courbes} : les juges
acceptent la correction de la page et elle seule ») : quatre propositions
distinctes par carte, u′, k et F de la page acceptés, 2F et un k faux
refusés, le seul bon coloriage juste, une seule candidate de dérivée f.

## {primitive-faire-apparaitre} (11.1.6, kind `pra`, v731) : faire apparaître la formule

Demande de Turquet (décembre 2026), avec la fiche « primitive 3 » : « en
terminale faire un exercice comme le pdf, avec les flèches et les accolades et
les mots en gris à côté des flèches ou accolades ».

**Les six questions de la fiche, dans son ordre**, constantes tirées :
x e^(x²+c), x² e^(x³+c), x/(x²+c), m x/(x²+c) avec m ∈ {3, 5, 7}, x/(x²+c)²,
m x/√(x²+c). Les paramètres sont ceux du 11.1.4 (`fo`, `u`, `c`, `m`) :
`pruAns` calcule u, u′, k et F, `praAns` ajoute la primitive de la partie sous
l'accolade (`GTex`).

- **« Ressemble à la formule : »** — le tableau couché de la fiche, une colonne
  se clique. La réponse vit dans une `<select>` cachée (`#pra-t`), comme au
  11.1.1 : note, pause et boîte des cases vides la lisent sans rien déclarer.
- **Les deux lignes** f(x) = … = 1/□ × □ e^(u) et F(x) = 1/□ × □, dans une même
  grille : les « = » et les « × » en colonne, la case de la primitive sous la
  partie qu'elle remplace. Le dessin gris est un calque SVG mesuré
  (`praDessiner`), refait par un `ResizeObserver` dès qu'une case grandit :
  u entouré, la flèche « dérivée » de u vers la case de u′, l'accolade sous
  u′ × …, dont la flèche « Primitive » mène à la case de F.
- **La f)** n'a que des lignes vides sur la fiche : ni flèche ni accolade, f et
  F s'écrivent en entier. L'écriture de f doit lui être égale ET montrer u′ :
  « 5x/√u » recopié est refusé avec sa raison (`praMontre`).

**Deux coquilles de la fiche, corrigées** : à la d), le facteur de F(x) est
imprimé « 1/… » alors que celui de f est « …/… » (5/2) — les deux lignes ont
ici leur numérateur en case ; à la e), la ligne à compléter recopie f sans son
carré.

**Le juge.** Le facteur est juste si la fraction vaut k (10/4 pour 5/2) ; G se
juge en la dérivant (`priJuger`), « + C » permis ; une ligne F(x) coupée
autrement — 1/2 × 5 ln(…), 1/(−2) × 1/(…) — est juste. Le banc principal le
tient sur quarante séances : la correction acceptée, chaque case faussée ou
vidée seule en cause.
