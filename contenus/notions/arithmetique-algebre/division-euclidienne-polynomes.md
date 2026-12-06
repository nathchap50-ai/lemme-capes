---
id: division-euclidienne-polynomes
titre: "Division euclidienne des polynômes"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[polynomes-generalites]]"]
ouvre_sur: ["[[arithmetique-polynomes]]", "[[racines-multiplicite]]"]
voir_aussi: ["[[divisibilite-division-euclidienne]]", "[[algorithme-euclide]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$, $A, B \in \mathbb{K}[X]$ avec $B \neq 0$. Il existe un **unique** couple $(Q, R) \in \mathbb{K}[X]^2$ tel que
$$
A = BQ + R \quad \text{et} \quad \deg R < \deg B.
$$
$Q$ est le quotient, $R$ le reste. $B$ divise $A$ (on note $B \mid A$) si et seulement si $R = 0$.

**Existence** : récurrence sur $\deg A$ ; si $\deg A = n \geq m = \deg B$, de coefficients dominants $a_n$ et $b_m$, le polynôme $A - \frac{a_n}{b_m} X^{n-m} B$ est de degré $< n$. C'est l'algorithme de la division « posée ».

**Unicité** : si $BQ + R = BQ' + R'$, alors $B(Q - Q') = R' - R$ ; le membre de droite est de degré $< \deg B$, ce qui impose $Q = Q'$.

## Conséquences

1. **Reste par $X - a$** : le reste de la division de $P$ par $X - a$ est la constante $P(a)$. Donc $(X - a) \mid P \iff P(a) = 0$ (voir [[racines-multiplicite]]).
2. Le reste de la division par un polynôme de degré $2$ s'obtient souvent en évaluant en ses racines.
3. La division euclidienne fonde l'algorithme d'Euclide dans $\mathbb{K}[X]$ (voir [[arithmetique-polynomes]]).

## Exemples et contre-exemples

- $X^3 - 2X^2 + 4 = (X^2 + 1)(X - 2) + (-X + 6)$ ; contrôle : $(X^2 + 1)(X - 2) = X^3 - 2X^2 + X - 2$.
- Reste de $X^n$ par $(X - 1)(X - 2)$ : on écrit $X^n = (X - 1)(X - 2)Q + aX + b$, puis on évalue en $1$ et $2$ : $a + b = 1$, $2a + b = 2^n$, d'où $R = (2^n - 1)X + 2 - 2^n$.
- Dans $\mathbb{Z}[X]$, la division de $X^2$ par $2X$ n'est pas possible avec un quotient à coefficients entiers : il faut diviser par le coefficient dominant de $B$, d'où l'hypothèse d'un corps (ou d'un $B$ unitaire).

## Erreurs classiques

- Oublier la condition $\deg R < \deg B$, ou exiger $\deg R < \deg B - 1$.
- Quand $B$ a une racine double $a$, n'évaluer qu'en $a$ : on n'obtient qu'une équation, il faut aussi dériver et évaluer $A'(a)$.
- Mal aligner les degrés dans la division posée (puissances manquantes à écrire avec un coefficient $0$).

## À l'oral

Bac+3 et bac+5 : analogue exact de la [[divisibilite-division-euclidienne|division euclidienne dans Z]], le degré jouant le rôle de la valeur absolue. Au lycée, la factorisation par $x - a$ quand $a$ est racine d'un polynôme de degré 3 en est une trace (première, spécialité mathématiques).
