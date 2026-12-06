---
id: groupe-racines-unite
titre: "Le groupe des racines n-ièmes de l'unité"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[groupes-cycliques]]", "[[racines-n-iemes-unite]]"]
ouvre_sur: []
voir_aussi: ["[[indicatrice-euler]]", "[[anneaux-z-nz]]", "[[morphismes-groupes]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $n \in \mathbb{N}^*$. L'ensemble des racines $n$-ièmes de l'unité est
$$
\mathbb{U}_n = \{z \in \mathbb{C},\ z^n = 1\} = \left\{e^{2ik\pi/n},\ k \in \llbracket 0, n-1 \rrbracket\right\}.
$$
C'est un sous-groupe de cardinal $n$ du groupe $(\mathbb{U}, \times)$ des complexes de module $1$ (voir [[racines-n-iemes-unite]] pour le calcul).

## Énoncé

1. $(\mathbb{U}_n, \times)$ est **cyclique**, engendré par $\omega = e^{2i\pi/n}$ ; l'application $\bar{k} \mapsto \omega^k$ est un isomorphisme de $(\mathbb{Z}/n\mathbb{Z}, +)$ sur $(\mathbb{U}_n, \times)$.
2. **Racines primitives.** $\omega^k$ engendre $\mathbb{U}_n$ si et seulement si $\operatorname{pgcd}(k, n) = 1$ ; il y a $\varphi(n)$ racines primitives $n$-ièmes de l'unité (voir [[indicatrice-euler]]).
3. **Sous-groupes.** Pour $d \mid n$, $\mathbb{U}_d$ est l'unique sous-groupe de $\mathbb{U}_n$ de cardinal $d$ ; plus généralement, tout sous-groupe **fini** de $\mathbb{C}^*$ de cardinal $n$ est égal à $\mathbb{U}_n$ (par Lagrange, ses éléments vérifient $z^n = 1$).
4. **Somme.** Pour $n \geq 2$, $\sum_{k=0}^{n-1} \omega^k = 0$, car $\omega \neq 1$ et $\omega^n = 1$ ; plus généralement $\sum_{z \in \mathbb{U}_n} z^m$ vaut $n$ si $n \mid m$ et $0$ sinon.

## Exemples et contre-exemples

- $\mathbb{U}_3 = \{1, j, j^2\}$ avec $j = e^{2i\pi/3}$ ; $1 + j + j^2 = 0$. Les racines primitives sont $j$ et $j^2$.
- $\mathbb{U}_4 = \{1, i, -1, -i\}$ : $i$ et $-i$ sont primitives, $-1$ ne l'est pas (il engendre $\mathbb{U}_2$).
- $\mathbb{U}_6$ contient $\mathbb{U}_2$ et $\mathbb{U}_3$ mais pas $\mathbb{U}_4$ ($4 \nmid 6$).
- $(\mathbb{U}, \times)$ n'est pas monogène : il n'est pas dénombrable. Ses éléments d'ordre fini forment la réunion des $\mathbb{U}_n$.

## Erreurs classiques

- Indexer par $k \in \llbracket 0, n \rrbracket$ et compter $n + 1$ racines : $k = 0$ et $k = n$ donnent la même.
- Croire que toute racine $n$-ième différente de $1$ est primitive (faux dès que $n$ n'est pas premier).
- Oublier l'hypothèse $n \geq 2$ pour la somme nulle.

## À l'oral

Bac+3 et bac+5 : au programme parmi les exemples de groupes cycliques. En leçon 09 (écritures d'un complexe) et 10 (complexes en géométrie), $\mathbb{U}_n$ correspond aux sommets d'un polygone régulier, et le groupe des rotations qui le laissent invariant lui est isomorphe (voir [[groupes-isometries-figures]]).
