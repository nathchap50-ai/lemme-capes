---
id: produit-scalaire-espace-calcul-1
type: calcul
titre: "Distance d'un point à un plan : calcul et preuve"
notions: [produit-scalaire-espace]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '\frac{7}{3}'
origine: lemme
relecture: a-relire
---

## Énoncé
En repère orthonormé de l'espace, calcule la distance du point $M(1,2,3)$ au plan $\mathcal{P}$ d'équation $2x-y+2z+1=0$.

Démontre ensuite la formule utilisée : pour un plan $\mathcal{P}:ax+by+cz+d=0$ de vecteur normal $\vec n(a,b,c)$ et un point $M(x_M,y_M,z_M)$, le projeté orthogonal $H$ de $M$ sur $\mathcal{P}$ vérifie $MH=\dfrac{|ax_M+by_M+cz_M+d|}{\sqrt{a^2+b^2+c^2}}$, et $MH\leq MQ$ pour tout point $Q$ de $\mathcal{P}$.

## Indices
1. Un vecteur normal à $\mathcal{P}$ se lit sur son équation.
2. La formule fait intervenir $\sqrt{a^2+b^2+c^2}$.
3. Pour la démonstration, cherche $H$ sous la forme $M+\lambda\vec n$ et écris que $H\in\mathcal{P}$.

## Étape clé
$d(M,\mathcal{P})=\frac{|2\times 1-2+2\times 3+1|}{\sqrt{4+1+4}}$.

## Corrigé
Le repère est orthonormé, donc
$$
d(M,\mathcal{P})=\frac{|2-2+6+1|}{\sqrt{2^2+(-1)^2+2^2}}=\frac{7}{3}.
$$
Le projeté orthogonal $H$ de $M$ sur $\mathcal{P}$ s'obtient avec $\overrightarrow{MH}=-\frac{7}{9}\vec n$, où $\vec n(2,-1,2)$ : $H\left(-\frac59,\frac{25}{9},\frac{13}{9}\right)$, et l'on vérifie $-\frac{10}{9}-\frac{25}{9}+\frac{26}{9}+1=0$.

**Démonstration.** La droite passant par $M$ et dirigée par $\vec n$ est orthogonale à $\mathcal{P}$ ; elle le coupe en $H=M+\lambda\vec n$, où $\lambda$ est donné par
$$
a(x_M+\lambda a)+b(y_M+\lambda b)+c(z_M+\lambda c)+d=0\iff\lambda=-\frac{ax_M+by_M+cz_M+d}{a^2+b^2+c^2}.
$$
Donc $MH=|\lambda|\,\|\vec n\|=\frac{|ax_M+by_M+cz_M+d|}{\sqrt{a^2+b^2+c^2}}$ (le repère est orthonormé, donc $\|\vec n\|=\sqrt{a^2+b^2+c^2}$). Pour $Q\in\mathcal{P}$, $\overrightarrow{HQ}$ est dans la direction de $\mathcal{P}$, donc orthogonal à $\overrightarrow{MH}$, et $MQ^2=MH^2+HQ^2\geq MH^2$ : $H$ est le point de $\mathcal{P}$ le plus proche de $M$. Ici $\lambda=-\frac79$, ce qui redonne $H$.

## Erreurs fréquentes
- Oublier le terme constant $d=1$ dans le numérateur.
- Diviser par $a^2+b^2+c^2=9$ au lieu de $3$.
