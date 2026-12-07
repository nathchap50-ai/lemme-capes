---
id: fonctions-trigonometriques-reciproques-demo-1
type: demonstration
titre: "arctan x + arctan(1/x)"
notions: [fonctions-trigonometriques-reciproques]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [une-constante-sur-reunion-intervalles]
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $x \neq 0$, on pose $g(x) = \arctan x + \arctan\frac1x$.

1. Montre que $g$ est dérivable sur $\mathbb{R}^*$ et calcule $g'$.
2. Un élève conclut : « donc $g$ est constante sur $\mathbb{R}^*$, égale à $g(1) = \frac{\pi}{2}$ ». Montre que cette conclusion est fausse et donne la valeur exacte de $g(x)$ pour tout $x \neq 0$.
3. En déduire la limite de $x\left(\frac{\pi}{2} - \arctan x\right)$ quand $x \to +\infty$.

## Indices
1. Dérive $x \mapsto \arctan\frac1x$ comme une composée : la dérivée de $x \mapsto \frac1x$ est $-\frac{1}{x^2}$.
2. Sur quels ensembles le résultat « dérivée nulle, donc constante » s'applique-t-il ? Calcule $g(-1)$.
3. Pour la question 3, pose $u = \frac1x$ et reconnais un taux d'accroissement de $\arctan$ en $0$.

## Étape clé
$\mathbb{R}^*$ n'est pas un intervalle : $g$ est constante sur $]-\infty, 0[$ et sur $]0, +\infty[$ séparément, avec deux constantes à déterminer chacune.

## Corrigé
**1.** $x \mapsto \frac1x$ est dérivable sur $\mathbb{R}^*$ et $\arctan$ est dérivable sur $\mathbb{R}$, donc $g$ est dérivable sur $\mathbb{R}^*$ et
$$
g'(x) = \frac{1}{1 + x^2} + \left(-\frac{1}{x^2}\right)\frac{1}{1 + \frac{1}{x^2}} = \frac{1}{1 + x^2} - \frac{1}{x^2 + 1} = 0.
$$

**2.** Le théorème « dérivée nulle sur un intervalle, donc constante » ne s'applique pas sur $\mathbb{R}^*$, qui n'est pas un intervalle. Il s'applique séparément sur $]0, +\infty[$ et sur $]-\infty, 0[$.

- Sur $]0, +\infty[$ : $g(x) = g(1) = 2\arctan 1 = \frac{\pi}{2}$.
- Sur $]-\infty, 0[$ : $g(x) = g(-1) = 2\arctan(-1) = -\frac{\pi}{2}$.

La conclusion de l'élève est donc fausse pour $x < 0$ : $g(x) = \frac{\pi}{2}$ si $x > 0$ et $g(x) = -\frac{\pi}{2}$ si $x < 0$. (On peut aussi le voir par imparité : $g(-x) = -g(x)$.)

**3.** Pour $x > 0$, $\frac{\pi}{2} - \arctan x = \arctan\frac1x$, donc, avec $u = \frac1x$,
$$
x\left(\frac{\pi}{2} - \arctan x\right) = \frac{\arctan u - \arctan 0}{u - 0}.
$$
Quand $x \to +\infty$, $u \to 0^+$ et ce taux d'accroissement tend vers $\arctan'(0) = 1$. Ainsi $x\left(\frac{\pi}{2} - \arctan x\right) \to 1$ : l'écart entre $\arctan x$ et $\frac{\pi}{2}$ se comporte comme $\frac1x$ (on écrira plus tard $\arctan x = \frac{\pi}{2} - \frac1x + o\left(\frac1x\right)$).

## Erreurs fréquentes
- Oublier le facteur $-\frac{1}{x^2}$ dans la dérivée de $\arctan\frac1x$.
- Conclure à une constante unique sur $\mathbb{R}^*$.
- Chercher la constante en $x = 0$, où $g$ n'est pas définie.
