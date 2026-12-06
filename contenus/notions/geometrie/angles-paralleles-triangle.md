---
id: angles-paralleles-triangle
titre: "Angles, parallèles et somme des angles d'un triangle"
domaine: geometrie
programmes: [college]
profils: [capes-ext-bac5-2027]
prerequis: []
ouvre_sur: []
voir_aussi: ["[[theoreme-thales]]", "[[relations-metriques-triangle]]", "[[types-de-raisonnement]]", "[[histoire-des-mathematiques]]"]
origine: lemme
relecture: a-relire
---

## Définition

- Deux angles sont **opposés par le sommet** s'ils ont le même sommet et si les côtés de l'un prolongent ceux de l'autre (deux droites sécantes déterminent deux paires de tels angles).
- Deux droites $(d)$ et $(d')$ coupées par une **sécante** $(\delta)$ en $A$ et $B$ déterminent huit angles. Deux de ces angles sont **alternes-internes** s'ils sont situés entre $(d)$ et $(d')$, de part et d'autre de $(\delta)$, et ont pour sommets $A$ et $B$ ; ils sont **correspondants** s'ils sont du même côté de $(\delta)$, l'un entre les deux droites et l'autre non, avec des sommets différents (ils « occupent la même position » en $A$ et en $B$).

## Énoncé

1. **Angles opposés par le sommet** : ils ont même mesure, car chacun est supplémentaire d'un même angle adjacent.
2. **Parallèles ⇒ angles égaux.** Si $(d)\parallel(d')$, alors deux angles alternes-internes ont même mesure, et deux angles correspondants ont même mesure.
3. **Réciproque.** Si une sécante forme avec $(d)$ et $(d')$ deux angles alternes-internes (ou deux angles correspondants) de même mesure, alors $(d)\parallel(d')$.
4. **Somme des angles d'un triangle** : dans tout triangle $ABC$, $\widehat A+\widehat B+\widehat C=180°$.

**Démonstration du point 4.** On trace la parallèle $(\Delta)$ à $(BC)$ passant par $A$. Les angles formés en $A$ par $(\Delta)$ avec $(AB)$ et $(AC)$ sont alternes-internes avec $\widehat B$ et $\widehat C$ (sécantes $(AB)$ et $(AC)$), donc leur sont égaux par le point 2. Ces deux angles et $\widehat A$ forment ensemble un angle plat, d'où la somme $180°$.

**Place du postulat des parallèles.** La réciproque (point 3) se démontre sans lui : si les droites se coupaient en $P$, le triangle $ABP$ aurait un angle extérieur égal à un angle intérieur non adjacent, ce qu'interdit le théorème de l'angle extérieur (Euclide, livre I). Le sens direct (point 2), et donc la somme des angles, repose sur le **postulat d'Euclide**, sous la forme de Playfair : par un point extérieur à une droite passe **une et une seule** parallèle à cette droite. Ce postulat est équivalent, en géométrie absolue (axiomes d'Euclide sans le cinquième postulat, avec l'axiome d'Archimède), à « la somme des angles de tout triangle vaut $180°$ ». En géométrie hyperbolique, où il est faux, la somme est strictement inférieure à $180°$.

Au collège (cycle 4, dès la 5e), ces propriétés sont énoncées et utilisées pour démontrer parallélismes et calculs d'angles ; la somme des angles du triangle y est démontrée par la construction ci-dessus. C'est souvent le premier lieu où les élèves distinguent une propriété de sa réciproque.

## Exemples et contre-exemples

- Un triangle a deux angles de $50°$ et $60°$ : le troisième mesure $180°-50°-60°=70°$.
- Si $(d)$ et $(d')$ se coupent en $P$ sous un angle de $20°$, deux angles alternes-internes formés par une sécante diffèrent exactement de $20°$ (dans le triangle $ABP$, un angle extérieur égale la somme des deux angles intérieurs non adjacents) : sans parallélisme, l'égalité est fausse.
- Un triangle ne peut avoir deux angles obtus, ni deux angles droits : leur somme dépasserait ou atteindrait $180°$.

## Erreurs classiques

- Affirmer l'égalité d'angles alternes-internes sans que les droites soient parallèles.
- Utiliser la propriété directe pour prouver un parallélisme (c'est la réciproque qui sert), ou l'inverse.
- Se tromper de paire : prendre deux angles du même côté de la sécante pour des alternes-internes, ou deux angles de même sommet pour des correspondants.
- « Démontrer » la somme des angles en mesurant plusieurs triangles ou en découpant les coins d'un triangle en papier : c'est une conjecture vérifiée, pas une preuve.

## À l'oral

Leçon 22 (alignement, parallélisme) et leçon 15 (relations angulaires dans le triangle) ; leçons 42 (réciproque, raisonnement par l'absurde) et 43 (postulat d'Euclide, géométries non euclidiennes) pour une mise en perspective.
