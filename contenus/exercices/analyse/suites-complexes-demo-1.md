---
id: suites-complexes-demo-1
type: demonstration
titre: "Convergence de la suite géométrique complexe"
notions: [suites-complexes]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [module-converge-donc-suite-complexe-converge]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $q \in \mathbb{C}$. Montre que la suite $(q^n)_{n\in\mathbb{N}}$ converge si et seulement si $|q| < 1$ ou $q = 1$, et précise sa limite dans chaque cas.

## Indices
1. Distingue les cas $|q| < 1$, $|q| > 1$ et $|q| = 1$.
2. Pour $|q| > 1$, une suite convergente est bornée.
3. Pour $|q| = 1$ et $q \neq 1$, suppose que $q^n \to \ell$ et compare les limites de $(q^{n+1})$ et de $(q \cdot q^n)$.

## Étape clé
Le cas $|q| = 1$, $q \neq 1$ : la suite est bornée, il faut un argument propre pour la divergence.

## Corrigé
**Si $|q| < 1$.** $|q^n - 0| = |q|^n$, et $|q|^n \to 0$ (suite géométrique réelle de raison dans $[0, 1[$). Donc $q^n \to 0$.

**Si $q = 1$.** La suite est constante égale à $1$, donc converge vers $1$.

**Si $|q| > 1$.** $|q^n| = |q|^n \to +\infty$, donc $(q^n)$ n'est pas bornée. Une suite convergente étant bornée, $(q^n)$ diverge.

**Si $|q| = 1$ et $q \neq 1$.** Supposons par l'absurde que $q^n \to \ell \in \mathbb{C}$. La suite $(q^{n+1})_n$ est extraite de $(q^n)$, donc tend vers $\ell$. Mais $q^{n+1} = q \cdot q^n \to q\ell$. Par unicité de la limite, $\ell = q\ell$, soit $(1-q)\ell = 0$, d'où $\ell = 0$ puisque $q \neq 1$. Or $|q^n| = 1$ pour tout $n$ et $|q^n| \to |\ell|$, donc $|\ell| = 1$ : contradiction. La suite diverge.

Les quatre cas recouvrent tous les $q \in \mathbb{C}$ : la suite converge si et seulement si $|q| < 1$ (limite $0$) ou $q = 1$ (limite $1$).

## Erreurs fréquentes
- Affirmer que $(q^n)$ converge pour $|q| = 1$ « car elle est bornée ».
- Traiter seulement $q = -1$ dans le cas $|q| = 1$ : il faut tous les $q = e^{i\theta}$ avec $\theta \notin 2\pi\mathbb{Z}$.
- Écrire « $q^n \to +\infty$ » si $|q| > 1$ : pour une suite complexe, on écrit $|q^n| \to +\infty$.
