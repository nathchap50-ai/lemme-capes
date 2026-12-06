---
id: trigonometrie-par-les-complexes-demo-1
type: demonstration
titre: "La somme des cos(kx)"
notions: [trigonometrie-par-les-complexes]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [partie-reelle-quotient]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n \in \mathbb{N}$ et $x \in \mathbb{R} \setminus 2\pi\mathbb{Z}$. Démontre que
$$
\sum_{k=0}^{n} \cos(kx) = \frac{\cos\left(\frac{nx}{2}\right)\sin\left(\frac{(n+1)x}{2}\right)}{\sin\left(\frac{x}{2}\right)} .
$$
Que vaut la somme si $x \in 2\pi\mathbb{Z}$ ?

## Indices
1. Écris la somme comme partie réelle de $\sum_{k=0}^{n} e^{ikx}$.
2. Pourquoi peut-on utiliser la formule de la somme géométrique ?
3. Factorise $1 - e^{i\theta}$ par $e^{i\theta/2}$.

## Étape clé
Factoriser numérateur et dénominateur par l'angle moitié, pour que le quotient s'écrive $e^{inx/2}$ fois un **réel**.

## Corrigé
Comme $\cos(kx) = \mathrm{Re}\left(e^{ikx}\right)$, la somme cherchée est la partie réelle de $S = \sum_{k=0}^{n} \left(e^{ix}\right)^k$. Puisque $x \notin 2\pi\mathbb{Z}$, $e^{ix} \neq 1$ et
$$
S = \frac{1 - e^{i(n+1)x}}{1 - e^{ix}} .
$$
Pour tout réel $\theta$, $1 - e^{i\theta} = e^{i\theta/2}\left(e^{-i\theta/2} - e^{i\theta/2}\right) = -2i\sin\frac{\theta}{2}\, e^{i\theta/2}$. Donc
$$
S = \frac{-2i\sin\frac{(n+1)x}{2}\, e^{i(n+1)x/2}}{-2i\sin\frac{x}{2}\, e^{ix/2}} = e^{inx/2}\, \frac{\sin\frac{(n+1)x}{2}}{\sin\frac{x}{2}} ,
$$
où $\sin\frac{x}{2} \neq 0$ car $x \notin 2\pi\mathbb{Z}$. Le quotient de sinus est réel, donc
$$
\sum_{k=0}^{n} \cos(kx) = \mathrm{Re}(S) = \frac{\cos\frac{nx}{2}\sin\frac{(n+1)x}{2}}{\sin\frac{x}{2}} .
$$
Si $x \in 2\pi\mathbb{Z}$, chaque $\cos(kx)$ vaut $1$ et la somme vaut $n + 1$.

En prenant la partie imaginaire, on obtient de même $\sum_{k=0}^{n} \sin(kx) = \frac{\sin\frac{nx}{2}\sin\frac{(n+1)x}{2}}{\sin\frac{x}{2}}$.

## Erreurs fréquentes
- Prendre la partie réelle du numérateur et du dénominateur séparément.
- Oublier le cas $x \in 2\pi\mathbb{Z}$, où la raison vaut $1$.
