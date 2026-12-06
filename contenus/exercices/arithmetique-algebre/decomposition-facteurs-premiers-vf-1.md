---
id: decomposition-facteurs-premiers-vf-1
type: vrai-faux
titre: "Divisibilité des carrés"
notions: [decomposition-facteurs-premiers]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : pour tous $a, b \in \mathbb{N}^*$, si $a^2$ divise $b^2$, alors $a$ divise $b$.

## Indices
1. Traduis $a^2 \mid b^2$ avec les valuations.
2. $2x \leq 2y$ entraîne $x \leq y$.

## Étape clé
La caractérisation $a \mid b \iff v_p(a) \leq v_p(b)$ pour tout premier $p$.

## Corrigé
**Vrai.** Pour tout premier $p$, $v_p(a^2) = 2v_p(a)$ et $v_p(b^2) = 2v_p(b)$. Si $a^2 \mid b^2$, alors $2v_p(a) \leq 2v_p(b)$, donc $v_p(a) \leq v_p(b)$ pour tout $p$, ce qui signifie $a \mid b$.

**Remarque.** L'énoncé analogue « $a \mid b^2 \Rightarrow a \mid b$ » est faux : $4 \mid 2^2$ mais $4 \nmid 2$.
