---
id: trinome-second-degre-demo-1
type: demonstration
titre: "Résoudre par la forme canonique"
notions: [trinome-second-degre]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $a, b, c$ réels avec $a \neq 0$, et $\Delta = b^2 - 4ac$.
1. Établis la forme canonique de $ax^2 + bx + c$.
2. En déduire les solutions réelles de $ax^2 + bx + c = 0$ selon le signe de $\Delta$, ainsi que la factorisation lorsque $\Delta \geq 0$.

## Indices
1. Mets $a$ en facteur, puis reconnais le début de $\left(x + \frac{b}{2a}\right)^2$.
2. Si $\Delta < 0$, que dire du crochet ?
3. Si $\Delta \geq 0$, écris $\Delta = (\sqrt\Delta)^2$ et utilise $u^2 - v^2 = (u - v)(u + v)$.

## Étape clé
Compléter le carré : $x^2 + \frac{b}{a}x = \left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a^2}$.

## Corrigé
1. Pour tout réel $x$,
$$
ax^2 + bx + c = a\left[x^2 + \frac{b}{a}x + \frac{c}{a}\right] = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a^2} + \frac{c}{a}\right] = a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a^2}\right].
$$
2. Comme $a \neq 0$, l'équation équivaut à $\left(x + \frac{b}{2a}\right)^2 = \frac{\Delta}{4a^2}$.
- Si $\Delta < 0$, le membre de droite est strictement négatif et le carré est positif : aucune solution réelle.
- Si $\Delta = 0$ : $x = -\frac{b}{2a}$, et $ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2$.
- Si $\Delta > 0$ : $\frac{\Delta}{4a^2} = \left(\frac{\sqrt\Delta}{2|a|}\right)^2$, donc $x + \frac{b}{2a} = \pm \frac{\sqrt\Delta}{2a}$ (le $\pm$ absorbe le signe de $a$), soit $x = \frac{-b \pm \sqrt\Delta}{2a}$. En factorisant la différence de carrés, $ax^2 + bx + c = a(x - x_1)(x - x_2)$.

## Erreurs fréquentes
- Oublier de mettre $a$ en facteur avant de compléter le carré.
- Écrire $\sqrt{4a^2} = 2a$ sans valeur absolue (sans conséquence ici grâce au $\pm$, mais il faut le dire).
