---
id: proportionnalite
titre: "Proportionnalité"
domaine: nombres-ensembles
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[fractions-et-rationnels]]"]
ouvre_sur: ["[[pourcentages-taux-evolution]]", "[[fonctions-affines-lineaires]]", "[[theoreme-thales]]"]
voir_aussi: ["[[applications-lineaires]]", "[[suites-arithmetiques-geometriques]]"]
origine: lemme
relecture: a-relire
---

## Définition

Deux grandeurs $x$ et $y$ (prenant des valeurs $x_1, \dots, x_n$ et $y_1, \dots, y_n$) sont **proportionnelles** s'il existe un réel $k$, le **coefficient de proportionnalité**, tel que $y_i = k\,x_i$ pour tout $i$. Formulation fonctionnelle : $y = f(x)$ avec $f$ une fonction **linéaire** $x \mapsto kx$.

## Énoncé

Pour $f : x \mapsto kx$, et pour tous réels $x, x'$ et $\lambda$ :

1. **Linéarité additive** : $f(x + x') = f(x) + f(x')$.
2. **Linéarité multiplicative** : $f(\lambda x) = \lambda f(x)$.
3. **Égalité des produits en croix** (quatrième proportionnelle) : si $x \neq 0$, $y = f(x)$ et $y' = f(x')$, alors $x\,y' = x'\,y$, d'où $y' = \frac{x'\,y}{x}$.
4. Dans un repère, la représentation graphique d'une situation de proportionnalité est une droite passant par l'origine (ou une partie d'une telle droite).

Au collège, la proportionnalité est travaillée dès le cycle 3 (procédures : coefficient, propriétés de linéarité, passage par l'unité), puis formalisée au cycle 4 avec les fonctions linéaires (troisième) et la caractérisation graphique. Elle sous-tend les pourcentages, les échelles, les vitesses et le théorème de Thalès.

## Exemples et contre-exemples

- Prix et masse à prix unitaire constant : proportionnels.
- Le périmètre d'un carré est proportionnel à son côté ($k = 4$), son aire ne l'est pas ($c \mapsto c^2$).
- Une fonction affine $x \mapsto ax + b$ avec $b \neq 0$ ne traduit pas une proportionnalité : un tarif « $10$ € d'abonnement plus $2$ € par unité » donne $12$ € pour $1$ unité et $14$ € pour $2$ unités.
- Taille et âge d'un enfant : grandeurs qui augmentent ensemble sans être proportionnelles.

## Erreurs classiques

- Croire que deux grandeurs qui « augmentent ensemble » sont proportionnelles.
- Utiliser un modèle additif (« il y a $3$ de plus ») au lieu du modèle multiplicatif (obstacle classique chez les élèves).
- Appliquer la règle de trois à une situation affine non linéaire.
- Confondre proportionnalité et variations relatives : augmenter $x$ de $10$ % augmente $y = kx$ de $10$ %, ce qui est faux pour $y = x^2$ (hausse de $21$ %).

## À l'oral

Bac+5 : leçons 20 (proportionnalité et géométrie) et 24 (pourcentages et taux d'évolution). Lien avec la linéarité en algèbre (voir [[applications-lineaires]]) pour la prise de recul attendue.
