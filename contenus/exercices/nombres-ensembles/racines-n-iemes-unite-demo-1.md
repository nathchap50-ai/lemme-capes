---
id: racines-n-iemes-unite-demo-1
type: demonstration
titre: "Somme des puissances p-ièmes des racines de l'unité"
notions: [racines-n-iemes-unite]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n \geq 2$, $\omega = e^{2i\pi/n}$ et $p \in \mathbb{Z}$. Démontre que
$$
\sum_{k=0}^{n-1} \omega^{kp} = \begin{cases} n & \text{si } n \mid p, \\ 0 & \text{sinon.} \end{cases}
$$

## Indices
1. Écris $\omega^{kp} = (\omega^p)^k$.
2. À quelle condition a-t-on $\omega^p = 1$ ?
3. Si $\omega^p \neq 1$, reconnais une somme géométrique.

## Étape clé
Établir que $\omega^p = 1 \iff n \mid p$, puis distinguer les deux cas.

## Corrigé
On a $\omega^{kp} = q^k$ avec $q = \omega^p = e^{2i\pi p/n}$. Or $q = 1$ si et seulement si $\frac{2\pi p}{n} \in 2\pi\mathbb{Z}$, c'est-à-dire $\frac{p}{n} \in \mathbb{Z}$, c'est-à-dire $n \mid p$.

**Si $n \mid p$**, $q = 1$ et chacun des $n$ termes vaut $1$ : la somme vaut $n$.

**Sinon**, $q \neq 1$ et
$$
\sum_{k=0}^{n-1} q^k = \frac{1 - q^n}{1 - q}, \quad \text{avec } q^n = \omega^{pn} = \left(\omega^n\right)^p = 1 ,
$$
donc la somme est nulle.

Pour $p = 1$, on retrouve que la somme des racines $n$-ièmes de l'unité est nulle.

## Erreurs fréquentes
- Appliquer la formule de la somme géométrique sans vérifier $q \neq 1$.
- Affirmer $\omega^p = 1 \Rightarrow p = n$ : il suffit que $p$ soit un multiple de $n$, y compris $0$ ou négatif.
