---
id: trigonometrie-triangle-rectangle
titre: "Trigonométrie dans le triangle rectangle"
domaine: geometrie
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[theoreme-pythagore]]"]
ouvre_sur: ["[[relations-metriques-triangle]]"]
voir_aussi: ["[[fonctions-trigonometriques]]", "[[theoreme-thales]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $ABC$ un triangle rectangle en $A$ et $\alpha=\widehat{ABC}$ l'angle aigu en $B$. On pose

$$
\cos\alpha=\frac{AB}{BC},\qquad \sin\alpha=\frac{AC}{BC},\qquad \tan\alpha=\frac{AC}{AB},
$$

soit « côté adjacent sur hypoténuse », « côté opposé sur hypoténuse », « côté opposé sur côté adjacent ». Ces rapports ne dépendent que de l'angle $\alpha$, et non du triangle rectangle choisi : deux triangles rectangles ayant un angle aigu égal se correspondent par une similitude, et le [[theoreme-thales]] donne l'égalité des rapports.

## Énoncé

Pour $\alpha\in\left]0,\frac\pi2\right[$ :

1. $0<\cos\alpha<1$ et $0<\sin\alpha<1$ (l'hypoténuse est le plus long côté).
2. $\cos^2\alpha+\sin^2\alpha=1$, conséquence du [[theoreme-pythagore]] ; $\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}$.
3. **Angles complémentaires** : $\cos\left(\frac\pi2-\alpha\right)=\sin\alpha$ et $\sin\left(\frac\pi2-\alpha\right)=\cos\alpha$ (l'angle en $C$ vaut $\frac\pi2-\alpha$).
4. **Valeurs remarquables** : $\cos30°=\frac{\sqrt3}{2}$, $\sin30°=\frac12$ ; $\cos45°=\sin45°=\frac{\sqrt2}{2}$ ; $\cos60°=\frac12$, $\sin60°=\frac{\sqrt3}{2}$ (demi-triangle équilatéral, demi-carré).

Au cycle 4, le cosinus est introduit puis sinus et tangente, pour calculer longueurs et angles avec la calculatrice ; au lycée, ces définitions sont prolongées par le cercle trigonométrique à tout réel (voir [[fonctions-trigonometriques]]), et l'on vérifie la cohérence des deux points de vue pour les angles aigus.

## Exemples et contre-exemples

- $ABC$ rectangle en $A$, $BC=10$, $\widehat{B}=30°$ : $AC=10\sin30°=5$ et $AB=10\cos30°=5\sqrt3$.
- $AB=3$, $AC=4$ : $\tan\widehat B=\frac43$, $\widehat B\approx53{,}1°$.
- Dans un triangle non rectangle de côtés $4$, $5$, $6$, le rapport $\frac45$ n'est le cosinus d'aucun de ses angles : il faut la formule d'Al-Kashi (voir [[relations-metriques-triangle]]).

## Erreurs classiques

- Utiliser ces formules dans un triangle qui n'est pas rectangle, ou repérer « opposé » et « adjacent » par rapport au mauvais angle.
- Calculatrice réglée en radians alors que l'énoncé est en degrés (ou l'inverse).
- Écrire $\cos=\dfrac{\text{hypoténuse}}{\text{adjacent}}$, ce qui donne un nombre supérieur à $1$.

## À l'oral

Leçon 11 (trigonométrie) et leçon 15 (relations métriques et angulaires dans le triangle).
