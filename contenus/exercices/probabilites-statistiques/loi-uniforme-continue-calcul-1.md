---
id: loi-uniforme-continue-calcul-1
type: calcul
titre: "Carré d'une variable uniforme sur [-1, 2]"
notions: [loi-uniforme-continue]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: '\frac{2}{3}'
origine: lemme
relecture: a-relire
---

## Énoncé
$X$ suit la loi uniforme sur $[-1,2]$. Calcule $P(X^2\leq 1)$, puis $E(X^2)$.

## Indices
1. $X^2\leq 1$ équivaut à $-1\leq X\leq 1$.
2. La probabilité est proportionnelle à la longueur.
3. $E(X^2)=V(X)+E(X)^2$.

## Étape clé
Traduire $(X^2\leq 1)$ en un intervalle pour $X$.

## Corrigé
$(X^2\leq 1)=(-1\leq X\leq 1)$ et $[-1,1]\subset[-1,2]$, donc
$$
P(X^2\leq 1)=\frac{1-(-1)}{2-(-1)}=\frac23.
$$
Par ailleurs $E(X)=\frac{-1+2}{2}=\frac12$ et $V(X)=\frac{3^2}{12}=\frac34$, donc $E(X^2)=\frac34+\frac14=1$. Vérification directe : $\frac13\int_{-1}^2t^2\,\mathrm{d}t=\frac13\cdot\frac{8+1}{3}=1$.

## Erreurs fréquentes
- Écrire $P(X^2\leq 1)=P(X\leq 1)=\frac23$ : le résultat est ici le même parce que $X\geq -1$, mais l'argument est faux en général.
