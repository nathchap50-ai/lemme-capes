---
id: produit-scalaire-plan-calcul-1
type: calcul
titre: "Cosinus, sinus et aire par le produit scalaire et le déterminant"
notions: [produit-scalaire-plan]
utilise: [relations-metriques-triangle]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [formule-orthonormee-hors-repere-orthonorme]
reponse: '\cos\widehat{BAC}=\frac35\text{ ; }\sin\widehat{BAC}=\frac45\text{ ; aire }4'
origine: lemme
relecture: a-relire
---

## Énoncé
Le plan est muni d'un repère orthonormé.

1. Avec $A(1,2)$, $B(4,3)$ et $C(2,5)$, calcule la valeur exacte de $\cos\widehat{BAC}$.
2. Démontre que, pour tous vecteurs $\vec u(x,y)$ et $\vec v(x',y')$,
$$
(\vec u\cdot\vec v)^2+\det(\vec u,\vec v)^2=\|\vec u\|^2\,\|\vec v\|^2 .
$$
3. En déduire, pour $\vec u$ et $\vec v$ non nuls d'angle géométrique $\theta\in[0,\pi]$, que $|\det(\vec u,\vec v)|=\|\vec u\|\,\|\vec v\|\sin\theta$, puis calcule $\sin\widehat{BAC}$ et l'aire du triangle $ABC$.

## Indices
1. Calcule $\overrightarrow{AB}\cdot\overrightarrow{AC}$ en coordonnées.
2. Calcule ensuite $AB$ et $AC$.
3. Pour la question 2, développe les deux carrés : les doubles produits se compensent.

## Étape clé
$\cos\widehat{BAC}=\frac{\overrightarrow{AB}\cdot\overrightarrow{AC}}{AB\times AC}$. Pour la question 3, $\sin\theta\geq 0$ sur $[0,\pi]$, ce qui fixe le signe de la racine.

## Corrigé
**1.** $\overrightarrow{AB}(3,1)$ et $\overrightarrow{AC}(1,3)$. Le repère étant orthonormé :
$$
\overrightarrow{AB}\cdot\overrightarrow{AC}=3+3=6,\qquad AB=AC=\sqrt{10},\qquad\cos\widehat{BAC}=\frac{6}{10}=\frac35.
$$
L'angle mesure environ $53{,}1°$.

**2.** On développe :
$$
(xx'+yy')^2+(xy'-x'y)^2=x^2x'^2+y^2y'^2+2xx'yy'+x^2y'^2+x'^2y^2-2xx'yy'=(x^2+y^2)(x'^2+y'^2).
$$
C'est l'identité de Lagrange ; elle redonne l'inégalité de Cauchy-Schwarz $|\vec u\cdot\vec v|\leq\|\vec u\|\,\|\vec v\|$ dans le plan.

**3.** Comme $\vec u\cdot\vec v=\|\vec u\|\,\|\vec v\|\cos\theta$, l'identité donne $\det(\vec u,\vec v)^2=\|\vec u\|^2\|\vec v\|^2(1-\cos^2\theta)=\|\vec u\|^2\|\vec v\|^2\sin^2\theta$, et $\sin\theta\geq 0$ pour $\theta\in[0,\pi]$, d'où $|\det(\vec u,\vec v)|=\|\vec u\|\,\|\vec v\|\sin\theta$.

Ici $\det(\overrightarrow{AB},\overrightarrow{AC})=3\times 3-1\times 1=8$, donc $\sin\widehat{BAC}=\frac{8}{10}=\frac45$ (on vérifie $\frac{9}{25}+\frac{16}{25}=1$). L'aire vaut
$$
\mathcal{S}=\frac12\,AB\times AC\,\sin\widehat{BAC}=\frac12\,|\det(\overrightarrow{AB},\overrightarrow{AC})|=4.
$$

## Erreurs fréquentes
- Diviser par $AB^2$ ou oublier les normes.
- Calculer $\overrightarrow{AB}$ comme $A-B$, ce qui change le signe d'un seul des deux vecteurs et donc celui du cosinus.
