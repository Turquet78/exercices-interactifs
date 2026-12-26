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

**Retouches de Turquet (26 décembre 2026, v742).** La consigne de la
calculatrice devient deux boutons à côté de la question 1, « TI-83 » et
« NumWorks » (`DFA_CALC`), chacun ouvre ses touches dessous. Les questions 3 et
4 se présentent comme la 5 : les deux produits sont imprimés avec des points,
l'élève n'écrit que les facteurs qui restent (« on ne demande pas de mettre tous
les nombres de 1 à n »). Le n y monte à 8–12, sans quoi « 1 × 2 × … × 3 × 4 » ne
cachait rien. Un quotient en « cases » ne se tire plus, il reste lu pour une
séance mise en pause avant.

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

## {denombrement-deux-ensembles} (12.2, kind `dnb`, v739) : deux ensembles et leur diagramme

Demande de Turquet (décembre 2026), avec la fiche « dénombrement 2 » : « en
terminale créer un thème dénombrement et y créer un exercice comme le fichier
joint, en variant les énoncés ».

**La fiche, dans son ordre.** 1) Le diagramme : Ω, les deux ensembles et R
reçoivent leur nombre, l'intersection à la fin (ces zones de texte de la fiche
Word ne se voient pas dans LibreOffice : elles se lisent dans le XML).
2) L'ensemble « au moins un des deux », card(A ∪ E) + card(R) = card(□), une
accolade et une flèche sous chaque terme, card(A ∪ E) = □. 3) card(A ∪ E) =
card(□) + card(□) − card(□), les accolades, card(A ∩ E) = □.

**Le tirage.** Quatre questions, quatre situations différentes sur onze
(`DNB_CTX`), trois tournures (`DNB_TOUR`). Les six cardinaux d'une question
sont tous différents : une case n'est pas juste par hasard. Aucune situation ne
prend R, U ni N pour lettre : R est pris, et « u » et « n » tapés au clavier se
lisent ∪ et ∩ (`dnbEns`), réécrits en symboles quand on quitte la case
(`dnbPropre`). Une situation nouvelle doit respecter cette règle.

**Le juge.** E ∪ A vaut A ∪ E ; la formule s'écrit dans les deux ordres, et les
nombres de la ligne du dessous suivent l'ordre des lettres de l'élève, à défaut
celui de ses nombres (`dnbOrdre`). Un calcul suivi de son résultat est accepté
(« 35 − 8 = 27 ») ; le calcul seul est refusé dans les trois cases qui
demandent un résultat, et le message le dit.

**Une coquille de la fiche, corrigée** : « l'élèvement » est devenu « leur
ensemble est représenté par □ », et « une des deux langues », « au moins une ».

## {combinaison-arrangement} (12.3, kind `dca`, v743) : combinaison ou arrangement ?

Demande de Turquet (décembre 2026), avec la fiche « Combinaisons ou
arrangement ? » : suivre les consignes écrites sur la fiche, un bouton TI comme
à la loi binomiale et un bouton NumWorks pour les touches d'une combinaison, un
bouton Synthèse en tête ; « on fera les 3 premiers exercices et on s'inspirera
des énoncés suivants pour proposer d'autres énoncés en utilisant les mêmes
étapes ».

**Neuf questions.** Les trois exercices de la fiche dans leur ordre (sans
remise, avec remise, simultanément), avec le même jeu de cartes et les mêmes
prénoms ; puis deux énoncés de chaque sorte, mélangés, parmi onze (`DCA_CTX`) :
délégué et suppléant, manteaux, bureau, mots, mots commençant par une voyelle ;
délégué et prix, antivol, jetons ; deux délégués, volontaires, tickets cœurs.

**Trois étapes.** 1) L'ordre est-il important ? 2) la méthode, un produit ou une
combinaison ; 3) compléter. À chaque étape, « Je ne sais pas » ouvre les aides de
la fiche une à une, sans effet sur la note. Une aide répondue de travers ouvre la
suivante. Les cases d'une aide sont hors de la note (`.hors-note`) et se jugent
en les quittant. Rien d'autre n'est jugé avant « Vérifier », en entraînement.

**L'état vit dans la question** (`q.et` : les deux choix, les aides ouvertes) :
la reprise d'une pause les retrouve. Un choix en boutons est une réponse :
`.pts-case` pour la note, `.choix-rep` + `data-choix` pour la confirmation des
cases vides (`#confirmer-vides` le reconnaît, dans la Terminale).

**Le juge** (`dcaJuger`) : les facteurs dans tout ordre, un calcul suivi de son
résultat accepté, n − p accepté pour p. La mauvaise méthode ne donne aucune case
juste ; la page écrit alors la bonne en vert.

**Coquilles de la fiche, corrigées** : l'aide 2 de l'exercice 1 (sans remise)
disait « comme on remet la carte il reste 32 cartes » ; il en reste 31.

**La fenêtre de synthèse est partagée** : `synFenetre(id, titre, html)`, tirée de
celle de la loi binomiale. Le chemin NumWorks (boîte à outils, Probabilités,
Dénombrement, binomial(n,k)) vient du manuel officiel.

Contrôle du banc principal : « {combinaison-arrangement} : la fiche puis deux
énoncés de chaque sorte… », sur quarante séances.
