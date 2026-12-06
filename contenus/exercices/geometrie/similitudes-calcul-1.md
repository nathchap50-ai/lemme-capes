---
id: similitudes-calcul-1
type: calcul
titre: "La similitude directe qui envoie deux points sur deux points"
notions: [similitudes]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: '\frac{1+2i}{5}'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans le plan complexe, $f$ est la similitude directe qui envoie $A(0)$ sur $A'(1)$ et $B(1)$ sur $B'(1+2i)$. Détermine l'écriture complexe de $f$, son rapport, son angle et l'affixe $\omega$ de son centre.

## Indices
1. Écris $f(z)=az+b$ et traduis $f(0)=1$ et $f(1)=1+2i$.
2. Le centre vérifie $\omega=a\omega+b$.

## Étape clé
$b=1$ et $a=2i$.

## Corrigé
$f(z)=az+b$ avec $f(0)=b=1$ et $f(1)=a+1=1+2i$, donc $a=2i$ et $f(z)=2iz+1$. Le rapport est $|2i|=2$ et l'angle $\arg(2i)=\frac\pi2$.

Comme $a\neq 1$, $f$ a un unique point fixe :
$$
\omega=2i\omega+1\iff\omega=\frac{1}{1-2i}=\frac{1+2i}{5}.
$$
Vérification : $f\left(\frac{1+2i}{5}\right)=\frac{2i-4}{5}+1=\frac{1+2i}{5}$.

## Erreurs fréquentes
- Écrire $\omega=\frac{b}{a-1}$ : le signe est faux.
- Oublier de multiplier par le conjugué $1+2i$ du dénominateur.
