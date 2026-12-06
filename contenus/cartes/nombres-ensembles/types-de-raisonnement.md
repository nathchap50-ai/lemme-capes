---
notions: [types-de-raisonnement]
origine: lemme
relecture: a-relire
---

## Contraposée ou absurde ? {#contraposee-absurde}
Contraposée : on démontre $\text{non}\,Q \Rightarrow \text{non}\,P$. Absurde : on suppose $P$ et $\text{non}\,Q$ et on aboutit à une contradiction. Si l'hypothèse $P$ ne sert qu'à la fin, c'est une contraposée : mieux vaut la rédiger comme telle.

## Analyse-synthèse : que prouve chaque étape ? {#analyse-synthese}
L'analyse suppose une solution et en déduit sa forme : conditions nécessaires, d'où l'unicité. La synthèse vérifie que les candidats conviennent : d'où l'existence.

## Disjonction de cas : un exemple {#disjonction}
$3 \mid n(n^2 + 5)$ pour tout $n \in \mathbb{N}$ : on examine $n \equiv 0$, $1$, $2 \pmod 3$. Les cas doivent recouvrir toutes les possibilités.

## Réfuter $\forall x \in E,\ P(x)$ {#contre-exemple}
Un seul $x \in E$ tel que $P(x)$ soit fausse suffit. Il doit vérifier toutes les hypothèses de l'énoncé.

## Que prouve un exemple ? {#exemple}
Il suffit pour un énoncé existentiel ($\exists x,\ P(x)$) ; il ne prouve jamais un énoncé universel, même vérifié sur beaucoup de cas.

## Toute fonction de $\mathbb{R}$ dans $\mathbb{R}$ est somme d'une paire et d'une impaire {#pair-impair}
De façon unique : $p(x) = \frac{f(x) + f(-x)}{2}$ et $i(x) = \frac{f(x) - f(-x)}{2}$, obtenues par analyse-synthèse.
