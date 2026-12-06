---
id: vecteurs-plan-calcul-1
type: calcul
titre: "Un paramètre pour la colinéarité"
notions: [vecteurs-plan]
geste: appliquer
difficulte: 1
duree: 6
profils: []
confusions: [colinearite-par-quotients]
reponse: 'm\in\{-4\,;\,4\}'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans une base du plan, on considère $\vec u(m,2)$ et $\vec v(8,m)$, où $m$ est un réel. Détermine toutes les valeurs de $m$ pour lesquelles $\vec u$ et $\vec v$ sont colinéaires.

## Indices
1. Utilise le déterminant plutôt que des quotients.
2. L'équation obtenue est du second degré.

## Étape clé
$\det(\vec u,\vec v)=m^2-16$.

## Corrigé
$\vec u$ et $\vec v$ sont colinéaires si et seulement si $\det(\vec u,\vec v)=m\times m-8\times 2=m^2-16=0$, soit $m=4$ ou $m=-4$.

Vérification : pour $m=4$, $\vec v(8,4)=2\vec u$ avec $\vec u(4,2)$ ; pour $m=-4$, $\vec v(8,-4)=-2\vec u$ avec $\vec u(-4,2)$.

## Erreurs fréquentes
- Écrire $\frac8m=\frac m2$ et oublier le cas $m=0$ (ici sans conséquence, mais la méthode est fragile).
- Ne garder que la solution positive $m=4$.
