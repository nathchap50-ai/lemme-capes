---
id: produit-scalaire-abstrait-calcul-1
type: calcul
titre: "Un angle entre deux fonctions"
notions: [produit-scalaire-abstrait]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: []
reponse: '\frac{\sqrt{3}}{2}'
origine: lemme
relecture: a-relire
---

## Énoncé
On munit $C([0,1],\mathbb{R})$ du produit scalaire $\langle f,g\rangle=\int_0^1f(t)g(t)\,\mathrm{d}t$. Soient $f:t\mapsto 1$ et $g:t\mapsto t$. Calcule $\cos\theta=\frac{\langle f,g\rangle}{\|f\|\,\|g\|}$.

## Indices
1. Calcule $\langle f,g\rangle$, $\|f\|^2$ et $\|g\|^2$ séparément.
2. Le résultat est bien dans $[-1,1]$ : pourquoi ?

## Étape clé
$\langle f,g\rangle=\frac12$, $\|f\|=1$, $\|g\|=\frac{1}{\sqrt3}$.

## Corrigé
$$
\langle f,g\rangle=\int_0^1t\,\mathrm{d}t=\frac12,\qquad\|f\|^2=\int_0^11\,\mathrm{d}t=1,\qquad\|g\|^2=\int_0^1t^2\,\mathrm{d}t=\frac13.
$$
Donc
$$
\cos\theta=\frac{1/2}{1\times\frac{1}{\sqrt3}}=\frac{\sqrt3}{2},
$$
soit un angle de $\frac\pi6$ entre $f$ et $g$. L'inégalité de Cauchy-Schwarz garantit que ce quotient est dans $[-1,1]$.

## Erreurs fréquentes
- Oublier la racine carrée dans $\|g\|=\sqrt{\langle g,g\rangle}$.
- Calculer $\int_0^1 t\,\mathrm{d}t$ comme $1$.
