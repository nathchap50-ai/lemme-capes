---
id: projections-orthogonales-calcul-1
type: calcul
titre: "Distance de t² aux constantes, puis aux fonctions affines"
notions: [projections-orthogonales]
geste: appliquer
difficulte: 2
duree: 25
profils: []
confusions: []
reponse: '\frac{2\sqrt{5}}{15}\text{ ; }t\mapsto t-\frac16\text{ ; }\frac{1}{6\sqrt5}'
origine: lemme
relecture: a-relire
---

## Énoncé
On munit $C([0,1],\mathbb{R})$ du produit scalaire $\langle f,g\rangle=\int_0^1fg$ et l'on note $F$ le sous-espace des fonctions constantes. Soit $h:t\mapsto t^2$.

1. Détermine la projection orthogonale de $h$ sur $F$, puis la distance de $h$ à $F$.
2. Soit $G$ le sous-espace des fonctions affines $t\mapsto a+bt$. Construis une base orthonormée de $G$, détermine la projection orthogonale de $h$ sur $G$, puis $d(h,G)$. Interprète le résultat comme un problème de minimisation.

## Indices
1. La fonction constante $e:t\mapsto 1$ est une base orthonormée de $F$.
2. $d(h,F)=\|h-p_F(h)\|$.
3. Pour la question 2, orthonormalise $(1,t)$ : on obtient $e_0=1$ et $e_1=\sqrt3\,(2t-1)$.

## Étape clé
$p_F(h)=\langle h,e\rangle e=\int_0^1t^2\,\mathrm{d}t=\frac13$.

## Corrigé
**1.** $\|e\|^2=\int_0^11=1$, donc $(e)$ est une base orthonormée de $F$, de dimension finie. Alors $p_F(h)=\langle h,e\rangle e$ est la constante $\int_0^1t^2\,\mathrm{d}t=\frac13$ : la projection sur les constantes est la valeur moyenne.

$$
d(h,F)^2=\int_0^1\left(t^2-\frac13\right)^2\mathrm{d}t=\int_0^1t^4\,\mathrm{d}t-\frac23\int_0^1t^2\,\mathrm{d}t+\frac19=\frac15-\frac29+\frac19=\frac{4}{45},
$$
donc $d(h,F)=\frac{2}{\sqrt{45}}=\frac{2}{3\sqrt5}=\frac{2\sqrt5}{15}\approx 0{,}298$.

**2.** On orthonormalise $(1,t)$ : $\langle t,1\rangle=\frac12$, donc $v_1=t-\frac12$, avec $\|v_1\|^2=\int_0^1\left(t-\frac12\right)^2\mathrm{d}t=\frac{1}{12}$. D'où la base orthonormée $e_0=1$, $e_1=\sqrt3\,(2t-1)$. Ensuite
$$
\langle h,e_0\rangle=\frac13,\qquad\langle h,e_1\rangle=\sqrt3\int_0^1(2t^3-t^2)\,\mathrm{d}t=\sqrt3\left(\frac12-\frac13\right)=\frac{\sqrt3}{6},
$$
donc $p_G(h)=\frac13+\frac{\sqrt3}{6}\cdot\sqrt3\,(2t-1)=t-\frac16$. Enfin
$$
d(h,G)^2=\int_0^1\left(t^2-t+\frac16\right)^2\mathrm{d}t=\frac15-\frac12+\frac49-\frac16+\frac{1}{36}=\frac{1}{180},\qquad d(h,G)=\frac{1}{6\sqrt5}.
$$
Autrement dit, $\min_{(a,b)\in\mathbb{R}^2}\int_0^1\left(t^2-a-bt\right)^2\mathrm{d}t=\frac{1}{180}$, atteint seulement pour $a=-\frac16$, $b=1$ : c'est la version continue de la méthode des moindres carrés. Comme $F\subset G$, on a bien $d(h,G)\leq d(h,F)$.

## Erreurs fréquentes
- Prendre $h(0)$ ou $h(1)$ comme meilleure constante.
- Oublier la racine carrée à la fin.
