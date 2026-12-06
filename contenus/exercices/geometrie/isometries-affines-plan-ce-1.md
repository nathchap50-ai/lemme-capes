---
id: isometries-affines-plan-ce-1
type: contre-exemple
titre: "Une réflexion suivie d'une translation"
notions: [isometries-affines-plan]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [symetrie-glissee-vecteur-quelconque]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne un contre-exemple à l'énoncé : « La composée d'une réflexion et d'une translation de vecteur non nul est une symétrie glissée, donc n'a aucun point fixe. » Puis corrige l'énoncé.

## Indices
1. Prends la réflexion d'axe $(Ox)$, $z\mapsto\bar z$, et une translation de vecteur orthogonal à l'axe.
2. Cherche les points fixes.

## Étape clé
$f(z)=\bar z+i$ a des points fixes.

## Corrigé
Soit $f=t\circ s$, où $s:z\mapsto\bar z$ est la réflexion d'axe $(Ox)$ et $t$ la translation de vecteur d'affixe $i$ : $f(z)=\bar z+i$. Pour $z=x+iy$, $f(z)=x+i(1-y)$. Les points fixes vérifient $y=1-y$, soit $y=\frac12$ : $f$ fixe toute la droite $y=\frac12$. C'est la réflexion d'axe $y=\frac12$, pas une symétrie glissée.

Énoncé correct : la composée $t_{\vec u}\circ s_{\mathcal{D}}$ est une symétrie glissée (sans point fixe) si et seulement si la composante de $\vec u$ parallèle à $\mathcal{D}$ est non nulle. En décomposant $\vec u=\vec u_\parallel+\vec u_\perp$, la composée est la symétrie glissée d'axe $\mathcal{D}+\frac12\vec u_\perp$ et de vecteur $\vec u_\parallel$, qui se réduit à une réflexion si $\vec u_\parallel=\vec 0$.

## Erreurs fréquentes
- Choisir un vecteur parallèle à l'axe, qui donne justement une symétrie glissée.
- Oublier de démontrer que la composée a des points fixes.
