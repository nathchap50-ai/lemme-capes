---
id: anneaux-corps-demo-1
type: demonstration
titre: "Un anneau intègre fini est un corps"
notions: [anneaux-corps]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [simplifier-anneau-non-integre]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $A$ un anneau commutatif intègre fini. Montre que $A$ est un corps.

## Indices
1. Fixe $a \neq 0$ et considère $\mu_a : x \mapsto ax$ de $A$ dans $A$.
2. Montre que $\mu_a$ est injective grâce à l'intégrité.
3. Une application injective d'un ensemble fini dans lui-même est surjective.

## Étape clé
$ax = ay \Rightarrow a(x - y) = 0 \Rightarrow x = y$ : c'est l'intégrité qui permet de simplifier par $a$.

## Corrigé
$A$ est commutatif et, étant intègre, $A \neq \{0\}$, donc $1 \neq 0$. Soit $a \in A$, $a \neq 0$, et $\mu_a : A \to A$, $x \mapsto ax$.

**Injectivité.** Si $ax = ay$, alors $a(x - y) = 0$ ; comme $a \neq 0$ et $A$ est intègre, $x - y = 0$.

**Surjectivité.** $A$ est fini et $\mu_a$ est une injection de $A$ dans $A$, donc une bijection. Il existe $b \in A$ tel que $ab = 1$, et $ba = 1$ par commutativité.

Tout élément non nul est inversible : $A$ est un corps.

**Application (plus loin, [[anneaux-z-nz]]).** Pour $p$ premier, $\mathbb{Z}/p\mathbb{Z}$ est intègre (lemme d'Euclide) et fini, donc c'est un corps.

## Erreurs fréquentes
- Oublier que l'hypothèse de finitude est indispensable : $\mathbb{Z}$ est intègre et n'est pas un corps.
