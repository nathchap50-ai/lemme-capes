---
id: theoreme-thales
titre: "Théorème de Thalès et sa réciproque"
domaine: geometrie
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[proportionnalite]]"]
ouvre_sur: ["[[vecteurs-plan]]"]
voir_aussi: ["[[similitudes]]", "[[applications-affines]]", "[[negation-contraposee]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soient $(d)$ et $(d')$ deux droites sécantes en $A$, $B$ et $M$ deux points de $(d)$ distincts de $A$, $C$ et $N$ deux points de $(d')$ distincts de $A$.

**Théorème de Thalès.** Si les droites $(BC)$ et $(MN)$ sont parallèles, alors

$$
\frac{AM}{AB}=\frac{AN}{AC}=\frac{MN}{BC}.
$$

**Réciproque.** Si $\dfrac{AM}{AB}=\dfrac{AN}{AC}$ **et** si les points $A$, $B$, $M$ et les points $A$, $C$, $N$ sont **dans le même ordre**, alors $(MN)$ et $(BC)$ sont parallèles.

**Forme vectorielle**, qui englobe les deux : $(MN)\parallel(BC)$ si et seulement s'il existe un réel $k$ tel que $\overrightarrow{AM}=k\overrightarrow{AB}$ et $\overrightarrow{AN}=k\overrightarrow{AC}$ ; on a alors $\overrightarrow{MN}=k\overrightarrow{BC}$. Le passage d'une configuration à l'autre est l'homothétie de centre $A$ et de rapport $k$.

**Forme générale (projection parallèle).** Trois droites parallèles coupent deux sécantes $(\delta)$ et $(\delta')$ en $P,Q,R$ et $P',Q',R'$ ; alors $\dfrac{PQ}{PR}=\dfrac{P'Q'}{P'R'}$ : une projection parallèle conserve les rapports de longueurs sur une droite (c'est une application affine, voir [[applications-affines]]).

Au cycle 4, le théorème est vu en configuration « triangle emboîté » puis « papillon », avec sa réciproque et sa contraposée (pour montrer que deux droites ne sont pas parallèles) ; il fonde la notion d'agrandissement-réduction et, au lycée, la colinéarité de vecteurs (voir [[vecteurs-plan]]).

## Exemples et contre-exemples

- $AB=6$, $AM=4$, $AC=9$, $(MN)\parallel(BC)$, $M\in[AB]$ : $AN=9\times\frac46=6$.
- Contre-exemple à une réciproque sans condition d'ordre : $A(0,0)$, $B(2,0)$, $C(0,2)$, $M(1,0)$, $N(0,-1)$. On a $\frac{AM}{AB}=\frac{AN}{AC}=\frac12$, mais $\overrightarrow{MN}=(-1,-1)$ et $\overrightarrow{BC}=(-2,2)$ ne sont pas colinéaires.
- Avec $AM=4$, $AB=6$, $AN=5$, $AC=7$ : $\frac46\neq\frac57$ (car $28\neq30$), donc par contraposée $(MN)$ et $(BC)$ ne sont pas parallèles.

## Erreurs classiques

- Écrire les rapports dans le désordre ($\frac{AM}{MB}$ mêlé à $\frac{AN}{AC}$), ou utiliser $\frac{MB}{AB}$ comme rapport de $MN$ à $BC$.
- Appliquer la réciproque sans vérifier l'ordre des points.
- Utiliser le théorème direct pour prouver un parallélisme, ou comparer des valeurs approchées des rapports.

## À l'oral

Leçon 20 (proportionnalité et géométrie) et leçon 22 (alignement, parallélisme) ; leçon 42 pour les liens entre énoncé, réciproque et contraposée.
