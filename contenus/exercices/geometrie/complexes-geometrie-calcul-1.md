---
id: complexes-geometrie-calcul-1
type: calcul
titre: "Une rotation, puis sa composée avec une réflexion"
notions: [complexes-geometrie]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [rotation-complexe-sans-recentrer]
reponse: '3i\text{ ; }f(z)=i\bar z+2,\ f\circ f(z)=z+2+2i'
origine: lemme
relecture: a-relire
---

## Énoncé
Dans le plan complexe, calcule l'affixe de l'image du point $B(3+2i)$ par la rotation de centre $A(1+i)$ et d'angle $\frac\pi2$.

Soit $\rho$ cette rotation et $\sigma$ la réflexion d'axe $(Ox)$. Donne l'écriture complexe de $f=\rho\circ\sigma$. Montre que $f$ n'a aucun point fixe (ce n'est donc pas une réflexion) et que $f\circ f$ est une translation dont tu préciseras le vecteur.

## Indices
1. La rotation de centre $\omega$ et d'angle $\theta$ s'écrit $z\mapsto\omega+e^{i\theta}(z-\omega)$.
2. $e^{i\pi/2}=i$.
3. Pour $f$, écris $\rho(z)=iz+2$, puis cherche les points fixes avec $z=x+iy$.

## Étape clé
$b'=a+i(b-a)$.

## Corrigé
$b'=1+i+i\big((3+2i)-(1+i)\big)=1+i+i(2+i)=1+i+2i-1=3i$.

Vérification : $|b'-a|=|-1+2i|=\sqrt5=|2+i|=|b-a|$, et $\frac{b'-a}{b-a}=\frac{-1+2i}{2+i}=\frac{(-1+2i)(2-i)}{5}=\frac{5i}{5}=i$, d'argument $\frac\pi2$.

**Composée avec une réflexion.** $\rho(z)=1+i+i(z-1-i)=iz+2$, donc $f(z)=\rho(\bar z)=i\bar z+2$. Un point fixe $z=x+iy$ vérifierait $x+iy=i(x-iy)+2=(y+2)+ix$, soit $x=y+2$ et $y=x$ : impossible. Donc $f$ n'a aucun point fixe ; une réflexion en a (son axe), $f$ n'en est pas une.

Ensuite $f\circ f(z)=i\,\overline{i\bar z+2}+2=i(-iz+2)+2=z+2+2i$ : c'est la translation de vecteur d'affixe $2+2i$. On peut vérifier que $f(z)=s(z)+1+i$, où $s:z\mapsto i\bar z+1-i$ est la réflexion d'axe la droite $y=x-1$, parallèle au vecteur d'affixe $1+i$ : $f$ est une symétrie glissée (voir [[isometries-affines-plan]]). Le centre $A$ de la rotation n'étant pas sur l'axe de $\sigma$, la composée n'est pas une réflexion.

## Erreurs fréquentes
- Calculer $ib+a$, sans recentrer en $A$.
- Multiplier par $-i$, ce qui correspond à l'angle $-\frac\pi2$.
