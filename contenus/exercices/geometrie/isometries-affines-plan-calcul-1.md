---
id: isometries-affines-plan-calcul-1
type: calcul
titre: "Centre d'une rotation en écriture complexe"
notions: [isometries-affines-plan]
geste: appliquer
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: '1+i'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans le plan complexe (repère orthonormé direct), $f(z)=iz+2$. Justifie que $f$ est une rotation, donne son angle et l'affixe $\omega$ de son centre.

## Indices
1. $f$ est de la forme $z\mapsto az+b$ avec $|a|=1$ et $a\neq 1$.
2. Le centre est l'unique point fixe.

## Étape clé
$\omega=i\omega+2\iff\omega=\frac{2}{1-i}$.

## Corrigé
$f(z)=az+b$ avec $a=i$, $|a|=1$ et $a\neq 1$ : $f$ est une rotation d'angle $\arg i=\frac\pi2$. Son centre est son unique point fixe :
$$
\omega=i\omega+2\iff\omega(1-i)=2\iff\omega=\frac{2}{1-i}=\frac{2(1+i)}{2}=1+i.
$$
Vérification : $f(1+i)=i(1+i)+2=i-1+2=1+i$.

## Erreurs fréquentes
- Prendre $\omega=b=2$ : c'est l'image de $0$, pas le centre.
- Oublier de multiplier par le conjugué pour obtenir la forme algébrique.
