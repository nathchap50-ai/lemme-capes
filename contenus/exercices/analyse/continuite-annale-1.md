---
id: continuite-annale-1
type: annale-question
titre: "Continue en un point, donc dérivable ?"
notions: [continuite]
geste: verifier-hypotheses
difficulte: 1
duree: 15
profils: []
confusions: [continue-donc-derivable]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, épreuve disciplinaire, problème vrai-faux, question 14 (réécrite et prolongée)"
session: 2025
url: https://www.devenirenseignant.gouv.fr/media/16306/download
page: 3
---

## Énoncé
Soit $I$ un intervalle de $\mathbb{R}$, $a \in I$ et $f : I \to \mathbb{R}$. Pour chaque affirmation, dis si elle est vraie ou fausse et justifie.

1. Si $f$ est continue en $a$, alors $f$ est dérivable en $a$.
2. Si $f$ est dérivable en $a$, alors $f$ est continue en $a$.

## Indices
1. Pense à une fonction dont la courbe a un point anguleux.
2. Pour l'affirmation 2, écris $f(x) - f(a)$ à l'aide du taux d'accroissement.

## Étape clé
Pour l'affirmation 1, calculer **les deux** limites latérales du taux d'accroissement de $|x|$ en $0$.

## Corrigé
**1. Faux.** Prenons $I = \mathbb{R}$, $a = 0$ et $f(x) = |x|$. La fonction est continue en $0$ : $|f(x) - f(0)| = |x| \to 0$. Mais pour $x \neq 0$,
$$
\frac{f(x) - f(0)}{x - 0} = \frac{|x|}{x} = \begin{cases} 1 & \text{si } x > 0, \\ -1 & \text{si } x < 0. \end{cases}
$$
Les limites à droite et à gauche du taux d'accroissement valent $1$ et $-1$ : il n'a pas de limite en $0$, donc $f$ n'est pas dérivable en $0$.

**2. Vrai.** Supposons $f$ dérivable en $a$. Pour $x \in I$, $x \neq a$,
$$
f(x) - f(a) = (x - a) \cdot \frac{f(x) - f(a)}{x - a} .
$$
Quand $x \to a$, le premier facteur tend vers $0$ et le second vers le réel $f'(a)$, donc le produit tend vers $0$. Ainsi $f(x) \to f(a)$ quand $x \to a$ : $f$ est continue en $a$.

## Erreurs fréquentes
- Répondre « vrai » à l'affirmation 1 : le jury 2025 relève cette erreur parmi les énoncés classiques faux.
- Proposer un contre-exemple non continu en $a$ (la partie entière en $1$) : il ne vérifie pas l'hypothèse.
- Pour $|x|$, ne calculer que la limite à droite du taux d'accroissement.
