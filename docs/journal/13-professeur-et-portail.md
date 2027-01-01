# Cours en PDF, porte du professeur et portail

Chronique du projet — pourquoi cette règle existe, ce qu'elle a coûté,
par quel sabotage elle a été éprouvée. Les règles qui valent à chaque
tour vivent dans `CLAUDE.md` ; ce fichier garde le détail et les preuves.

---

**Un PDF déposé vit à deux endroits, et le second se perd en silence.** Le
professeur dépose ses cours depuis l'onglet « Cours en PDF » de son tableau de
bord. Le FICHIER va dans un bucket Supabase ; ses MÉTADONNÉES vont dans
`parametres_….valeurs.cours`, à côté des devoirs — même ligne, mêmes droits,
aucune table de plus. Le lien entre les deux n'est tenu par rien, d'où quatre
bords.
*La suppression que RLS refuse*, encore : `storage.remove()` rend la liste de ce
qui a été retiré, et un refus est une liste VIDE, sans erreur. On la compte,
sinon la page annonce « supprimé ✓ » sur un fichier toujours en ligne.
*L'orphelin* : un dépôt qui réussit suivi d'un enregistrement qui échoue
laisserait un fichier en ligne que plus rien ne désigne — invisible, et
décompté du quota ; il est retiré, et si ce retrait échoue à son tour, on le
dit. *Les devoirs d'à côté* : l'enregistrement relit la configuration avant
d'écrire, sans quoi il effacerait les devoirs de la classe sans un mot.
*L'onglet avant l'attente*, enfin : `window.open()` appelé APRÈS un `await` est
bloqué par Chrome comme une fenêtre surgissante — le professeur clique, rien ne
s'ouvre, aucune erreur nulle part. L'onglet naît donc AVANT la demande
d'adresse et la reçoit ensuite ; seul un vrai navigateur peut le voir, jsdom
n'ayant pas de bloqueur.

**Ces PDF ne s'affichent PAS dans cette application, mais sur le portail**
(dépôt `Turquet78/site-maths`, `turquet-math974.netlify.app`), dans « Cours et
exercices » du niveau, à côté des fiches versées dans `fiches/` (décision de
Turquet, août 2026). Le panneau qui les montrait à l'élève dans la page des
exercices a donc été retiré ; un contrôle du banc navigateur exige qu'il ne
revienne pas — les mêmes PDF à deux endroits, ce sont deux vérités possibles le
jour où l'une des deux cesse d'être à jour.
**Le bucket est PUBLIC depuis la migration 006, et il devait l'être** : le
portail n'a aucun élève connecté, donc aucun moyen de demander une adresse
signée. Un bucket privé y afficherait des cartes qui n'ouvrent rien. Ces PDF
sont ainsi au même niveau d'exposition que les fiches du dépôt, publiques
elles aussi ; l'écriture, elle, reste au seul professeur, et la migration 006
échoue bruyamment si une politique d'écriture s'ouvrait à `anon`.
**Deux dépôts que rien ne relie, et c'est le piège qui reste.** Le portail
reconstruit l'adresse du PDF lui-même —
`…/storage/v1/object/public/cours/<chemin>` — à partir du nom du bucket et du
chemin rangé dans `valeurs.cours`. Renommer le bucket, ou changer la forme des
chemins produits par `coursChemin()`, laisserait des cartes qui n'ouvrent plus
rien : aucun banc ne le verrait, les deux moitiés vivant dans des dépôts
séparés. Le portail, lui, tient ses deux sources séparément : les fiches
s'affichent dès que `fiches.json` arrive, sans attendre Supabase, et une base
muette ne doit jamais emporter l'autre source.

**La porte du professeur n'a plus de poignée.** L'écran « Choisis ton rôle » et
son bouton « Je suis le professeur » ont disparu : la page s'ouvre directement
sur la connexion de l'élève, et le tableau de bord s'atteint par l'adresse
`…#prof`, que le professeur met en favori (décision de Turquet, août 2026).
**Ce n'est pas une protection, et le croire serait le vrai danger** : le mot de
passe du compte Supabase et la table `professeurs`, revérifiée après la
connexion, restent le seul verrou — l'adresse traîne dans l'historique du
tableau blanc de la classe. Ce que ça retire, c'est l'invitation.
Trois bords, tenus par cinq contrôles. *Aucun attribut d'événement ne doit
mener à `teacher-login`* : un bouton remis « pour dépanner » rouvrirait la porte
à la classe entière sans que rien ne le dise. *Le fragment est le même sur les
trois niveaux* — le professeur n'a qu'une habitude, pas trois — et le banc
navigateur OUVRE la page avec, parce qu'un fragment qui cesserait d'aiguiller
enfermerait le professeur dehors, sans autre chemin et sans erreur nulle part.
*Et l'écran supprimé ne doit plus être nommé nulle part* : `show('home')` ne
lève pas une erreur discrète, il cherche un écran absent, `$('scr-home')` vaut
`null`, et la navigation se fige sur place — le banc l'a montré tout de suite
sur deux contrôles qui s'en servaient comme d'un écran quelconque.
**Un seul favori pour trois niveaux : `prof.html`, et le mot de passe AVANT
les trois portes.** Une quatrième page qui ne fait qu'aiguiller — trois liens
vers `…#prof` —, mais elle demande d'abord le mot de passe et ne montre les
niveaux qu'ensuite (décision de Turquet, août 2026). **Ce n'est pas un verrou
de plus : c'est le MÊME, posé un cran plus tôt.** Elle appelle donc Supabase
comme les trois pages — `signInWithPassword`, puis l'appartenance à
`professeurs` revérifiée après la connexion — et **le mot de passe n'est pas
écrit dedans** : le dépôt est public, un code posé là serait lisible par
n'importe qui. Un contrôle refuse qu'un mot de passe y revienne, sous forme de
constante comme de comparaison.
Ce que ça retire, c'est la vue : un élève qui tombe sur l'adresse ne voit plus
les trois portes du tableau de bord. Ce que ça ne retire pas : rien du verrou,
qui reste entier et côté serveur.
**La session est partagée par les quatre pages** — même domaine, même projet.
Cliquer un niveau ouvre son tableau de bord directement, sans redemander le mot
de passe (`reprendreSessionProf()`, qui demande son avis au SERVEUR, jamais à la
page), et **« Quitter » un niveau ramène à `prof.html`** avec les trois liens
toujours ouverts. C'est un arbitrage assumé : « Quitter » ne ferme plus la
session — sans quoi passer de la Terminale à la Seconde redemanderait le mot de
passe à chaque fois. C'est « Se déconnecter », sur la page d'aiguillage, qui la
ferme vraiment, et la page le dit en toutes lettres.
Le contrôle qui interdisait TOUT lien vers `prof.html` depuis une page d'élève
n'a pas été retiré, il a été rétréci : le seul retour autorisé part de
`quitToHome()`, c'est-à-dire du tableau de bord, c'est-à-dire de quelqu'un qui a
déjà donné le mot de passe. Et il ne compte que les `prof.html` ENTRE
GUILLEMETS : une adresse qu'on suit, pas un commentaire qui la nomme.
Cinq bords en tout, parce que la page vit à côté des trois autres sans que rien
ne l'y relie : le fragment qu'elle pose, les trois valeurs de configuration
qu'elle écrit une QUATRIÈME fois (adresse du projet, clé publique, courriel du
compte — divergentes, elle refuserait le bon mot de passe, ou pire ouvrirait une
session sur un autre projet, sans rien dire), la carte des niveaux livrée
cachée, le retour réservé au tableau de bord, et ce retour qui ne doit pas
fermer la session. Le banc navigateur, lui, joue le trajet entier : il OUVRE
`prof.html`, vérifie qu'aucun niveau ne se voit, essaie un MAUVAIS mot de passe,
donne le bon, CLIQUE le niveau contrôlé, exige d'atterrir sur le tableau de bord
et non sur la connexion des élèves, puis clique « Quitter » et exige de revenir
sur les trois niveaux SANS retaper. Éprouvé en le cassant neuf fois.
Un piège de banc s'y est montré : le double de Supabase gardait sa session en
MÉMOIRE, si bien qu'elle disparaissait au changement de page et qu'aucun
contrôle ne pouvait éprouver ce partage. Il la range maintenant dans le stockage
du navigateur, comme le vrai client.

Le changement de fragment sur une page DÉJÀ ouverte est écouté aussi
(`hashchange`) : sans cela, taper « #prof » dans la barre d'adresse ne ferait
rien du tout, un navigateur ne rechargeant pas une page pour un simple
fragment. Tout ce qui ramenait à l'accueil — « Retour », « Quitter », le
démarrage — passe par `accueil()`, un seul entonnoir : trois chemins séparés
auraient fini par diverger, comme l'ont fait la réserve du bas et `testScreens`.

---

**Le portail, trois corrections de l'audit d'octobre 2026 (T6, T7, A8).** Une
faute de frappe, `color:varA(--encre-douce)`, faisait ignorer la couleur de
« Lycée · Mathématiques », qui prenait l'encre pleine : `var(…)`. La table de
REPLI des numéros d'exercices (`DM_CFG`, `exos`) était restée à l'ancienne
numérotation — 8 écarts en Seconde (ensembles 1.1 → 2.1, pourcentage 3.1 →
4.1.3…), 12 en Terminale (derivee-exp 2.1 → 2.1.1, recurrence-complete 6.5 →
6.2.3…). La carte publiée par l'application (`valeurs.exos`, écrite par
`carteExercices()`) prime ; le repli ne sert qu'aux devoirs enregistrés avant
elle — mais un devoir de ce temps-là affichait le mauvais numéro. Les trois
tables sont désormais la COPIE de `carteExercices()` lue dans jsdom sur les
trois pages (159, 57 et 50 exercices), régénérées par une sonde, jamais à la
main ; le commentaire du portail le dit. L'orange de la Première `#b06a12`
(4,20 sur la carte) devient `#94590d` : 5,6 sur la carte, 4,9 sur le papier,
4,6 sur la pastille teintée. L'étiquette « Mathématiques » des fiches (`.tag`,
11,5 px) et les badges (« Bientôt disponible », « Devoir n° », 11,2 px)
passent à 12 px. Mesuré dans Chromium à 380 px : plus aucun texte sous 12 px.

**Le Grand oral : un dossier par élève, et aucune table (décembre 2026).**
Demande de Turquet : « pour chaque élève une case dépôt de fichier pdf, odt…
pour le grand oral ». La Terminale seule (`#grand-oral`, migration 013). La
liste des fichiers EST le dossier du bucket privé `grand_oral` : le premier
segment du chemin est l'identifiant d'élève, comme les captures de
signalement (007), pour que le professeur range par prénom sans table de
plus. Trois choix, et leur raison : le **type part d'après l'extension**
(`GO_TYPES`), jamais d'après `File.type` — un ordinateur sans LibreOffice
annonce un `.odt` en `application/octet-stream`, que le bucket refuserait ;
**tout le lot se vérifie avant le premier envoi**, pour qu'un dépôt ne parte
jamais à moitié sans que l'élève sache quoi ; **un bucket absent se dit « pas
encore ouvert »** (`goPasOuvert`), la page pouvant être en ligne avant la
migration. L'élève supprime ses propres fichiers : remplacer une version, c'est
déposer la nouvelle puis retirer l'ancienne (aucune politique d'UPDATE). Le
contrôle « 7 ter » du banc navigateur a trouvé un défaut à sa première
exécution : `ouvrirGrandOral()` ne rendait pas la promesse du chargement, si
bien qu'un appel attendu lisait « Chargement… » ; éprouvé ensuite par sabotage
(le type repris de `File.type` → le contrôle du type rougit).

**Puis un fichier trop lourd n'est plus refusé net : la page réduit ses
images (décembre 2026).** Turquet : « si c'est trop lourd, proposer à l'élève
de descendre la résolution des images, et le faire pour lui ». Le découpage en
morceaux de moins de 20 Mo a été écarté : chaque Mo pèse dans le giga-octet
du plan gratuit, et le professeur aurait reçu des morceaux. Au-delà de
`GO_TAILLE_MAX`, `goDeposer` n'envoie rien et ouvre un encadré
(`#goAllege`) ; sur « Réduire les images et déposer », chaque image est
ramenée à 1600 pixels au plus grand côté, DANS le navigateur, puis le lot
part. `.docx`, `.pptx`, `.odt`, `.odp`, `.ods` sont des zip (JSZip 3.10.1) :
leurs images sont réécrites sous leur NOM et dans leur FORMAT, puisque le
document les désigne par leur nom (un PNG reste PNG, il peut être
transparent), et le `mimetype` LibreOffice reste stocké, en tête. Un PDF
passe par pdf-lib 1.17.1 : une image JPEG (`DCTDecode`) ou brute
(`FlateDecode` 8 bits, gris ou RGB, prédicteur PNG compris) devient un JPEG
réduit ; masques, CMJN, palettes ne sont pas touchés, et un `SMask` reste tel
quel — ses dimensions peuvent différer de l'image. `imageOrientation:'none'` :
Office et les lecteurs PDF ignorent l'orientation EXIF, la page aussi. Ce qui
reste au-dessus de 20 Mo (une vidéo, du son) se dit, et rien ne part ; un
`.doc`/`.ppt` trop lourd reçoit le conseil de l'enregistrer en PDF ou en
`.pptx`. L'élève lit « 34,2 Mo → 6,1 Mo » et peut garder la version allégée.
Les deux bibliothèques se chargent au premier allègement ; le banc les sert
depuis `node_modules`. Contrôle « 7 ter » : un vrai `.pptx` et un vrai PDF
de bruit (incompressible) de plus de 20 Mo, fabriqués dans la page, relus
après dépôt — images à 1600 × 1200, la petite image intacte, les deux pages
du PDF présentes.

**Puis le Grand oral a accepté les images (décembre 2026, migration 015).**
Demande de Turquet : JPEG, PNG, WebP et HEIC/HEIF des iPhone, dans `GO_TYPES`
et l'`accept` de la case — qui gagne donc, sans rien déclarer, le bouton
« 📱 Prendre la photo avec mon téléphone » (`#photo-telephone`). La photo
qui arrive du téléphone part TOUTE SEULE : un écouteur de « change » la
reconnaît à son nom, `photo-telephone.jpg`, que `#photo-telephone` lui donne
toujours. Pas à `isTrusted` : c'était le premier essai, et le contrôle « 7 ter »
l'a pris en défaut aussitôt — le `setInputFiles` de Playwright, qui imite un
vrai choix, rend un « change » non fiable, et le dépôt partait avant le clic.
Une photo de plus de 20 Mo se réduit comme les images d'un document
(`goAllegerImage`, 1600 px, dans son format, orientation EXIF APPLIQUÉE —
une image seule doit rester droite) ; un HEIC ne se décode pas dans le
navigateur et reste refusé au-delà de 20 Mo, avec un conseil propre aux
photos. Éprouvé par deux sabotages (le PNG retiré de `GO_TYPES`, l'écouteur
désarmé) : chacun rougit son contrôle.

**Puis « Grand oral : comment trouver un sujet » (Terminale, décembre 2026,
v664).** Demande de Turquet : un bouton qui donne aux élèves le texte à coller
dans une IA pour trouver une problématique et un ou deux exercices de niveau
Terminale (exponentielle, ln, tangente, convexité, suites, limites, TVI,
arbres, loi binomiale, droites et longueurs dans l'espace). La carte de
l'accueil (`#goSujetCarte`, classe `choice gosujet` — pas `grandoral`, que le
banc 7 ter clique pour ouvrir le dépôt) déplie un encadré (`#goSujetBoite`,
`#go-sujet`) : « J'aime bien » se complète dans une case et remplace les
pointillés du texte (`goSujetTexte()`), « 📋 Copier le texte » copie par
`navigator.clipboard`, à défaut par sélection et `execCommand('copy')`, et le
dit. Le texte de Turquet est passé à la première personne (« Rappelle-moi… »,
« Propose-moi… ») : c'est l'élève qui parle à l'IA. Aucune table, aucun envoi :
le rappel de la messagerie pédagogique est dans le texte ET sous le bouton.
Banc navigateur, 7 ter : la carte déplie le texte, « J'aime bien » remplace
les pointillés, « Copier » répond.

**Puis les deux cartes du Grand oral n'en font plus qu'une (Terminale,
décembre 2026, v673).** Turquet : « regroupe les deux boutons sur le grand
oral, et ouvre une nouvelle page avec les deux ». L'accueil porte une seule
carte « 🎤 Grand oral » (`#goMenuCarte`, classe `grandoralmenu`) qui ouvre
`scr-grandoralmenu` (inscrit dans `ecransHorsExercice`) : « Mes fichiers »
(`.choice.grandoral`, `ouvrirGrandOral()`, son écran revient désormais à
« ← Grand oral ») et « Comment trouver un sujet » (`#goSujetCarte`, l'encadré
`#goSujetBoite` déplié sur cette page). Banc navigateur, 7 ter : l'accueil n'a
plus de carte `grandoral` ni `gosujet`, la carte ouvre la page aux deux choix,
et les parcours du dépôt et du sujet y passent.
Puis, le même jour, la carte prend son image (l'élève qui présente devant un
tableau blanc, `dessins/terminale/accueil-grand-oral.webp`, 29 Ko) et la
troisième place de l'accueil, juste après les devoirs à la maison et l'aide IA ;
le contrôle des images de l'accueil en attend désormais trois.
Et les trois dernières cartes de l'accueil ont reçu la leur, le même jour :
« Fiches de travail » (`accueil-fiches.webp`), « Choisir un exercice par
thème » (`accueil-themes.webp`), « Reprendre les exercices à améliorer »
(`accueil-reprendre.webp`) — les six cartes de l'accueil ont désormais une
image, et le contrôle en attend six.
Puis Turquet a fourni la série complète (« illustrations site maths
réunion », décembre 2026, v676) : les six images de l'accueil sont remplacées
sous les mêmes noms (aide IA comprise, qui sert aussi en tête de sa page) ;
celle de la SNT, propre à la Seconde, n'a pas de carte en Terminale et n'est
pas versée (elle serait orpheline dans `dessins/terminale/`).
Et les images ne sont plus recadrées : le 16/10 en `object-fit: cover`
coupait le haut et le bas des photos carrées (« il ne faudrait pas couper les
photos ») ; elles s'affichent entières, à la largeur de la carte.
Puis la série a été redonnée en 16/9 (« corrigées »), puis en version « naturelles », retenue : les six images
remplacées sous les mêmes noms, en 640 × 360, entières ; la page de l'aide IA
montre la sienne jusqu'à 560 px de large. Et les titres des cartes de l'accueil
et de la page Grand oral sont écrits plus gros (1,5 rem, « écris en plus gros
les titres des boutons »).
Puis une série « réunion robot 3D » (décembre 2026, v709) : des photos sans
texte, en 4/3, avec un pictogramme 3D par rubrique. Les six images sont
remplacées, entières, en 800 × 600 et sous des noms neufs
(`accueil-*-2.webp`, le cache de GitHub Pages gardant les anciens dix
minutes) ; celle de la SNT n'est toujours pas versée.
Puis la page Grand oral montre à son tour l'image de sa carte, en tête, comme
celle de l'aide IA (décembre 2026, v712), et « Mes fichiers » s'appelle
« Déposer mon Grand oral », « pour que ton professeur puisse valider ton
sujet » (Turquet) — la carte, le titre de son écran et l'onglet du professeur.
Seuls les mots changent : aucune validation n'est enregistrée dans la page.
Et « Comment trouver un sujet » ne renvoie plus à la messagerie pédagogique :
le texte pour l'IA et le point 3 disent d'envoyer le sujet « via le site ».
Puis la Première a reçu les images de l'accueil de la Terminale (Turquet,
décembre 2026, « mettre aussi ces images sur l'accueil de la Première », v562) :
devoirs, fiches, thèmes, exercices à améliorer, copiées dans `dessins/premiere/`
(chaque niveau a son dossier, déclaré au profil). La carte « Évaluations » n'a
pas d'image : la série n'en contient pas. Le banc « 5 bis » vérifie que l'image
posée en tête d'une carte est chargée et entière, aux trois niveaux.

**Puis l'accueil de la Terminale s'est resserré : trois cartes par rangée, une
liste compacte sur téléphone, des titres courts (décembre 2026, v716).** Six
cartes de même poids sur trois rangées demandaient de longs défilements. Deux
comparaisons ont été montrées à Turquet, qui a dit oui. À partir de 861 px,
trois cartes par rangée ; jusqu'à 560 px, l'image à gauche et le titre à droite
— l'image toujours ENTIÈRE, jamais recadrée. Les émojis partent : les images
portent déjà leur icône. « Les consignes pour que ton IA t'aide au mieux dans
ton travail à la maison » devient « Mon IA m'aide » ; « Voir les devoirs à la
maison », « Mes devoirs » ; « Choisir un exercice par thème », « Exercices par
thème » ; « Reprendre les exercices à améliorer », « À améliorer ».
Le même jour, un BANDEAU au-dessus des cartes : le dernier devoir à la maison,
une barre « n exercices faits sur N », la note et un bouton « Commencer /
Continuer / Revoir le devoir ». La maquette montrait aussi un bloc « Ma
progression » ; Turquet : « je veux que ce ne soit la progression que du
dernier devoir maison » — un seul bloc, donc, et ni fiches ni moyenne
générale. Le dernier devoir est celui que la page des devoirs met en tête (plus
grand numéro affiché) ; un exercice compte comme fait quand il est terminé
(`noteDevoirExo().termine`), pas sur un brouillon en cours. La maquette
affichait une date de rendu : aucun devoir n'en porte dans la base, le bandeau
n'en invente pas. Une lecture ratée ne montre rien, sans message.
Et les cartes de l'accueil ont quitté le marqueur bleu : cinq cadres ont été
essayés sur la vraie page (marqueur d'une couleur par bouton, photo scotchée,
carte bord à bord, titre surligné, carte colorée), Turquet a choisi la « Carte
colorée » — cadre, fond et titre à la couleur de la carte. La marge intérieure
(9 px) reste sous le seuil de `#cadres-marqueur`, qui ne trace donc rien ; le
banc « 5 bis » les reçoit par le profil (`cartesColorees: 6`).

**Puis la Première et la Seconde ont pris le même accueil (décembre 2026, v563
et v859).** « Fais pareil pour l'accueil des Premières et des Secondes » : les
cartes colorées, trois par rangée, la liste compacte sur téléphone, les titres
courts et le bandeau du dernier devoir à la maison. Les images communes sont
celles de la Terminale, COPIÉES dans `dessins/premiere/` et `dessins/secondes/`
(un dossier par niveau, comme tout dessin) ; « Évaluations » (Première) et
« SNT » (Seconde) ont leur propre image, données par Turquet ; celle de la SNT était
en 4:3 : elle est entière, ses bords prolongés en flou jusqu'au 16:9. Les cinq boutons 3D
de la Seconde et leur dossier `decor/boutons/` sont partis, avec le contrôle qui
les recevait (`boutonsImage`). « Mon bilan » restait sous les cartes en Seconde ; il est devenu, aux trois niveaux,
la carte verte « 📊 Mon bilan de notes » (`docs/journal/09-devoirs-et-notes.md`).
Une différence compte en Première : le bandeau relit les résultats, donc il
range les notes d'ÉVALUATION à part (`mesEvals`), comme `chargerMesResultats()` ;
sinon une note non publiée paraîtrait dans l'historique. Les deux contrôles de
l'accueil vivent dans la section « 5 ter » du banc navigateur, aux trois niveaux.
Et la page s'est élargie (« Élargis aussi les accueils des Premières et des
Secondes ») : `.wrap` restait à 780 px à ces deux niveaux, 1 200 en Terminale ;
l'accueil seul (`body:has(#scr-space.on)`) prend 1 200 px à partir de 1 080.
Deux contrôles de « 6 decies » exigeaient un accueil étroit : ils tiennent
maintenant 1 200 px à l'accueil, et la colonne de lecture sur la liste des devoirs.

**Puis la carte des devoirs de l'accueil s'est appelée « Mes devoirs maison »,
aux trois niveaux (décembre 2026, v718, v564 et v860)**, à la demande de Turquet ;
en Première, la phrase de l'espace professeur qui cite la carte a suivi.

**Puis la connexion a pris la carte de sa classe, en deux temps (décembre 2026,
v862, v566 et v720).** L'accueil du portail venait de recevoir ses cartes
colorées et trois images données par Turquet ; la page des prénoms gardait les
étiquettes beiges d'octobre. Trois exemples ont été montrés sur la vraie page (A
la carte de la classe, B un bouton coloré par prénom, C en deux temps) ;
Turquet a choisi « C ». La carte porte la couleur et l'image de la classe
(`dessins/<niveau>/connexion-classe.webp`, la même que sur le portail : la
changer là-bas demande de la changer ici). Le prénom cliqué, `#chipsRow` se
cache et `#loginBonjour` paraît ; « Ce n'est pas moi » (`autrePrenom()`) rend la
liste sans rien relire, et ne fait rien pendant qu'un code se vérifie. Les six
cases du code restent UN champ : une chasse fixe, un `letter-spacing` de la
largeur d'une case (`--pas`) et deux dégradés répétés. Le champ est plus large
que ses six cases d'une demi-case, sans quoi le sixième chiffre le faisait
défiler et décalait les points. `#cadres-marqueur` ne trace rien sur cet écran.
En Seconde et en Première, la page passe à 1 200 px comme à l'accueil : à 780,
la classe tenait en trois colonnes et demandait de défiler.
Le même jour, trois autres séries d'images ont remplacé les premières,
ici et sur le portail : 710 × 630, entières, et non plus en 16:9.

**Puis tout est passé en PASTEL (décembre 2026, v866, v571 et v725).** « Les
boutons vert, bleu, rouge peuvent-ils avoir des couleurs moins vives ? » Deux
propositions ont été montrées sur toutes les pages : A, les mêmes teintes
grisées, boutons pleins ; B, des fonds et des cadres pâles, le texte foncé.
Turquet a choisi « B ». Portail, connexion et accueil de chaque niveau : l'encre
(`--k`) reste foncée, le cadre (`--kb`), le fond (`--kf`) et le bouton plein
(`--kp`) sont pâles ; le cadre au marqueur de l'accueil et « Commencer le
devoir » suivent. Le contrôle « 5 bis » exigeait un titre de la couleur exacte
du cadre : il exige maintenant la même teinte et un contraste d'au moins 4,5 sur
le fond. Les couleurs de la vérification (bleu, rouge, vert) n'ont pas bougé.

**Puis l'image de la classe a été TIRÉE AU HASARD parmi 14 séries (décembre 2026,
v871, v576 et v735).** Turquet a demandé si plusieurs séries ralentiraient
l'ouverture, puis en a donné treize. Le portail tire une série à chaque
ouverture (jamais deux fois de suite la même), la range dans `localStorage`
(`serieImagesPortail`, `{n, t}`) ; les trois pages, servies à la même origine, la
reprennent pendant 30 minutes, sinon elles tirent la leur. Le `src` est posé par
un script juste après l'image : écrit dans le HTML, il ferait télécharger une
image de trop. Une série porte le MÊME RANG des deux côtés
(`dessins/<niveau>/connexion-classe-N.webp`, `decor/classe-<niveau>-serie-N.webp`
sur le portail) : en ajouter une se fait dans les deux dépôts, à la fin des
listes, en 710 × 630. Neuf autres séries (225 × 190 environ, celles de la Seconde
bien plus larges) ont été écartées : floues à l'affichage, et un visage coupé au
format.

**Puis le portail n'a plus fait que CHOISIR SA CLASSE, et « Cours en PDF » est
venu sur l'accueil de l'élève (décembre 2026, v875, v580 et v741).** Turquet :
« la page initiale permet de choisir uniquement son niveau puis d'accéder à la
page avec les noms des élèves ». Sur le portail, la carte entière d'une classe
est un lien vers sa page de connexion, dans le même onglet ; « Mes exercices »
et « Cours et devoirs » sont partis. Les pages `#/<niveau>`, `#/<niveau>/fiches`
et `#/<niveau>/devoirs` du portail existent toujours, par leur adresse.
Les PDF restent à UN seul endroit : la carte `.choice.courspdf`
(`ouvrirCoursPdf()`) ouvre `#/<niveau>/fiches` du portail, dans un AUTRE onglet
— recharger la page des exercices redemanderait le code à l'élève. Pas de
`noopener` : le portail lit `window.opener` et offre alors « Retour à mes
exercices », qui referme l'onglet ; ouverte par son adresse, la page garde son
« Retour à <niveau> ». Renommer cette adresse demande de changer les deux
dépôts. L'image de la carte (`accueil-cours-pdf.webp`) et la nouvelle image du
bilan (`accueil-bilan-2.webp`, nom neuf à cause du cache) sont de Turquet.
Le même jour, il a remplacé aussi celle d'« Exercices par thème »
(`accueil-themes-4.webp`).
Le 27 décembre 2026, en Terminale seulement, quatre images de Turquet en
remplacent d'autres : `accueil-devoirs-4`, `accueil-reprendre-4`,
`accueil-cours-pdf-2` et `accueil-bilan-3` ; les quatre autres du même envoi
étaient déjà en ligne.
Le lendemain, la Seconde (v881) et la Première (v585) ont reçu les quatre mêmes,
sous les mêmes noms : les cartes communes aux trois accueils ont la même image.
Banc navigateur, « 5 ter » : la carte ouvre l'adresse du bon niveau dans un
autre onglet, et l'élève reste connecté.

**MON TANGUE ET SON LAGON — les letchis de la Seconde (décembre 2026, v882).**
Turquet voulait que les élèves « marquent des points en découvrant les maths de
la page d'accueil et en pratiquant des exercices », avec un avatar à décorer.
Une maquette d'abord, puis « commence par le côté exercices en Seconde ».
Bloc `#tangue-lagon` en fin de `secondes.html`, écran `scr-lagon`, carte
`#carteTangue`, migration 016 (`lagons_2nde`).

- **Les letchis gagnés ne s'enregistrent pas, ils se RECALCULENT** depuis les
  résultats (`gains()`), dans l'ordre des dates : le travail d'avant compte, et
  rien ne peut diverger. Par exercice, une seule fois : terminé avec 3/10 au
  moins, +5 ; 8/10 ou plus, +5 ; 2 points de progrès quand on n'avait pas
  encore 8, +10 ; premier exercice d'un chapitre, +5 ; fait dans un devoir, +5 ;
  refait, +1, cinq fois au plus. La note est `noteAttempt()` : le soutien,
  plafonné, ne donne donc jamais le « réussi à 8 ».
- **Pas de prime « rendu à temps »** : aucun devoir ne porte de date limite.
- **L'achat garde le prix PAYÉ** (`etat.a`) : changer un prix ne reprend rien à
  personne.
- **Toute écriture relit la ligne et rejoue le geste** (`ecrire()`), sinon deux
  onglets s'effacent l'un l'autre ; zéro ligne rendue est un refus de RLS.
- **La carte reste cachée tant que la table ne se lit pas** : la page a pu
  partir en ligne avant la migration.
- **Le carnet** : deux activités du portail, Hanoï (2ⁿ − 1) et les dominos
  (2 × n). C'est la QUESTION qui prouve la découverte ; fausse, elle change.
  Hanoï donne la tour rare. Une activité de plus est une ligne d'`ACTIVITES`.
- **Le portail est une AUTRE origine** (`math974.fr`) : aucun stockage partagé.
  Il renvoie par `secondes.html#letchis=hanoi`, ou par
  `window.opener.postMessage({letchis:'hanoi'},…)` (`enigme` : 5 letchis, une
  fois par jour, heure de La Réunion). Le côté portail reste à écrire.

- **Plongée de nuit (janvier 2027, v886).** Turquet : « moins enfant et plus
  pour des ados ». L'écran entier passe en nuit (`#scr-lagon .card`), le lagon
  luit (plancton, coraux), le tangue a l'air malin et un sac noir
  (`decor/tangue-nuit.webp`, tiré de la pose « réflexion » : sac noirci, lumière
  de bord). Casque audio, casquette 974, bob, chaîne, bandana, guitare, baskets
  remplacent chapeau de paille, toque, fleurs, nœud, cape et palmes ; méduse,
  raie manta et requin s'ajoutent. Les habitants gardent leur id et leur prix.
- **Un objet RETIRÉ du rayon est remboursé** : `solde()` ne compte que ce qui
  est encore dans `HAB` ou `LAG`, et l'onglet « Tangue » dit combien de letchis
  sont rendus. Un objet nouveau prend donc un id NEUF, jamais celui d'un ancien :
  l'élève se retrouverait avec ce qu'il n'a pas choisi.

Banc : `tests/lagon.js`. Il relit la ligne enregistrée après chaque geste. Il a
trouvé un défaut dès sa première exécution : l'état relu partageait ses objets
avec la ligne de la base, et un refus laissait la dépense affichée ; `propre()`
en fait désormais une copie.
