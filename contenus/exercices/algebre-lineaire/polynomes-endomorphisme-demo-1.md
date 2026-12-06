---
id: polynomes-endomorphisme-demo-1
type: demonstration
titre: "Valeurs propres et polynôme annulateur"
notions: [polynomes-endomorphisme]
geste: rediger-preuve
difficulte: 2
duree: 12
profils: [capes-ext-bac3-2027]
confusions: [racine-annulateur-donc-vp, polynome-image-vecteur]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f\in\mathcal{L}(E)$ et $P\in\mathbb{K}[X]$ tel que $P(f)=0$.
1. Montre que toute valeur propre de $f$ est racine de $P$.
2. Montre par un exemple qu'une racine de $P$ n'est pas forcément valeur propre de $f$.

## Indices
1. Si $f(x)=\lambda x$, calcule $f^k(x)$ par récurrence.
2. Pense à $f=\mathrm{id}_E$.

## Étape clé
$P(f)(x)=P(\lambda)\,x$ pour tout vecteur propre $x$ associé à $\lambda$.

## Corrigé
**1.** Soit $\lambda$ une valeur propre et $x\neq 0$ tel que $f(x)=\lambda x$. Par récurrence, $f^k(x)=\lambda^kx$ pour tout $k\in\mathbb{N}$ ($f^{k+1}(x)=f(\lambda^kx)=\lambda^{k+1}x$). Si $P=\sum_k a_kX^k$ :
$$
0=P(f)(x)=\sum_k a_kf^k(x)=\Big(\sum_k a_k\lambda^k\Big)x=P(\lambda)\,x.
$$
Comme $x\neq 0$, $P(\lambda)=0$.

**2.** $P=X^2-1=(X-1)(X+1)$ annule $f=\mathrm{id}_E$ ($E\neq\{0\}$), mais $-1$ n'est pas valeur propre de $\mathrm{id}_E$ : son spectre est $\{1\}$.

## Erreurs fréquentes
- Écrire $P(f(x))=P(\lambda x)$ : c'est $P(f)(x)$ qu'il faut calculer.
