---
id: loi-de-poisson-calcul-1
type: calcul
titre: "Espérance de 1/(X+1) pour une loi de Poisson"
notions: [loi-de-poisson]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '\frac{1-e^{-\lambda}}{\lambda}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\lambda>0$ et $X\sim\mathcal{P}(\lambda)$. Justifie que $\frac{1}{X+1}$ admet une espérance et calcule $E\left(\frac{1}{X+1}\right)$.

## Indices
1. Applique le théorème de transfert : il faut la convergence absolue de $\sum\frac{1}{k+1}e^{-\lambda}\frac{\lambda^k}{k!}$.
2. $\frac{1}{k+1}\cdot\frac{1}{k!}=\frac{1}{(k+1)!}$.
3. Fais apparaître $\sum_{j\geq 1}\frac{\lambda^j}{j!}=e^\lambda-1$.

## Étape clé
L'identité $\frac{\lambda^k}{(k+1)!}=\frac1\lambda\cdot\frac{\lambda^{k+1}}{(k+1)!}$, qui ramène à la série de l'exponentielle.

## Corrigé
Les termes $\frac{1}{k+1}e^{-\lambda}\frac{\lambda^k}{k!}$ sont positifs et majorés par $e^{-\lambda}\frac{\lambda^k}{k!}$, terme général d'une série convergente : par le théorème de transfert, $\frac{1}{X+1}$ admet une espérance (c'est d'ailleurs une variable bornée par $1$). Ensuite
$$
E\left(\frac{1}{X+1}\right)=e^{-\lambda}\sum_{k=0}^{+\infty}\frac{\lambda^k}{(k+1)!}=\frac{e^{-\lambda}}{\lambda}\sum_{j=1}^{+\infty}\frac{\lambda^j}{j!}=\frac{e^{-\lambda}}{\lambda}\left(e^{\lambda}-1\right)=\frac{1-e^{-\lambda}}{\lambda}.
$$

Contrôle : quand $\lambda\to 0$, $X$ vaut $0$ avec une probabilité proche de $1$, et $\frac{1-e^{-\lambda}}{\lambda}\to 1$.

## Erreurs fréquentes
- Écrire $E\left(\frac{1}{X+1}\right)=\frac{1}{E(X)+1}=\frac{1}{\lambda+1}$.
- Oublier que la somme $\sum_{j\geq 1}$ commence à $1$ : $\sum_{j\geq 1}\frac{\lambda^j}{j!}=e^\lambda-1$.
