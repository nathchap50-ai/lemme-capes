---
id: nombres-premiers-demo-2
type: demonstration
titre: "Une infinité de premiers de la forme 4k + 3"
notions: [decomposition-facteurs-premiers, nombres-premiers]
utilise: [criteres-divisibilite]
geste: rediger-preuve
difficulte: 3
duree: 25
profils: []
confusions: [euclide-produit-plus-un-premier]
origine: lemme
relecture: a-relire
---

## Énoncé
1. Montre qu'un produit d'entiers tous congrus à $1$ modulo $4$ est congru à $1$ modulo $4$.
2. Montre qu'il existe une infinité de nombres premiers congrus à $3$ modulo $4$.

## Indices
1. Pour la question 2, adapte la preuve d'Euclide : pars d'une liste finie $p_1, \dots, p_k$ de premiers congrus à $3$ modulo $4$.
2. Considère $N = 4 p_1 p_2 \cdots p_k - 1$.
3. $N$ est impair ; ses facteurs premiers sont donc congrus à $1$ ou $3$ modulo $4$. Peuvent-ils être tous congrus à $1$ ?

## Étape clé
Choisir $N \equiv 3 \pmod 4$ : par la question 1, un tel entier a au moins un facteur premier congru à $3$ modulo $4$.

## Corrigé
1. Si $a = 4u + 1$ et $b = 4v + 1$ avec $u, v \in \mathbb{Z}$, alors $ab = 4(4uv + u + v) + 1$, donc $ab \equiv 1 \pmod 4$ (on note $x \equiv y \pmod 4$ quand $4 \mid x - y$). Une récurrence sur le nombre de facteurs conclut.

2. Il existe au moins un tel premier, $3$. Soit $p_1, \dots, p_k$ ($k \geq 1$) des nombres premiers congrus à $3$ modulo $4$ ; montrons qu'il en existe un autre. Posons
$$
N = 4 p_1 p_2 \cdots p_k - 1.
$$
On a $N \geq 4 \times 3 - 1 = 11$ et $N \equiv -1 \equiv 3 \pmod 4$. $N$ est impair, donc tous ses facteurs premiers sont impairs, de reste $1$ ou $3$ dans la division par $4$. Décomposons $N$ en produit de facteurs premiers. S'ils étaient tous congrus à $1$, leur produit $N$ (avec multiplicités) serait congru à $1$ modulo $4$ par la question 1 : contradiction. Il existe donc un premier $q \mid N$ avec $q \equiv 3 \pmod 4$.

Enfin $q$ n'est aucun des $p_i$ : si $q = p_i$, alors $q \mid 4 p_1 \cdots p_k$ et $q \mid N$, donc $q \mid 1$, ce qui est absurde.

Aucune liste finie ne contient donc tous les premiers congrus à $3$ modulo $4$ : il y en a une infinité.

## Erreurs fréquentes
- Affirmer que $N$ est lui-même premier : on sait seulement qu'il a un facteur premier du bon type.
- Prendre $N = p_1 \cdots p_k + 1$ : un tel entier peut être congru à $0$ ou $2$ modulo $4$ et l'argument tombe.
