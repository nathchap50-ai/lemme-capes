---
id: combinaisons-calcul-1
type: calcul
titre: "Chemins sur un quadrillage passant par un point"
notions: [combinaisons]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: '30'
origine: lemme
relecture: a-relire
---

## Énoncé
On se déplace sur un quadrillage du point $O(0,0)$ au point $B(5,3)$ par pas unitaires vers la droite ($D$) ou vers le haut ($H$).

1. Combien y a-t-il de chemins de $O$ à $B$ ?
2. Combien de ces chemins passent par le point $C(2,1)$ ?

## Indices
1. Un chemin de $O$ à $B$ est un mot de $8$ lettres comportant $5$ lettres $D$ et $3$ lettres $H$.
2. Il est déterminé par les positions des $3$ lettres $H$.
3. Un chemin qui passe par $C$ est la concaténation d'un chemin de $O$ à $C$ et d'un chemin de $C$ à $B$.

## Étape clé
Justifier la bijection entre chemins passant par $C$ et couples (chemin $O\to C$, chemin $C\to B$), puis appliquer le principe multiplicatif.

## Corrigé
**1.** Un chemin de $O$ à $B$ compte $5+3=8$ pas, dont $5$ pas $D$ et $3$ pas $H$. Il est entièrement déterminé par l'ensemble des rangs de ses $3$ pas $H$, partie à $3$ éléments de $\llbracket 1,8\rrbracket$. Il y a donc $\binom83=56$ chemins.

**2.** Tout chemin passant par $C$ s'écrit de façon unique comme un chemin de $O$ à $C$ ($3$ pas, dont $2$ pas $D$ et $1$ pas $H$) suivi d'un chemin de $C$ à $B$ ($5$ pas, dont $3$ pas $D$ et $2$ pas $H$) ; réciproquement, toute telle concaténation est un chemin de $O$ à $B$ passant par $C$. D'où
$$
\binom31\times\binom52=3\times 10=30 \text{ chemins.}
$$
Si les $56$ chemins étaient choisis au hasard de façon équiprobable, la probabilité de passer par $C$ serait $\frac{30}{56}=\frac{15}{28}$.

## Erreurs fréquentes
- Additionner $\binom31+\binom52$ au lieu de multiplier.
- Utiliser $\binom{8}{2}$ pour la seconde partie du trajet, au lieu de compter les pas restants à partir de $C$.
