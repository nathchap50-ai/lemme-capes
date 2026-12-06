---
id: similitudes-critique-1
type: critique
titre: "Le centre d'une similitude indirecte"
notions: [similitudes]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [centre-similitude-indirecte]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Dans le plan complexe, $f(z)=2\bar z+3i$. Un élève cherche son centre. Trouve la ligne fautive, puis détermine correctement le centre.

## Raisonnement
1. $f$ est une similitude indirecte de rapport $2\neq 1$ : elle a un unique point fixe $\Omega$.
2. Son affixe $\omega$ vérifie $\omega=2\omega+3i$.
3. Donc $\omega=-3i$.

## Indices
1. Calcule $f(-3i)$.
2. Que devient l'équation de point fixe pour une application qui fait intervenir $\bar z$ ?

## Étape clé
$\omega=2\bar\omega+3i$, avec $\omega=x+iy$.

## Corrigé
La ligne 1 est juste. **La ligne 2 est fausse** : le point fixe vérifie $\omega=f(\omega)=2\bar\omega+3i$, et non $2\omega+3i$. D'ailleurs $f(-3i)=2\times 3i+3i=9i\neq-3i$.

Avec $\omega=x+iy$ : $x+iy=2x-2iy+3i$, d'où $x=2x$ et $y=-2y+3$, soit $x=0$ et $y=1$. Le centre est $\Omega(i)$, et l'on vérifie $f(i)=-2i+3i=i$.

## Erreurs fréquentes
- Accuser la ligne 1 : une similitude indirecte de rapport différent de $1$ a bien un unique point fixe.
- Diviser par $1-2$ en traitant $\bar\omega$ comme $\omega$.
