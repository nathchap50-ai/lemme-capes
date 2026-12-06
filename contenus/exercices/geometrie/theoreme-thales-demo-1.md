---
id: theoreme-thales-demo-1
type: demonstration
titre: "Le théorème de Thalès sous forme vectorielle"
notions: [theoreme-thales]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $A,B,C$ trois points non alignés, $M$ un point de $(AB)$ et $N$ un point de $(AC)$, avec $\overrightarrow{AM}=k\overrightarrow{AB}$ et $\overrightarrow{AN}=\lambda\overrightarrow{AC}$. Démontre que $(MN)\parallel(BC)$ si et seulement si $k=\lambda$, et qu'alors $\overrightarrow{MN}=k\overrightarrow{BC}$.

## Indices
1. Exprime $\overrightarrow{MN}$ et $\overrightarrow{BC}$ dans la base $(\overrightarrow{AB},\overrightarrow{AC})$.
2. Si $M=N$, alors $M=N=A$ : traite ce cas à part ou remarque qu'il correspond à $k=\lambda=0$.

## Étape clé
$(\overrightarrow{AB},\overrightarrow{AC})$ est une base du plan, donc on peut identifier les coordonnées.

## Corrigé
Comme $A,B,C$ ne sont pas alignés, $(\overrightarrow{AB},\overrightarrow{AC})$ est une base du plan vectoriel. On a
$$
\overrightarrow{MN}=\overrightarrow{AN}-\overrightarrow{AM}=-k\overrightarrow{AB}+\lambda\overrightarrow{AC},\qquad\overrightarrow{BC}=-\overrightarrow{AB}+\overrightarrow{AC}.
$$

Si $k=\lambda$, alors $\overrightarrow{MN}=k\overrightarrow{BC}$ : les vecteurs sont colinéaires, donc $(MN)\parallel(BC)$ (ou $M=N=A$ lorsque $k=0$, cas dégénéré).

Réciproquement, supposons $M\neq N$ et $(MN)\parallel(BC)$. Il existe $\mu$ tel que $\overrightarrow{MN}=\mu\overrightarrow{BC}$, soit $-k\overrightarrow{AB}+\lambda\overrightarrow{AC}=-\mu\overrightarrow{AB}+\mu\overrightarrow{AC}$. Par unicité des coordonnées dans une base, $k=\mu$ et $\lambda=\mu$, donc $k=\lambda$.

En passant aux normes, $\overrightarrow{MN}=k\overrightarrow{BC}$ donne $\frac{MN}{BC}=|k|=\frac{AM}{AB}=\frac{AN}{AC}$ : on retrouve le théorème de Thalès, et le signe commun de $k$ et $\lambda$ traduit la condition d'ordre de la réciproque.

## Erreurs fréquentes
- Identifier les coefficients sans avoir justifié que $(\overrightarrow{AB},\overrightarrow{AC})$ est une base.
- Oublier que l'égalité des rapports de longueurs ne donne que $|k|=|\lambda|$.
