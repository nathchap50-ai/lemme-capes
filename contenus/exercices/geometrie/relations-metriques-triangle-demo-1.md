---
id: relations-metriques-triangle-demo-1
type: demonstration
titre: "Le théorème de la médiane"
notions: [relations-metriques-triangle]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $ABC$ un triangle et $A'$ le milieu de $[BC]$. Démontre que
$$
AB^2+AC^2=2AA'^2+\frac{BC^2}{2}.
$$

## Indices
1. Écris $\overrightarrow{AB}=\overrightarrow{AA'}+\overrightarrow{A'B}$ et $\overrightarrow{AC}=\overrightarrow{AA'}+\overrightarrow{A'C}$.
2. Utilise $\overrightarrow{A'C}=-\overrightarrow{A'B}$.

## Étape clé
Les doubles produits $\pm 2\,\overrightarrow{AA'}\cdot\overrightarrow{A'B}$ se compensent.

## Corrigé
Comme $A'$ est le milieu de $[BC]$, $\overrightarrow{A'C}=-\overrightarrow{A'B}$ et $A'B=\frac{BC}{2}$. En développant les carrés scalaires :
$$
AB^2=\|\overrightarrow{AA'}+\overrightarrow{A'B}\|^2=AA'^2+2\,\overrightarrow{AA'}\cdot\overrightarrow{A'B}+A'B^2,
$$
$$
AC^2=\|\overrightarrow{AA'}-\overrightarrow{A'B}\|^2=AA'^2-2\,\overrightarrow{AA'}\cdot\overrightarrow{A'B}+A'B^2.
$$
En additionnant : $AB^2+AC^2=2AA'^2+2A'B^2=2AA'^2+2\times\frac{BC^2}{4}=2AA'^2+\frac{BC^2}{2}$.

Application : la longueur d'une médiane se calcule à partir des trois côtés, $AA'^2=\frac{2AB^2+2AC^2-BC^2}{4}$.

## Erreurs fréquentes
- Écrire $\|\vec u+\vec v\|^2=\|\vec u\|^2+\|\vec v\|^2$ en oubliant le double produit.
- Remplacer $A'B^2$ par $\frac{BC^2}{2}$ au lieu de $\frac{BC^2}{4}$.
