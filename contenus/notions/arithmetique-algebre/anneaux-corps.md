---
id: anneaux-corps
titre: "Anneaux et corps"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[groupes-sous-groupes]]"]
ouvre_sur: ["[[anneaux-z-nz]]", "[[polynomes-generalites]]"]
voir_aussi: ["[[morphismes-groupes]]"]
origine: lemme
relecture: a-relire
---

## Définition

Un **anneau** est un ensemble $A$ muni de deux lois internes $+$ et $\times$ telles que :

- $(A, +)$ est un groupe abélien, de neutre $0_A$ ;
- $\times$ est associative et admet un neutre $1_A$ ;
- $\times$ est distributive à gauche et à droite sur $+$.

L'anneau est **commutatif** si $\times$ l'est. Un élément $a$ est **inversible** s'il existe $b \in A$ avec $ab = ba = 1_A$ ; les inversibles forment un groupe pour $\times$, noté $A^\times$.

Un anneau commutatif $A$ est **intègre** si $A \neq \{0\}$ et si $ab = 0 \Rightarrow a = 0$ ou $b = 0$. Un **corps** est un anneau commutatif $\mathbb{K}$ avec $1_\mathbb{K} \neq 0_\mathbb{K}$ dans lequel tout élément non nul est inversible.

## Énoncé

1. Dans un anneau, $0 \times a = a \times 0 = 0$, et $(-a)b = -(ab)$.
2. Si $ab = ba$, la **formule du binôme** $(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^k b^{n-k}$ est valable, ainsi que $a^n - b^n = (a - b)\sum_{k=0}^{n-1} a^k b^{n-1-k}$.
3. Un corps est intègre. Un anneau commutatif intègre **fini** est un corps (pour $a \neq 0$, $x \mapsto ax$ est injective, donc bijective).
4. Un **morphisme d'anneaux** $f : A \to B$ vérifie $f(x + y) = f(x) + f(y)$, $f(xy) = f(x)f(y)$ et $f(1_A) = 1_B$.

## Exemples et contre-exemples

- $\mathbb{Z}$ est un anneau intègre, pas un corps : $\mathbb{Z}^\times = \{-1, 1\}$. $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{C}$ sont des corps.
- $\mathcal{M}_n(\mathbb{K})$ ($n \geq 2$) est un anneau non commutatif, non intègre : $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}^2 = 0$.
- L'anneau commutatif $\mathcal{F}(\mathbb{R}, \mathbb{R})$ n'est pas intègre : le produit de l'indicatrice de $[0, +\infty[$ et de celle de $]-\infty, 0[$ est nul.
- Plus loin : $\mathbb{Z}/6\mathbb{Z}$ n'est pas intègre ($\bar{2} \times \bar{3} = \bar{0}$), et $\mathbb{Z}/p\mathbb{Z}$ est un corps si $p$ est premier ([[anneaux-z-nz]]).
- Plus loin : $\mathbb{K}[X]$ est intègre, d'inversibles les constantes non nulles ([[polynomes-generalites]]).

## Erreurs classiques

- Simplifier $ab = ac$ en $b = c$ dans un anneau non intègre, ou sans $a \neq 0$.
- Appliquer la formule du binôme à des matrices qui ne commutent pas.
- Résoudre $x^2 = x$ en ne trouvant que $0$ et $1$ : dans $\mathcal{F}(\mathbb{R}, \mathbb{R})$, toute indicatrice convient ; dans $\mathcal{M}_2(\mathbb{R})$, $\operatorname{diag}(1, 0)$ aussi.

## À l'oral

Bac+3 et bac+5 : vocabulaire de base pour $\mathbb{Z}/n\mathbb{Z}$ et les polynômes. Au lycée, l'intégrité de $\mathbb{R}$ est la règle du produit nul, utilisée dès le collège ; savoir dire qu'elle tombe dans $\mathcal{M}_2(\mathbb{R})$ ou $\mathbb{Z}/6\mathbb{Z}$ est un bon réflexe d'oral (leçons 25 et 39).
