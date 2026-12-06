---
id: trinome-second-degre
titre: "Polynômes du second degré : équations et inéquations"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5, lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[calcul-litteral]]"]
ouvre_sur: ["[[second-degre-complexe]]"]
voir_aussi: ["[[relations-coefficients-racines]]", "[[equations-inequations]]"]
origine: lemme
relecture: a-relire
---

## Définition

Un **trinôme du second degré** est une fonction $f : x \mapsto ax^2 + bx + c$ avec $a, b, c \in \mathbb{R}$ et $a \neq 0$. Son **discriminant** est $\Delta = b^2 - 4ac$.

**Forme canonique** (on complète le carré) :
$$
ax^2 + bx + c = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a^2}\right].
$$

## Énoncé

1. **Racines réelles.** Si $\Delta > 0$, l'équation $ax^2 + bx + c = 0$ a deux solutions réelles $x_{1,2} = \dfrac{-b \pm \sqrt{\Delta}}{2a}$ et $f(x) = a(x - x_1)(x - x_2)$. Si $\Delta = 0$, une solution double $x_0 = -\dfrac{b}{2a}$ et $f(x) = a(x - x_0)^2$. Si $\Delta < 0$, aucune solution réelle et $f$ ne se factorise pas dans $\mathbb{R}$.
2. **Signe.** $f(x)$ est du signe de $a$ pour tout $x$, sauf entre les racines (au sens strict) lorsque $\Delta > 0$, où il est du signe de $-a$.
3. **Variations.** $f$ admet un extremum en $-\dfrac{b}{2a}$, égal à $-\dfrac{\Delta}{4a}$ : minimum si $a > 0$, maximum si $a < 0$ ; la courbe est une parabole d'axe $x = -\dfrac{b}{2a}$.
4. **Somme et produit.** Si $\Delta \geq 0$, $x_1 + x_2 = -\dfrac{b}{a}$ et $x_1 x_2 = \dfrac{c}{a}$ (voir [[relations-coefficients-racines]]).

Si $a, b, c \in \mathbb{C}$, l'équation a toujours des solutions dans $\mathbb{C}$ (voir [[second-degre-complexe]]).

## Exemples et contre-exemples

- $2x^2 - 3x - 2 < 0$ : $\Delta = 9 + 16 = 25$, racines $-\frac{1}{2}$ et $2$, $a > 0$, donc l'ensemble des solutions est $\left]-\frac{1}{2}, 2\right[$.
- $x^2 + x + 1 > 0$ pour tout réel $x$ : $\Delta = -3 < 0$ et $a = 1 > 0$.
- Racine évidente : $x^2 - 2026x + 2025 = 0$ a pour racine $1$, donc l'autre est $2025$ (produit $= c/a$).

## Erreurs classiques

- Appliquer les formules quand $a = 0$ (ce n'est plus un trinôme) ou avec un $a$ dépendant d'un paramètre sans traiter le cas $a = 0$.
- Se tromper de signe entre les racines quand $a < 0$.
- Écrire $\sqrt{\Delta}$ avec $\Delta < 0$, ou oublier le facteur $a$ dans la forme factorisée.
- Résoudre une inéquation en ne donnant que les racines.

## À l'oral

Bac+5 : leçon 27 (second degré), en lien avec 25 (modélisation) et 39 (résolution d'équations). Au collège, on résout des équations produits et $x^2 = a$ ; le discriminant, la forme canonique et le signe du trinôme sont au programme de première (spécialité mathématiques). À l'oral, la démonstration par la forme canonique est attendue.
