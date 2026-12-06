---
id: theoreme-pythagore
titre: "Théorème de Pythagore et sa réciproque"
domaine: geometrie
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[calcul-litteral]]"]
ouvre_sur: ["[[trigonometrie-triangle-rectangle]]", "[[produit-scalaire-plan]]"]
voir_aussi: ["[[relations-metriques-triangle]]", "[[negation-contraposee]]", "[[histoire-des-mathematiques]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

**Théorème de Pythagore.** Si le triangle $ABC$ est rectangle en $A$, alors $BC^2=AB^2+AC^2$.

**Réciproque.** Si, dans un triangle $ABC$, $BC^2=AB^2+AC^2$, alors $ABC$ est rectangle en $A$.

**Contraposée** (souvent utilisée) : si $BC^2\neq AB^2+AC^2$, alors $ABC$ n'est pas rectangle en $A$. Si de plus $[BC]$ est le plus long côté, le triangle n'est rectangle en aucun sommet, puisque l'hypoténuse est toujours le plus long côté.

**Forme vectorielle** (dans tout espace préhilbertien réel) : $\vec u\perp\vec v\iff\|\vec u+\vec v\|^2=\|\vec u\|^2+\|\vec v\|^2$, puisque $\|\vec u+\vec v\|^2=\|\vec u\|^2+2\,\vec u\cdot\vec v+\|\vec v\|^2$. Le théorème et sa réciproque sont deux cas particuliers de la formule d'Al-Kashi (voir [[relations-metriques-triangle]]).

**Démonstrations classiques** : par découpage et recollement (un carré de côté $a+b$ contenant quatre triangles rectangles de côtés $a$ et $b$), par similitude des triangles formés par la hauteur issue de l'angle droit, par le produit scalaire.

Au cycle 4, le théorème sert à calculer une longueur, sa réciproque et sa contraposée à démontrer qu'un triangle est rectangle ou non ; c'est souvent l'un des premiers contextes où les élèves distinguent un énoncé de sa réciproque.

## Exemples et contre-exemples

- Côtés $3$, $4$, $5$ : $9+16=25$, le triangle est rectangle (triplet pythagoricien).
- Côtés $5$, $6$, $8$ : $25+36=61\neq64$ ; le plus grand côté est $8$, donc le triangle n'est pas rectangle (il est obtusangle car $64>61$).
- Côtés $6$, $8$, $10{,}1$ : $36+64=100\neq102{,}01$, triangle non rectangle, même si la figure « a l'air » rectangle.

## Erreurs classiques

- Utiliser le théorème direct pour prouver qu'un triangle est rectangle (c'est la réciproque qui sert).
- Ne pas identifier l'hypoténuse : tester l'égalité avec un côté qui n'est pas le plus long.
- Conclure à partir de valeurs approchées, ou écrire une chaîne d'égalités $BC^2=AB^2+AC^2=\dots$ avant de savoir si elle est vraie, au lieu de calculer séparément les deux membres.
- Écrire $BC=AB+AC$ (oubli des carrés).

## À l'oral

Leçon 15 (relations métriques dans le triangle) et leçon 42 (types de raisonnement : réciproque, contraposée) ; leçon 43 pour une approche historique.
