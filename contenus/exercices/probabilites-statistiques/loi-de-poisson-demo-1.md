---
id: loi-de-poisson-demo-1
type: demonstration
titre: "Espérance et variance de la loi de Poisson"
notions: [loi-de-poisson, variables-discretes]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [poisson-variance-carre]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\lambda>0$ et $X\sim\mathcal{P}(\lambda)$.

1. Vérifie que les $P(X=k)$ définissent bien une loi.
2. Montre que $X$ admet une espérance et que $E(X)=\lambda$.
3. Calcule $E\big(X(X-1)\big)$ et en déduis $V(X)$.

## Indices
1. $\sum_{k\geq 0}\frac{\lambda^k}{k!}=e^\lambda$.
2. Le terme $k=0$ est nul ; $\frac{k}{k!}=\frac{1}{(k-1)!}$ pour $k\geq 1$.
3. $V(X)=E\big(X(X-1)\big)+E(X)-E(X)^2$.

## Étape clé
Passer par le moment factoriel $E\big(X(X-1)\big)$, qui se calcule comme $E(X)$, au lieu de $E(X^2)$.

## Corrigé
**1.** Les nombres $e^{-\lambda}\frac{\lambda^k}{k!}$ sont positifs et $\sum_{k\geq 0}e^{-\lambda}\frac{\lambda^k}{k!}=e^{-\lambda}e^{\lambda}=1$.

**2.** La série $\sum kP(X=k)$ est à termes positifs. Pour $k\geq 1$, $kP(X=k)=e^{-\lambda}\frac{\lambda^k}{(k-1)!}$, donc
$$
\sum_{k=1}^{+\infty}kP(X=k)=\lambda e^{-\lambda}\sum_{j=0}^{+\infty}\frac{\lambda^j}{j!}=\lambda<+\infty.
$$
$X$ admet une espérance et $E(X)=\lambda$.

**3.** De même, par transfert (série à termes positifs), $E\big(X(X-1)\big)=e^{-\lambda}\sum_{k\geq 2}\frac{\lambda^k}{(k-2)!}=\lambda^2$. Donc $X^2=X(X-1)+X$ admet une espérance, $E(X^2)=\lambda^2+\lambda$, et
$$
V(X)=E(X^2)-E(X)^2=\lambda^2+\lambda-\lambda^2=\lambda.
$$

## Erreurs fréquentes
- Ne pas justifier la convergence des séries.
- Réindexer en oubliant que les termes $k=0$ (et $k=1$ pour le moment factoriel) sont nuls.
