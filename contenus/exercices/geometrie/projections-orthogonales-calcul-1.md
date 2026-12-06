---
id: projections-orthogonales-calcul-1
type: calcul
titre: "Distance d'une fonction aux constantes"
notions: [projections-orthogonales]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: '\frac{2\sqrt{5}}{15}'
origine: lemme
relecture: a-relire
---

## Énoncé
On munit $C([0,1],\mathbb{R})$ du produit scalaire $\langle f,g\rangle=\int_0^1fg$ et l'on note $F$ le sous-espace des fonctions constantes. Soit $h:t\mapsto t^2$. Détermine la projection orthogonale de $h$ sur $F$, puis la distance de $h$ à $F$.

## Indices
1. La fonction constante $e:t\mapsto 1$ est une base orthonormée de $F$.
2. $d(h,F)=\|h-p_F(h)\|$.

## Étape clé
$p_F(h)=\langle h,e\rangle e=\int_0^1t^2\,\mathrm{d}t=\frac13$.

## Corrigé
$\|e\|^2=\int_0^11=1$, donc $(e)$ est une base orthonormée de $F$, de dimension finie. Alors $p_F(h)=\langle h,e\rangle e$ est la constante $\int_0^1t^2\,\mathrm{d}t=\frac13$ : la projection sur les constantes est la valeur moyenne.

$$
d(h,F)^2=\int_0^1\left(t^2-\frac13\right)^2\mathrm{d}t=\int_0^1t^4\,\mathrm{d}t-\frac23\int_0^1t^2\,\mathrm{d}t+\frac19=\frac15-\frac29+\frac19=\frac{4}{45},
$$
donc $d(h,F)=\frac{2}{\sqrt{45}}=\frac{2}{3\sqrt5}=\frac{2\sqrt5}{15}\approx 0{,}298$.

## Erreurs fréquentes
- Prendre $h(0)$ ou $h(1)$ comme meilleure constante.
- Oublier la racine carrée à la fin.
