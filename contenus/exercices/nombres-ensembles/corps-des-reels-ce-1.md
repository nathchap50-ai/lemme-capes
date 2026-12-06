---
id: corps-des-reels-ce-1
type: contre-exemple
titre: "Une partie de Q sans borne supérieure dans Q"
notions: [corps-des-reels]
geste: verifier-hypotheses
difficulte: 3
duree: 30
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Donne une partie de $\mathbb{Q}$, non vide et majorée, qui n'admet pas de borne supérieure **dans $\mathbb{Q}$**, et démontre-le sans utiliser $\mathbb{R}$. Tu pourras admettre que $\sqrt{2}$ est irrationnel, sous la forme : aucun rationnel $s$ ne vérifie $s^2 = 2$.

## Indices
1. Prends $A = \{x \in \mathbb{Q} \mid x^2 < 2\}$. Elle contient $1$ et est majorée par $2$.
2. Suppose que $s \in \mathbb{Q}$ en est la borne supérieure. Alors $s \geq 1$ et $s^2 \neq 2$.
3. Si $s^2 < 2$, trouve un rationnel $h > 0$ tel que $(s + h)^2 < 2$ : essaie $h = \frac{2 - s^2}{2s + 1}$.
4. Si $s^2 > 2$, trouve un majorant rationnel plus petit que $s$ : essaie $s - \frac{s^2 - 2}{2s}$.

## Étape clé
Construire explicitement, dans chacun des deux cas, un rationnel qui contredit « $s$ est le plus petit majorant de $A$ ».

## Corrigé
Soit $A = \{x \in \mathbb{Q} \mid x^2 < 2\}$. Elle est non vide ($1 \in A$) et majorée par $2$ : si $x > 2$, alors $x^2 > 4$. Supposons qu'elle ait une borne supérieure $s \in \mathbb{Q}$. Comme $1 \in A$, $s \geq 1$, et $s^2 \neq 2$.

**Cas $s^2 < 2$.** Posons $h = \frac{2 - s^2}{2s + 1}$, rationnel strictement positif. Comme $s \geq 1$, $2 - s^2 \leq 1$ et $2s + 1 \geq 3$, donc $h \leq \frac{1}{3} < 1$, d'où $h^2 < h$. Alors
$$
(s + h)^2 = s^2 + 2sh + h^2 < s^2 + 2sh + h = s^2 + h(2s + 1) = 2 .
$$
Ainsi $s + h \in A$ et $s + h > s$ : $s$ ne majore pas $A$, contradiction.

**Cas $s^2 > 2$.** Posons $k = \frac{s^2 - 2}{2s}$, rationnel strictement positif, et $t = s - k = \frac{s^2 + 2}{2s} > 0$. Alors
$$
t^2 = s^2 - 2sk + k^2 = 2 + k^2 > 2 .
$$
Montrons que $t$ majore $A$ : soit $x \in A$ ; si $x \leq 0$, $x < t$ ; si $x > 0$, $x^2 < 2 < t^2$ avec $x, t > 0$, donc $x < t$. Ainsi $t$ est un majorant de $A$ strictement inférieur à $s$ : contradiction avec la définition de la borne supérieure.

Dans les deux cas on aboutit à une contradiction : $A$ n'a pas de borne supérieure dans $\mathbb{Q}$. Dans $\mathbb{R}$, sa borne supérieure existe et vaut $\sqrt{2}$.

## Erreurs fréquentes
- Écrire « la borne supérieure est $\sqrt{2}$, qui n'est pas rationnel » : cela suppose connue la borne supérieure dans $\mathbb{R}$ et ne montre pas qu'aucun rationnel ne convient.
- Oublier l'un des deux cas.
- Choisir $h$ sans vérifier $(s + h)^2 < 2$, ou un $t$ qui n'est pas rationnel.
