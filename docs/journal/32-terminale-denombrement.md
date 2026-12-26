# Terminale — dénombrement (thème 12)

## {factorielle} (12.1, kind `dfa`, v737) : factorielle n!

Demande de Turquet (décembre 2026), avec la « fiche 3 : dénombrement (pioche
sans remise) » : « en terminale, dans le thème dénombrement, faire un exercice
comme le fichier joint ». Le thème n'existait pas : il naît avec cet exercice.

**Onze questions, une par ligne de la fiche** (les deux produits de la première
ligne font une seule question), dans son ordre, nombres tirés :

- exercice 1 — deux produits à écrire n! puis à calculer (l'encadré de la
  calculatrice est là) ; n!/(n−1)! imprimé ; n!/(n−2)! et n!/(n−3)! dont tous
  les facteurs s'écrivent ; 16!/14! et 275!/272! avec des points ;
- exercice 2 — 4 × 5 × 6 et 12 × 13 × 14, le quotient imprimé ; puis
  35 × … × 38, 48 × … × 55 et 152 × … × 255, où l'élève complète aussi
  « 1 × 2 × … × □ » en haut et en bas.

**Le juge** (`dfaJuger`) range les cases en groupes (`dfaGroupes`) : les
facteurs d'un même produit s'acceptent dans tout ordre, chacun une seule fois ;
une case fausse ou vide reçoit un facteur que l'élève n'a pas écrit. « 8! »
devant le « ! » imprimé et « 40 320 » sont lus.

**L'écran** : les facteurs du bas sont calés à gauche sous ceux du haut, comme
sur la fiche, pour qu'on voie ce qui se simplifie. Sous 760 px, la suite de
l'égalité passe à la ligne, « = » sous « = ». Vu en l'ouvrant, aucun banc ne le
voyait : la règle qui cale les facteurs à gauche effaçait le trait de fraction
(largeur nulle).

Contrôle du banc principal : « {factorielle} : la correction de la page est
acceptée dans tout ordre… », sur quarante séances.
