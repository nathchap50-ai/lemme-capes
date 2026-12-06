---
id: densite-dans-r-demo-1
type: demonstration
titre: "Densité des irrationnels"
notions: [densite-dans-r]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [moyenne-rationnelle]
origine: lemme
relecture: a-relire
---

## Énoncé
On admet que $\mathbb{Q}$ est dense dans $\mathbb{R}$ et que $\sqrt{2}$ est irrationnel.

1. Montre que si $r \in \mathbb{Q}$ et $x \notin \mathbb{Q}$, alors $r + x \notin \mathbb{Q}$.
2. Montre que $\mathbb{R} \setminus \mathbb{Q}$ est dense dans $\mathbb{R}$.
3. En déduire que tout intervalle $]a, b[$, avec $a < b$, contient une infinité d'irrationnels.

## Indices
1. Pour 1, raisonne par l'absurde et utilise que $\mathbb{Q}$ est stable par soustraction.
2. Pour 2, translate l'intervalle $]a, b[$ de $-\sqrt{2}$.
3. Pour 3, découpe $]a, b[$ en une infinité d'intervalles ouverts deux à deux disjoints.

## Étape clé
Le choix de l'intervalle $]a - \sqrt{2},\ b - \sqrt{2}[$, auquel on applique la densité de $\mathbb{Q}$.

## Corrigé
**1.** Supposons $r + x \in \mathbb{Q}$. Comme $\mathbb{Q}$ est stable par soustraction, $x = (r + x) - r \in \mathbb{Q}$ : contradiction.

**2.** Soient $a < b$. Alors $a - \sqrt{2} < b - \sqrt{2}$ et, par densité de $\mathbb{Q}$, il existe $r \in \mathbb{Q}$ tel que $a - \sqrt{2} < r < b - \sqrt{2}$. Le réel $y = r + \sqrt{2}$ vérifie $a < y < b$, et il est irrationnel d'après 1. Donc $]a, b[$ contient un irrationnel : $\mathbb{R} \setminus \mathbb{Q}$ est dense.

**3.** Pour $k \in \mathbb{N}^*$, posons $I_k = \left]a + \frac{b - a}{k + 1},\ a + \frac{b - a}{k}\right[$. Ces intervalles ouverts sont non vides, inclus dans $]a, b[$ et deux à deux disjoints. Chacun contient un irrationnel $y_k$ d'après 2 ; les $y_k$ sont deux à deux distincts. Donc $]a, b[$ contient une infinité d'irrationnels.

## Erreurs fréquentes
- Proposer $\frac{a + b}{2}$ ou $\frac{a + b}{\sqrt{2}}$ comme irrationnel : la moyenne de deux réels quelconques n'a aucune raison d'être irrationnelle (ni rationnelle).
- Utiliser la propriété 1 sans la démontrer.
- Pour la question 3, répéter le résultat de la question 2 sur le même intervalle : on retrouve peut-être le même irrationnel.
