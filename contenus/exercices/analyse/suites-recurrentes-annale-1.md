---
id: suites-recurrentes-annale-1
type: annale-question
titre: "Fonction décroissante et suite récurrente"
notions: [suites-recurrentes]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: [f-monotone-donc-suite-monotone]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, épreuve disciplinaire, problème vrai-faux, question 12 (réécrite et prolongée)"
session: 2025
url: https://www.devenirenseignant.gouv.fr/media/16306/download
page: 3
---

## Énoncé
Soit $g : \mathbb{R} \to \mathbb{R}$ une fonction strictement décroissante, $v_0 \in \mathbb{R}$, et $(v_n)$ la suite définie par $v_{n+1} = g(v_n)$ pour tout $n \in \mathbb{N}$.

Pour chaque affirmation, dis si elle est vraie ou fausse et justifie.

1. La suite $(v_n)$ est strictement décroissante.
2. La suite $(v_{2n})$ est monotone.

## Indices
1. Essaie la fonction strictement décroissante la plus simple que tu connaisses.
2. Pour l'affirmation 2, exprime $v_{2n+2}$ en fonction de $v_{2n}$.
3. Quelle est la monotonie de $g \circ g$ ?

## Étape clé
Distinguer la monotonie de la fonction $g$ et celle de la suite : c'est $g \circ g$, croissante, qui gouverne les termes de rangs pairs.

## Corrigé
**1. Faux.** Prenons $g(x) = -x$, strictement décroissante sur $\mathbb{R}$, et $v_0 = 1$. Alors $v_n = (-1)^n$ : $v_1 = -1 < v_0$ mais $v_2 = 1 > v_1$. La suite n'est pas décroissante.

**2. Vrai.** Posons $h = g \circ g$. Si $x \leq y$, alors $g(x) \geq g(y)$, puis $g(g(x)) \leq g(g(y))$ : $h$ est croissante. On a $v_{2n+2} = h(v_{2n})$ pour tout $n$.

Supposons $v_2 \geq v_0$ et montrons par récurrence la propriété $P_n$ : « $v_{2n+2} \geq v_{2n}$ ». $P_0$ est l'hypothèse. Si $P_n$ est vraie pour un entier $n$, la croissance de $h$ donne $h(v_{2n+2}) \geq h(v_{2n})$, soit $v_{2n+4} \geq v_{2n+2}$ : $P_{n+1}$ est vraie. Donc $(v_{2n})$ est croissante. Si $v_2 \leq v_0$, le même raisonnement montre que $(v_{2n})$ est décroissante. Dans tous les cas, $(v_{2n})$ est monotone.

## Erreurs fréquentes
- Répondre « vrai » à l'affirmation 1 en confondant la monotonie de $g$ et celle de $(v_n)$.
- Donner un contre-exemple avec une fonction seulement décroissante au sens large (une constante) : l'énoncé exige la stricte décroissance.
- Affirmer que $(v_{2n})$ est croissante : son sens dépend du signe de $v_2 - v_0$.
