---
id: series-alternees-ce-1
type: contre-exemple
titre: "Une série alternée convergente sans décroissance"
notions: [series-alternees]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Le critère spécial des séries alternées demande que $(a_n)$ soit décroissante. Montre que cette hypothèse est suffisante mais pas nécessaire : trouve une suite $(a_n)_{n \geq 2}$ de réels strictement positifs, de limite nulle, décroissante à partir d'**aucun** rang, telle que $\sum (-1)^n a_n$ converge **sans** converger absolument.

## Indices
1. Pars d'une série alternée qui converge grâce au critère, et ajoute-lui une série absolument convergente.
2. Essaie $(-1)^n a_n = \frac{(-1)^n}{n} + \frac{1}{n^{3/2}}$ et calcule $a_n$.
3. Pour la non-décroissance, compare $a_n$ et $a_{n+1}$ selon la parité de $n$.

## Étape clé
Avec $a_n = \frac1n + \frac{(-1)^n}{n^{3/2}}$, la perturbation $\frac{1}{n^{3/2}}$ est négligeable devant $\frac1n$, ce qui garde la positivité et la divergence de $\sum a_n$, mais grande devant l'écart $\frac1n - \frac{1}{n+1} \approx \frac{1}{n^2}$, ce qui casse la décroissance.

## Corrigé
Pour $n \geq 2$, posons $a_n = \dfrac1n + \dfrac{(-1)^n}{n^{3/2}}$.

**Positivité et limite.** $a_n \geq \frac1n - \frac{1}{n^{3/2}} = \frac1n\left(1 - \frac{1}{\sqrt n}\right) > 0$, et $0 < a_n \leq \frac2n \to 0$.

**Pas de décroissance.** Soit $n \geq 3$ impair. Alors
$$
a_{n+1} - a_n = \frac{1}{n+1} - \frac1n + \frac{1}{(n+1)^{3/2}} + \frac{1}{n^{3/2}} > \frac{1}{n^{3/2}} - \frac{1}{n(n+1)} > 0 ,
$$
car $n^{3/2} < n(n+1)$. Ainsi $a_{n+1} > a_n$ pour tout $n$ impair : $(a_n)$ n'est décroissante à partir d'aucun rang.

**Convergence.** $(-1)^n a_n = \dfrac{(-1)^n}{n} + \dfrac{1}{n^{3/2}}$. La série $\sum \frac{(-1)^n}{n}$ converge par le critère spécial ($\frac1n$ décroît vers $0$) et $\sum \frac{1}{n^{3/2}}$ converge (Riemann, $\frac32 > 1$) : leur somme converge.

**Pas de convergence absolue.** $\lvert(-1)^n a_n\rvert = a_n \geq \left(1 - \frac{1}{\sqrt2}\right)\frac1n$ pour $n \geq 2$, et $\sum \frac1n$ diverge.

**Bilan.** Le critère spécial donne une condition suffisante. Quand $(a_n)$ n'est pas décroissante, on ne peut rien conclure directement : on cherche une décomposition (ici, alternée décroissante plus absolument convergente), comme dans l'exemple de la fiche où le même procédé conduit à une divergence.

## Erreurs fréquentes
- Proposer une série absolument convergente, comme $a_n = \frac{2 + (-1)^n}{n^2}$ : elle n'est pas décroissante et $\sum(-1)^n a_n$ converge, mais l'énoncé exige l'absence de convergence absolue.
- Montrer seulement que $(a_n)$ n'est pas décroissante sur tout $\mathbb{N}$, sans exclure une décroissance à partir d'un certain rang.
- Oublier de vérifier $a_n > 0$.
