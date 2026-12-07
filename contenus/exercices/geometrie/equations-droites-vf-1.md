---
id: equations-droites-vf-1
type: vrai-faux
titre: "Perpendicularité dans un repère quelconque"
notions: [equations-droites]
utilise: [produit-scalaire-plan]
geste: verifier-hypotheses
difficulte: 3
duree: 12
profils: []
confusions: [formule-orthonormee-hors-repere-orthonorme]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : dans **tout** repère $(O;\vec\imath,\vec\jmath)$ du plan, les droites d'équations $y=2x+1$ et $y=-\frac12x+3$ sont perpendiculaires.

## Indices
1. Écris des vecteurs directeurs des deux droites dans la base $(\vec\imath,\vec\jmath)$.
2. Calcule leur produit scalaire sans supposer la base orthonormée.

## Étape clé
Prendre $\|\vec\imath\|=\|\vec\jmath\|=1$ et $(\vec\imath,\vec\jmath)=\frac\pi3$, et calculer $(\vec\imath+2\vec\jmath)\cdot(2\vec\imath-\vec\jmath)$.

## Corrigé
**Faux.** Les droites sont dirigées par $\vec u=\vec\imath+2\vec\jmath$ et $\vec v=2\vec\imath-\vec\jmath$. Par bilinéarité,
$$
\vec u\cdot\vec v=2\|\vec\imath\|^2-\vec\imath\cdot\vec\jmath+4\,\vec\jmath\cdot\vec\imath-2\|\vec\jmath\|^2=2\|\vec\imath\|^2-2\|\vec\jmath\|^2+3\,\vec\imath\cdot\vec\jmath.
$$
Avec $\|\vec\imath\|=\|\vec\jmath\|=1$ et $\vec\imath\cdot\vec\jmath=\cos\frac\pi3=\frac12$, on obtient $\vec u\cdot\vec v=\frac32\neq 0$ : les droites ne sont pas perpendiculaires.

Le critère $mm'=-1$ (ici $2\times\left(-\frac12\right)=-1$) n'est valable qu'en repère orthonormé, où $\vec u\cdot\vec v=2-2=0$.

## Erreurs fréquentes
- Appliquer $mm'=-1$ sans vérifier que le repère est orthonormé.
- Calculer $\vec u\cdot\vec v$ par la formule $xx'+yy'$, elle aussi réservée aux bases orthonormées.
