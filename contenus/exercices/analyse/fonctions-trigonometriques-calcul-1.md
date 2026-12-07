---
id: fonctions-trigonometriques-calcul-1
type: calcul
titre: "La somme des cos(kx)"
notions: [fonctions-trigonometriques]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '\sum_{k=1}^{n} \cos(kx) = \frac{\sin\left(\frac{(2n+1)x}{2}\right)}{2\sin\frac{x}{2}} - \frac12 \text{ si } x \notin 2\pi\mathbb{Z} \text{ ; } n \text{ si } x \in 2\pi\mathbb{Z}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n \in \mathbb{N}^*$ et $x$ réel. On pose $C_n(x) = \displaystyle\sum_{k=1}^{n} \cos(kx)$.

1. Calcule $C_n(x)$ lorsque $x \in 2\pi\mathbb{Z}$.
2. On suppose $x \notin 2\pi\mathbb{Z}$. Calcule $2\sin\frac{x}{2}\cos(kx)$ comme différence de deux sinus, puis donne une expression de $C_n(x)$ sans signe somme.
3. Vérifie le résultat pour $n = 1$.

## Indices
1. Développe $\sin\left(kx + \frac x2\right) - \sin\left(kx - \frac x2\right)$ avec la formule d'addition.
2. La somme obtenue est télescopique.
3. Pourquoi peut-on diviser par $\sin\frac x2$ ?

## Étape clé
Multiplier par $2\sin\frac{x}{2}$ pour transformer chaque terme en différence $\sin\left(\left(k + \frac12\right)x\right) - \sin\left(\left(k - \frac12\right)x\right)$, puis télescoper.

## Corrigé
**1.** Si $x \in 2\pi\mathbb{Z}$, chaque $kx$ est dans $2\pi\mathbb{Z}$, donc $\cos(kx) = 1$ et $C_n(x) = n$.

**2.** Par la formule d'addition, pour tout $k$,
$$
\sin\left(kx + \tfrac x2\right) - \sin\left(kx - \tfrac x2\right) = 2\cos(kx)\sin\tfrac x2 .
$$
En sommant pour $k$ de $1$ à $n$, les termes se télescopent :
$$
2\sin\tfrac x2 \; C_n(x) = \sin\left(\left(n + \tfrac12\right)x\right) - \sin\tfrac x2 .
$$
Comme $x \notin 2\pi\mathbb{Z}$, $\frac x2 \notin \pi\mathbb{Z}$ et $\sin\frac x2 \neq 0$. Donc
$$
C_n(x) = \frac{\sin\left(\frac{(2n+1)x}{2}\right)}{2\sin\frac{x}{2}} - \frac12 .
$$

**3.** Pour $n = 1$, avec $s = \sin\frac x2$ : $\sin\frac{3x}{2} = \sin\frac x2\left(3 - 4s^2\right)$ (formule d'addition appliquée à $\frac x2 + x$), donc la formule donne $\frac{3 - 4s^2}{2} - \frac12 = 1 - 2s^2 = \cos x$.

**Remarque.** La fonction $x \mapsto 1 + 2C_n(x) = \dfrac{\sin\left(\frac{(2n+1)x}{2}\right)}{\sin\frac x2}$ (prolongée par $2n+1$ sur $2\pi\mathbb{Z}$) s'appelle noyau de Dirichlet ; elle intervient dans l'étude des séries de Fourier.

## Erreurs fréquentes
- Diviser par $\sin\frac{x}{2}$ sans exclure $x \in 2\pi\mathbb{Z}$.
- Se tromper dans les bornes du télescopage et obtenir $\sin\left(\left(n - \frac12\right)x\right)$ au lieu de $\sin\left(\left(n + \frac12\right)x\right)$.
- Ne pas contrôler la formule sur $n = 1$ : c'est le moyen le plus rapide de repérer une erreur de signe.
