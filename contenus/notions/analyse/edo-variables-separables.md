---
id: edo-variables-separables
titre: "Équations différentielles à variables séparables"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[edo-lineaire-ordre-1]]"]
ouvre_sur: []
voir_aussi: ["[[theoreme-bijection]]", "[[fonctions-trigonometriques-reciproques]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une équation différentielle du premier ordre est **à variables séparables** si elle s'écrit

$$
(E) \quad y' = f(x)\,g(y),
$$

où $f$ est continue sur un intervalle $I$ et $g$ continue sur un intervalle $J$. Une **solution** est un couple formé d'un intervalle $K \subset I$ et d'une fonction $y : K \to J$ dérivable telle que $y'(x) = f(x)g(y(x))$ pour tout $x \in K$. L'intervalle de définition fait partie de la solution : contrairement au cas linéaire, il **dépend de la condition initiale**.

## Énoncé

**Méthode.** Notons $F$ une primitive de $f$ sur $I$.

1. **Solutions constantes.** Si $g(c) = 0$, la fonction constante égale à $c$ est solution sur $I$.
2. **Solutions qui évitent les zéros de $g$.** Soit $J'$ un intervalle inclus dans $J$ sur lequel $g$ ne s'annule pas, et $G$ une primitive de $\frac1g$ sur $J'$. Une fonction dérivable $y : K \to J'$ est solution de $(E)$ si et seulement s'il existe une constante $C$ telle que

$$
G(y(x)) = F(x) + C \quad \text{pour tout } x \in K .
$$

Comme $G' = \frac1g$ garde un signe constant sur $J'$ (valeurs intermédiaires), $G$ est strictement monotone, donc bijective de $J'$ sur l'intervalle $G(J')$ ([[theoreme-bijection]]) ; on obtient $y(x) = G^{-1}(F(x) + C)$ pour les $x$ tels que $F(x) + C \in G(J')$.

**Unicité (admise, théorème de Cauchy-Lipschitz).** Si de plus $g$ est de classe $C^1$ sur $J$, deux solutions égales en un point coïncident sur l'intersection de leurs intervalles. En particulier, une solution qui prend, en un point, une valeur $c$ telle que $g(c) = 0$ est constante égale à $c$ : les autres solutions ne rencontrent jamais les zéros de $g$, et l'étape 2 les donne toutes.

## Hypothèses à vérifier

- **Ne pas diviser par $g(y)$ sans précaution.** Écrire $\frac{y'}{g(y)} = f(x)$ suppose $g(y(x)) \neq 0$. Sans hypothèse de régularité sur $g$, une solution peut toucher un zéro de $g$ sans être constante : pour $y' = 2\sqrt{\lvert y\rvert}$, la fonction nulle et la fonction égale à $0$ sur $]-\infty,0]$ et à $x^2$ sur $[0,+\infty[$ sont deux solutions sur $\mathbb{R}$ valant $0$ en $0$ (pour $x \geq 0$, $2\sqrt{x^2} = 2x$ ; la dérivée en $0$ vaut $0$ des deux côtés). Ici $g : y \mapsto 2\sqrt{\lvert y\rvert}$ n'est pas dérivable en $0$.
- **L'intervalle de définition.** Même avec $f$ et $g$ de classe $C^\infty$ sur $\mathbb{R}$, une solution peut ne pas être définie sur $\mathbb{R}$ : la solution de $y' = 1 + y^2$, $y(0) = 0$ est $\tan$ sur $\left]-\frac\pi2,\frac\pi2\right[$, et elle ne se prolonge pas au-delà (elle tend vers $\pm\infty$).
- **Une solution vit sur un intervalle.** La formule $y(x) = \frac{1}{1-x}$, obtenue pour $y' = y^2$, $y(0) = 1$, n'est une solution du problème que sur $]-\infty,1[$, l'intervalle qui contient $0$.
- **Le domaine de $G^{-1}$.** On doit vérifier que $F(x) + C$ reste dans $G(J')$ : pour $y' = e^{-y}$, $e^{y} = x + C$ n'a de sens que si $x + C > 0$.

## Démonstration

**Solutions constantes.** Si $y = c$ avec $g(c) = 0$, alors $y' = 0 = f(x)g(c)$.

**Équivalence de l'étape 2.** Soit $y : K \to J'$ dérivable. La fonction $G \circ y$ est dérivable sur $K$ de dérivée $\frac{y'(x)}{g(y(x))}$. Donc

$$
y' = f(x)g(y) \iff \frac{y'(x)}{g(y(x))} = f(x) \iff (G\circ y - F)' = 0 \text{ sur } K \iff G\circ y = F + C,
$$

la dernière équivalence venant de ce que $K$ est un **intervalle** ([[sens-de-variation-derivee]]). La division par $g(y(x))$ est licite car $y$ est à valeurs dans $J'$.

**Monotonie de $G$.** $\frac1g$ est continue et ne s'annule pas sur l'intervalle $J'$ ; par le [[theoreme-valeurs-intermediaires]], elle garde un signe constant, donc $G$ est strictement monotone et continue : c'est une bijection de $J'$ sur l'intervalle $G(J')$.

## Exemples et contre-exemples

- **Explosion en temps fini.** $y' = y^2$. Solution constante : $0$. Sur $J' = \,]0,+\infty[$ ou $]-\infty,0[$, $G(y) = -\frac1y$, donc $-\frac{1}{y(x)} = x + C$, soit $y(x) = \frac{1}{-C - x}$. Avec $y(0) = 1$ : $y(x) = \frac{1}{1-x}$ sur $]-\infty,1[$.
- **Équation logistique.** $y' = y(1-y)$, $y(0) = \frac12$. Les solutions constantes sont $0$ et $1$ ; par unicité ($g$ est polynomiale), la solution cherchée reste dans $]0,1[$. Là, $\frac{1}{y(1-y)} = \frac1y + \frac{1}{1-y}$, $G(y) = \ln\frac{y}{1-y}$, d'où $\frac{y}{1-y} = e^{x+C}$ et, avec la condition initiale, $y(x) = \frac{1}{1 + e^{-x}}$, définie sur $\mathbb{R}$.
- **Arc tangente.** $y' = 1 + y^2$ : $g$ ne s'annule pas, $G = \arctan$ ([[fonctions-trigonometriques-reciproques]]), $\arctan y = x + C$ impose $x + C \in \left]-\frac\pi2,\frac\pi2\right[$, et $y(x) = \tan(x + C)$.
- **Cas linéaire.** $y' = a(x)y$ est à variables séparables ; la méthode redonne $y = \lambda e^{A}$, mais la preuve par $z = ye^{-A}$ ([[edo-lineaire-ordre-1]]) évite de traiter à part la solution nulle.
- **Non-unicité.** $y' = 2\sqrt{\lvert y\rvert}$, ci-dessus.

## Erreurs classiques

- **Oublier les solutions constantes**, ou diviser par $g(y)$ sans dire pourquoi $y$ évite les zéros de $g$.
- **Donner une « solution » sur une réunion d'intervalles** ($\mathbb{R}\setminus\{1\}$ pour $\frac{1}{1-x}$) : seule la composante qui contient le point initial répond au problème de Cauchy.
- **Croire que les solutions sont définies sur $I$ tout entier**, comme dans le cas linéaire.
- **Manipuler $\mathrm{d}y$ et $\mathrm{d}x$ comme des nombres** (« $\frac{\mathrm{d}y}{g(y)} = f(x)\,\mathrm{d}x$ ») sans justification : l'écriture est une aide mnémotechnique ; la preuve passe par la dérivée de $G \circ y$.
- **Écrire $\ln y$ au lieu de $\ln\lvert y\rvert$**, ou ne pas déterminer le signe de $y$.

## À l'oral

- Notion **hors programme du lycée** sous ce nom. En terminale, des équations non linéaires comme l'équation logistique sont traitées par un changement de fonction guidé ($z = \frac1y$ ramène $y' = y(1-y)$ à $z' = -z + 1$, linéaire).
- **Leçon 40 (modèles d'évolution)** : modèle de Verhulst, comparaison avec le modèle de Malthus $y' = ay$. **Leçon 44** : cinétique chimique, chute avec frottement quadratique. **Leçon 36** : un exemple d'équation non linéaire montre que l'intervalle de définition peut dépendre de la condition initiale.
- **Oral 1 bac+3** : sois prête à justifier la séparation (dérivée de $G\circ y$), à traiter les solutions constantes et à exhiber un exemple d'explosion ($y' = y^2$).
