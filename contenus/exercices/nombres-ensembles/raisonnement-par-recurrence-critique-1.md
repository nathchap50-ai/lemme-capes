---
id: raisonnement-par-recurrence-critique-1
type: critique
titre: "Une hérédité qui démarre trop tôt"
notions: [raisonnement-par-recurrence]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [heredite-pas-des-le-rang-initial]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Un étudiant affirme que $n^2 \leq 2^n$ pour tout entier $n \geq 1$, et le « démontre » ainsi. Trouve la ligne fautive, puis dis pour quels entiers l'inégalité est vraie.

## Raisonnement
1. Pour $n \geq 1$, notons $P(n)$ : « $n^2 \leq 2^n$ ».
2. Initialisation : $1^2 = 1 \leq 2 = 2^1$, donc $P(1)$ est vraie.
3. Hérédité : soit $n \geq 1$ tel que $P(n)$ soit vraie.
4. On a $2n + 1 \leq n^2$, donc $(n+1)^2 = n^2 + 2n + 1 \leq 2n^2$.
5. Avec $P(n)$, $(n+1)^2 \leq 2n^2 \leq 2 \cdot 2^n = 2^{n+1}$, donc $P(n+1)$ est vraie.
6. Conclusion : $n^2 \leq 2^n$ pour tout $n \geq 1$.

## Indices
1. Calcule $3^2$ et $2^3$.
2. Pour quels entiers $n$ a-t-on $2n + 1 \leq n^2$ ?
3. Où faudrait-il initialiser pour que l'hérédité soit valable ?

## Étape clé
L'inégalité $2n + 1 \leq n^2$ équivaut à $(n - 1)^2 \geq 2$, vraie seulement pour $n \geq 3$ : l'hérédité ne vaut pas pour $n = 1$ et $n = 2$.

## Corrigé
**La ligne 4 est fausse.** $2n + 1 \leq n^2$ équivaut à $(n-1)^2 \geq 2$, ce qui est faux pour $n = 1$ ($3 > 1$) et $n = 2$ ($5 > 4$). L'hérédité n'est établie que pour $n \geq 3$.

D'ailleurs le résultat est faux : $3^2 = 9 > 8 = 2^3$.

**Ce qui est vrai.** On a $P(1)$ ($1 \leq 2$), $P(2)$ ($4 \leq 4$), $P(3)$ est fausse, et $P(4)$ est vraie ($16 \leq 16$). Une récurrence initialisée en $n = 4$, avec l'hérédité des lignes 3 à 5 (valable pour $n \geq 3$, donc pour $n \geq 4$), montre $P(n)$ pour tout $n \geq 4$. L'inégalité est donc vraie pour $n = 1$, $n = 2$ et tout $n \geq 4$.

## Erreurs fréquentes
- Accuser l'initialisation : $P(1)$ est vraie.
- Accuser la ligne 5 : elle est correcte dès que la ligne 4 l'est.
