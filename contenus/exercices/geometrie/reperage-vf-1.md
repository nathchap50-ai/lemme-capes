---
id: reperage-vf-1
type: vrai-faux
titre: "La distance à l'origine dans un repère quelconque"
notions: [reperage]
utilise: [produit-scalaire-plan]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [formule-orthonormee-hors-repere-orthonorme]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : dans tout repère $(O;\vec\imath,\vec\jmath)$ avec $\|\vec\imath\|=\|\vec\jmath\|=1$, un point $M(x,y)$ vérifie $OM^2=x^2+y^2$.

## Indices
1. Développe $\|x\vec\imath+y\vec\jmath\|^2$.
2. Choisis un angle entre $\vec\imath$ et $\vec\jmath$ différent de $\frac\pi2$.

## Étape clé
$OM^2=x^2+y^2+2xy\,\vec\imath\cdot\vec\jmath$.

## Corrigé
**Faux.** On a $\overrightarrow{OM}=x\vec\imath+y\vec\jmath$, donc
$$
OM^2=x^2\|\vec\imath\|^2+2xy\,\vec\imath\cdot\vec\jmath+y^2\|\vec\jmath\|^2=x^2+y^2+2xy\cos(\vec\imath,\vec\jmath).
$$
Avec $(\vec\imath,\vec\jmath)=\frac{2\pi}{3}$ et $M(1,1)$ : $OM^2=1+1+2\times\left(-\frac12\right)=1$, et non $2$. La formule $x^2+y^2$ exige un repère **orthonormé** : vecteurs unitaires **et** orthogonaux.

## Erreurs fréquentes
- Croire que des vecteurs de base unitaires suffisent.
- Oublier le terme croisé $2xy\,\vec\imath\cdot\vec\jmath$.
