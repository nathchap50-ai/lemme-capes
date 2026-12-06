---
id: esperance-demo-1
type: demonstration
titre: "Nombre moyen de points fixes d'une permutation"
notions: [esperance]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [linearite-exige-independance]
origine: lemme
relecture: a-relire
---

## Énoncé
On choisit une permutation $\sigma$ de $\llbracket 1,n\rrbracket$ ($n\geq 2$) au hasard, uniformément parmi les $n!$ permutations. Soit $N$ le nombre de points fixes de $\sigma$ (les $i$ tels que $\sigma(i)=i$).

1. Pour $i\in\llbracket 1,n\rrbracket$, calcule $P(\sigma(i)=i)$.
2. Montre que $E(N)=1$.
3. Les événements $(\sigma(1)=1)$ et $(\sigma(2)=2)$ sont-ils indépendants ? Cela gêne-t-il le calcul de la question 2 ?

## Indices
1. Combien de permutations fixent $i$ ? Elles correspondent aux permutations des $n-1$ autres éléments.
2. Écris $N=\sum_{i=1}^n\mathbf{1}_{A_i}$ avec $A_i=(\sigma(i)=i)$.
3. Calcule $P(A_1\cap A_2)$.

## Étape clé
Décomposer $N$ en somme d'indicatrices, puis utiliser la linéarité de l'espérance, qui ne demande aucune indépendance.

## Corrigé
**1.** Les permutations qui fixent $i$ sont en bijection avec les permutations de $\llbracket 1,n\rrbracket\setminus\{i\}$ : il y en a $(n-1)!$. Donc $P(A_i)=\frac{(n-1)!}{n!}=\frac1n$.

**2.** Pour toute permutation, $N=\sum_{i=1}^n\mathbf{1}_{A_i}$. Par linéarité de l'espérance et $E(\mathbf{1}_{A_i})=P(A_i)$,
$$
E(N)=\sum_{i=1}^nP(A_i)=n\times\frac1n=1.
$$

**3.** $A_1\cap A_2$ est réalisé par les $(n-2)!$ permutations qui fixent $1$ et $2$, donc $P(A_1\cap A_2)=\frac{1}{n(n-1)}\neq\frac{1}{n^2}=P(A_1)P(A_2)$. Les événements ne sont pas indépendants. Cela ne gêne pas : la linéarité de l'espérance vaut sans hypothèse d'indépendance. En revanche, l'indépendance manquerait pour calculer $V(N)$ comme somme de variances.

## Erreurs fréquentes
- Chercher la loi de $N$, beaucoup plus difficile à obtenir, alors que l'espérance n'en a pas besoin.
- Croire que la linéarité exige l'indépendance des $\mathbf{1}_{A_i}$.
