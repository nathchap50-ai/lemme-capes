---
id: formule-de-bayes-vf-1
type: vrai-faux
titre: "Un test avec moins de faux positifs"
notions: [formule-de-bayes]
geste: appliquer
difficulte: 2
duree: 10
profils: []
confusions: [oubli-taux-de-base]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Une maladie touche $1\,\%$ d'une population. Un test est positif chez $99\,\%$ des malades et chez $0{,}2\,\%$ des non-malades. Vrai ou faux : une personne dont le test est positif a plus de quatre chances sur cinq d'être malade.

## Indices
1. Note $M$ = « malade » et $T$ = « test positif » ; donne $P(M)$, $P_M(T)$, $P_{\overline{M}}(T)$.
2. Calcule $P(T)$, puis $P_T(M)$.
3. $0{,}0099$ et $0{,}99\times 0{,}002=0{,}00198$.

## Étape clé
Le calcul de $P(T)$ par les probabilités totales, avec les deux sources de tests positifs.

## Corrigé
**Vrai.** $(M,\overline{M})$ est un système complet avec $P(M)=0{,}01$. Par les probabilités totales,
$$
P(T)=0{,}01\times 0{,}99+0{,}99\times 0{,}002=0{,}0099+0{,}00198=0{,}01188.
$$
Par la formule de Bayes,
$$
P_T(M)=\frac{0{,}0099}{0{,}01188}=\frac{9900}{11\,880}=\frac56\approx 0{,}83>\frac45.
$$
Avec $2\,\%$ de faux positifs, on trouvait seulement $\frac13$ : quand la maladie est rare, c'est le taux de faux positifs, bien plus que la sensibilité, qui fixe la valeur d'un test positif.

## Erreurs fréquentes
- Répondre directement « vrai, puisque le test est fiable à $99\,\%$ » sans calcul : la conclusion est juste ici, mais le même argument donnerait une réponse fausse avec $2\,\%$ de faux positifs.
