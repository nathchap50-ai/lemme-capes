---
id: relations-equivalence-ce-1
type: contre-exemple
titre: "Une puissance mal définie sur Z/3Z"
notions: [relations-equivalence]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [representant-non-verifie]
origine: lemme
relecture: a-relire
---

## Énoncé
Sur $\mathbb{Z}/3\mathbb{Z}$, on voudrait définir, pour $a \in \mathbb{Z}$ et $b \in \mathbb{N}$, la « puissance » $\bar{a}^{\bar{b}} = \overline{a^b}$. Montre par un contre-exemple que cette définition n'a pas de sens. La formule $\bar{a}^{\,b} = \overline{a^b}$, avec $b \in \mathbb{N}$ fixé, pose-t-elle le même problème ?

## Indices
1. Il s'agit de trouver $b \equiv b' \pmod 3$ avec $a^b \not\equiv a^{b'} \pmod 3$.
2. Essaie $a = 2$ et des exposants $1$ et $4$.
3. Pour la seconde question, compare $a^b$ et $a'^b$ quand $a \equiv a' \pmod 3$.

## Étape clé
Comprendre que la définition dépend du représentant choisi pour l'exposant, mais pas de celui choisi pour la base.

## Corrigé
**Contre-exemple.** $\bar{1} = \bar{4}$ dans $\mathbb{Z}/3\mathbb{Z}$, mais $2^1 = 2$ et $2^4 = 16 \equiv 1 \pmod 3$. La formule donnerait $\bar{2}^{\bar{1}} = \bar{2}$ et $\bar{2}^{\bar{4}} = \bar{1}$ pour le même couple de classes : elle ne définit pas une opération sur $\mathbb{Z}/3\mathbb{Z}$.

**Avec $b$ fixé**, il n'y a pas de problème : si $a \equiv a' \pmod 3$, alors $a^b \equiv a'^b \pmod 3$ (si $a' = a + 3k$, alors $a'^b - a^b = (a' - a)\left(a'^{b-1} + a'^{b-2}a + \dots + a^{b-1}\right)$ est un multiple de $3$ pour $b \geq 1$, et pour $b = 0$ les deux valent $1$). La puissance $\bar{a}^{\,b}$ est donc bien définie pour $b \in \mathbb{N}$.

Remarque, pour plus tard : par le petit théorème de Fermat (voir [[petit-theoreme-fermat]]), l'exposant se lit modulo $2 = 3 - 1$ (pour $a$ non multiple de $3$), et non modulo $3$.

## Erreurs fréquentes
- Ne tester que des exposants égaux ou des bases équivalentes : il faut faire varier le représentant de l'exposant.
- Affirmer que toute formule sur les représentants définit une opération sur le quotient.
