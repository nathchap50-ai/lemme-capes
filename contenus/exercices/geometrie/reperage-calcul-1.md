---
id: reperage-calcul-1
type: calcul
titre: "Distances sur la sphère terrestre"
notions: [reperage]
utilise: [fonctions-trigonometriques-reciproques]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [parallele-terrestre-grand-cercle]
reponse: '\frac{3200\pi}{3}\text{ ; }1600\pi\text{ et }6400\arccos\frac34'
origine: lemme
relecture: a-relire
---

## Énoncé
On assimile la Terre à une sphère de centre $O$ et de rayon $R=6\,400$ km.

1. Deux villes sont sur le même méridien, l'une à la latitude $30°$ Nord, l'autre à la latitude $60°$ Nord. Calcule la longueur, en kilomètres, de l'arc de méridien qui les joint (valeur exacte).
2. Deux villes $A$ et $B$ sont à la latitude $60°$ Nord, et leurs longitudes diffèrent de $90°$. Calcule la longueur de l'arc de parallèle qui les joint, puis celle de l'arc de grand cercle qui les joint (on admet que c'est le plus court chemin sur la sphère). Compare.

## Indices
1. Un méridien est un demi-grand cercle, de centre le centre de la Terre.
2. Quel angle au centre sépare les deux villes ?
3. Pour la question 2, place $A$ et $B$ dans un repère orthonormé adapté et calcule $AB$ : le triangle $OAB$ est isocèle en $O$.

## Étape clé
L'angle au centre vaut $60°-30°=30°=\frac\pi6$ rad. Pour la question 2, l'angle au centre $\theta=\widehat{AOB}$ se déduit de la corde : $AB=2R\sin\frac\theta2$.

## Corrigé
**1.** Les deux villes sont sur un même demi-grand cercle de centre $O$ et de rayon $R=6\,400$ km. L'angle au centre entre elles est la différence des latitudes, $30°=\frac\pi6$ rad. La longueur de l'arc vaut
$$
R\times\frac\pi6=\frac{6\,400\pi}{6}=\frac{3\,200\pi}{3}\approx 3\,351\text{ km}.
$$

**2.** *Arc de parallèle.* Le parallèle de latitude $60°$ est un cercle de rayon $R\cos 60°=\frac R2$, et les longitudes diffèrent d'un angle droit : l'arc mesure $\frac R2\times\frac\pi2=\frac{\pi R}{4}=1\,600\pi\approx 5\,027$ km.

*Arc de grand cercle.* Dans un repère orthonormé centré en $O$, d'axe $(Oz)$ l'axe des pôles et dont le méridien origine passe par $A$, la formule de la fiche donne
$$
A\left(\tfrac R2,\,0,\,\tfrac{\sqrt3}{2}R\right),\qquad B\left(0,\,\tfrac R2,\,\tfrac{\sqrt3}{2}R\right),\qquad AB^2=\frac{R^2}{4}+\frac{R^2}{4}=\frac{R^2}{2}.
$$
Le triangle $OAB$ est isocèle en $O$ ; la médiane issue de $O$ est hauteur et bissectrice, donc $\sin\frac\theta2=\frac{AB/2}{R}=\frac{\sqrt2}{4}$, puis $\cos\theta=1-2\sin^2\frac\theta2=1-\frac14=\frac34$. Comme $\theta\in[0,\pi]$, $\theta=\arccos\frac34\approx 0{,}723$ rad, et l'arc de grand cercle mesure
$$
R\theta=6\,400\arccos\tfrac34\approx 4\,626\text{ km}.
$$
Le chemin le long du parallèle est donc plus long d'environ $400$ km : c'est pourquoi les avions ne suivent pas les parallèles.

## Erreurs fréquentes
- Utiliser le rayon d'un parallèle, $R\cos\lambda$, alors que l'arc est pris sur un méridien.
- Calculer avec $30$ au lieu de $\frac\pi6$ dans la formule $\ell=R\theta$, qui exige des radians.
