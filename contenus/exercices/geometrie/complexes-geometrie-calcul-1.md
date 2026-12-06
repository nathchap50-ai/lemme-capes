---
id: complexes-geometrie-calcul-1
type: calcul
titre: "Image d'un point par une rotation"
notions: [complexes-geometrie]
geste: appliquer
difficulte: 1
duree: 6
profils: []
confusions: [rotation-complexe-sans-recentrer]
reponse: '3i'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans le plan complexe, calcule l'affixe de l'image du point $B(3+2i)$ par la rotation de centre $A(1+i)$ et d'angle $\frac\pi2$.

## Indices
1. La rotation de centre $\omega$ et d'angle $\theta$ s'écrit $z\mapsto\omega+e^{i\theta}(z-\omega)$.
2. $e^{i\pi/2}=i$.

## Étape clé
$b'=a+i(b-a)$.

## Corrigé
$b'=1+i+i\big((3+2i)-(1+i)\big)=1+i+i(2+i)=1+i+2i-1=3i$.

Vérification : $|b'-a|=|-1+2i|=\sqrt5=|2+i|=|b-a|$, et $\frac{b'-a}{b-a}=\frac{-1+2i}{2+i}=\frac{(-1+2i)(2-i)}{5}=\frac{5i}{5}=i$, d'argument $\frac\pi2$.

## Erreurs fréquentes
- Calculer $ib+a$, sans recentrer en $A$.
- Multiplier par $-i$, ce qui correspond à l'angle $-\frac\pi2$.
