---
id: extremum-local-vf-1
type: vrai-faux
titre: "Minimum strict et changement de signe de la dérivée"
notions: [extremum-local]
geste: verifier-hypotheses
difficulte: 3
duree: 10
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux ? Soit $f$ une fonction dérivable sur $\mathbb{R}$ qui admet un minimum local strict en $0$. Alors il existe $\eta > 0$ tel que $f' \leq 0$ sur $]-\eta, 0]$ et $f' \geq 0$ sur $[0, \eta[$.

## Indices
1. Le changement de signe de $f'$ est une condition suffisante de minimum. Est-elle nécessaire ?
2. Cherche une fonction coincée entre $x^2$ et $3x^2$, mais qui oscille très vite près de $0$.
3. Essaie $f(x) = x^2\left(2 + \sin\frac{1}{x}\right)$ pour $x \neq 0$, $f(0) = 0$, et calcule $f'$ aux points $\frac{1}{2k\pi}$.

## Étape clé
Vérifier que la fonction proposée est bien dérivable **en $0$** (taux d'accroissement), puis exhiber, dans tout intervalle $]0, \eta[$, un point où $f' < 0$.

## Corrigé
**Faux.** Soit $f(x) = x^2\left(2 + \sin\frac{1}{x}\right)$ pour $x \neq 0$ et $f(0) = 0$.

- *Minimum strict en $0$.* Comme $\sin\frac1x \geq -1$, $f(x) \geq x^2 > 0 = f(0)$ pour tout $x \neq 0$.
- *Dérivabilité.* Sur $\mathbb{R}^*$, $f$ est dérivable comme produit et composée, et
  $$
  f'(x) = 2x\left(2 + \sin\frac1x\right) - \cos\frac1x .
  $$
  En $0$ : $\left|\frac{f(x) - f(0)}{x}\right| = |x|\left(2 + \sin\frac1x\right) \leq 3|x| \to 0$, donc $f'(0) = 0$. Ainsi $f$ est dérivable sur $\mathbb{R}$.
- *Pas de signe constant à droite.* Soit $\eta > 0$. Pour $k$ entier assez grand, $x_k = \frac{1}{2k\pi} \in \,]0, \eta[$ et $x_k < \frac14$. Alors $\sin\frac{1}{x_k} = 0$, $\cos\frac{1}{x_k} = 1$ et $f'(x_k) = 4x_k - 1 < 0$. Donc $f'$ n'est pas positive sur $[0, \eta[$.

L'assertion est fausse : le changement de signe de $f'$ est suffisant pour un extremum, pas nécessaire.

## Erreurs fréquentes
- Croire que le tableau de variations décrit toujours une fonction dérivable : ici $f$ n'est monotone sur aucun intervalle $[0, \eta[$.
- Oublier de justifier la dérivabilité en $0$ : sans elle, le contre-exemple ne répond pas à l'énoncé.
