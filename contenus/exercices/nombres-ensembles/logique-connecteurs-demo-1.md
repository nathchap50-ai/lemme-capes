---
id: logique-connecteurs-demo-1
type: demonstration
titre: "Contraposée et négation d'une implication par table de vérité"
notions: [logique-connecteurs]
geste: rediger-preuve
difficulte: 1
duree: 12
profils: []
confusions: [negation-implication-en-implication]
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $P$ et $Q$ deux assertions.

1. Dresse la table de vérité de $P \Rightarrow Q$ et de $(\text{non}\,Q) \Rightarrow (\text{non}\,P)$. Conclus.
2. Montre que la négation de $P \Rightarrow Q$ est « $P$ et $\text{non}\,Q$ ».
3. Explique pourquoi « $P \Rightarrow \text{non}\,Q$ » n'est pas la négation de $P \Rightarrow Q$.

## Indices
1. Une implication n'est fausse que si son hypothèse est vraie et sa conclusion fausse.
2. Pour 2, pars de $P \Rightarrow Q \iff (\text{non}\,P \text{ ou } Q)$ et applique De Morgan.
3. Pour 3, regarde le cas où $P$ est fausse.

## Étape clé
Réécrire l'implication avec « ou », puis appliquer la loi de De Morgan.

## Corrigé
**1.** On note V (vrai) et F (faux).

| $P$ | $Q$ | $P \Rightarrow Q$ | $\text{non}\,Q \Rightarrow \text{non}\,P$ |
|---|---|---|---|
| V | V | V | V |
| V | F | F | F |
| F | V | V | V |
| F | F | V | V |

Les deux colonnes coïncident : une implication et sa contraposée sont équivalentes.

**2.** $\text{non}(P \Rightarrow Q) \iff \text{non}(\text{non}\,P \text{ ou } Q) \iff (P \text{ et } \text{non}\,Q)$ par la loi de De Morgan.

**3.** Si $P$ est fausse, $P \Rightarrow Q$ et $P \Rightarrow \text{non}\,Q$ sont toutes les deux vraies. Une assertion et sa négation ne peuvent pas être vraies en même temps : $P \Rightarrow \text{non}\,Q$ n'est donc pas la négation de $P \Rightarrow Q$.

## Erreurs fréquentes
- Confondre la contraposée avec $\text{non}\,P \Rightarrow \text{non}\,Q$, qui est la contraposée de la réciproque.
- Oublier les lignes où $P$ est fausse dans la table.
