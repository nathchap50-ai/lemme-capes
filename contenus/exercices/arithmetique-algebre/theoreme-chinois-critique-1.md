---
id: theoreme-chinois-critique-1
type: critique
titre: "Des coefficients échangés"
notions: [theoreme-chinois]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève résout le système $x \equiv 3 \pmod 4$ et $x \equiv 4 \pmod 7$. Trouve la ligne fautive et corrige.

## Raisonnement
1. $4 \times 2 + 7 \times (-1) = 1$ : on prend $u = 2$ et $v = -1$, de sorte que $4u + 7v = 1$.
2. On pose $x_0 = 3 \times 4u + 4 \times 7v = 3 \times 8 + 4 \times (-7) = -4$.
3. Comme $4$ et $7$ sont premiers entre eux, les solutions sont les $x \equiv -4 \pmod{28}$.

## Indices
1. Vérifie : $-4$ est-il congru à $3$ modulo $4$ ?
2. Modulo $4$, que valent $4u$ et $7v$ ?
3. Le reste $a = 3$ doit être multiplié par le terme qui vaut $1$ modulo $4$ et $0$ modulo $7$.

## Étape clé
$7v \equiv 1 \pmod 4$ et $7v \equiv 0 \pmod 7$ : c'est lui qui porte le reste modulo $4$.

## Corrigé
On constate que $-4 \equiv 0 \pmod 4$ : ce n'est pas une solution. La ligne 1 est juste.

**La ligne 2 est fausse** : les coefficients sont échangés. Modulo $4$, $4u \equiv 0$ et $7v = 1 - 4u \equiv 1$ ; il faut donc associer $a = 3$ à $7v$ et $b = 4$ à $4u$ :
$$
x_0 = 3 \times 7v + 4 \times 4u = 3 \times (-7) + 4 \times 8 = -21 + 32 = 11.
$$
Contrôle : $11 = 2 \times 4 + 3$ et $11 = 7 + 4$. Les solutions sont les $x \equiv 11 \pmod{28}$.

## Erreurs fréquentes
- Ne pas vérifier la solution dans chacune des congruences : c'est le contrôle le plus rapide.
