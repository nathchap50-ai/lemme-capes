---
id: ensembles-denombrables
titre: "Ensembles dénombrables"
domaine: nombres-ensembles
programmes: [licence]
profils: [capes-ext-bac3-2027]
prerequis: ["[[applications-injections-surjections]]", "[[cardinal-ensemble-fini]]"]
ouvre_sur: []
voir_aussi: ["[[construction-z-q]]", "[[densite-dans-r]]", "[[espaces-probabilises-generaux]]"]
origine: lemme
relecture: a-relire
---

## Définition

Un ensemble $E$ est **dénombrable** s'il existe une bijection de $\mathbb{N}$ sur $E$. Il est **au plus dénombrable** s'il est fini ou dénombrable, ce qui équivaut à l'existence d'une injection de $E$ dans $\mathbb{N}$ (voir [[applications-injections-surjections]]).

Certains auteurs appellent « dénombrable » ce qui est ici « au plus dénombrable » : il faut préciser la convention utilisée.

## Énoncé

1. Toute partie de $\mathbb{N}$ est finie ou dénombrable ; plus généralement, toute partie d'un ensemble au plus dénombrable est au plus dénombrable.
2. $\mathbb{Z}$, $\mathbb{N} \times \mathbb{N}$ et $\mathbb{Q}$ sont dénombrables. Un produit fini d'ensembles dénombrables est dénombrable.
3. Une réunion **dénombrable** d'ensembles au plus dénombrables est au plus dénombrable.
4. $\mathbb{R}$ n'est pas dénombrable (Cantor) ; il en est de même de tout intervalle non trivial et de $\mathbb{R} \setminus \mathbb{Q}$.

Bijections explicites : $\mathbb{N} \to \mathbb{Z}$, $n \mapsto \frac{n}{2}$ si $n$ est pair, $-\frac{n+1}{2}$ si $n$ est impair ; $\mathbb{N}^2 \to \mathbb{N}^*$, $(p,q) \mapsto 2^p(2q+1)$ (existence et unicité de l'écriture d'un entier non nul comme puissance de $2$ fois un impair).

**Idée de la preuve de 4 (diagonale).** Si $(x_n)_{n \in \mathbb{N}}$ énumérait $[0,1[$, on construirait un réel $y \in [0,1[$ dont la $(n+1)$-ième décimale diffère de celle de $x_n$, en évitant les chiffres $0$ et $9$ (pour ne pas tomber sur un décimal à deux écritures) : $y$ n'est égal à aucun $x_n$.

## Exemples et contre-exemples

- L'ensemble des nombres premiers est dénombrable (partie infinie de $\mathbb{N}$).
- $\mathbb{R} \setminus \mathbb{Q}$ n'est pas dénombrable : sinon $\mathbb{R} = \mathbb{Q} \cup (\mathbb{R} \setminus \mathbb{Q})$ le serait. Pourtant $\mathbb{Q}$ et $\mathbb{R} \setminus \mathbb{Q}$ sont tous deux denses dans $\mathbb{R}$ (voir [[densite-dans-r]]).
- $\mathcal{P}(\mathbb{N})$ n'est pas dénombrable (théorème de Cantor : il n'existe pas de surjection de $E$ sur $\mathcal{P}(E)$).

## Erreurs classiques

- Croire qu'un ensemble infini « plus gros » que $\mathbb{N}$, comme $\mathbb{Q}$ ou $\mathbb{N}^2$, n'est pas dénombrable.
- Dans l'argument diagonal, oublier le problème des développements décimaux propres et impropres ($0{,}0999\ldots = 0{,}1$).
- Confondre « dense » et « non dénombrable ».
- Appliquer le point 3 à une réunion indexée par un ensemble non dénombrable.

## À l'oral

Bac+3 uniquement : notion mise en jeu possible, avec l'attendu de bijections explicites et de contre-exemples (application injective non surjective de $\mathbb{N}$ dans $\mathbb{N}$). Elle intervient aussi dans les univers infinis dénombrables en probabilités.
