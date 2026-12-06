---
id: reperage-demo-1
type: demonstration
titre: "La formule de la distance en repère orthonormé"
notions: [reperage]
geste: rediger-preuve
difficulte: 1
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Le plan est muni d'un repère orthonormé. Démontre que, pour tous points $A(x_A,y_A)$ et $B(x_B,y_B)$,
$$
AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}.
$$

## Indices
1. Introduis le point $C(x_B,y_A)$.
2. Traite à part les cas où $A$ et $B$ ont même abscisse ou même ordonnée.

## Étape clé
Le triangle $ACB$ est rectangle en $C$, puisque $(AC)$ est parallèle à l'axe des abscisses et $(CB)$ à l'axe des ordonnées, et ces axes sont perpendiculaires.

## Corrigé
Si $y_A=y_B$, $A$ et $B$ sont sur une parallèle à l'axe des abscisses et $AB=|x_B-x_A|$, car le vecteur $\vec\imath$ est unitaire ; la formule est vérifiée. De même si $x_A=x_B$.

Sinon, soit $C(x_B,y_A)$. On a $\overrightarrow{AC}=(x_B-x_A)\vec\imath$ et $\overrightarrow{CB}=(y_B-y_A)\vec\jmath$. Comme $\vec\imath\perp\vec\jmath$, le triangle $ACB$ est rectangle en $C$, et comme $\|\vec\imath\|=\|\vec\jmath\|=1$, $AC=|x_B-x_A|$ et $CB=|y_B-y_A|$. Par le théorème de Pythagore,
$$
AB^2=AC^2+CB^2=(x_B-x_A)^2+(y_B-y_A)^2,
$$
d'où la formule, $AB$ étant positif. Les deux hypothèses du repère orthonormé ont servi : l'orthogonalité pour Pythagore, les normes unitaires pour $AC$ et $CB$.

## Erreurs fréquentes
- Oublier les valeurs absolues dans $AC=|x_B-x_A|$.
- Ne pas dire où servent l'orthogonalité et les normes unitaires, ce qui masque pourquoi la formule échoue dans un autre repère.
