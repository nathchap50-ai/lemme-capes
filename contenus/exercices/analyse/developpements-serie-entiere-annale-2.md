---
id: developpements-serie-entiere-annale-2
type: annale-question
titre: "Dérangements : la limite 1/e et l'entier le plus proche"
notions: [developpements-serie-entiere]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, session 2025, première épreuve écrite, problème 3 (dérangements), questions 8 et 9 (réécrites et prolongées)"
session: 2025
url: https://www.devenirenseignant.gouv.fr/media/16306/download
page: 8
---

## Énoncé
Pour $n \geq 1$, on note $d_n$ le nombre de permutations de $\llbracket 1, n \rrbracket$ sans point fixe. On admet que
$$
d_n = n! \sum_{k=0}^{n} \frac{(-1)^k}{k!},
$$
et on note $p_n = \dfrac{d_n}{n!}$ la probabilité qu'une permutation tirée au hasard (uniformément) soit sans point fixe.

1. Montre que $(p_n)$ converge et détermine sa limite.
2. Montre que $\left| p_n - e^{-1} \right| < \dfrac{1}{(n+1)!}$ pour tout $n \geq 1$.
3. En déduis que, pour $n \geq 1$, $d_n$ est l'entier le plus proche de $\dfrac{n!}{e}$. Vérifie-le pour $n = 4$ en dénombrant directement.

## Indices
1. Reconnais une somme partielle d'un développement en série entière connu, évalué en un point.
2. Le reste $e^{-1} - p_n$ est le reste d'une série alternée.
3. Multiplie l'inégalité de la question 2 par $n!$.

## Étape clé
Identifier $p_n$ comme somme partielle de la série de $e^x$ en $x = -1$, puis majorer le reste par le critère des séries alternées.

## Corrigé
**1.** Pour tout réel $x$, $e^x = \sum_{k=0}^{+\infty} \frac{x^k}{k!}$. En $x = -1$, $p_n = \sum_{k=0}^{n} \frac{(-1)^k}{k!}$ est la somme partielle d'ordre $n$ de cette série, donc $p_n \to e^{-1}$.

**2.** $e^{-1} - p_n = \sum_{k=n+1}^{+\infty} \frac{(-1)^k}{k!}$. La suite $\left(\frac{1}{k!}\right)$ est positive, strictement décroissante et tend vers $0$ : par le critère des séries alternées, le reste a le signe de son premier terme et vérifie $|e^{-1} - p_n| \leq \frac{1}{(n+1)!}$. L'inégalité est stricte : en groupant les termes deux par deux, $|e^{-1} - p_n| = \frac{1}{(n+1)!} - \left(\frac{1}{(n+2)!} - \frac{1}{(n+3)!}\right) - \cdots$, où chaque parenthèse est strictement positive.

**3.** En multipliant par $n!$ :
$$
\left| d_n - \frac{n!}{e} \right| < \frac{n!}{(n+1)!} = \frac{1}{n+1} \leq \frac12 \quad (n \geq 1).
$$
L'entier $d_n$ est donc à distance strictement inférieure à $\frac12$ de $\frac{n!}{e}$ : c'est l'entier le plus proche de $\frac{n!}{e}$ (il ne peut y en avoir deux).

Pour $n = 4$ : $d_4 = 24\left(1 - 1 + \frac12 - \frac16 + \frac1{24}\right) = 12 - 4 + 1 = 9$, et $\frac{24}{e} \approx 8{,}83$, dont l'entier le plus proche est $9$. Dénombrement direct : les permutations de $\{1,2,3,4\}$ sans point fixe sont les 3 produits de deux transpositions disjointes et les 6 cycles de longueur 4, soit $9$.

## Erreurs fréquentes
- Écrire $p_n \to e$ en oubliant le signe alterné, ou $p_n \to 0$.
- Majorer le reste par $\frac{1}{n!}$ (premier terme **omis** au lieu du premier terme du reste).
- Pour la question 3, oublier de vérifier que la distance est strictement inférieure à $\frac12$.
