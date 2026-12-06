---
id: methodes-approchees-integrales-calcul-2
type: calcul
titre: "Combien de trapèzes pour ln 2 ?"
notions: [methodes-approchees-integrales]
geste: appliquer
difficulte: 1
duree: 12
profils: []
confusions: []
reponse: '13'
origine: lemme
relecture: a-relire
---

## Énoncé
On approche $\ln2=\displaystyle\int_1^2\frac{\mathrm{d}t}t$.

1. Donne le plus petit entier $n$ pour lequel la majoration de l'erreur de la méthode des trapèzes garantit $|\ln2-T_n|<10^{-3}$.
2. Même question pour la méthode des rectangles à gauche.

## Indices
1. Calcule les deux premières dérivées de $f:t\mapsto\frac1t$ et leurs maximums en valeur absolue sur $[1,2]$.
2. Résous $\frac{(b-a)^3M_2}{12n^2}<10^{-3}$ en $n$ entier.
3. $12^2=144$ et $13^2=169$.

## Étape clé
Calculer $M_2$ sur $[1,2]$ puis résoudre une inéquation en entier, sans oublier que $n$ doit être entier.

## Corrigé
$f:t\mapsto\frac1t$ est de classe $C^2$ sur $[1,2]$, avec $f'(t)=-\frac1{t^2}$ et $f''(t)=\frac2{t^3}$. Les fonctions $|f'|$ et $|f''|$ sont décroissantes sur $[1,2]$, donc $M_1=1$ et $M_2=2$.

**1.** La majoration des trapèzes donne $|\ln2-T_n|\leq\frac{1^3\times2}{12n^2}=\frac1{6n^2}$. Or

$$
\frac1{6n^2}<10^{-3}\iff n^2>\frac{1000}6\approx166{,}7 .
$$

Comme $12^2=144<166{,}7<169=13^2$, le plus petit entier convenable est $n=13$.

**2.** La majoration des rectangles donne $|\ln2-R_n|\leq\frac{1^2\times1}{2n}=\frac1{2n}$, et $\frac1{2n}<10^{-3}\iff n>500$ : il faut $n=501$.

La méthode des trapèzes est beaucoup plus économe : son erreur est en $\frac1{n^2}$ au lieu de $\frac1n$.

## Erreurs fréquentes
- Prendre $M_2=f''(2)=\frac14$ : c'est le minimum de $|f''|$ sur $[1,2]$, pas son maximum.
- Répondre $n=12{,}9$ : $n$ est un nombre entier d'intervalles.
- Confondre ces valeurs de $n$, qui suffisent d'après la majoration, avec les plus petites valeurs pour lesquelles l'erreur réelle est inférieure à $10^{-3}$ (qui peuvent être plus petites).
