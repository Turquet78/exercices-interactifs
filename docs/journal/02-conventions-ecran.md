# Conventions d'écran : énoncé, numéro, saisie, signalement

Chronique du projet — pourquoi cette règle existe, ce qu'elle a coûté,
par quel sabotage elle a été éprouvée. Les règles qui valent à chaque
tour vivent dans `CLAUDE.md` ; ce fichier garde le détail et les preuves.

---

**La classe de l'énoncé pose une étiquette « Énoncé ».** `.enonce`,
`.mp-instr`, `.lv-instr` et `.tvi-prompt` dessinent un cadre bleu et posent
l'étiquette en pastille. La mettre sur autre chose — une légende de tableau, la
partie b) d'une question — affiche donc un deuxième « Énoncé » sur le même
écran, comme s'il y avait deux exercices. Une **suite** d'énoncé se déclare avec
`enonce-suite` : même cadre, pas d'étiquette. Une **légende** prend une autre
classe (`.tvi-legende`, `.tvi-instr`).
Deux énoncés sont posés depuis des chaînes JavaScript, invisibles à un contrôle
qui ne lirait que le HTML : le banc compte donc les occurrences dans tout le
fichier et exige autant d'énoncés étiquetés que d'écrans d'exercice. Le banc
navigateur, lui, compte les étiquettes réellement affichées sur deux écrans
choisis pour cela.

**Le numéro de l'exercice est en tête de son écran, et c'est `show()` qui l'y
met.** Il apparaissait déjà partout ailleurs — la carte du menu, l'écran des
modes, les résultats, le signalement — mais PAS là où l'élève passe son temps.
La Seconde, portée depuis la Terminale, n'avait jamais reçu ce morceau : ses dix
exercices s'ouvraient sans dire lequel on faisait. Rien ne cassait, et c'est
pour ça que personne ne l'avait vu pendant des mois.
Le contrôle vise `show()`, et elle seule : c'est l'unique porte vers un écran
d'exercice, donc l'y vérifier une fois les couvre tous — y compris celui qu'on
ajoutera demain. Deux bords : la pastille qui MANQUE, et le numéro FIGÉ. Le
second est le plus sournois, parce qu'un numéro capturé une fois pour toutes
enverrait l'élève au mauvais exercice le jour d'une réorganisation, sans erreur
nulle part.

**Les numéros d'exercice n'existent nulle part.** `3.1.1` se déduit de la
POSITION dans `THEMES` : réordonner un thème les décale tous. Vingt-cinq phrases
en citaient un en toutes lettres — « les 3 étapes de l'exercice 3.1.1 » — dans
les descriptions, les rappels de cours et le contexte envoyé au modèle. Aucune
ne se recalculait : le jour d'une réorganisation, elles renvoyaient l'élève au
mauvais exercice, sans erreur nulle part. Elles s'écrivent maintenant
`{identifiant}`, résolu à l'affichage par `numeros()` dans les trois fichiers —
deux entonnoirs, `cardHTML` et `rappelHTML`. Un contrôle interdit qu'un numéro
en dur y revienne, un autre vérifie que le numéro **suit** une renumérotation et
que la carte de l'élève est bien branchée. Le contexte envoyé au modèle est hors
de portée du contrôle : il est truffé de décimales — coordonnées de tracé, bornes
d'intervalle — qu'aucune règle ne distingue d'une référence. Une substitution
mécanique y avait d'ailleurs transformé 105 décimales en identifiants, dans les
illustrations de la Terminale.

**Une copie d'écran jointe est FACULTATIVE, et tout le reste en découle.**
L'élève peut ajouter une image à son signalement — il la COLLE (Ctrl+V, le
réflexe après Impr. écran ou Win+Maj+S), la dépose, ou clique pour la choisir ;
sur tablette ce dernier geste ouvre la galerie. Trois gestes, parce qu'un seul
en laisserait la moitié dehors. Le collage s'écoute sur la FENÊTRE et non sur la
zone : au moment du Ctrl+V le curseur est dans le champ de texte, et un écouteur
posé sur la zone ne recevrait jamais rien.
L'instantané reste le principal — il REJOUE l'écran, ce qu'une image ne fera
jamais. La capture sert là où l'instantané est aveugle : un défaut d'affichage,
un écran de téléphone, un dérangement hors de l'exercice.
**Un envoi d'image qui échoue ne fait pas perdre le signalement** : le texte part
seul, et la page le dit. Le pire serait qu'un élève qui veut aider reparte les
mains vides. À l'inverse, une image déposée dont l'écriture échoue ensuite est un
ORPHELIN — invisible et décompté du quota : elle est retirée, comme pour les PDF
de cours.
**L'image est réduite dans le navigateur avant l'envoi** (1600 px, JPEG) : une
capture brute pèse 1 à 3 Mo, le plan gratuit offre un giga-octet, et le réseau
d'un lycée n'aime pas les gros envois. Le contrôle mesure la LARGEUR et non le
poids : une image d'essai en aplat se comprime si bien que comparer les octets ne
prouverait rien.
**Le bucket est PRIVÉ** (migration 007), contrairement à celui des cours : c'est
l'écran d'un mineur, avec son prénom dessus. Le professeur le lit par une adresse
signée. Le chemin commence par l'identifiant de l'élève, et la politique n'accepte
que son propre dossier — un chemin qui cesserait de le porter serait refusé par la
base, chez l'élève, sans que rien ne rougisse au banc. L'élève n'a même pas le
droit de RELIRE ce qu'il vient d'envoyer : le droit qu'on ne donne pas est celui
qu'on n'a pas à surveiller. Supprimer un signalement emporte son image, et le
refus muet s'y applique — `remove()` rend une liste VIDE quand les droits
manquent : on la compte, sinon la ligne partirait pendant que l'image resterait.
**La migration se joue AVANT la mise en ligne, pas après.** C'est la leçon de la
003, et elle se répète : la page écrit la colonne `capture`, et sans elle l'élève
reçoit une erreur au moment où il essaie d'aider.
**Deux pièges de banc s'y sont montrés.** Deux contrôles ASYNCHRONES qui se
rendent `sb` à tour de rôle se le reprennent l'un l'autre en plein vol : le
second lisait le double du premier et accusait la page. Ils vivent dans un seul
contrôle, séquentiel. Et surtout : `[hidden]` pose `display:none` depuis la
feuille du NAVIGATEUR, qu'un `display:flex` écrit dans la page bat — la zone
restait affichée sous l'aperçu pendant que `zone.hidden` valait `true`. Le banc
lisait la propriété, passait au vert, et l'écran était faux. Il mesure le
RECTANGLE désormais. Ça ne s'est vu que sur une capture.

**Un signalement d'élève est du texte libre tapé par un mineur, et le rejeu se
fait sous le compte du professeur.** Le bouton « Signaler un problème » envoie
l'INSTANTANÉ de l'exercice — celui que la pause enregistre — et non une capture
d'écran : `mailto:` ne sait pas joindre de fichier, et une image ne se rejoue
pas. Deux pièges en découlent. Le message s'affiche chez le professeur : `esc()`
pour le texte, `escJS()` près de tout attribut d'événement. Et surtout, le
professeur qui rejoue l'écran est connecté à SON compte : terminer l'exercice
poserait une note sur un élève. Le verrou (`REJEU`) est posé sur le client
Supabase lui-même, dans `poserGardeRejeu()`, et non sur une fonction
d'enregistrement — la Première en a une, la Seconde écrit ses notes depuis sept
endroits et la Terminale depuis quatre. Un contrôle par niveau l'exige, et il
vérifie aussi que le verrou ne bloque RIEN hors rejeu.
La table écran/rendu (`afficherEcranDe`) est partagée entre la reprise après
pause et le rejeu : elle était née en double, et la copie du rejeu désignait
`renderA2QTest`, qui n'existe pas. En Seconde et en Terminale, le rejeu doit
appeler `rehydrateQuestions()` avant de dessiner — les questions reviennent du
JSON sans les fonctions de leurs courbes.
La migration `003` se joue à la main chez Supabase, comme les autres : jouée
après coup, le bouton renvoie une erreur à l'élève.

**Le professeur RÉPOND à un signalement, et c'est la lecture qu'il a fallu
renverser.** Demande de Turquet (août 2026) : « je voudrais pouvoir répondre à
un élève qui me signale un problème ». Un signalement partait jusque-là sans
retour possible — l'élève écrivait, et n'entendait plus rien.
**Écrire la réponse ne demandait rien** : la politique `p_…_prof_modif` ouvre
déjà l'UPDATE au professeur, c'est elle qui porte « Marquer lu » depuis
toujours. Rien ne passe donc par la fonction Edge — le raisonnement du
renommage et du devoir sur papier, pris tel quel : y faire passer la réponse
aurait coûté un redéploiement à la main, et le bouton serait arrivé en ligne
MORT en attendant, sans que rien ne le dise.
**Ce qui bloquait était la LECTURE, et la migration 008 la renverse.** La 003
la réservait au professeur et le disait en toutes lettres — « SEUL LE
PROFESSEUR LIT » —, si bien qu'une réponse aurait été parfaitement enregistrée
et parfaitement invisible ; la page insère d'ailleurs « à sec », sans demander
la ligne en retour, précisément parce que la demander échouait. La raison de la
003 ne disparaît pas pour autant : l'élève lit **sa propre ligne, et elle
seule** — jamais celle d'un camarade —, exactement le motif que `resultats`
emploie depuis la 001. C'est un renversement, comme le contexte envoyé au
modèle, et le contrôle n'a pas été retiré mais retourné : le banc de la base
exigeait « elle ne relit aucun signalement », il exige maintenant qu'elle
relise les siens, qu'elle lise la réponse qu'on lui a écrite, et qu'elle ne
voie ni celle de Bob ni la ligne de Bob.
**Aucun droit d'écriture ne lui est donné** : pas de marque « j'ai lu », pas de
réponse à la réponse. La table porte un UPDATE ouvert à tout compte connecté au
niveau des DROITS, et seule la politique le restreint au professeur — lui
ouvrir une politique d'UPDATE, fût-ce sur sa propre ligne, le laisserait
réécrire son message ou la réponse elle-même. Le droit qu'on ne donne pas est
celui qu'on n'a pas à surveiller, et deux contrôles du banc de la base
l'exigent (la réponse, et le message). Conséquence assumée : la réponse reste
sur l'accueil de l'élève tant que le professeur ne supprime pas le signalement,
et il n'y a pas de « nouveau » à afficher — un état de lecture aurait demandé
ce droit-là. (Elle est tombée en octobre 2026 : voir « J'ai lu » plus bas.)
**La migration se joue AVANT la mise en ligne**, comme la 003 et la 007 — mais
le coût d'un retard change de côté, et c'est le seul endroit du projet où c'est
le cas : côté ÉLÈVE le panneau se TAIT sur une erreur de lecture (la colonne
n'existe pas encore) et l'accueil retombe simplement sur ce qu'il était, tandis
que côté PROFESSEUR le bouton « Répondre » renvoie une erreur qui se voit.
**Répondre, c'est lire** : la réponse pose `lu` du même geste, sans quoi la
pastille des non-lus compterait encore un signalement qu'on vient de traiter.
**Une mise à jour que RLS refuse n'est pas une erreur** — PostgREST rend
« 0 ligne », comme pour une suppression : on redemande les lignes touchées
(`.select('id')`) et on les COMPTE, sinon la page annonce « Réponse envoyée ✓ »
sur une réponse qui n'est jamais partie. Effacer le texte puis envoyer RETIRE
la réponse ; une réponse vide sur une ligne qui n'en a pas est refusée.
**La réponse déjà écrite se repose en VALEUR dans le champ, jamais dans le
HTML** — un `</textarea>` tapé dedans refermerait la balise — et le message
rappelé à l'élève, tapé par un mineur, passe par `esc()` des deux côtés. Un
sabotage a montré que le contrôle ne mesurait d'abord que la carte du
professeur : la moitié « élève » de l'échappement lui échappait.
**Deux bords ne se voient que dans un navigateur** : les retours à la ligne
(`white-space:pre-wrap` — une réponse en plusieurs lignes se lirait d'un bloc
sans lui, la leçon du conseil du modèle sur une troisième famille de textes),
et le panneau qui ne devrait pas être là, mesuré au RECTANGLE et jamais à la
propriété `hidden` — `[hidden]` pose `display:none` depuis la feuille du
NAVIGATEUR, qu'un `display:` écrit dans la page bat, le piège déjà payé sur la
zone de copie d'écran. Un piège de banc s'y est montré : ouvrir l'onglet des
signalements LANCE une lecture, qui écrasait le `mesSignalements` posé à la
main — les deux mesures tombaient sur le même texte et le contrôle restait vert
en parlant d'autre chose ; il repasse par `chargerSignalements()`, la vraie
porte. Treize sabotages en tout, chacun rougissant en nommant son défaut, plus
deux mutations au banc de la base (la lecture redevenue réservée au professeur,
et l'élève reçu au droit d'écrire).

**Puis l'élève EFFACE la réponse lue — « J'ai lu », et la conséquence assumée
de la 008 tombe.** Demande de Turquet (octobre 2026) : « quand il y a une
réponse du professeur pour l'élève, supprimer le message quand l'élève valide
la lecture ». Chaque réponse de l'accueil porte un bouton « ✓ J'ai lu »
(`reponseProfLue()`, les trois niveaux) : le signalement entier part, message,
réponse et copie d'écran — il quitte aussi la liste du professeur, qui l'a
traité en répondant.
**Une SUPPRESSION, pas une marque « lu »**, et c'est ce qui garde le
raisonnement de la 008 debout : une politique d'UPDATE laisserait l'élève
réécrire la réponse ; une politique de DELETE ne réécrit rien. La migration 011
l'ouvre sur SA ligne, et **seulement une fois répondue** — sans cette condition,
il effacerait ce qu'il vient d'envoyer avant que le professeur l'ait lu. Elle
s'AJOUTE à celle du professeur (deux permissives, un OU), elle ne la remplace
pas. Le banc de la base a vu son contrôle « elle ne peut pas effacer un
signalement » RETOURNÉ, pas retiré : elle efface sa ligne répondue, pas sa
ligne sans réponse, pas celle de Bob — relues sous le superutilisateur, car un
« not found » sous la RLS dit que la ligne n'a pas été vue, pas qu'elle est
restée — et deux mutations le font rougir (la condition oubliée, la politique
retirée).
**La capture d'abord, et `remove()` exige de VOIR.** La politique du stockage
vérifie que l'image est désignée par une ligne à lui, répondue : la ligne
partie, plus rien ne le prouverait — d'où l'ordre. Et une politique de
suppression SEULE ne supprime rien : `remove()` efface par un `where name in
(…) returning`, qu'une ligne cachée par la politique SELECT ne rencontre
jamais — sans erreur. Le banc de la base ne lève pas `storage` ; c'est un essai
sur une base jetable, un `storage.objects` imité, qui l'a montré (aucune
capture effacée), et la 011 pose donc la même condition en lecture. L'élève
relit SA capture d'un signalement répondu, et aucune autre. Une image qui ne
part pas n'empêche pas la ligne de partir : l'élève n'a rien à faire d'un refus
du stockage.
**Le refus muet se compte**, comme pour la réponse du professeur : sans la 011,
PostgREST rend « 0 ligne » — la page redemande les lignes parties
(`.delete().select('id')`, que le double rend désormais comme PostgREST), et à
zéro la réponse reste à l'écran avec « ne peut pas encore être effacée » : sans
quoi elle disparaîtrait, puis reviendrait à la connexion suivante.
**Un piège payé en passant** : le contrôle final de la 007 comptait
`policyname like 'p_signalements_%'` = 3 ; la 011 en pose deux autres sur le
même bucket, et la 007 rejouée après elle aurait refusé de se déclarer faite.
Elle nomme maintenant ses trois politiques.

**Le professeur revient aux signalements, à la hauteur où il les avait
quittés.** Demande de Turquet (octobre 2026), sur les trois niveaux : « quand
je fais rejouer un écran ou voir une copie d'écran, quand je quitte la page, je
souhaite revenir à la page de signalement précédente au même niveau ». Pendant
un rejeu, il n'y avait en fait AUCUNE sortie : la barre du bas (pause, abandon)
est celle de l'élève, et `show()` la cache sans élève connecté — seul un
rechargement ramenait le professeur, en haut du « Suivi de la classe », la
liste à refaire défiler depuis le début. Et le verrou `REJEU` restait posé
jusque-là, aucun chemin ne le levant.

Trois gestes, dans les trois fichiers :

* **`rejouerSignalement()` retient la position AU CLIC** (`retenirSignalements`),
  et un bouton fixe « ← Retour aux signalements » (`#sigRetourBtn`, en bas à
  gauche — la droite est aux commandes de l'élève) reste visible sur TOUT écran
  autre que celui du professeur : le rejeu peut mener aux résultats, puis à
  « Autre exercice », et la sortie doit suivre. `show()` règle sa visibilité,
  comme il règle celle de la barre de l'élève.
* **`retourSignalements()` ne relit PAS la base.** Relue, la liste passerait par
  « Chargement… », vide, et la hauteur retenue tomberait sur une page sans
  hauteur. Elle se redessine depuis `mesSignalements`, et le défilement se pose
  en `instant` — `show()` vient de lancer un défilement DOUX vers le haut,
  qu'un défilement immédiat annule ; on le redit à l'image suivante. Le retour
  lève `REJEU`.
* **La copie d'écran s'ouvre PAR-DESSUS la liste** (`#sigCapModal`, la famille
  `.notes-modal`), et non plus dépliée dans la carte : dépliée, elle poussait
  toute la liste vers le bas et n'avait aucun geste de sortie. Posée au-dessus,
  la liste ne bouge pas ; « Retour aux signalements », Échap ou un clic à côté
  la referment. `overscroll-behavior:contain` empêche la molette, arrivée au
  bout de l'image, de faire défiler la liste dessous.

En Terminale, « Voir l'énoncé complet » d'un devoir sur papier passe par le même
verrou et le même écran-photo : son bouton dit maintenant « Retour aux
signalements » et y ramène au même endroit (`dmeRetour()` sans contexte
d'élève) ; le bouton flottant s'y efface, l'écran ayant déjà le sien.

`var sigRetour` et non `let` : `show()` le lit, et `show()` tourne dès le
démarrage — un `let` pas encore atteint y lèverait une erreur.

Le banc navigateur le tient (« 6 septies quinquies bis ») sur les trois niveaux,
avec un instantané RÉEL de l'exercice témoin, et ses deux bords préalables : la
liste doit avoir été DÉFILÉE avant (une hauteur 0 rendue à 0 ne prouve rien), et
le rejeu doit avoir réellement ouvert un écran d'exercice (un rejeu refusé
laisse la page sur la liste, et le retour y paraîtrait parfait).

**Les nouveaux signalements s'annoncent à l'ENTRÉE, niveau par niveau.**
Demande de Turquet (octobre 2026) : « quand je rentre sur mon compte prof, me
signaler s'il y a des nouveaux signalements d'élèves et dans quels niveaux ».
C'est `prof.html` qui le fait — la porte unique des trois tableaux de bord, la
seule qui voie les trois tables. Dès que les niveaux s'affichent (mot de passe
accepté, ou session reprise au retour d'un niveau), `compterSignalements()`
compte les lignes **non lues** (`lu = false`, ce que la pastille de l'onglet
compte déjà dans chaque niveau, et que « Marquer lu » et « Répondre » posent)
de `signalements_2nde`, `signalements_1ere` et `signalements` : une phrase
au-dessus des cartes (« 📣 3 nouveaux signalements d'élèves : Seconde (2),
Terminale (1). »), et une pastille rouge sur la carte de chaque niveau concerné.
**On COMPTE, on ne lit pas** : `select('id', {count:'exact', head:true})` —
Supabase coupe en silence à 1000 lignes, un compte est juste. Le double
(`tests/faux-supabase.js`) a appris à le rendre, comme PostgREST : le nombre
avant toute plage, et aucune ligne avec `head`.
**Un niveau dont la lecture échoue le DIT** (« Signalements non chargés
(connexion) : … ») : un « aucun » posé sur une erreur serait un mensonge
rassurant. Rien ne change dans la base : seule la session du professeur lit
ces tables, et c'est elle qui vient d'être reconnue.
Le banc navigateur le tient sur chaque niveau, dans la visite de `prof.html` :
deux non lus et un LU semés dans la table du niveau — l'annonce doit dire
« (2) », pas « (3) » —, la pastille sur SA carte seulement ; puis l'autre bord,
tout lu : « Aucun nouveau signalement d'élève. », sans pastille.

**La case où l'élève ÉCRIT ne se colore pas.** Décision de Turquet (août
2026) : en SOUTIEN, une case ne devient ni rouge ni bleue tant qu'il y écrit.
Elle attend qu'il la QUITTE — case suivante, clic ailleurs — ou qu'il vérifie.
Colorée à la frappe, elle déclare fausse une réponse qu'il n'a pas fini
d'écrire : « 1 » rougit le temps qu'on tape « 12 », et l'élève apprend à se
méfier d'une couleur qui ment.
**UN SEUL ENDROIT, ET IL NE CONNAÎT AUCUN EXERCICE.** Les corrections en direct
sont des dizaines, réparties dans les trois fichiers, et chacune juge l'écran
ENTIER sans savoir quelle case porte le curseur : les rebrancher une par une
aurait laissé dehors celles qu'on ajoutera demain. Le garde SURVEILLE donc la
case qui a le curseur, lui RETIRE toute couleur qui s'y pose, et la REPOSE
telle quelle à la sortie — la couleur reposée est celle que la correction avait
CALCULÉE, donc aucune correction ne tourne deux fois et le verdict ne peut pas
diverger de celui de la frappe. Le motif existait déjà, dans le moteur de fiche
de la Terminale (`F.mf` : `focusout` juge, `input` ne re-juge qu'une case déjà
marquée) — une leçon apprise dans un coin qui n'avait pas gagné les autres,
encore.
**Et c'est un OBSERVATEUR, pas une micro-tâche après la frappe.** Le premier jet
effaçait la couleur juste après l'événement, en supposant que la correction
avait déjà peint. Beaucoup peignent en effet tout de suite — mais pas toutes :
certaines passent par un minuteur, et leur couleur arrivait APRÈS le ménage. Le
banc NAVIGATEUR l'a montré du premier coup sur {image-nombre} (la case restait
rouge sous les doigts) pendant que jsdom, où la correction d'essai peint
synchroniquement, passait au vert : **le contrôle jsdom disait vrai sur son
propre montage et faux sur la page.** On ne suppose plus rien du MOMENT.
**Trois bords, et n'en tenir qu'un ne tient rien** : une case DÉJÀ jugée quand
on y entre se re-juge à chaque frappe (sinon l'élève qui corrige son rouge
devrait cliquer ailleurs pour savoir s'il a réussi) ; la couleur retenue SE
PÉRIME quand la correction efface sans repeindre — l'élève a vidé sa case —, un
compteur distinguant cet effacement-là de celui que le garde vient de faire ;
et la VÉRIFICATION passe outre. Ce dernier a DEUX chemins : un clic sur
« Vérifier » donne le focus au bouton, donc le garde rend la main de lui-même,
mais la touche ENTRÉE ne déplace rien — le calcul mental et les opérations
posées valident ainsi — et le garde y rend la main explicitement ; le mode et
`test.locked` sont en plus relus À CHAQUE observation, si bien qu'une
vérification qui verrouille l'écran reprend la main au milieu de la
surveillance.
Le garde est le **même texte dans les trois fichiers**, comparé bloc à bloc par
un contrôle. Les champs mathématiques n'étaient déjà colorés qu'à la sortie
(la greffe MathLive appelle `dexpLiveCheck` sur `focusout`) : le garde est
inerte pour eux, et c'est le signe qu'il dit la même chose qu'eux.
Deux bancs, et ils ne voient pas la même chose. Le PRINCIPAL pose une case
d'essai et une correction d'essai — il n'ouvre aucun exercice, exprès : le garde
agit sur le RÉSULTAT de n'importe quelle correction, pas sur son branchement. Le
NAVIGATEUR, lui, TAPE dans un vrai exercice (déclaré par niveau dans
`tests/profils.js`, `gardeSaisie`) et exige qu'une couleur ait bien été CALCULÉE
— sans quoi il resterait vert sur une case que personne ne juge, en parlant
d'autre chose. Un piège de banc s'y est montré : mesurer avec un `setTimeout`
laissait tourner les minuteurs des contrôles précédents, l'un d'eux volait le
focus de la case d'essai, le garde croyait qu'on la quittait — et la mesure
accusait la page. On avance d'une MICRO-tâche.

**Puis la case ROUGE que l'élève modifie a PERDU SON ROUGE à la première
frappe.** Décision de Turquet (novembre 2026) : « pour tous les exercices en
mode soutien, quand une case est rouge et que l'élève la modifie, enlever le
rouge de la case. » Jusque-là, le premier bord du garde disait le contraire :
une case déjà jugée n'était pas surveillée, elle se re-jugeait à chaque frappe,
et restait rouge tant que la réponse n'était pas juste — « 1 » restait rouge le
temps qu'on tape « 12 », exactement ce que le garde interdit aux cases vierges.
Le bord est renversé pour le rouge seul : une case déjà JUSTE se re-juge
toujours sous les doigts (elle est d'ailleurs presque toujours désactivée en
soutien). Trois choix, chacun motivé. Le rouge se lève sur « input », jamais sur
la touche seule : une touche peut ne rien changer à la case (une lettre dans une
case de chiffres), et un rouge levé pour rien laisserait une réponse fausse sans
couleur. Rien n'est retenu à la levée : le rouge parlait d'une réponse qui
n'existe plus, et si personne ne rejuge la case — une correction qui n'écoute
que « Vérifier » — elle reste sans couleur jusqu'à la vérification, plutôt que
de reposer en sortant le rouge d'une autre réponse ; si la correction rejuge,
c'est elle que le garde retient et repose à la sortie, comme pour une case
vierge. Et la levée RÉARME le garde : quand le verdict est arrivé sous un
curseur qui attendait (le bord « sans frappe »), le garde avait rendu la main,
et sans réarmement la case corrigée ensuite serait restée rouge. L'entrée dans
une case rouge l'arme aussi désormais, pour qu'une correction branchée sur
« keydown » — qui peint avant « input » — soit retenue plutôt que montrée. La
bulle « Comprendre mon erreur » s'éteint au même geste (`bexpCorrige`, sur
« input »), et le moteur de fiche de la Terminale, qui ne re-jugeait en direct
qu'une case déjà marquée, reçoit l'« input » APRÈS le garde (capture sur le
document) : il ne trouve plus de marque, et attend la sortie. Les deux bancs
ont suivi : le principal mesure la levée (rien pendant la frappe, « ok »
retenu, « ok » à la sortie), la case juste qui se re-juge toujours, la levée
sans juge (rien reposé) et le réarmement ; le navigateur obtient d'abord un
rouge GARANTI (« 9 » puis « 4 »), frappe dedans, lit l'absence de couleur et la
couleur retenue, puis Tab la fait revenir. Le garde reste le même texte dans
les trois fichiers (`gardeLeverRouge`).

**La case rouge propose de COMPRENDRE l'erreur — et l'explication ne part que
sur un clic.** Demande de Turquet (septembre 2026) : en soutien, quand une case
devient rouge, expliquer l'erreur à l'aide de l'IA, dans une bulle, sans donner
la réponse. La bulle « 💡 Comprendre mon erreur » paraît quand l'élève QUITTE
une case comptée fausse — le moment où le garde de la saisie pose la couleur —
et l'appel au modèle n'a lieu QUE si l'élève clique : automatique, il aurait
coûté un appel par case rouge et répondu avec des secondes de retard, quand
l'élève est déjà ailleurs.
**UN SEUL ENDROIT, ET IL NE CONNAÎT AUCUN EXERCICE** — le motif du garde : un
écouteur `focusout` en phase de BULLE, donc après le garde (qui repose la
couleur en phase de capture) et après les corrections attachées au champ ; un
exercice ajouté demain est couvert sans rien déclarer. Les corrections qui
peignent APRÈS la sortie — le minuteur que la Première pose sur `focusout` —
sont rattrapées par un second regard, un instant plus tard.
**La bulle fut FIXE en bas à droite, au-dessus des commandes** — jusqu'à ce
que Turquet la demande à CÔTÉ de la case (paragraphe ci-dessous) ; l'objection
qui l'avait mise au coin, elle, n'a pas été abandonnée mais tenue autrement.
Ancrée n'importe où, elle aurait recouvert la case d'EN DESSOUS — le
dénominateur d'une fraction, la rangée suivante d'un tableau — et le clic de
l'élève serait parti dans la bulle : la leçon du pavé numérique, qui ne
recouvre ni la case qu'on remplit ni les commandes du bas. Elle s'efface quand
l'élève REPREND sa case — il corrige, elle reviendra s'il ressort en faux — et
jamais quand il passe simplement à la case suivante : quitter une case, c'est
presque toujours en prendre une autre, et la bulle s'éteindrait au moment
précis où elle vient de naître.
**Le verdict reste celui de la PAGE, le modèle ne fait qu'EXPLIQUER** — la
doctrine du juge, prise du bon côté : la case est rouge parce que la correction
locale l'a jugée, et rien de ce que dit le modèle ne change une couleur ni une
note. Le contexte part par la voie du Conseil (`conseilCtxCourant` +
`lancerConseil`, donc `LANGUE_SIMPLE` et les clauses existantes), enrichi de la
SAISIE fautive — le libellé pour une liste, jamais la valeur interne — et de
l'ordre de ne JAMAIS donner la réponse : le contexte seul serait pire que pas
de contexte du tout. Le bloc est le MÊME TEXTE dans les trois fichiers ; seul
l'adaptateur `bexpLancer` diverge, VOLONTAIREMENT (la signature de
`lancerConseil` n'est pas la même selon les niveaux), et un contrôle exige
qu'il passe par `lancerConseil` — un appel qui partirait tout seul perdrait les
garde-fous du Conseil sans que rien ne le dise. Jamais en entraînement, jamais
sur un écran verrouillé, jamais sur une case remplie par la page (`sol`).
Deux bancs, la répartition habituelle : jsdom pose la case d'essai du garde,
ENVELOPPE l'invoke du double pour lire ce qui part vraiment — l'action, la
saisie, la clause — et le rend en sortant (le piège documenté du `sb` volé) ;
le navigateur mesure la bulle au RECTANGLE — jamais à la propriété `hidden` —
sur la case témoin du garde quittée FAUSSE (deux chiffres différents ne
peuvent pas être justes tous les deux dans la même case : le rouge est
GARANTI, jamais intermittent), clique le vrai bouton, lit la réponse du double
et vérifie qu'elle ne recouvre pas les commandes du bas. Sept sabotages,
chacun rougissant en nommant son défaut — dont un que seul le navigateur
voit : la bulle descendue sur les commandes, où le clic d'à côté part dans la
bulle et le bouton devient incliquable.

**Puis la bulle est venue À CÔTÉ de la case, une flèche pointée sur elle.**
Demande de Turquet (septembre 2026) : « en mode soutien, il faudrait que la
bulle qui apparaît "comprendre mon erreur" quand une case est rouge soit à
côté de la case avec une flèche vers cette case. » C'est un RENVERSEMENT du
coin fixe, et l'objection qui l'y avait mise reste VRAIE — ancrée n'importe
où, la bulle recouvre la case d'EN DESSOUS et le clic de l'élève part
dedans, la leçon du pavé numérique. **Elle est donc tenue AUTREMENT, pas
abandonnée** : `bexpPlacer` essaie les quatre côtés dans l'ordre — droite,
gauche, dessus, dessous —, la zone testée COMPRENANT la flèche, et ne retient
que le premier qui ne chevauche AUCUNE autre case de l'écran ni les commandes
du bas. Faute de place, le coin d'avant, et alors SANS flèche : une flèche qui
ne désigne rien mentirait. La flèche est DEUX triangles — le cadre, puis le
fond posé 2 px en dedans pour couvrir la couture — et sa pointe suit le CENTRE
de la case, bornée à 18 px des coins arrondis. La bulle se replace au
défilement (écouté en CAPTURE : un conteneur qui défile ne lève rien sur la
fenêtre), au redimensionnement, et quand la réponse du modèle la fait GRANDIR
(`ResizeObserver`).
**UN SEUL BORD PAR AXE, et c'est la leçon que seul le navigateur a pu
donner** : vider une propriété en ligne (`b.style.right=''`) ne la retire
pas — elle rend la main à la FEUILLE DE STYLES, qui repose `right:16px` et
`bottom:92px`. Les deux bords posés, le navigateur ÉTIRE la boîte — 360×488 au
lieu de 288×69 —, sa taille change donc avec sa place, l'observateur de taille
rappelle le placement, aucun côté ne tient plus à cette taille, retour au coin
où elle redevient petite : la boucle tournait sans fin. Playwright l'a nommée
(« element is not stable ») et la sonde l'a chiffrée ; on écrit `'auto'`, et un
bord du banc jsdom l'y retient désormais, où il coûte une ligne.
**Deux bancs, la répartition habituelle** : jsdom mesure le CHOIX — il n'a
aucune mise en page, mais un rectangle POSÉ À LA MAIN se juge exactement comme
un vrai, et l'obstacle de chaque tour est placé pour écarter UN SEUL candidat,
sans quoi le contrôle passerait sans dire lequel il mesure ; le NAVIGATEUR
mesure le RENDU — la flèche dessinée à deux encres, sa pointe LUE sur le
pseudo-élément à moins de 8 px de la case et sur son CENTRE, et aucune autre
case recouverte, l'objection du coin fixe tenue par la mesure. La sonde a relevé les côtés réellement employés
sur les 45 exercices de la Seconde : gauche 9, droite 10, dessus 7 — jamais le
dessous, et jamais le COIN.
**Dix-huit sabotages, seize rougissant en nommant leur défaut** — treize au
banc jsdom, cinq au navigateur —, et les deux verts ont chacun appris quelque
chose. Le premier a nommé un TROU DU CONTRÔLE : la pointe était recalculée
depuis `--bexp-fx` et le rectangle de la bulle, c'est-à-dire sa propre
arithmétique, si bien que le « - 10px » retiré de la feuille de styles
déplaçait la flèche sans rien faire rougir ; elle se lit désormais sur le
décalage EN USAGE du pseudo-élément, et le bord « dans l'étendue de la case »
— trop lâche, une pointe déplacée de 10 px tombe encore sur une case de
40 px — est devenu le CENTRE à 3 px près, sauf quand fx a été borné pour
rester hors des coins arrondis. Le second, lui, disait vrai : retirer l'appel
à `bexpPlacer` au moment où la bulle paraît ne change rien parce que
l'observateur de TAILLE couvre le même instant — mesuré en le débranchant à
son tour, et la bulle retombe alors au coin. L'appel reste : il est le chemin
lisible, et le seul là où `ResizeObserver` manque.
**Et le garde de l'ancre a perdu une moitié REDONDANTE** : `Node.contains` est
vrai pour l'élément lui-même, donc `e===anc ||` ne filtrait rien — le sabotage
l'a montré en restant vert, quand retirer le garde ENTIER rougit (« obstacles
comptés : 4 sans l'ancre, 4 avec »). Ce n'est pas un garde-fou mort de plus :
la propriété est tenue, par l'autre moitié, une opérande plus loin.

**Puis la bulle GLISSE, et se RESSERRE plutôt que de retourner au coin.**
Signalé par Turquet (septembre 2026) : « quand une case est rouge, le premier
"comprendre mon erreur" s'affiche en bas à droite et pas à côté de la case
rouge ». Le coin est le REPLI documenté du paragraphe ci-dessus, et il tombait
bien trop souvent : la sonde a compté **25 à 29 replis sur 207 bulles** en
Seconde (1366 × 768), dont les quatre dernières cases du 2.2.1 et du 2.3.1 —
deux des exercices les plus faits.
**LA MESURE A ÉTÉ FAITE AVANT DE TOUCHER À QUOI QUE CE SOIT, et elle a
corrigé le diagnostic** : le repli n'est PAS lié au « premier ». Une page
NEUVE par exercice donne exactement les mêmes côtés qu'une séance déjà
commencée, la bulle recréée à chaque fois aussi — ce n'est donc pas la
création de l'élément, ni l'observateur de taille, ni un état qui traîne :
c'est de la GÉOMÉTRIE, et le repli tombe sur les cases serrées, où qu'elles
soient dans la séance. Le dire vaut mieux que de le taire : « le premier »
reste inexpliqué, et c'est le repli lui-même qui a été corrigé.
**DEUX CAUSES, ET N'EN TENIR QU'UNE NE TIENT RIEN.**
· La bulle était forcée d'être CENTRÉE sur sa case : un obstacle qui mordait
  de deux pixels suffisait à perdre le côté entier. Elle GLISSE désormais le
  long du côté (`bexpGlissades`, pas de 6 px, la centrée d'abord puis de part
  et d'autre), tant que la flèche atteint encore le centre de la case — la
  plage est exactement la portée de la flèche, `[centre − D + 18, centre −
  18]`. Onze replis sur vingt-neuf n'avaient pas d'autre cause.
· Une chaîne de cases n'offre NULLE PART 288 px de libre — mesuré case par
  case : à côté du `a4n` du 2.2.1, seul un rectangle de 96 × 44 tient. Faute
  de place à sa taille normale, la bulle se RESSERRE donc (`bexp-mini`, même
  texte, 187 × 39 mesurés) et reste à côté de la case, flèche comprise, avant
  de renoncer. Neuf replis de plus disparaissent.
**Le coin reste, et c'est honnête** : sur les tableaux les plus denses il n'y
a de place pour rien, même resserré. Après correction : **7 replis sur 198 à
1366 × 768, 2 sur 211 à 1920 × 1080** — contre 25 à 29 avant.
**Et le format resserré ne fait pas boucler l'observateur de taille** — le
piège payé sur `right`/`bottom` : `bexpPlacer` repart TOUJOURS de la taille
normale (la classe retirée d'entrée), si bien que le choix ne dépend que de la
case et des obstacles, jamais de l'état où la bulle se trouvait. Le placement
est donc déterministe, l'observateur retombe sur la même conclusion, et la
taille finale ne change plus.
**UN QUATORZIÈME GARDE-FOU MORT y a été écrit, puis retiré** : le
`Math.min/max` qui bornait le décalage de la flèche à 18 px des coins
n'écartait plus rien — la plage du glissement EST cette borne, donc
`f = centre − y` y tombe par construction. Le retirer a rendu le sabotage
« le glissement dépasse la portée » VISIBLE (la flèche sort de la bulle,
`fx: -18px`) là où le garde le masquait.
Cinq sabotages au banc jsdom, chacun rougissant en nommant son défaut — le
glissement débranché (« elle change de côté au lieu de glisser »), le format
resserré débranché, le coin qui garde le format resserré, la flèche qui ne
suit plus le centre, et le glissement hors portée. Ce dernier n'est devenu
atteignable qu'en resserrant l'obstacle du banc : posé trop grand, il bloquait
aussi les places hors portée, et le sabotage restait vert en parlant d'autre
chose.

**Puis la VÉRIFICATION a levé la bulle — et c'est la partie Algorithmique qui
l'a montré.** Demande de Turquet (septembre 2026) : « en mode soutien pour la
partie algorithme en seconde je veux qu'il y ait des bulles qui apparaissent
dès qu'une case est fausse, comme ça devrait être la règle pour tous les
exercices ». La bulle ne paraissait qu'à la SORTIE d'une case — le moment où
le garde de la saisie pose la couleur — or un exercice SANS correction en
direct ne peint qu'au clic sur « Vérifier », et l'élève n'y quitte alors
aucune case : les HUIT exercices Python de la Seconde n'en voyaient JAMAIS une
seule, non plus que la lecture graphique, les antécédents, la définition ou
l'écriture des solutions — les seize `kind` que `soutienEnDirect.sans`
déclare. Le défaut vivait exactement dans l'angle mort du contrôle, qui posait
sa case d'essai et la QUITTAIT.
**UN SEUL ENDROIT, ET IL NE CONNAÎT AUCUN EXERCICE** — le motif du garde, tenu
une fois de plus : un observateur de classes posé sur le document, et dès
qu'une correction laisse une case FAUSSE, la bulle se pose sur la PREMIÈRE
d'entre elles. Il n'y avait PAS d'entonnoir de vérification à greffer —
`soutienAgain` n'en sert que dix-neuf sur quarante-six, et les Python écrivent
chacun leur message pour compter les cases vides —, et une liste d'appels à
tenir aurait laissé dehors l'exercice qu'on ajoutera demain.
**LE MOMENT SE RECONNAÎT SANS CONNAÎTRE AUCUN EXERCICE** : une correction en
direct tourne pendant que l'élève ÉCRIT — l'événement qui la déclenche part de
la case qui porte le curseur —, une vérification tourne quand il a quitté ses
cases, le clic parti sur un bouton. Tant qu'une case de l'écran porte le
curseur, on ne lève donc rien : c'est le domaine du garde, et la sortie de
case s'en charge. Deux autres bords, et n'en tenir qu'un ne tient rien : seules
comptent les cases que la correction vient de TOUCHER — une case rouge que
personne ne vient de regarder n'appelle rien, et une correction qui ne repeint
qu'une case ne fait donc pas surgir de bulle à l'autre bout de l'écran — et une
bulle DÉJÀ ouverte sur une case ENCORE fausse ne saute pas ailleurs : elle
emporterait l'explication que l'élève est en train de lire.
**ET ELLE S'EFFACE QUAND IL MODIFIE SA CASE, PLUS QUAND IL Y ENTRE.** C'est un
renversement, et c'est la demande qui l'exige : après une vérification, la page
pose ELLE-MÊME le curseur dans la première case rouge (`soutienAgain`, et les
Python font de même, 40 ms plus tard). L'ancienne règle éteignait donc la bulle
au moment précis où elle venait de naître, sans qu'aucune erreur ne le dise.
Reprendre sa case, c'est la CORRIGER : une frappe, un choix dans une liste — la
promesse ne change pas, elle revient s'il ressort en faux ou à la vérification
suivante. Les deux bancs ont RETOURNÉ leur contrôle plutôt que de le retirer.
**Et une ZONE DE TEXTE est une case comme une autre** : `bexpCible` ne
connaissait que les champs et les listes, quand {python-afficher-variable} et
{python-print} font écrire le programme dans un `textarea` que la correction
peint `bad` — deux exercices sur huit seraient restés dehors même une fois le
moment trouvé.
**Et les BOUTONS de l'écran sont devenus des obstacles** : la bulle paraît
maintenant au moment précis où la rangée d'actions dit « Revérifier », et posée
dessus elle rendrait incliquable le bouton dont l'élève a besoin — la leçon du
pavé numérique, au même endroit. Le coût est MESURÉ plutôt que supposé : sur
les deux écrans témoins du banc navigateur, la bulle trouve toujours un côté et
ne retombe pas au coin.
**Le bloc est le MÊME TEXTE dans les trois fichiers**, comparé au caractère
près : la règle vaut donc pour les trois niveaux, ce que « pour tous les
exercices » demandait.
Deux bancs, la répartition habituelle : jsdom mesure le MÉCANISME sur des cases
posées à la main — une liste, une zone de texte et un champ, les quatre bords,
et les trois refus (copie juste, entraînement, écran verrouillé) — ; le
NAVIGATEUR mesure le GESTE sur le 5.1, déclaré par `bulleVerification` dans
`tests/profils.js` : une copie fausse choisie dans les vraies listes, un vrai
clic sur « Vérifier », la bulle au RECTANGLE — jamais à la propriété `hidden` —
et le bord que lui seul voit : la page pose le curseur dans la case rouge, et
la bulle y SURVIT.
Onze sabotages, chacun rougissant en nommant son défaut — neuf au banc jsdom
(l'observateur débranché, n'importe quelle case rouge au lieu de celles que la
correction a touchées, la bulle qui saute, le garde « l'élève écrit » retiré,
la zone de texte sortie des cibles, le mode et le verrou non relus, la DERNIÈRE
case fausse au lieu de la première, entrer qui efface à nouveau, modifier qui
n'efface plus) et deux au navigateur, dont celui qui nomme le défaut d'origine
en toutes lettres : « la bulle s'est éteinte au moment où la page a posé le
curseur ».

**Et une CASE À COCHER est une case comme une autre.** Demande de Turquet
(septembre 2026) : « faire aussi la bulle pour le 6.14 ».
{suite-vocabulaire} répond par des `<span role="checkbox">` — ni un champ, ni
une liste, ni une zone de texte —, et `bexpCible` ne connaissait que ces
trois-là : la bulle n'y paraissait JAMAIS, à aucun moment. C'est le manque de
la zone de texte des Python, une FAMILLE DE RÉPONSES plus loin.
**TROIS ENDROITS BOUGENT ENSEMBLE, ET N'EN TENIR QU'UN NE TIENT RIEN.**
· La CIBLE : c'est le RÔLE qui désigne une case à cocher (`role="checkbox"`),
  jamais une classe propre à un exercice — la bulle ne connaît aucun exercice,
  et {suite-vocabulaire} n'est nommé nulle part dans son bloc.
· La SAISIE : un `<span>` n'a pas de `.value`, et sans cette moitié la bulle
  enverrait au modèle une saisie VIDE en lui demandant d'expliquer l'erreur.
  Elle lit donc le LIBELLÉ — « Croissante. », la règle du badge de
  `corrChoix` —, la COCHE retirée : celle-ci est un ornement (`aria-hidden`)
  dont le texte ne dit rien, ✓ ou rien du tout selon la feuille de styles.
· Les OBSTACLES : les trois choix d'un groupe vivent sur UNE rangée, et une
  bulle posée sur la case d'à côté rendrait incliquable celle que l'élève doit
  corriger — la leçon du pavé numérique, au même endroit. Le garde de l'ancre
  (`contains`) écarte en effet la RANGÉE entière, donc sans ce bord la place
  de ses voisines redevient libre.
**LA RANGÉE N'EST PAS UNE CIBLE, et c'est le bord silencieux** : elle porte
elle aussi le verdict du groupe — `svqPeindre` peint le `<div>` ET la case — et
elle PRÉCÈDE la case dans le document, donc c'est elle que la bulle
choisirait, flèche pointée sur trois choix à la fois. Le RÔLE la départage :
un conteneur n'en a pas.
**Et le contexte dit COCHER, non « écrire »** : « l'élève vient d'écrire
"Croissante." » ferait parler le modèle d'une saisie qui n'a jamais eu lieu, et
il répondrait à côté. La clause de secret ne bouge pas — elle nomme seulement
l'autre façon de livrer la réponse (« la case à cocher » au lieu de « la valeur
à écrire dans cette case »).
**Le bloc est le MÊME TEXTE dans les trois fichiers**, comparé au caractère
près : la Seconde et la Première ne posent aujourd'hui aucun `role="checkbox"`
(mesuré : 0 dans les deux fichiers), le changement y est donc inerte — et
c'est le signe qu'il ne connaît aucun exercice, pas une raison de ne l'écrire
qu'en Terminale.
Deux bancs, la répartition habituelle : jsdom mesure le MÉCANISME sur une case
posée à la main DANS sa rangée — la cible, le libellé la coche retirée, le
contexte, et l'obstacle par la GÉOMÉTRIE seule (sans la case à cocher la bulle
est à droite, avec elle à gauche) ; le NAVIGATEUR mesure le GESTE sur le 6.14
même — le mode soutien, la case cochée à tort, un vrai clic sur « Vérifier »,
la bulle au RECTANGLE (jamais à la propriété `hidden`) et sa pointe LUE sur le
décalage EN USAGE du pseudo-élément, à moins de 8 px de la case et sur son
CENTRE.
**ET CE QUE LA MESURE A MONTRÉ VAUT D'ÊTRE DIT** : sur cet écran la bulle se
pose à GAUCHE du groupe, c'est-à-dire SUR le quadrillage — un dessin n'est pas
une case, donc pas un obstacle. Les trois choix d'un groupe prennent toute la
largeur de la fiche, et il n'y a nulle part ailleurs les 288 px qu'il faut.
Faire du dessin un obstacle renverrait la bulle au COIN, où sa flèche ne
désigne plus rien, et toucherait les quinze exercices à dessin des trois
niveaux : c'est une décision à prendre, pas une correction technique.
**Sept sabotages, chacun rougissant en nommant son défaut** — le rôle retiré de
`bexpCible` (quatre rouges d'un coup : la bulle ne se pose plus, la saisie part
vide, le contexte reparle d'écrire), le libellé perdu parce qu'on relit
`.value` sur un `<span>`, la coche laissée dans le libellé
(« ☑Croissante. »), la RANGÉE rendue cible elle aussi (« ancrée sur la rangée
entière : true »), les cases à cocher retirées de la requête des obstacles (la
bulle repasse à droite, sur la case d'à côté), le contexte qui dit « écrire »
devant une case qu'on coche, et la clause de secret retirée.
**Et le premier sabotage a montré un DÉTAIL DE MESSAGE qui ne nommait rien** :
« ancrée sur la rangée entière : false » est vrai des deux défauts opposés — la
bulle posée sur la rangée, et la bulle qui ne se pose nulle part. Le détail dit
les DEUX états désormais (« sur la rangée : false, sur la case : false »), et le
sabotage qui débranche la cible se distingue de celui qui déplace l'ancre.

**Puis la bulle a SUIVI la case que l'élève regarde — et le garde a rendu la
main à la VÉRIFICATION.** Signalé par Turquet (septembre 2026) : « pourquoi en
terminale dans l'exercice 3.2 n'y a-t-il pas de bulle quand la case donnant la
limite est fausse ? » Deux causes, et n'en tenir qu'une ne tient rien.
· **Une vérification ne levait qu'UNE bulle, sur la PREMIÈRE case fausse dans
  l'ordre du document.** C'est la règle qui protège l'explication qu'on est en
  train de lire — une bulle ouverte sur une case encore fausse ne saute pas
  ailleurs — mais une question du 3.2 porte jusqu'à DOUZE cases sur quatre cas
  (la limite, le type, l'équation), et la première fausse est presque toujours
  une autre que celle qu'on regarde : l'élève qui voyait SA limite rouge n'avait
  rien à cliquer à côté d'elle. La bulle SUIT désormais la case qu'il entre —
  un écouteur `focusin`, en phase de bulle comme le reste du bloc, qui ne
  déplace rien pour une case JUSTE ni pour un clic DANS la bulle : elle
  emporterait l'explication en cours de lecture.
· **Le garde de la saisie ravalait la couleur de la VÉRIFICATION.** `checkLG`
  peint APRÈS un `await sb.functions.invoke` — la relecture du modèle —, si bien
  que l'élève a tout le temps de poser son curseur dans la case en attendant son
  verdict ; le garde voyait alors une couleur se poser sur la case qui porte le
  curseur et la retenait, comme il le fait pour une correction en direct. Or il
  ne doit se taire que pendant que l'élève ÉCRIT : poser le curseur et ATTENDRE
  n'est pas écrire, et une couleur retenue là ne revient qu'à la sortie de la
  case — l'élève, lui, ne voit rien.
**UN SEUL SIGNAL, ET LES DEUX BLOCS LE PARTAGENT** : `saisieCase` retient la
dernière case où quelque chose a été TAPÉ (`input`, `change`, une touche qui
écrit ou efface), et `eleveEcritDans(el)` n'est vrai que si cette case est aussi
celle qui porte le curseur. Le garde y rend la main, la bulle y renonce — deux
définitions écrites séparément auraient fini par diverger, et l'une des deux
aurait repris le défaut de l'autre. Il vit DANS le bloc du garde, donc le
contrôle d'identité qui compare les trois fichiers au caractère près le couvre
sans rien avoir à déclarer.
**ET LA TERMINALE NE DÉCLARAIT AUCUN TÉMOIN — c'est dans cet angle mort que le
défaut a vécu.** `bulleVerification` n'existait que pour la Seconde : la section
du banc navigateur s'affichait « non applicable », et la bulle n'était mesurée
dans un vrai navigateur sur aucun écran de la Terminale. Elle déclare le 3.2,
l'exercice du signalement, et il est le bon témoin pour une seconde raison : ses
cases de limite sont des champs MATHÉMATIQUES, la famille que la Seconde ne pose
pas. Le bord du CURSEUR, lui, se déclare (`curseurPose`) : la Seconde pose
elle-même le curseur dans la première case rouge, la Terminale non — un bord qui
ne s'applique pas se déclare, il ne se retire pas.
**Deux bancs, la répartition habituelle.** jsdom mesure le MÉCANISME sur des
cases posées à la main : le curseur posé SANS frappe ne retient plus la couleur
(le bord neuf du garde), il ne bloque plus la bulle, la bulle SUIT la case
entrée, et une case JUSTE ne la déplace pas. Son bord « pendant que l'élève
écrit, rien ne se lève » a été RETOURNÉ plutôt que retiré : il TAPE désormais
dans la case avant de peindre, sans quoi il mesurait « le curseur est posé » en
croyant mesurer « l'élève écrit ». Le NAVIGATEUR mesure le GESTE sur le 3.2 —
une copie fausse posée dans les vraies cases, un vrai clic sur « Vérifier », la
bulle au RECTANGLE, puis un vrai clic sur la DEUXIÈME case rouge, où la bulle
doit le suivre.
**Six sabotages, cinq rougissant en nommant leur défaut** — le `focusin`
débranché (aux deux bancs : « entrer dans une autre case rouge n'y amène pas la
bulle », puis « posée sur la case cliquée : false » sur la Terminale), la ligne
qui rend la main à la vérification retirée (« une retenue ici, c'est le garde
qui n'a pas rendu la main »), et les DEUX moitiés du signal partagé remises à
`document.activeElement` — chacune casse seule la même propriété, et le dire
vaut mieux que de le taire. **Le sixième est d'abord resté VERT parce qu'il ne
pouvait pas ATTEINDRE sa cible** : la bulle réduite par `max-width:0;height:0`
garde la boîte de son REMBOURRAGE : en `box-sizing:border-box`, une hauteur
nulle ne descend pas sous le rembourrage et le cadre — 23 px de haut, 49 px de
large, l'arithmétique de la feuille de styles —, donc une largeur et une hauteur
NON nulles, et le banc disait vrai. Reposé en `display:none`, il nomme le
vide. Avant de conclure qu'un contrôle ne mesure rien, il faut vérifier que le
sabotage pouvait seulement l'atteindre.
**Et la fusion de `main` a présenté DEUX collisions de la famille, plus une
troisième d'un genre neuf.** `main` avait posé v183 sur la Seconde et v332 sur
la Terminale pendant la préparation de la branche, qui écrivait les mêmes
nombres : deux écritures du MÊME nombre sur la MÊME ligne ne font aucun conflit
textuel, et la fusion serait passée sans un mot. C'est `npm run test:version`
qui les nomme, et la règle tranche sans rien peser — le premier arrivé garde, le
second prend le suivant : v184 et v333, la Première restant à v229 puisque
`main` est à 228. **La troisième est que CLAUDE.md avait été DÉCOUPÉ entre
temps** : la règle y reste, la chronique part dans `docs/journal/`. Le
paragraphe ci-dessus, écrit dans CLAUDE.md avant la fusion, a donc SUIVI — dans
ce fichier, à la suite de la chronique de la bulle qu'il prolonge — et seul son
libellé gagne une ligne dans l'index, la règle valant PARTOUT. Un paragraphe
laissé dans un CLAUDE.md qui ne porte plus la chronique aurait fait regrossir le
fichier au premier exercice ajouté.

**Puis la bulle s'est DÉPLACÉE à la main.** Demande de Turquet (novembre
2026) : « quand une bulle d'aide apparaît à l'écran il faut pouvoir la déplacer
si on le souhaite ». La place que choisit `bexpPlacer` est la meilleure qu'une
GÉOMÉTRIE puisse trouver — aucune case, aucun bouton recouvert — mais pas celle
que l'élève veut : elle peut cacher l'énoncé, la figure, la ligne qu'il relit,
qui ne sont pas des obstacles.
**On la saisit n'importe où, SAUF sur ses boutons** (« 💡 Comprendre mon
erreur » et la croix gardent leur clic), à la souris comme au doigt : un seul
chemin, les événements `pointer`, posés sur le document dans le bloc de la
bulle — le MÊME TEXTE dans les trois fichiers, donc le contrôle d'identité le
couvre sans rien déclarer. Le geste ne commence qu'au-delà de 5 px : un clic qui
tremble n'est pas un glisser. Au doigt, la bulle porte `touch-action:none` (la
page ne défile pas sous elle), sa réponse `pan-y` : une explication longue
défile toujours, et ne se saisit alors que par le cadre.
**DÉPLACÉE, ELLE PERD SA FLÈCHE** — la règle du coin : une pointe qui ne désigne
plus la case mentirait. **Et elle RESTE où l'élève l'a posée** : le défilement,
la réponse du modèle qui la fait grandir (`ResizeObserver`) et un changement de
taille de fenêtre appelaient tous `bexpPlacer`, qui l'aurait ramenée à côté de
la case au premier tour de molette ; posée par l'élève (`bexpDeplacee`), elle
n'est plus que GARDÉE DANS LA FENÊTRE (`bexpBorner`). La promesse tombe avec la
case : refermée, ou rouverte sur une AUTRE case, la bulle reprend sa place à
côté de celle-ci, flèche comprise.
Le banc navigateur fait le VRAI GESTE à la souris, sur la case témoin du garde
(« la bulle « Comprendre mon erreur » se déplace au glisser… ») : un
tremblement de 2 px ne bouge rien, le glisser l'emmène au coin de la fenêtre le
plus éloigné de la case (posée sur la case, elle prendrait le clic suivant du
banc), la flèche disparaît, et un défilement puis un `resize` la laissent où
elle est. **Un sabotage, rouge en nommant son défaut** : la garde
`bexpDeplacee` retirée de `bexpPlacer`, la bulle revient à côté de la case au
défilement (« reste : l 831, t 592, cote droite »).

**Puis la bulle a montré sa POIGNÉE.** Demande de Turquet (novembre 2026),
le jour même : « ajoute un petit signe pour montrer qu'on peut la déplacer ».
La main du curseur ne se voit qu'au SURVOL, et au doigt jamais : rien ne
disait à l'élève que la bulle se prend. Six points (⠿) dans le coin haut gauche,
à l'encre du cadre, en miroir de la croix — un SIGNE, pas une prise : la bulle
se saisit toujours n'importe où hors de ses boutons, donc la poignée est muette
pour un lecteur d'écran (`aria-hidden`), et son `title` le dit à la souris. Le
rembourrage de gauche a grandi d'autant (26 px, 18 px resserrée) pour que le
texte ne passe pas dessous ; le choix de la place, lui, mesure la bulle telle
qu'elle est et n'a rien à savoir.
Le banc navigateur exige qu'elle se VOIE — un rectangle dans la bulle, aucun
bouton recouvert, et c'est bien elle que rend `elementFromPoint` en son centre —
et le glisser du contrôle précédent PART D'ELLE : le geste qu'elle promet.

**Puis la bulle a dit OÙ est la case.** Signalé par Turquet (novembre 2026),
capture à l'appui : au 3.10 de la Première, l'élève avait choisi « A » comme
indice de P à la question 3 (P_A(A∩D), il fallait « tout »), et l'explication
parlait de la question 2, « qui n'a aucun rapport ». Rien n'était faux dans le
modèle : `bexpContexte()` lui envoyait le contexte de TOUTE la fiche (huit
questions à l'écran ensemble) et une seule phrase, « l'élève vient d'écrire
« A » dans une case fausse » — à lui de deviner laquelle. Il a cherché sur la
fiche où un « A » pouvait être une erreur, a trouvé A2 (l'atelier B, où l'on
attend Ā), et l'a expliquée. Le contexte nomme maintenant la case — son
`aria-label`, le nom qu'elle porte déjà pour les lecteurs d'écran (« question
A3 : indice de P, la condition ou tout ») — et le texte de sa ligne (`li` ou
rangée de tableau), puis demande de n'expliquer que CETTE case. La ligne part
SANS ses champs, ses listes (leurs options listeraient la réponse), ni ce que la
page a écrit comme correction (`.sol`, `.mf-cor`) : décrire la ligne ne doit pas
trahir la clause de secret. C'est dans le bloc commun de la bulle : les trois
niveaux à la fois. Contrôle au banc principal (bulle, point 13) : sur une liste
de deux questions, le contexte nomme la case et la ligne 3, jamais la ligne 2,
ni la correction, ni la case voisine, ni les options. Exécuté dans Chromium sur
le 3.10 : « Cette case est « question A3 : indice de P, la condition ou tout »,
sur la ligne de l'écran qui dit : « 3. Calcule la probabilité que le pot
provienne de la ferme A et ne présente pas de défaut. P( )== » ». Ce qu'aucun
banc ne voit : la réponse du modèle elle-même — une case sans `aria-label` ni
ligne ne gagne rien, et le modèle reste libre de mal lire.

**Puis la bulle a proposé le PAS À PAS.** Demande de Turquet (décembre 2026) :
« en mode soutien, quand un élève se trompe sur une case, proposer aussi un
mode pas à pas : une fenêtre apparaît pour expliquer une méthode plus
détaillée qui permet de trouver le résultat de la case. Par exemple pour
−x + 2x, proposer − … x + 2x, puis les étapes "même signe ou signes
différents", qui existent déjà. » Le bouton « 🪜 Pas à pas » est posé dans la
bulle, à côté de « 💡 Comprendre mon erreur » : il est donc sur TOUTE case
rouge des trois niveaux, sans rien déclarer, et le bloc reste le même texte
dans les trois fichiers. Son clic ouvre `#papFen`, une fenêtre HORS de
l'écran de l'exercice — ses cases ne comptent ni dans la note, ni pour la
confirmation des cases vides, ni pour la bulle —, posée du côté de l'écran où
la case n'est pas (`papPlacer`) : l'élève y écrira le résultat trouvé. Elle se
déplace par sa barre de titre, se ferme à sa croix, à Échap, et quand sa case
disparaît.
**DEUX CONTENUS, ET LE PREMIER N'EST PAS UNE AFFAIRE DE MODÈLE.** Un niveau
peut nommer la méthode d'une case par `papFournir(case)`, hors du bloc : en
Seconde, toute case dont le résultat est la RÉDUCTION de deux termes
semblables — le 7.5 (les deux termes de l'énoncé, ligne qui se réduit), et la
forme réduite des développements 7.9 à 7.17 (dvl, dvo, dvd, dvn, dvm, dvs,
dvr) : les termes développés de même degré, LUS DANS LES CASES DE L'ÉLÈVE et
seulement quand elles sont toutes justes — une erreur en amont n'est pas une
erreur de réduction, et la méthode écrirait des termes qu'il n'a pas encore
trouvés. Le degré est celui de ce qu'il a écrit dans la case rouge (les lots
se lisent dans n'importe quel ordre), sinon celui de la place. `papReduire`
fait alors faire le calcul, UNE étape à la fois, chacune jugée par la page : le
1 caché (« − [1] x + 2x », seulement quand un terme n'a pas de nombre écrit),
puis la règle déjà enseignée par les exercices du bonhomme (`bhdM2HTML`) — même signe ou signes différents,
additionner ou soustraire, le calcul, le signe du plus fort (sauté quand la
somme est nulle), le résultat avec son signe. La conclusion (« Donc −x + 2x =
1x, qui s'écrit x ») n'est écrite qu'une fois le résultat trouvé par l'élève.
Pour toute autre case — et en Première et en Terminale, qui n'ont encore aucun
fournisseur —, la méthode est demandée au modèle par la voie du Conseil
(`bexpLancer`), avec la saisie, la place de la case et l'ordre de ne JAMAIS
écrire le résultat : la dernière étape dit ce qu'il reste à calculer.
**Deux bancs.** jsdom (`pasAPas`, à la suite de la bulle) : le bouton et la
fenêtre hors de l'écran, la demande partie au Conseil avec sa clause, Échap,
le moteur sur −x + 2x (une étape montrée au départ, une étape fausse rouge qui
ne montre rien de plus, la conclusion absente avant le résultat), sur 3 + (−5)
et sur −2x² + 2x², puis les fournisseurs du 7.5 et du 7.10 — rien quand un
terme développé est faux. Le navigateur : le vrai bouton de la bulle sur la
case témoin du garde, la fenêtre visible, dans l'écran, sans recouvrir la case
rouge, et sa croix qui la ferme en laissant la bulle. Ce qu'aucun banc ne voit :
la qualité de la méthode écrite par le modèle, et la fenêtre au doigt (le
pavé des tablettes s'ouvre-t-il sur ses cases ?).

**Puis le pas à pas est devenu des CASES, partout.** Turquet, le lendemain :
« non, pour le mode pas à pas je souhaite une fenêtre avec de nouvelles cases à
compléter pour arriver à compléter la case qui est fausse ». La méthode écrite
par le modèle était une explication de plus ; elle est remplacée, pour toute
case sans fournisseur (les trois niveaux), par un PLAN EN CASES. Le modèle
reçoit le contexte de la bulle (l'écran, la saisie fautive, la place de la
case) sous un marqueur en tête, `PAP_MARQUE` (« MISSION « pas à pas en
cases » »), et répond un JSON : des étapes, chacune une phrase et une ligne à
trous `[[a]]`, la dernière ayant pour case le résultat même de la case rouge.
**Le modèle choisit les étapes, il ne juge rien.** Chaque case numérique ou
algébrique porte le CALCUL qui donne sa réponse (« 3*4-5 », « 2*(x+3) »),
jamais la réponse seule : la page le calcule (`papCompiler`, un petit
calculateur — nombres, + − × ÷, puissances, racine, ln, exp, π, e, inconnues
d'une lettre, multiplication implicite) et compare la saisie de l'élève à
TOUTE écriture égale (`papEgal` : ¾ = 0,75 = 3/4, 2x + 6 = 2(x + 3) vérifié
en huit valeurs de x, une case arrondie à la demi-unité de son dernier
chiffre). C'est la règle « un verdict arithmétique ne se confie pas à un
modèle » (`08-verdicts-et-juges.md`). Seule une case à CHOIX (un signe, une
règle) tient sa bonne réponse du modèle. Les cases sont des champs MathLive
(une division s'y écrit empilée), lus par leur LaTeX (`papNormaliser`).
**Un plan douteux ne se montre pas** (`papPlan`) : JSON illisible, étape sans
case, calcul qui ne se lit pas ou ne se calcule nulle part, choix unique — la
page redemande une fois, puis dit qu'elle n'a pas pu préparer les étapes, avec
« Réessayer ». Une étape juste se fige en bleu et montre la suivante ; une case
fausse rougit avec l'indice du modèle ; à la fin, « Tu as trouvé le résultat
de la case. Écris-le maintenant dans la case rouge » — c'est la case rouge,
jugée par l'exercice, qui reste juge. Le fournisseur de la Seconde (la
réduction de deux termes) passe toujours en premier.
**Un piège de MathLive, vu à la sonde** : il envoie un `input` sur Entrée
(`insertLineBreak`), et les greffes de la page des `input` sans rien changer
— la garde qui lève le rouge « à la frappe » l'effaçait aussitôt posé. Le
rouge ne se lève plus que si la valeur a CHANGÉ depuis le jugement.
**La fonction Edge** reconnaît le marqueur (`PAS_A_PAS`) : sa consigne propre
(`PAP_SYS`, celle du conseil impose « deux ou trois phrases »), aucun
balisage couleur, l'effort de la question d'élève. Elle ne se déploie pas
seule : tant qu'elle ne l'est pas, le plan part sous la consigne du conseil,
à l'effort « low », et peut revenir illisible plus souvent.
**Bancs.** jsdom : la demande (Conseil, marqueur en tête, saisie, « calcul »
exigé), un plan de deux étapes joué case par case (13 rouge avec son indice,
12 bleu et l'étape suivante, un choix faux puis juste, \frac{24}{2} lu comme
12, la fin), aucune réponse attendue écrite dans la fenêtre, le plan illisible
redemandé une fois puis « Réessayer », le calculateur sur douze écritures, et
quatre plans invalides refusés. Navigateur : la fenêtre montre la première
étape et sa case MathLive, « 12 » TAPÉ au clavier dans le vrai MathLive se lit
« 12 », bleuit et montre l'étape suivante. Fonction : le marqueur lu dans les
trois pages part avec `PAP_SYS`, sans balisage, à « medium ». Ce qu'aucun banc
ne voit : la justesse des étapes choisies par le vrai modèle (un plan faux mène
à une valeur que la case rouge refusera), et le geste au doigt.

**Puis une étape de RAPPEL a cessé de faire jeter le plan.** Capture de Turquet
(25 décembre 2026, 10.2 de la Terminale, « u′(x) = 99 ») : « Je n'ai pas réussi
à préparer les étapes de cette case ». La demande réelle de la page, rejouée par
Haiku hors du site : sous `PAP_SYS`, 4 plans sur 4 acceptés ; sous la consigne
du conseil (celle d'une fonction pas redéployée — la notice avait oublié de le
demander), 1 sur 4, les trois refus pour la même raison, une première étape sans
case (« Ici u(x) = 6 × e^x »). `papPlan` garde désormais ces étapes,
`papConstruire` les montre avec la suivante (`montrer`) ; un rappel APRÈS la
dernière case tombe — il écrirait le résultat —, et un plan sans aucune case
reste refusé. La demande exige aussi une case par étape. Deux défauts vus au
passage : la place de la case finissait par « Explique l'erreur », consigne
contraire (`papPlace`, qui lit aussi le texte autour de la case hors `li`/`tr`),
et `dvcTxt` (thème 10) aplatissait 6eˣ/(eˣ + 1) en « 6e^(x)/e^(x) + 1 ».

**Puis le thème 10 de la Terminale s'est passé de l'IA.** Le même message est
revenu quelques heures après (25 décembre 2026, 10.2, troisième parenthèse de
la formule du quotient, « 2 »). Rejouée dix fois avec Haiku sous les deux
consignes, la demande de cette case donnait dix plans acceptés : l'échec du
site n'a PAS été reproduit, et la page ne disait pas pourquoi elle refusait.
Trois réponses. (1) `papFournir` de la Terminale rend un plan tout prêt
(`{plan}`) pour le thème 10 : une dérivée posée a ses étapes à cases (la place
dans la formule, u, puis u′ — l'ordre des facteurs d'un produit est celui de
l'élève), les autres cases les étapes de leur 💡 (`DVCI`) puis la case, jugées
par les juges de l'exercice (`juge`). Restent au modèle les cases de mots, de
lettres, de signe d'un événement et de calcul avec étape (10.4, 10.5).
(2) `papPlan` tolère « u(x) = 3eˣ », un saut de ligne dans un texte, une
virgule de trop, une décimale demandée sur une expression. (3) Un refus porte
sa raison (`papRefus`) : redite au modèle à la seconde demande, montrée en
petit sous le message — la prochaine capture dira la cause.

**Puis la bulle a su DANS QUEL CALCUL est la case, et le pas à pas a dessiné ses
calculs.** Deux captures de Turquet (26 décembre 2026, soutien, thème 10 de la
Terminale, l'étude de x e^(−x²/32)) : devant « 1 − x²/16 = 0 ⟺ x² = 3 », la bulle
demandait « quelle est la dérivée de x² ? », et le pas à pas écrivait « On obtient
x^216 = 1 ». « Corrige dans tout le site ces problèmes. »
(1) `bexpTexteLigne` ne lisait que les `li` et les `tr` : partout ailleurs le
modèle recevait le nom de la case et tout l'exercice, et choisissait lui-même le
calcul à expliquer. `bexpAvant` (bloc commun, rien à déclarer) lui donne ce que
l'écran écrit JUSTE AVANT la case, 420 signes, les autres cases marquées
« [case] », les corrections (`.sol`) absentes ; dans une liste, il ne remonte
pas à la question précédente (le banc l'a refusé au premier essai). (2) `textContent` collait les
étages d'une fraction : `bexpPlat` remet l'écran à plat — une fraction se
reconnaît à sa classe ou à sa forme (deux étages, un trait entre eux) et devient
a/b, un exposant `^( … )`, un indice `_( … )`, une racine `√( … )`, MathLive
compris (où le dénominateur vient avant le numérateur). (3) Au thème 10, la page
connaît l'erreur : `bexpFournir`, pendant de `papFournir`, la dit sans l'IA —
l'erreur reconnue (`dvciDiag`), l'idée, les étapes. (4) `papTexte` LIT le texte
d'une étape (`papMorceaux`) et le dessine (`papDessiner`) : fraction empilée —
cases comprises —, exposant, indice, racine d'un trait, « × », un peu de LaTeX
si le modèle en écrit. Toujours des nœuds, jamais du HTML venu du modèle. Une
barre entre deux mots, une date, « km/h », « m/s » restent du texte. Une étape
de la page garde le HTML de son 💡 (`html:true`, que `papPlan` ne pose jamais).
Dans une liste, `<option>` n'admet que du texte : `papOption` met les exposants
en caractères, une fraction y reste « x²/16 ».
**Bancs.** jsdom : dix écritures dessinées, la place de la case sans la
correction, « x² = 3 » expliqué sans l'IA. Navigateur, section 9, sur CHAQUE
exercice : ce qui précède la première case, celle du milieu et la dernière se
lit, et toute fraction dessinée part comme a/b. Ce qu'aucun banc ne voit : ce
que le vrai modèle répond avec ce contexte.

**`numeros()` ne passe que par trois entonnoirs.** Les références s'écrivent
`{identifiant}` et sont résolues par `cardHTML`, `rappelHTML` et
`conseilCtxCourant` — pas ailleurs. Un libellé posé dans un `innerHTML` par une
fonction de rendu y échappe donc entièrement : « Baisse suivie d'une baisse »
affichait à l'élève « comme dans {diminuer-pourcentage} », accolades comprises,
sur deux étapes. Aucun banc ne pouvait le voir — celui qui existait interdit les
numéros EN DUR, exactement l'inverse. Ça ne s'est vu que sur une capture de
l'écran. Le rendu passe maintenant par `numeros()`, et le banc navigateur
refuse toute accolade `{…}` désignant un exercice connu qui resterait affichée.

**La flèche → passe à la case suivante en fin de saisie — dans TOUS les
exercices.** Demande de Turquet, octobre 2026 : « quand on est sur une case et
que l'on appuie sur → à la fin du texte saisi, passer à la case suivante ou au
bouton Vérifier ; quand on n'est pas à la fin, passer au caractère suivant. »
La règle existait déjà, mais par morceaux : la Terminale la tenait pour ses
champs simples (`navCases`) et pour les cases MathLive de ses fiches
(`creerFicheCases`, `FICHE_ECRANS`) ; la Seconde et la Première pour leurs
seules cases `pm-mf` (`pmAdapter`, sur « move-out »). Partout ailleurs, → en fin
de case ne faisait rien — les champs simples de la Seconde et de la Première
(intervalles, pourcentages, tableaux…), les cases MathLive de la Terminale hors
des fiches, les feuilles à lignes. Chaque morceau avait été posé là où on
l'avait demandé.
La règle tient désormais par deux portes posées sur le DOCUMENT, si bien qu'un
exercice ajouté demain est couvert sans rien déclarer : un `keydown` pour les
champs simples (curseur en fin, aucune sélection, aucune touche de modification
— au milieu du texte, la flèche reste native et avance d'un caractère), et un
`move-out` pour les cases MathLive (MathLive l'émet quand le curseur sort par
le bord). Une case qui gère déjà sa sortie l'annule (`preventDefault`) et garde
la main : la porte du document lit `defaultPrevented` et s'efface. La liste des
cases (`pmNavListe` en Seconde et en Première, `navCasesListe` en Terminale)
prend maintenant TOUTES les cases MathLive non verrouillées ni désactivées, et
les champs `text`/`number` avec ou sans attribut `type` ; les zones de texte
(éditeur Python, rédactions) n'y sont pas — → y déplace le curseur, comme on
s'y attend. Le bouton visé est le premier bouton principal VISIBLE et actif
de l'écran : `scr.querySelector('.btn-primary')` prenait le premier venu, caché
ou non. ← au début d'une case revient à la précédente, symétrie que la
Terminale et les cases `pm-mf` offraient déjà.
Le contrôle vit dans la visite de la section 9 (« la flèche → en fin de case
passe à la case suivante ou au bouton de vérification ») : sur chaque
exercice, en entraînement, la première case vide reçoit le focus et on appuie
VRAIMENT sur →, au clavier de Playwright ; le focus doit l'avoir quittée. Son
second bord (« au milieu du texte saisi, → reste dans la case ») se mesure une
fois par sorte de case : « 12 », ←, →. Les tables chronométrées n'ont ni autre
case ni bouton « Vérifier » (Entrée valide) : elles sont nommées à l'écran,
non mesurées. Mesuré sur la page d'avant la correction, il nommait 70
exercices en Seconde, 12 en Première (le calcul mental, les opérations posées,
les synthèses libres…) et 12 en Terminale (les limites graphiques, les
rédactions, les récurrences…). Un piège de banc s'y est montré : une case MathLive qui
vient de recevoir son PREMIER focus n'écoute pas encore le clavier — à 80 ms
d'attente, la flèche s'y perdait sur un exercice parfaitement correct
({fraction-pourcentage}, Seconde) ; à 250 ms, jamais.

**En entraînement, « Vérifier » avec des cases vides demande confirmation —
dans TOUS les exercices.** Demande de Turquet (novembre 2026) : « dans un
exercice en mode entraînement, quand un élève appuie sur Vérifier et qu'il a
oublié d'écrire des réponses, demander une confirmation ». Une case oubliée
n'est pas une erreur — elle ne rougit pas —, mais la vérification y écrivait la
correction en vert : la question était perdue sans que l'élève l'ait voulu.
Une boîte s'ouvre désormais : « Tu n'as pas tout rempli — Il reste 2 cases
vides. Veux-tu vérifier quand même ? », avec « Compléter mes réponses »
(bouton principal, qui prend le focus : deux Entrée réflexes ne vérifient
pas) et « Vérifier quand même ». Compléter entoure les cases oubliées d'un
liseré AMBRE en pointillé — jamais rouge, une case vide n'est pas fausse — et
met le curseur dans la première ; le liseré tombe dès qu'on y écrit.
Échap et un clic hors de la boîte valent « Compléter ».
Une seule porte, `#confirmer-vides` en fin de fichier, les trois niveaux, sur
le modèle de `#console-attend-entree` : un `click` en capture sur le document,
qui reconnaît le bouton à son texte (« Vérifier », « Revérifier », « Vérifier
cette ligne », « Valider ») et l'arrête par `stopImmediatePropagation` avant
son `onclick` ; « Vérifier quand même » rejoue `b.click()` en laissant
passer. Et un `keydown` Entrée, parce que la plupart des exercices vérifient
à l'Entrée de leur DERNIÈRE case sans passer par le bouton : seule la
dernière case de l'écran y est prise (ailleurs, Entrée passe à la case
suivante), jamais une case de feuille libre (Entrée y ouvre une ligne) ni une
zone de texte. Sans observateur de mutations — la leçon de la console Python.
CE QUI COMPTE COMME UNE RÉPONSE : `input` (hors cases à cocher, boutons…),
`select`, `textarea`, `math-field` (une case à trous est vide tant que tous
ses trous le sont), visible, ni désactivée ni en lecture seule, et pas déjà
corrigée (`ok`, `sol`). Ne comptent pas : les retenues (`.mp-carry`,
`.carry1`, `.ret`, `.asp-ret`, `.sub-ret`, `.sub-retb`), la pose facultative
(`.pose-fac`), `.hors-note`, `.dexp-facblock`, `.dq-mirror`, et toute case
marquée `data-facultatif` — l'attribut à poser sur une case facultative de
demain. Une feuille libre (`.dexp2-sheet`) ou une ardoise compte pour UNE
réponse, vide seulement si toutes ses lignes le sont : ses lignes en réserve
ne sont pas des oublis.
Les modes soutien et évaluation ne demandent rien (`currentMode==='train'`
seulement). Ce qui ne passe ni par un bouton ni par Entrée — un juge appelé
par une minuterie, une figure à cliquer sans case — n'est pas couvert.
LES BANCS LA COUPENT : `window.confirmerCasesVides=false`, posé avant la page
(`tests/harnais.js` pour jsdom, `addInitScript` dans `ouvrir()` pour
Chromium) — bien des contrôles vérifient EXPRÈS une copie incomplète. Deux
contrôles la rallument : la visite de la section 9 (« en entraînement,
« Vérifier » sur des cases vides demande confirmation et retient la
correction »), sur la copie vide qu'elle vérifie déjà pour « aucune case
laissée vide ne rougit » — la boîte doit s'ouvrir, rien ne doit se peindre,
« Compléter » doit ramener le curseur à la première case vide, un second
clic rouvrir la boîte, et « Vérifier quand même » lever les liserés ; et le
parcours témoin, où une copie juste et complète ne doit jamais l'ouvrir
(« une copie juste et complète vérifiée en entraînement n'ouvre pas la
boîte »).

**Puis aucune AUTRE case ne rougit tant que la case qu'on écrit n'est pas
validée.** Signalé par Turquet (novembre 2026) au 6.5 de la Première : « x »
écrit à gauche de l'équation, « 6/−2 = − » à moitié tapé à droite — et la case
« x », que l'élève ne touchait plus, rougissait. Le garde ne protégeait que la
case qui porte le curseur ; or une correction en direct juge l'écran ENTIER, et
une case LIÉE à celle qu'on écrit (l'autre membre d'une équation, le total
d'une ligne) se jugeait sur une réponse pas finie. Demande : « applique cette
règle de ne pas rougir une case tant qu'elle n'est pas validée sur tout le
site ». Même mécanique que le garde, au même endroit des trois fichiers, sans
liste (`gardeAutres`) : tant que l'élève ÉCRIT dans une case
(`eleveEcritDans`), un observateur de l'écran retire le rouge NEUF qui se pose
sur une autre case et le retient ; il le repose quand la case est validée —
quittée, ou Entrée —, sauf si la correction l'a effacé ou rendu juste
entre-temps. Un rouge déjà là avant la frappe reste : il parle d'une réponse
validée. Le bleu n'est pas retenu — la demande porte sur le rouge. Après
Entrée, la surveillance s'arrête (la validation peint) et la frappe suivante
dans la même case la réarme, avant la correction (capture). Nos propres
retraits ne passent jamais pour une correction : `takeRecords()` les jette dans
le même tour. Témoin dans le banc navigateur, « 11 septdecies » (le 6.5).

**Puis, dans la fiche de travail n° 13 (Première), le rouge s'en va au CLIC,
et le 3.13 rougit à la sortie de case** (Turquet, novembre 2026, v477 : « en
mode soutien, je veux que les cases à compléter deviennent rouges après avoir
validé cette case, par exemple quand on passe à la suivante ; si l'élève
reclique sur la case rouge il faut enlever le rouge »). La fiche se désigne
comme pour la retenue du coup de pouce, par son genre et son numéro
(`ROUGE_RECLIC_FICHES=[13]`, `rougeSortieActive()`, soutien seulement). Une
sonde dans Chromium sur les cinq exercices à coup de pouce (3.13, 6.8, 6.9,
7.3, 8.1) a d'abord mesuré l'existant : la case quittée rougissait déjà
partout — sauf au **3.13**, sans aucune correction en direct (`pb` est dans
`soutienEnDirect.sans` : colorer une LISTE au moment du choix donnerait la
bonne lettre par élimination) — et nulle part le rouge ne partait au clic.

*Le 3.13* : `checkPBFicheLive()`, appelé par `checkPBAnswer(true)` dans cette
fiche seulement (une ligne `pb` dans `liveCheckCurrent`, muette ailleurs).
Les listes ne se colorent toujours pas ; une case vide non plus, ni une
moitié de fraction dont l'autre moitié est vide (6 sur □ peut devenir 6/20,
égale à 3/10). Rien n'est verrouillé ni compté : « Vérifier » note.

*Le clic* : `pointerdown`, jamais le focus — après « Vérifier », la page pose
elle-même le curseur dans la première case rouge, et ce rouge-là doit se
voir (le premier jet levait le rouge au `focusin`, et la sonde l'a montré :
la case focalisée par `soutienAgain` perdait son rouge sous les yeux de
l'élève). Une case qui a déjà le curseur ne reçoit pas de `focusin` : la
levée se fait au `pointerdown` et s'achève au `focusin` qui suit, après celui
du garde. La case est alors surveillée comme une case vierge, la retenue
(`couleurDifferee`) vaut « rouge » : quittée sans rien changer, elle
rougit de nouveau (une case en texte ne se rejuge qu'à la frappe) ; une
frappe périme ce rouge. Second piège, vu au vrai clic de souris sur le 6.8 :
la correction de la ligne voisine qu'on vient de quitter repeint la case
recliquée 17 ms après le clic, et le garde, qui rend la main à une couleur
arrivée sans frappe, la laissait rouge — un observateur à part
(`rougeReclicMarquer`) la lève de nouveau tant que la case a le curseur et
qu'aucune frappe n'a eu lieu. Il vit HORS du bloc du garde, après
l'enregistrement différé : ce bloc est le même texte dans les trois fichiers
(banc principal, « le garde de la saisie est identique à celui de la
Terminale »), et le premier jet, qui y avait glissé une exception, l'a fait
rougir. La ligne de rédaction du 8.1 reste sans
couleur avant « Vérifier » : elle est relue par le modèle, aucun juge local
ne peut la colorer à la sortie. Témoin : banc navigateur, « 11 duovicies »
(le 3.13 et le 6.8 ; la fiche n° 12 pour l'autre bord).

**En soutien, une question bloquée se passe — dans TOUS les exercices**
(Turquet, novembre 2026, les trois niveaux, v709 / v445 / v506). Né au 7.1.6
de la Terminale : une élève, en devoir maison, ne trouvait pas où placer un
point, voulait l'abandonner pour faire la suite, et ne le pouvait pas — le
soutien n'ouvre « Question suivante » que sur une copie juste. Turquet :
« laisser l'option à l'élève de passer à la suite en mode soutien », puis
« dans tous les exercices ».

**Une seule porte, sur le document** (`#passer-soutien`, fin de fichier,
juste après `#confirmer-vides`), rien à déclarer. En soutien, après un clic
« Vérifier » / « Revérifier » / « Valider » / « Corriger » (ou Entrée) sur un
écran d'exercice, la porte regarde l'écran à 0, 400 et 1 200 ms : une case
rouge (`.bad`) visible, un bouton de vérification, et aucun bouton pour
avancer (« suivant », « résultats », « Continuer », « Terminer ») — alors
« Passer à la suite (voir la correction) » se pose juste après le bouton de
vérification. Son clic revérifie la question **comme en entraînement** : le
mode bascule à `train`, la boîte des cases vides est muette pour ce clic (le
choix est fait), le bouton de vérification est cliqué — la correction
s'écrit en vert, la question compte fausse (ou son crédit partiel), le
bouton pour avancer s'ouvre. Rien n'est réécrit exercice par exercice : c'est
le chemin d'entraînement que chacun a déjà.

**Le mode revient au soutien**, et c'est là que le premier essai s'est pris
en défaut : rendu juste après le clic, il manquait les vérifications relues
par l'IA (la 1.9 de la Terminale, les dérivées rédigées), qui répondent plus
tard — elles répondaient en soutien et refusaient de nouveau. Le mode tient
donc jusqu'à ce que la question soit corrigée (verrou `test.locked`, bouton
pour avancer, autre écran), jusqu'au geste suivant de l'élève (pointerdown
ou touche, en capture : son geste se joue déjà en soutien), ou 20 s au plus.
La note de fin lit le soutien : son plafond tient.

**Deux pièges, vus à la première exécution.** La vérification redessine
souvent son propre bouton (`innerHTML` des actions) : à la remontée de
l'événement, le bouton est détaché et `closest('section.screen')` ne trouve
rien — la porte écoute donc en CAPTURE, avant l'exercice. Et le banc qui
balayait sans MathLive voyait des écrans à moitié morts : la mesure se fait
avec MathLive servi.

**Ce qui n'est pas une sortie** : un exercice qui exige d'abord un choix
(une carte a/b/c/d en Première, le nombre de racines ou de facteurs en
Terminale) le redemande sur « Passer », comme en entraînement. L'élève a
toujours une issue — faire ce choix —, mais la porte ne choisit pas à sa
place.

**Éprouvé** dans Chromium, avec MathLive, chaque exercice du menu des trois
niveaux en soutien, sur une copie fausse : aucun écran bloqué sans le bouton,
et la correction écrite par « Passer » partout où l'entraînement l'écrit
(Terminale 67, Première 62 ; les autres passent sans blocage ou s'arrêtent au
choix à faire). Contrôle universel : section 9 du banc navigateur, « en
soutien, une question bloquée offre « Passer à la suite (voir la
correction) », et ce bouton corrige », avec ses deux bords — aucun écran
bloqué sans le bouton, et au moins une question réellement corrigée par lui
— et le mode relu au soutien après le geste suivant.


**Une case qui écrit un nombre AVEC SON SIGNE offre « + » au pavé — dans TOUS les exercices (novembre 2026).**
Une élève, au 6.3 de la Première : « je n'ai pas le signe + ». Le pavé des
tablettes porte « − » pour tout le monde, jamais « + » (`PAVE_TOUCHES`) ; une
case qui en a besoin le nomme dans `data-pave-plus`. Le contrôle va partout :
greffé sur la vérification d'une copie vide de la section 9 du banc
navigateur, il relève toute case confiée au pavé (inputmode numeric) sans
« + » dont la correction écrite commence par « + », dont le nom
(`aria-label`) dit « avec son signe », ou que désigne une indication
« … avec son signe » posée juste après elle sur sa ligne. Un exercice ajouté
demain est couvert sans rien déclarer — à condition de dire « avec son
signe » quelque part, ou que sa correction écrive le « + » : la première
question seule est vue, et un tirage qui ne donne qu'un négatif ne montre rien.
Piège du premier passage : le nom (`aria-label`) d'une case de la Terminale
sans nom propre est fabriqué par `nommerCases()` avec le texte de TOUTE sa
ligne, les cases devenues « … » — chaque voisine héritait de « avec son
signe » et le contrôle relevait le coefficient de x à côté de la constante.
Seul compte un nom sans « … ».
Au premier passage : la Seconde n'avait rien à corriger, la Première le seul
6.3, la Terminale six cases (`docs/journal/14-terminale.md`).

**En entraînement, une erreur de signe SEULE se corrige par l'élève — dans
TOUS les exercices** (`#signe-indice`, fin de fichier, les trois niveaux ;
demande de Turquet, décembre 2026 : « en mode entraînement quand c'est une
erreur de signe seulement, laisser l'élève se corriger en mettant les
indices là où il y a un problème »). Une copie juste à un signe près était
corrigée comme une copie fausse : la correction verte s'écrivait, la
question était perdue pour une faute que l'élève aurait vue seul.

Ce que voit l'élève : rien n'est compté, la question reste ouverte, ses
saisies restent dans leurs cases, chaque case en cause s'entoure d'orange
avec « signe ? » au-dessus, le curseur va dans la première, et un message
dit « Attention au signe : corrige la case entourée d'orange, puis
revérifie. » Taper dans la case retire son indice. La vérification suivante
de la même question est ORDINAIRE : un seul indice par question (et par
bouton de vérification — une question vérifiée ligne par ligne en a un par
ligne), sinon l'indice deviendrait un jeu d'essais. Une nouvelle séance
repart à zéro (la clé porte `test.startTime`).

Comment, sans toucher aux centaines de juges. Chaque exercice a le sien ;
aucun ne dit « j'attendais −3 ». La porte, en capture sur le document,
prend une PHOTO avant que la vérification parte (`JSON` de `test`,
`captureBoxes()`, la valeur de chaque case, la clé du bouton), laisse
partir la VRAIE vérification, et regarde à la fin du trajet du clic
(un écouteur posé sur `window`, en remontée — avant que la page ne se
peigne). Les cases que l'élève avait remplies et qui sont maintenant
fausses (`bad`, ou `sol` : leur correction écrite dedans) sont les
suspectes. Si la correction que la page a écrite pour l'une d'elles —
dans la case, ou juste à côté (`.sol`, `.mf-cor`) — est l'OPPOSÉ de la
saisie, et qu'aucune autre ne contredit, la porte REJOUE la question sous
garde : la photo remise par le geste même de la reprise
(`afficherQuestionEnCours()`, `remettreSaisies()`, sortis de
`resumeTest()` pour être partagés — deux copies auraient divergé), les
suspectes aux signes retournés, la même vérification. Juste partout (aucune
marque `bad`/`sol` visible) : c'était le signe seul — la photo revient, et
l'indice. Sinon la vraie vérification est rejouée telle quelle : l'élève
voit la correction qu'il aurait vue. « Sous garde » : `sb.from` rend un
refus, `autoSave` et `toast` se taisent — la vraie vérification est déjà
partie, une seconde écriture serait un doublon. Après l'indice,
`autoSave()` réécrit le brouillon de la question rouverte.

Deux pièges, tous deux rencontrés au premier essai :
* **`click()` ne fait rien sur un bouton dont un clic est en cours** (le
  drapeau « click in progress » du DOM). La première version arrêtait le
  clic et le relançait par `b.click()` : rien ne partait, et la porte
  regardait une page jamais vérifiée. Les clics rejoués passent par
  `dispatchEvent(new MouseEvent('click'))`.
* **Une case qui reçoit le curseur se dépouille de ses couleurs** (la case
  où l'élève écrit ne se colore pas) : le curseur d'abord, la classe
  `signe-a-revoir` ensuite.

Hors champ, et c'est voulu : le soutien (il ne corrige pas), l'évaluation,
le rejeu, une question chronométrée (`test.qDeadline`), une feuille libre
ou une ardoise, une liste ou un choix faux, une case dont la correction ne
s'écrit nulle part (une opération posée), zéro (pas de signe). « Passer à
la suite » du soutien (`#passer-soutien`) coupe la porte le temps de son
clic (`indiceSigneMuet`). Les bancs la coupent par
`window.indiceSigneActif=false` (`tests/harnais.js`, `ouvrir()`).

Le banc, `tests/signe.js` (action, travail « pause ») : sur CHAQUE exercice
du menu, (1) le RETOUR forcé (`window.indiceSigneForcer`) — une copie de
« 3 », la porte prend toute case fausse pour une erreur de signe ; exigé :
ni réponse ni point de plus, la question ouverte, le même écran, chaque
saisie à sa place, la figure inchangée (ses tracés SVG comptés), les cases
entourées, rien qui bouge 2,5 s plus tard, puis la vérification suivante
corrige ; (2) la RECONNAISSANCE vraie — la même séance relancée (tirage à
graine), chaque case fausse remplie de la correction que la page avait
écrite, une seule à l'opposé : l'indice doit venir, et la case remise au
bon signe, la copie est juste. Un exercice où la porte ne s'applique pas
est compté hors champ ; une reconnaissance manquée est listée.

**La photo prise avec le téléphone arrive sur l'ordinateur — à côté de TOUT dépôt d'image (décembre 2026).**
Demande de Turquet : l'élève travaille sur l'ordinateur, mais c'est son
téléphone qui prend une photo nette ; il ne doit pas avoir à s'y connecter.
`#photo-telephone` (fin de fichier, les trois niveaux, rien à déclarer) pose un
bouton « 📱 Prendre la photo avec mon téléphone » juste après CHAQUE
`<input type="file" accept="image/…">` de la page, y compris ceux qui naissent
plus tard (un `MutationObserver`) : aujourd'hui la copie d'écran d'un
signalement (trois niveaux) et la photo de rédaction de la Terminale. Sur un
écran tactile (`pointer:coarse`) le bouton se cache : l'appareil photo est
déjà là.

Le clic demande à Supabase une **adresse de dépôt signée**
(`createSignedUploadUrl`) pour un fichier du dossier `auth.uid()` du bucket
privé « photos_telephone » (migration 012), et l'affiche en **QR code**
(`qrcode-generator@1.4.4`, chargé au premier clic, servi au banc depuis
`node_modules`). Le QR code mène à `photo.html` (racine du dépôt, commune aux
trois niveaux) avec l'adresse et la clé publique dans le FRAGMENT — jamais
envoyé au serveur des pages. Le téléphone, sans compte, prend la photo, la
réduit (1600 px, JPEG) et la dépose par un `PUT` sur l'adresse signée — une
seule fois. L'ordinateur guette (`list`, toutes les 2,5 s, 15 min au plus),
récupère (`download`), EFFACE (`remove`), puis pose le fichier dans la case
(`DataTransfer`, évènement `change`) : chaque exercice le reçoit par son chemin
habituel, sans savoir d'où il vient. Le dossier est vidé à chaque ouverture —
une photo arrivée après « Annuler » ne traîne pas plus loin que la suivante.

Le QR code porte ~590 caractères (le jeton signé de Supabase est un JWT) :
dense, mais relu à l'identique par un décodeur (jsQR) sur une capture à
l'échelle 1, à 270 px ; il s'affiche à 300 px.

Banc : section « 7 bis » du banc navigateur, qui joue LES DEUX appareils — le
QR code et son lien, le chemin dans le dossier du compte, `photo.html` sans
adresse valable (qui le dit), le `PUT` réellement émis par le téléphone (JPEG,
clé publique, réduit à 1600 px), son corps remis au double
(`__faux.deposerSigne`), l'arrivée dans l'aperçu du signalement sans aucun
geste, l'effacement, « Annuler ». Un piège de banc s'y est montré au premier
essai : `goto` vers la même page avec un autre fragment ne la RECHARGE pas —
son script ne relisait jamais l'adresse, et le téléphone disait « Ce lien ne
fonctionne pas » ; le banc ouvre une page neuve. Hors banc : la migration
(schéma `storage`) et le premier dépôt sur le vrai Supabase.

**Entrée au milieu d'une ligne la coupe en deux — dans TOUTE feuille de rédaction (décembre 2026).**
Demande de Turquet sur le 6.4.2 de la Terminale : « quand on appuie sur la
touche Entrée en milieu de ligne, il faudrait que la partie à droite du curseur
passe à la ligne suivante en décalant toutes les lignes du dessous », puis
« la même chose pour tous les champs de saisie du site, ceux qui sont des
calculs avec des formules mathématiques ». Entrée ouvrait toujours une ligne
VIDE sous la ligne courante, et laissait tout le texte en haut.
Chaque feuille crée sa ligne à sa façon (`mlFeuille`, commune aux trois pages,
`dexp2AddLine` en Terminale, une vingtaine de feuilles propres à un exercice) :
on n'en touche aucune. Une porte sur le document, `#entree-coupe-ligne` (fin
de fichier, les trois pages, à l'identique) : à Entrée — ou au `change` d'un
champ qui garde le focus, ce qu'émet la touche ⏎ du clavier à l'écran —, elle
note la partie à droite du curseur ; si, dans la seconde, le curseur arrive
dans un champ MathLive NEUF et VIDE, posé sur la ligne juste en dessous (la
ligne suivante dans le document, aucun champ entre les deux), seul champ de
sa ligne comme le champ quitté, la partie de droite y descend, le curseur
devant elle, et un `input` part des deux champs (le brouillon suit). Les
bords tenus : un curseur dans une fraction, un exposant, une racine ne coupe
pas (`getElementInfo(position).depth`, 0 au premier étage — la ligne nouvelle
reste vide, comme avant) ; Entrée en fin de ligne n'a rien à descendre ; Entrée
qui passe à une case qui existait déjà ne déplace rien ; une ligne à deux
champs (membre gauche = membre droit) n'est
pas coupée — descendre le bout d'un membre droit dans un membre gauche
changerait le sens de l'égalité.
**Ce qui n'est pas couvert, et c'est nommé** : les feuilles faites de cases
en TEXTE (`<input>`) que la page reconstruit entière à chaque Entrée — l'image
rédigée (12.8 de la Seconde, 6.8 de la Première, `isdl`) en est une. La case
quittée y disparaît avec le rendu, et couper avant de savoir si Entrée ouvrira
une ligne ferait perdre le texte quand elle ne l'ouvre pas.
Banc navigateur, « 11 octovicies », les trois niveaux : une feuille
`mlFeuille` posée sur l'écran ouvert, « 12+34 » coupé après « 12 », la ligne du
dessous décalée, le curseur devant « +34 » ; la touche ⏎ (`commit`) ; la
fraction ; Entrée en fin de ligne ; deux cases hors feuille ; en Terminale, le
6.4.2 lui-même, brouillon compris. Éprouvé à l'envers en retirant la porte
`focusin` : trois contrôles rougissent. Vérifié aussi à la main sur la feuille
de la dérivée (`derivee-exp-2`, `dexp2AddLine`).

**Puis l'image rédigée a suivi — sa feuille en cases de texte coupe elle-même (décembre 2026).**
« Oui, fais pareil pour le 12.8 et le 6.8 » (Turquet). La feuille de `isdl`
se reconstruit à chaque Entrée : la porte `#entree-coupe-ligne`, qui attend le
focus d'une ligne nouvelle, n'y peut rien. La coupe se fait donc DANS son
gestionnaire, `isdlTouche`, avant le rendu : curseur sans sélection,
strictement entre le début et la fin, du texte des deux côtés → la ligne garde
la gauche (espaces de fin retirés), une ligne s'insère juste dessous avec la
droite (espaces de tête retirés), l'état (`test.isdlE`) et le brouillon
suivent, et `isdlRedessiner(b, r+1, true)` pose le curseur DEVANT la partie
descendue. Sinon, Entrée garde ses gestes d'avant : aller à la ligne suivante,
en ouvrir une, finir le bloc. Le code est le même aux deux niveaux.
Banc navigateur, « 11 octovicies », en Seconde et en Première : « 12+34 »,
Entrée, « 6 », puis le curseur après « 12 » et Entrée → « 12 », « +34 »,
« 6 », le curseur au début de « +34 » ; et Entrée en fin de « 6 » ouvre une
ligne vide sans rien couper. Éprouvé à l'envers : la coupe neutralisée, la
ligne garde « 12+34 » et le contrôle rougit.

**Dans un exercice rédigé de la Terminale, « Vérifier » montre sans noter, « Évaluer » note — `#verifier-evaluer`.**
Demande de Turquet (décembre 2026) : « en terminale, dans les exercices
rédigés, proposer un bouton vérifier qui montre les erreurs ou les oublis, en
mettant en rouge les erreurs (cela peut être juste un nombre, une opération,
un signe, un mot ou une partie de phrase) et en orange les conséquences des
erreurs ; l'élève pourra ensuite corriger les cases posant problème ; et un
bouton évaluer qui donne la note en affichant les problèmes de la même
manière ; l'élève aura donc validé cet exercice ou question ».
En entraînement, la vérification d'un exercice rédigé était définitive : la
première copie vérifiée était notée, la correction verte écrite. Le soutien,
lui, savait déjà ce qu'il fallait : chaque juge y peint ce qui est faux, écrit
sa remarque, et laisse corriger sans rien montrer de la correction.
**Une seule porte, rien à déclarer, aucun juge touché** (fin de
`terminale.html`) : sur tout écran qui montre une feuille de rédaction
(`.dexp2-sheet`, `mlFeuille`), en entraînement, le bouton de vérification de
la page devient « Évaluer… » — même geste : la note de la question
(`afficherNoteExo`), la correction, la question validée — et un bouton
« Vérifier… » se pose devant lui (`data-ve`). « Vérifier » REJOUE LA
VÉRIFICATION DE LA PAGE EN MODE SOUTIEN : rouge, et orange là où le juge sait
ce qui découle d'une faute (`lnwJugerLigne` au 9.1.7 à 9.1.9, `lbrFautes` aux
6.4.2, 6.4.5 et 6.4.6) ; puis la porte remet le score, les réponses et le
verrou de la séance. Les réponses oubliées (`casesVidesEcran()`, de
`#confirmer-vides` : une feuille vide compte pour une) s'entourent des
pointillés ambre `.case-oubliee`. Une copie juste partout, que le soutien
aurait comptée et verrouillée : la porte défait la réponse et le point, rend
l'état de chaque case et de chaque bouton (lecture seule, `disabled`,
`hidden` — les « 💡 Indice » que `iseFermer` cache), la barre d'actions telle
qu'avant, garde les lignes bleues et dit « Tout est juste : clique sur
« Évaluer » ». Le bouton « 🎓 Soutien » que `conseilInlineBtn()` pose en
soutien est retiré ; la note d'une réponse défaite (`afficherNoteExo`, en
différé) aussi.
**Une vérification relue par l'IA répond en différé** (2.5, 3.2, 3.3, 5.1.4,
5.2.4) : le mode soutien tient jusqu'à sa réponse — le bouton
« Vérification… » rendu, le verrou, un autre écran —, 90 s au plus ;
`autoSave` est muet pendant ce temps. « Réessayer » (relecture indisponible)
est décoré comme « Vérifier ».
Les portes voisines : `#confirmer-vides` et `#signe-indice` reconnaissent
« Évaluer » comme une vérification et laissent passer le « Vérifier » sans
note (`data-ve`) — il ne demande rien pour des cases vides : il les montre.
**Ce qui n'est pas couvert, et c'est nommé** : le rouge au mot près et
l'orange ne viennent que là où le juge de l'exercice les sait. Les 9.1.7 à
9.1.9 et les 6.4.2, 6.4.5, 6.4.6 colorent le terme fautif et sa suite ; les
autres feuilles (dérivées 4.1.2 et 4.1.5, 4.4.2, 5.2.5, 5.4.3, démontrer et
résoudre du thème 9 sans étape) rougissent la LIGNE fausse, sans orange ; les
rédactions jugées sur leurs idées (TVI, récurrence, suite auxiliaire,
limites) disent ce qui manque dans leur bilan, sans rien colorer dans la
feuille. Le soutien, l'évaluation, le rejeu et les écrans sans feuille sont
hors champ. Une page dont Entrée, dans une case,
appelle sa vérification sans passer par le bouton évaluerait : aucun des
seize écrans rédigés ne le fait aujourd'hui (Entrée y ouvre une ligne).
Banc navigateur, « 11 novemvicies » (Terminale) : au 9.2.1 sans étape, une
copie juste vérifiée (rien compté, la feuille ouverte, « Évaluer » la note
ensuite 1 / 1), une copie fausse (rouge, rien compté, aucune correction, puis
« Évaluer » la corrige) ; au 6.4.2, neuf feuilles dont une écrite (rien
compté, feuilles vides entourées) ; en soutien, rien ne change. Les autres
bancs coupent la porte (`window.verifierEvaluerActif=false`). Éprouvé à
l'envers en coupant la porte : six contrôles rougissent. Essayé aussi à la
main, par script, sur les seize exercices rédigés du menu : « Vérifier » ne
compte rien, ne verrouille rien, ne montre aucune correction ; « Évaluer »
note ensuite.

**Puis la faute en rouge et sa suite en orange sont venues dans TOUTE feuille de calcul de la Terminale — `#faute-orange`.**
Demande de Turquet (décembre 2026), sur le paragraphe précédent qui nommait
ce qui manquait : « si tu veux le rouge précis et l'orange partout, il faut
l'ajouter exercice par exercice : fais-le ». Les 9.1.7 à 9.1.9 et les 6.4.2,
6.4.5, 6.4.6 avaient leur propre juge des fautes ; les autres feuilles ne
rougissaient que la ligne entière, sans orange.
**Un module, une table d'exercices, aucun juge touché** (fin de
`terminale.html`, après `#verifier-evaluer`). `FO_KINDS` dit, par famille,
ce que vaut chaque membre — la CIBLE que la page sait déjà calculer (`A.ref`
au 9.2.1, la dérivée des 4.1.2, 4.1.5, 4.4.2, 5.2.5, 5.4.3) — ou que la
feuille est une chaîne d'ÉQUATIONS (9.3.1, 9.3.2, 9.3.3 sans étape : la
page juge la ligne, classe `bad`), et ce qui précède la feuille (l'énoncé :
`depTex`, `eqTex`). Après chaque vérification (« Vérifier », « Évaluer »,
« Revérifier » ; une relecture par l'IA attendue jusqu'à ce que
« Vérification… » soit rendu), le module relit chaque ligne (`lndLire`,
`lndEval`, en quatorze points) :
· une ligne FAUSSE : ses termes (+ et − hors parenthèses, `lnwTermes`)
  absents, en valeur, du membre d'avant — ou de la ligne d'avant, ou de
  l'énoncé ; au signe près pour une équation, un terme passe de l'autre côté
  — se peignent en rouge DANS la case (`applyStyle`) ; aucun ou tous : le
  membre entier. La ligne prend `fo-marque` (un filet rouge à gauche) ;
· une ligne qui CONTINUE JUSTE la faute — elle vaut la valeur fausse
  d'avant, ou a les solutions de l'équation fausse d'avant (balayage de
  [−15 ; 15], dichotomie) — prend `fo-suite`, orange : une seule erreur,
  dite une fois. Le juge des équations s'arrête à la première ligne fausse :
  une ligne qu'il n'a pas jugée se juge sur les solutions de l'énoncé.
Les rédactions de la récurrence (5.2.4) et de la suite auxiliaire (5.1.4) :
leur juge sait quelle COMPARAISON écrite est fausse (`rrFausses`, « 3 ≤ 2 ») ;
le plus court morceau de la ligne qui la porte rougit — une partie de phrase.
La couleur ne part jamais au juge : elle s'efface avant chaque vérification
(en capture sur le document) et à la première frappe dans la feuille —
jamais au focus, car la page remet elle-même le curseur dans la feuille
après la vérification, ce qui effaçait le rouge à peine posé (vu par trace
d'événements, premier essai sur le 9.3.1).
**Un défaut trouvé en chemin, et corrigé aux deux endroits** : la plage d'un
terme se cherchait à partir du début du membre, et « ln 2 » se trouvait au
début de « ln 27 » — le mauvais morceau rougissait. Chaque terme se cherche
désormais DANS L'ORDRE, colorié ou non ; `lnwMarquer` (9.1.7 à 9.1.9) avait
le même défaut, il est corrigé aussi. C'est le banc qui l'a attrapé, sur un
tirage « ln 81 + ln 27 − ln(3⁴) ».
**Ce qui n'est toujours pas couvert, et c'est nommé** : les rédactions jugées
sur leurs idées (TVI 3.2 et 3.3, limites 2.5) n'ont pas de faute localisable
— leur juge dit l'idée qui manque, pas un morceau faux ; la récurrence et la
suite auxiliaire ne rougissent que les comparaisons entre nombres que leur
juge lit (un nombre collé à un mot, « Initialisation : 3 ≤ 2 », n'en est pas
une pour lui) ; une ligne d'équation écrite avec « ou », Δ, x₁ ou S (9.3.2)
garde le rouge de la ligne, sans orange.
Banc navigateur, « 11 novemvicies » : au 9.2.1, « ln 2 » ajouté au départ
puis la ligne recopiée — le seul « ln 2 » en rouge, la seconde ligne orange,
la couleur effacée à la première frappe. Éprouvé à l'envers en coupant le
module : le contrôle rougit. Essayé aussi, par script, sur les onze familles (dont la récurrence)
(9.2.1, 9.3.1, 9.3.2, 9.3.3, 4.1.2, 4.1.5, 4.4.2, 5.2.5, 5.4.3, 5.1.4) : rouge
puis orange, aucune erreur JavaScript ; au 9.3.1, « 3x = −11 » sous
« 3x + 13 = 1 » : le seul « −11 » rougit, « x = −11/3 » est orange.

**Une remarque de juge se tait à la première frappe — dans TOUS les exercices
(décembre 2026).** Au 6.4.2 de la Terminale, Turquet a vu « E = 120 × 0,05 = 6 »,
juste, avec dessous « une étape de ton calcul ne donne pas E », et a cru à un
caractère caché. C'était une remarque périmée. Elle se pose quand l'élève
quitte sa case ou vérifie, et rien ne l'effaçait quand il revenait corriger :
elle jugeait la ligne d'AVANT (`docs/journal/20-terminale-probabilites.md`).
Le premier correctif (v639) ne visait que les feuilles du 6.4.2 ; Turquet a
demandé la règle partout. Le script `#remarque-se-tait` (fin de fichier, les
trois niveaux) écoute « input » en capture sur le document. Une REMARQUE est
un élément à identifiant dont une classe finit par « -rem » (`lbi-rem`,
`lnw-rem`) ; les encadrés de cours fixes (« Remarque : … », `pnv-rem`,
`eqo-rem`) n'ont pas d'identifiant et restent hors champ. Elle commente ce qui
la PRÉCÈDE : son frère précédent qui n'est pas une remarque (la ligne
`lbiLigne`, la feuille, l'arbre), à défaut son parent ; `data-rem-de="id"` le
dirait autrement. Une frappe dans ce qu'elle commente la vide et la cache ;
elle revient, recalculée, au départ de la case ou à la vérification. Même
principe que la case rouge qui perd son rouge à la première frappe. Aujourd'hui
seule la Terminale pose de telles remarques ; le filet est dans les trois pages
pour la première qui viendra.

**Contrôle** (banc navigateur, section 9, chaque exercice) : « une remarque de
juge se tait dès que l'élève écrit dans ce qu'elle commente ». Chaque remarque
de l'écran est montrée, une frappe part de la case qu'elle commente : elle doit
se taire, et les remarques d'AILLEURS doivent rester (les deux bords — un filet
qui tairait tout passerait sans le second). `remarquesJuge` (profil de la
Terminale) exige au moins une mesure. Éprouvé dans Chromium sur le 6.4.1, qui
n'avait aucun correctif propre : « E = 99 », remarque « Écris au moins une
étape… » posée, puis une frappe dans la case — l'ancienne page la garde, la
nouvelle la tait.
