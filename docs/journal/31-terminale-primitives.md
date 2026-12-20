# Terminale — primitives et intégrales (thème 11)

## {primitive-formules} (11.1.1, v666) : choisir la ligne du tableau, puis écrire F

Demande de Turquet (décembre 2026), avec la fiche « primitive 2 » : « en
terminale dans le thème primitive et intégrale, mettre l'exercice basé sur le
pdf joint. L'élève pour chaque question devra choisir la bonne ligne du
tableau donnant les formules, avant de rédiger sa réponse. » Le thème
n'existait pas : il naît ici, thème 11 « Primitives et intégrales », partie 1
« Primitives ».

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
