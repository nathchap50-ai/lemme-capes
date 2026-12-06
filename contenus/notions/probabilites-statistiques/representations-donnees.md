---
id: representations-donnees
titre: "Représentations graphiques de données"
domaine: probabilites-statistiques
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[statistique-position]]"]
ouvre_sur: []
voir_aussi: ["[[statistique-dispersion]]", "[[tableur]]"]
origine: lemme
relecture: a-relire
---

## Définition

Le choix d'une représentation dépend de la nature du caractère étudié.

- **Caractère qualitatif** (couleur, mode de transport) : diagramme en barres (bâtons séparés), diagramme circulaire (angle proportionnel à l'effectif : $360°\times f_i$).
- **Caractère quantitatif discret** (nombre d'enfants) : diagramme en bâtons, hauteur proportionnelle à l'effectif ou à la fréquence.
- **Caractère quantitatif continu regroupé en classes** : **histogramme**, où l'**aire** de chaque rectangle (et non sa hauteur) est proportionnelle à l'effectif de la classe ; si les classes ont des amplitudes différentes, la hauteur est l'effectif divisé par l'amplitude.
- **Diagramme en boîte** (boîte à moustaches) : il représente $\min$, $Q_1$, $\operatorname{Me}$, $Q_3$, $\max$ sur un axe gradué.
- **Courbe des effectifs (ou fréquences) cumulés croissants** : elle permet de lire graphiquement médiane et quartiles.
- **Nuage de points** pour une série à deux variables (voir [[series-deux-variables]]).

## Énoncé

Pour un histogramme à classes $[a_{k},a_{k+1}[$ d'amplitudes $h_k$ et d'effectifs $n_k$, la hauteur $\frac{n_k}{h_k}$ (densité d'effectif) rend l'aire totale égale à l'effectif total ; avec $\frac{f_k}{h_k}$, l'aire totale vaut $1$, ce qui prépare la notion de densité de probabilité (voir [[variables-a-densite]]).

## Exemples et contre-exemples

- Classes $[0,10[$ d'effectif $20$ et $[10,40[$ d'effectif $30$ : hauteurs $2$ et $1$. Tracer des hauteurs $20$ et $30$ ferait croire que la seconde classe est plus « dense » alors que c'est l'inverse.
- Un axe des ordonnées qui ne part pas de $0$ dans un diagramme en barres exagère visuellement les écarts : exemple classique de graphique trompeur à analyser avec les élèves.

## Erreurs classiques

- Construire un histogramme à classes inégales avec des hauteurs proportionnelles aux effectifs.
- Utiliser un diagramme circulaire pour un caractère quantitatif continu ou pour des données dont la somme n'a pas de sens.
- Relier les sommets d'un diagramme en bâtons d'un caractère qualitatif comme s'il y avait un ordre.
- Lire sur un diagramme en boîte que chaque « quart » contient exactement 25 % des données.

## À l'oral

Leçon 05 (statistique à une ou deux variables). Les diagrammes en barres et circulaires apparaissent dès le cycle 3, l'histogramme au cycle 4 (classes de même amplitude), le diagramme en boîte au lycée ; c'est un terrain naturel pour l'usage du [[tableur]] et pour l'esprit critique face aux graphiques de presse.
