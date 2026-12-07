---
id: logique-connecteurs-demo-1
type: demonstration
titre: "Contraposée et négation d'une implication"
notions: [negation-contraposee, logique-connecteurs]
geste: rediger-preuve
difficulte: 2
duree: 15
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
4. On considère l'énoncé : « pour toute fonction $f : \mathbb{R} \to \mathbb{R}$, si $f$ est paire et croissante sur $\mathbb{R}$, alors $f$ est constante ». Écris sa contraposée et sa négation, puis dis s'il est vrai.

## Indices
1. Une implication n'est fausse que si son hypothèse est vraie et sa conclusion fausse.
2. Pour 2, pars de $P \Rightarrow Q \iff (\text{non}\,P \text{ ou } Q)$ et applique De Morgan.
3. Pour 3, regarde le cas où $P$ est fausse.
4. Pour 4, compare $f(-x)$, $f(0)$ et $f(x)$ pour $x \geq 0$.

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

**4.** Contraposée : « pour toute fonction $f : \mathbb{R} \to \mathbb{R}$, si $f$ n'est pas constante, alors $f$ n'est pas paire **ou** $f$ n'est pas croissante » (négation d'un « et » par De Morgan). Négation : « il existe une fonction $f : \mathbb{R} \to \mathbb{R}$ paire, croissante et non constante ».

L'énoncé est vrai. Soit $f$ paire et croissante, et $x \geq 0$. Comme $-x \leq 0 \leq x$, la croissance donne $f(-x) \leq f(0) \leq f(x)$ ; la parité donne $f(-x) = f(x)$. Donc $f(x) = f(0)$, et par parité $f(-x) = f(0)$ : $f$ est constante. Sa négation est donc fausse.

## Erreurs fréquentes
- Confondre la contraposée avec $\text{non}\,P \Rightarrow \text{non}\,Q$, qui est la contraposée de la réciproque.
- Oublier les lignes où $P$ est fausse dans la table.
- Écrire la contraposée de 4 avec « non paire **et** non croissante ».
