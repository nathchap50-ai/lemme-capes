---
id: lecon-plan-lecon-5
type: oral-lecon
titre: "Leçon 19 : produit scalaire dans le plan"
notions: [lecon-plan, lecon-echange, produit-scalaire-plan]
geste: expliquer-oral
difficulte: 3
duree: 150
profils: [capes-ext-bac5-2027]
confusions: [definition-vs-propriete, propriete-non-demontrable]
origine: lemme
relecture: a-relire
---

## Énoncé

Tu as tiré la leçon n° 19, *Produit scalaire dans le plan* (liste des leçons, rapport du jury bac+5 2026, p. 17). Le rapport 2026 (p. 39) note qu'une connaissance fragile du produit scalaire entrave la construction d'un plan cohérent sur cette leçon.

Prépare le plan hiérarchisé et détaillé que tu exposerais en 20 minutes, au niveau de la première spécialité, avec le recul attendu. Choisis une définition et sache justifier son équivalence avec les autres expressions. Propose au moins trois développements.

## Indices
1. Il existe plusieurs expressions du produit scalaire (cosinus, projection orthogonale, normes, coordonnées) : une seule est la définition, les autres sont des propriétés à démontrer.
2. Vérifie que ta définition a un sens : que se passe-t-il si un vecteur est nul ? L'angle est-il bien défini ?
3. Les applications géométriques (Al-Kashi, médiane, cercle de diamètre donné, équation de droite) font la valeur du plan.

## Étape clé
Fixer **une** définition et ordonner les autres expressions comme des propriétés démontrées à partir d'elle. Le jury vérifie la cohérence de l'enchaînement : l'expression en coordonnées, par exemple, exige un repère orthonormé.

## Corrigé

**Niveau.** Première spécialité. Prérequis : vecteurs et coordonnées, norme, trigonométrie (cosinus d'un angle), projection orthogonale ([[vecteurs-plan]], [[projections-orthogonales]]).

**I. Définition et premières expressions**

1. **Définition.** Soient $\vec u$ et $\vec v$ deux vecteurs du plan. Si l'un d'eux est nul, $\vec u \cdot \vec v = 0$. Sinon, $\vec u \cdot \vec v = \|\vec u\|\,\|\vec v\| \cos\theta$, où $\theta$ est une mesure de l'angle $(\vec u, \vec v)$ ; le résultat ne dépend pas de la mesure choisie, car le cosinus est pair et $2\pi$-périodique.
2. **Propriété (projection orthogonale).** Si $A \neq B$ et si $H$ est le projeté orthogonal de $C$ sur $(AB)$, alors $\overrightarrow{AB} \cdot \overrightarrow{AC} = \overrightarrow{AB} \cdot \overrightarrow{AH}$, égal à $AB \times AH$ si $\overrightarrow{AB}$ et $\overrightarrow{AH}$ sont de même sens, à $-AB \times AH$ sinon.
3. **Carré scalaire** : $\vec u \cdot \vec u = \|\vec u\|^2$.
4. **Propriété (orthogonalité).** $\vec u \cdot \vec v = 0$ si et seulement si $\vec u$ et $\vec v$ sont orthogonaux (avec la convention : le vecteur nul est orthogonal à tout vecteur).

**II. Règles de calcul**

1. **Propriétés.** Symétrie ; bilinéarité : $\vec u \cdot (\vec v + \vec w) = \vec u \cdot \vec v + \vec u \cdot \vec w$ et $(\lambda \vec u) \cdot \vec v = \lambda (\vec u \cdot \vec v)$ (preuve par la projection orthogonale sur une droite dirigée par $\vec u$).
2. **Identités.** $\|\vec u + \vec v\|^2 = \|\vec u\|^2 + 2\,\vec u \cdot \vec v + \|\vec v\|^2$ ; formule de polarisation $\vec u \cdot \vec v = \frac12\left(\|\vec u + \vec v\|^2 - \|\vec u\|^2 - \|\vec v\|^2\right)$.
3. **Propriété (repère orthonormé).** Si $\vec u(x, y)$ et $\vec v(x', y')$ dans un repère **orthonormé**, $\vec u \cdot \vec v = xx' + yy'$ (par bilinéarité et $\vec i \cdot \vec i = \vec j \cdot \vec j = 1$, $\vec i \cdot \vec j = 0$).
4. **Exercice.** $A(1\,;2)$, $B(4\,;3)$, $C(2\,;5)$ dans un repère orthonormé : $\overrightarrow{AB}(3\,;1)$, $\overrightarrow{AC}(1\,;3)$, $\overrightarrow{AB} \cdot \overrightarrow{AC} = 6$, $AB = AC = \sqrt{10}$, donc $\cos \widehat{BAC} = \frac{6}{10} = 0{,}6$ et $\widehat{BAC} \approx 53{,}1°$.

**III. Applications géométriques**

1. **Théorème d'Al-Kashi.** Dans un triangle $ABC$, $BC^2 = AB^2 + AC^2 - 2\,AB \times AC \cos \widehat{BAC}$ ; cas particulier : Pythagore et sa réciproque ([[relations-metriques-triangle]]).
2. **Théorème de la médiane.** Si $I$ est le milieu de $[AB]$, pour tout point $M$ : $MA^2 + MB^2 = 2MI^2 + \frac{AB^2}{2}$ et $\overrightarrow{MA} \cdot \overrightarrow{MB} = MI^2 - \frac{AB^2}{4}$.
3. **Propriété.** L'ensemble des points $M$ tels que $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ est le cercle de diamètre $[AB]$ ([[cercle-equation]]).
4. **Équation de droite à partir d'un vecteur normal** : la droite passant par $A$ et de vecteur normal $\vec n(a, b) \neq \vec 0$ a une équation $ax + by + c = 0$ ([[equations-droites]]).
5. **Exercice.** Démontrer que les trois hauteurs d'un triangle sont concourantes (en utilisant l'identité $\overrightarrow{MA} \cdot \overrightarrow{BC} + \overrightarrow{MB} \cdot \overrightarrow{CA} + \overrightarrow{MC} \cdot \overrightarrow{AB} = 0$, vraie pour tout point $M$).

**Développements proposés.**
- (a) Équivalence entre la définition par le cosinus et l'expression par la projection orthogonale (cas de l'angle aigu et de l'angle obtus).
- (b) Expression en repère orthonormé, après la bilinéarité.
- (c) Théorème d'Al-Kashi : $BC^2 = \|\overrightarrow{AC} - \overrightarrow{AB}\|^2 = AC^2 - 2\,\overrightarrow{AB} \cdot \overrightarrow{AC} + AB^2$.
- (d) Cercle de diamètre $[AB]$ via $\overrightarrow{MA} \cdot \overrightarrow{MB} = MI^2 - \frac{AB^2}{4}$.
- (e) Concours des hauteurs.

## Questions du jury
1. Votre définition dépend-elle du choix de la mesure de l'angle ? De l'orientation du plan ?
2. Démontrez la bilinéarité à partir de votre définition.
3. Pourquoi l'expression $xx' + yy'$ exige-t-elle un repère orthonormé ? Que vaut le produit scalaire dans un repère quelconque ?
4. Quelle différence faites-vous entre la norme d'un vecteur et la distance entre deux points ?
5. Démontrez l'inégalité de Cauchy-Schwarz $|\vec u \cdot \vec v| \leq \|\vec u\|\,\|\vec v\|$ et étudiez le cas d'égalité.
6. Qu'est-ce qu'un produit scalaire sur un espace vectoriel réel quelconque ? Donnez un exemple sur un espace de fonctions.
7. Comment un élève peut-il retrouver le signe du produit scalaire sur une figure ?
8. Le produit scalaire est-il associatif ? Que penser de l'écriture $(\vec u \cdot \vec v)\,\vec w$ ?
9. Comment calculer la distance d'un point à une droite avec le produit scalaire ?
10. Pourquoi peut-on dire que le théorème d'Al-Kashi généralise celui de Pythagore ?

## Erreurs fréquentes
- Donner trois « définitions » du produit scalaire sans dire laquelle est la définition et lesquelles sont des propriétés.
- Utiliser $xx' + yy'$ sans préciser que le repère est orthonormé.
- Écrire $\overrightarrow{AB} \cdot \overrightarrow{AC} = AB \times AH$ sans tenir compte du sens des vecteurs.
- Confondre distance et norme, ou écrire des produits scalaires de points.
- Ne pas savoir démontrer la bilinéarité, alors qu'elle est utilisée partout dans le plan.
