---
id: trinome-second-degre-calcul-2
type: calcul
titre: "Un trinôme à paramètre toujours positif"
notions: [trinome-second-degre]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [trinome-a-nul]
reponse: 'm \in \,]1, +\infty['
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine les réels $m$ tels que $mx^2 + (m - 1)x + m - 1 > 0$ pour tout réel $x$.

## Indices
1. Le coefficient de $x^2$ peut-il être nul ? Traite ce cas à part.
2. Pour $m \neq 0$, un trinôme est strictement positif sur $\mathbb{R}$ si et seulement si son coefficient dominant est positif et son discriminant strictement négatif.
3. Factorise le discriminant par $m - 1$.

## Étape clé
Ne pas oublier le cas $m = 0$, puis écrire les **deux** conditions $m > 0$ et $\Delta < 0$.

## Corrigé
**Cas $m = 0$.** L'expression vaut $-x - 1$, négative pour $x = 0$ : $m = 0$ ne convient pas.

**Cas $m \neq 0$.** Le trinôme est strictement positif pour tout réel $x$ si et seulement si $m > 0$ et $\Delta < 0$ (si $m < 0$, il tend vers $-\infty$ ; si $\Delta \geq 0$, il s'annule). Or
$$
\Delta = (m - 1)^2 - 4m(m - 1) = (m - 1)(m - 1 - 4m) = -(m - 1)(3m + 1).
$$
$\Delta < 0 \iff (m - 1)(3m + 1) > 0 \iff m < -\frac13$ ou $m > 1$. Avec $m > 0$, il reste $m > 1$.

Vérification : pour $m = 1$, l'expression vaut $x^2$, nulle en $0$ ; pour $m = 2$, $2x^2 + x + 1$ a pour discriminant $-7$. Les valeurs cherchées sont $m \in \,]1, +\infty[$.

## Erreurs fréquentes
- Écrire seulement $\Delta < 0$ : on garderait $m < -\frac13$, pour lesquels le trinôme est négatif partout.
- Appliquer le discriminant sans traiter $m = 0$.
