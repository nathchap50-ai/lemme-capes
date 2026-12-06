---
id: methode-de-newton-demo-1
type: demonstration
titre: "Convergence de la méthode de Héron"
notions: [methode-de-newton]
geste: rediger-preuve
difficulte: 3
duree: 25
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $A > 0$, $x_0 > 0$ et, pour tout $n \in \mathbb{N}$, $x_{n+1} = \frac{1}{2}\left(x_n + \frac{A}{x_n}\right)$.

1. Démontre que la suite est bien définie et que, pour tout $n \in \mathbb{N}$, $x_{n+1} - \sqrt{A} = \frac{(x_n - \sqrt{A})^2}{2x_n}$.
2. En déduis que $x_n \geq \sqrt{A}$ pour $n \geq 1$, puis que $(x_n)_{n \geq 1}$ est décroissante.
3. Démontre que $(x_n)$ converge vers $\sqrt{A}$ et que $0 \leq x_{n+1} - \sqrt{A} \leq \frac{(x_n - \sqrt{A})^2}{2\sqrt{A}}$ pour $n \geq 1$.

## Indices
1. Montre par récurrence que $x_n > 0$, puis réduis $x_{n+1} - \sqrt{A}$ au même dénominateur.
2. Pour la décroissance, calcule $x_{n+1} - x_n$.
3. Passe à la limite dans la relation de récurrence.

## Étape clé
L'identité $x_{n+1} - \sqrt{A} = \frac{(x_n - \sqrt{A})^2}{2x_n}$, qui donne à la fois la minoration et la vitesse.

## Corrigé
1. Par récurrence, $x_n > 0$ : c'est vrai pour $x_0$, et si $x_n > 0$, $x_{n+1}$ est la moitié d'une somme de deux réels strictement positifs. La suite est donc bien définie. Puis
$$
x_{n+1} - \sqrt{A} = \frac{x_n^2 + A - 2\sqrt{A}\,x_n}{2x_n} = \frac{(x_n - \sqrt{A})^2}{2x_n} .
$$

2. Le membre de droite est positif, donc $x_{n+1} \geq \sqrt{A}$ pour tout $n$, c'est-à-dire $x_n \geq \sqrt{A}$ pour $n \geq 1$. Pour $n \geq 1$, $x_{n+1} - x_n = \frac{A - x_n^2}{2x_n} \leq 0$ car $x_n^2 \geq A$ : la suite $(x_n)_{n \geq 1}$ est décroissante.

3. Décroissante et minorée par $\sqrt{A}$, elle converge vers $\ell \geq \sqrt{A} > 0$. La fonction $x \mapsto \frac{1}{2}\left(x + \frac{A}{x}\right)$ est continue en $\ell$, donc $\ell = \frac{1}{2}\left(\ell + \frac{A}{\ell}\right)$, soit $\ell^2 = A$ et $\ell = \sqrt{A}$. Enfin, pour $n \geq 1$, $x_n \geq \sqrt{A}$ donne $2x_n \geq 2\sqrt{A}$, d'où
$$
0 \leq x_{n+1} - \sqrt{A} \leq \frac{(x_n - \sqrt{A})^2}{2\sqrt{A}} .
$$
C'est la convergence quadratique.

## Erreurs fréquentes
- Oublier que $x_0$ peut être inférieur à $\sqrt{A}$ : la minoration ne vaut qu'à partir de $n = 1$.
- Passer à la limite sans avoir établi la convergence.
