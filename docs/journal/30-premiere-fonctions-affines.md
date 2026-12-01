# Première — fonctions affines (thème 9)

## 9.1 {sens-variation-affine} — croissante ou décroissante, et pourquoi

Demande de Turquet, décembre 2026, sur une capture de sa fiche : « en première
dans le thème fonction affine faire un exercice comme l'image » — quatre lignes
« La fonction affine f(x) = 0,5x − 2 est ………… car ………… » (0,5x − 2 ;
−0,5x + 2 ; 5 − 2x ; −5 + 2x). La Première n'avait pas de thème « Fonctions
affines » : un thème neuf, le 9, ajouté EN DERNIER — rien ne se renumérote.

**Le tirage.** Chaque question est un écran de quatre lignes, comme la fiche :
les deux premières écrites ax + b (un a positif, un a négatif, ordre tiré), les
deux dernières écrites b + ax, le terme constant en tête — le piège de la
fiche : dans 5 − 2x, a = −2, pas 5. |a| parmi des décimaux simples (0,2 ; 0,25 ;
0,5 ; 1,5 ; 2…), b entier de −9 à 9, non nul. Coefficients en CENTIÈMES
entiers : aucun calcul flottant. Cinq questions par séance (`AFV_NB`), par
`distinctes(dmNbQuestions(…))`.

**La réponse.** Sur chaque ligne, une liste « croissante / décroissante », puis
la raison écrite comme sur la fiche : a = [case MathLive] [liste > 0 / < 0].
La case de a accepte un décimal signé ou une fraction (−1/2 pour −0,5).

**Le juge.** Une question est juste quand ses quatre lignes le sont (douze
réponses). En entraînement, un choix faux reste écrit en rouge et la bonne
réponse s'écrit en vert à côté (`mf-cor`) ; une liste laissée vide reçoit la
correction (`sol`) ; la case de a suit `corTrainDec`. En soutien, chaque liste
se colore au changement, la case à sa sortie (`checkAfvAnswer(true)`).

**Ce qu'aucun banc ne voit.** Les listes ne sont pas reprises par la pause
(`captureBoxes` ne lit que les cases) : une question en cours reprend ses
cases, pas ses choix — comme le {revision-fractions}.
