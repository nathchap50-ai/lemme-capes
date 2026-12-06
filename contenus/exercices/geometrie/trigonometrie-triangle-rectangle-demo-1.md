---
id: trigonometrie-triangle-rectangle-demo-1
type: demonstration
titre: "Relations fondamentales dans le triangle rectangle"
notions: [trigonometrie-triangle-rectangle]
geste: rediger-preuve
difficulte: 1
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $ABC$ un triangle rectangle en $A$ et $x=\widehat B$.

1. Démontre que $0<\cos x<1$ et $0<\sin x<1$.
2. Démontre que $\cos^2x+\sin^2x=1$ et que $\tan x=\frac{\sin x}{\cos x}$.
3. Démontre que $\sin x=\cos(90°-x)$.

## Indices
1. Dans un triangle rectangle, l'hypoténuse est le plus grand côté.
2. Utilise le théorème de Pythagore.
3. Que vaut $\widehat C$ ?

## Étape clé
$\cos^2x+\sin^2x=\frac{AB^2+AC^2}{BC^2}$ et le théorème de Pythagore.

## Corrigé
Par définition, $\cos x=\frac{AB}{BC}$, $\sin x=\frac{AC}{BC}$ et $\tan x=\frac{AC}{AB}$.

1. D'après le théorème de Pythagore, $BC^2=AB^2+AC^2>AB^2$, donc $BC>AB>0$ et $0<\cos x<1$. De même $0<\sin x<1$.

2. $\cos^2x+\sin^2x=\frac{AB^2+AC^2}{BC^2}=\frac{BC^2}{BC^2}=1$, et $\frac{\sin x}{\cos x}=\frac{AC/BC}{AB/BC}=\frac{AC}{AB}=\tan x$.

3. La somme des angles du triangle donne $\widehat C=180°-90°-x=90°-x$. Le côté opposé à $\widehat B$ est le côté adjacent à $\widehat C$ : $\sin x=\frac{AC}{BC}=\cos\widehat C=\cos(90°-x)$.

## Erreurs fréquentes
- Écrire $\cos^2x$ comme $\cos(x^2)$.
- Oublier que ces définitions supposent un triangle rectangle et un angle aigu.
