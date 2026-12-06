---
id: corps-des-reels-demo-1
type: demonstration
titre: "Premières conséquences des axiomes de corps ordonné"
notions: [corps-des-reels]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(K, +, \times, \leq)$ un corps commutatif muni d'un ordre total tel que, pour tous $x, y, z \in K$ : $x \leq y \Rightarrow x + z \leq y + z$, et $(0 \leq x$ et $0 \leq y) \Rightarrow 0 \leq xy$. Montre successivement :

1. si $x \leq 0$, alors $-x \geq 0$ ;
2. pour tout $x \in K$, $x^2 \geq 0$ ;
3. $1 > 0$ ;
4. si $x > 0$, alors $\frac{1}{x} > 0$.

## Indices
1. Pour 1, ajoute $-x$ aux deux membres de $x \leq 0$.
2. Pour 2, distingue les cas $x \geq 0$ et $x \leq 0$ ; dans le second, $x^2 = (-x)^2$.
3. Pour 4, raisonne par l'absurde et utilise $x \times \frac{1}{x} = 1$.

## Étape clé
Le cas $x \leq 0$ de la question 2 : se ramener à un produit de deux éléments positifs grâce à $x^2 = (-x)(-x)$.

## Corrigé
**1.** Si $x \leq 0$, en ajoutant $-x$ : $x + (-x) \leq 0 + (-x)$, soit $0 \leq -x$.

**2.** L'ordre est total : $x \geq 0$ ou $x \leq 0$. Si $x \geq 0$, l'axiome de compatibilité avec le produit donne $x \cdot x \geq 0$. Si $x \leq 0$, alors $-x \geq 0$ par 1, donc $(-x)(-x) \geq 0$ ; or $(-x)(-x) = x^2$ dans tout anneau commutatif. Dans les deux cas, $x^2 \geq 0$.

**3.** $1 = 1^2 \geq 0$ par 2, et $1 \neq 0$ dans un corps. Donc $1 > 0$.

**4.** Soit $x > 0$ ; $x \neq 0$ donc $\frac{1}{x}$ existe et est non nul. Supposons $\frac{1}{x} < 0$. Alors $-\frac{1}{x} > 0$ par 1, et $x \cdot \left(-\frac{1}{x}\right) \geq 0$, c'est-à-dire $-1 \geq 0$, d'où $1 \leq 0$ (on ajoute $1$), ce qui contredit 3. Donc $\frac{1}{x} > 0$.

**Conséquence.** Un corps dans lequel $-1$ est un carré, comme $\mathbb{C}$, ne peut pas être totalement ordonné de façon compatible : on aurait $-1 = i^2 \geq 0$.

## Erreurs fréquentes
- Utiliser dans la preuve des propriétés « connues » des réels (règle des signes) au lieu des seuls axiomes.
- Oublier de justifier $1 \neq 0$ pour obtenir l'inégalité stricte.
