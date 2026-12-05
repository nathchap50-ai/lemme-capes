# 8. Design

Canevas des maquettes : https://claude.ai/artifact/PkZZ97TsTAXJFm442sre1s. Les fichiers source se trouvent dans [design/canevas/project/](../design/canevas/project/).

## 8.1 Les quatre pistes

### A · Cahier (recommandée)

- **Esprit :** le cahier de prépa. Fond papier crème avec petits carreaux discrets, titres en serif (Newsreader), texte en Source Sans 3, encre bleu nuit et **rouge de correcteur** comme seul accent.
- **Côté motivant :** la semaine en 7 pastilles, un **tampon rouge** par semaine tenue (une semaine allégée compte), le compte à rebours.
- **Pour :** colle au profil (travail sur papier), sobre, sérieux et chaleureux à la fois ; très loin du « look IA ».
- **Contre :** moins de dynamisme au quotidien que B.
- **Écrans maquettés :** Aujourd'hui (interactif : « Raccourcir à 15 min »), Séance et correction (photo de copie annotée, trois niveaux d'aide), Choix du concours (bac+3 / bac+5 / indécis, CAFEP), Progression (matrice domaine × geste).

### B · Sentier

- **Esprit :** le parcours devient un **chemin d'étapes** en zigzag, avec des nœuds à franchir (séance, révision, annale), à la manière des applis de langues. Bricolage Grotesque et Figtree, vert forêt et ambre.
- **Côté motivant :** série de jours (les jours libres ne la cassent pas), fin de séance gratifiante (ce qui est acquis, ce qui revient et quand).
- **Pour :** le plus engageant ; le chemin rend le plan concret.
- **Contre :** il peut paraître enfantin si on va trop loin. Il ne faut donc pas de mascotte, de points ni de classements.

### C · Atelier

- **Esprit :** un outil professionnel dense (Geist et Geist Mono, gris neutres, bleu). Plan du jour minuté, feuille de route en semaines, carte de chaleur de la maîtrise, raccourcis clavier.
- **Pour :** tout est visible ; idéal pour quelqu'un de très organisé.
- **Contre :** plus froid, avec plus d'informations au premier contact, donc moins « simple ».

### D · Carte

- **Esprit :** l'héritage d'Obsidian. Les notions forment une **carte** sombre et la séance du jour s'y allume. Spectral et IBM Plex Sans.
- **Pour :** rend visibles les liens entre notions et sources, très utile pour approfondir.
- **Contre :** trop riche pour un accueil. **À utiliser comme vue « Cours et notions »**, quelle que soit la piste retenue.

## 8.2 Direction retenue : A + B, « le cahier, avec le chemin »

*Décision du 5 décembre 2026 : la piste A plaît, et l'idée du chemin de B doit y être intégrée.*

La version mixte garde tout l'univers du Cahier (papier à petits carreaux, serif, rouge de correcteur) et y trace le chemin de B **à deux échelles** :

1. **Le grand chemin**, une frise en haut de l'accueil : de la semaine 1 aux écrits, avec les trois phases (Découvrir, Croiser, Sujets), un repère « Tu es ici » et un fanion rouge au 16 mars.
2. **Le chemin de l'étape**, une colonne à gauche : un tracé à l'encre qui serpente entre les séances de l'étape en cours (ex. « Étape 3 · Dérivation, 3 sur 6 »).
   - Révision du 5 déc. : le chemin est désormais une **colonne droite et alignée** (une ligne par séance, avec sa date), plus lisible que le tracé sinueux de la première version.
   - Séance faite : point plein bleu nuit, avec une coche.
   - Séance du jour : point cerclé avec un cœur rouge, ligne surlignée, « Aujourd'hui · 35 min ».
   - Séances à venir : cercles gris, reliés par un trait en pointillé. Le bilan de fin d'étape est un carré.
   - L'étape suivante est annoncée en bas.
3. **La séance du jour** reste à droite et garde **une seule action principale** (« Commencer »).
4. **Ma régularité** (à la place des tampons, jugés hors DA) : une grille de petits carreaux, une ligne par semaine. Chaque séance remplit une case, les jours libres sont hachurés et la case du jour est entourée de rouge. C'est le papier quadrillé lui-même qui se remplit.
5. **La fin de séance** reprend la récompense de B : le point du jour se remplit sur le chemin, la case du jour se colore, puis viennent ce qui a changé et la date de retour de la notion.
6. **Un seul vocabulaire de points partout** : étapes de la séance, étapes de la mise en route, progression par domaine (plein = acquis, demi = en cours, cercle = abordé, petit point = à venir).

Écrans, sur la rangée du haut du canevas : *Aujourd'hui*, *Fin de séance*, *Séance*, *Choix du concours*, *Progression*.

On emprunte aussi **à D** la **vue carte** dans « Cours et notions ».

Garde-fous pour que le chemin ne nuise pas à la simplicité : il est **informatif, pas navigable**. On ne choisit pas sa séance en cliquant sur un point ; c'est le bouton « Changer de thème » qui sert à ça. Pas de nœuds verrouillés, pas de vies, pas de points.

## 8.3 Règles transversales

- **Une action principale par écran**, toujours au même endroit, dans la couleur la plus forte de la piste.
- **Les étiquettes d'origine** (jury, officiel, relu, IA, mon document) gardent la même forme partout, avec un style de badge et une couleur fixes.
- **Accessibilité :** contraste du texte d'au moins 4,5:1, cibles d'au moins 44 px, navigation clavier complète, taille de texte réglable.
- **Le « look IA » est banni :** pas de dégradés violets, d'étincelles, d'emojis, de cartes à liseré coloré, ni de ton familier excessif. Le tutoiement reste sobre.
- **Vocabulaire :** séance, étape, notion, geste, carnet d'erreurs, chemin, régularité. Pas de « XP », de « niveau 12 » ni de « streak ».
- **Le nom « Lemme »** est provisoire.

## 8.4 Animer le chemin (propositions du 5 décembre 2026)

*Le design A + B est validé. Quatre propositions d'animation sont sur la rangée « Animer le chemin » du canevas, en haut. Toutes respectent le réglage système « réduire les animations ».*

| # | Nom | Où | Ce qui se passe | Coût de réalisation |
|---|---|---|---|---|
| 1 | **Le tracé vivant** | Dans l'accueil | À l'ouverture, l'encre trace le chemin de l'étape point par point (~3 s), la frise se remplit jusqu'à « Tu es ici », puis le point du jour « respire » doucement | Faible : CSS seul |
| 2 | **La route sur la feuille** | Onglet « Mon chemin » | La carte du parcours s'encre à plat, puis bascule en perspective comme une feuille posée sur un bureau. Les panneaux d'étape se dressent comme dans un livre animé, le repère du jour flotte, le drapeau des écrits attend au loin. Lente rotation au repos | Moyen : 3D en CSS, aucune bibliothèque |
| 3 | **La pile de feuilles** | Onglet « Mon chemin » | Un escalier de 9 marches, chacune faite de feuilles empilées (une feuille par séance). Les marches montent une à une, le repère tombe sur l'étape du jour, le drapeau se plante au sommet | Moyen : 3D en CSS |
| 4 | **Fin de séance animée** | Fin de séance | Le trait rejoint le point du jour, qui se remplit d'encre ; la coche se trace, puis la case de la semaine se colore | Faible : CSS seul |

**Décision du 5 décembre 2026 : on garde 1 et 4 au quotidien, et la proposition 2 (la route sur la feuille) pour l'onglet « Mon chemin ». La pile de feuilles (3) est abandonnée.**

Principe : **1 et 4 au quotidien** (discrètes, elles ne retardent jamais le bouton « Commencer »), plus **2 ou 3 dans un onglet « Mon chemin »** à ouvrir quand on veut prendre du recul. L'animation de l'accueil ne se joue qu'à la première ouverture de la journée.
