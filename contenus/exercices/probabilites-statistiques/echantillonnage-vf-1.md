---
id: echantillonnage-vf-1
type: vrai-faux
titre: "Doubler la taille de l'échantillon"
notions: [echantillonnage]
geste: appliquer
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si l'on double la taille d'un échantillon, l'écart-type de la fréquence observée est divisé par $2$.

## Indices
1. Écris $\sigma(F_n)$ en fonction de $n$.
2. Remplace $n$ par $2n$.

## Étape clé
La dépendance en $\frac{1}{\sqrt n}$, et non en $\frac1n$.

## Corrigé
**Faux.** $\sigma(F_n)=\sqrt{\frac{p(1-p)}{n}}$, donc $\sigma(F_{2n})=\frac{\sigma(F_n)}{\sqrt2}\approx 0{,}71\,\sigma(F_n)$. C'est la **variance** qui est divisée par $2$. Pour diviser l'écart-type par $2$, il faut multiplier la taille par $4$.

## Erreurs fréquentes
- Confondre variance et écart-type.
