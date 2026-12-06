---
id: groupes-cycliques
titre: "Groupes monogènes et cycliques"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[ordre-element-lagrange]]", "[[sous-groupes-de-z]]"]
ouvre_sur: ["[[indicatrice-euler]]", "[[groupe-racines-unite]]"]
voir_aussi: ["[[anneaux-z-nz]]", "[[morphismes-groupes]]"]
origine: lemme
relecture: a-relire
---

## Définition

Un groupe $G$ est **monogène** s'il existe $x \in G$ tel que $G = \langle x \rangle = \{x^k,\ k \in \mathbb{Z}\}$ ; un tel $x$ est un **générateur** de $G$. Un groupe **cyclique** est un groupe monogène fini. Un groupe monogène est abélien.

## Énoncé

1. **Classification.** Un groupe monogène infini est isomorphe à $(\mathbb{Z}, +)$. Un groupe cyclique de cardinal $n$ est isomorphe à $(\mathbb{Z}/n\mathbb{Z}, +)$, par $\bar{k} \mapsto x^k$ où $x$ est un générateur.
2. **Générateurs.** Les générateurs de $(\mathbb{Z}/n\mathbb{Z}, +)$ sont les classes $\bar{k}$ avec $\operatorname{pgcd}(k, n) = 1$ ; il y en a $\varphi(n)$ (voir [[indicatrice-euler]]). Plus généralement, dans un groupe cyclique $\langle x \rangle$ de cardinal $n$, $x^k$ est d'ordre $n / \operatorname{pgcd}(k, n)$.
3. **Sous-groupes.** Dans un groupe cyclique de cardinal $n$, pour chaque diviseur $d$ de $n$ il existe un **unique** sous-groupe de cardinal $d$, et il est cyclique. Les sous-groupes d'un groupe monogène sont monogènes.
4. Un groupe de cardinal premier $p$ est cyclique, et tout élément autre que le neutre l'engendre (Lagrange).

## Exemples et contre-exemples

- $(\mathbb{U}_n, \times)$, groupe des racines $n$-ièmes de l'unité, est cyclique engendré par $e^{2i\pi/n}$ (voir [[groupe-racines-unite]]).
- $(\mathbb{Z}/12\mathbb{Z}, +)$ a $\varphi(12) = 4$ générateurs : $\bar{1}, \bar{5}, \bar{7}, \bar{11}$.
- $(\mathbb{Z}/2\mathbb{Z})^2$ n'est pas cyclique : ses trois éléments non nuls sont d'ordre $2$. De même $S_3$ (non abélien).
- $(\mathbb{Q}, +)$ n'est pas monogène : si $\mathbb{Q} = \langle a/b \rangle$ avec $b \geq 1$, alors $1/(2b)$ ne serait pas un multiple entier de $a/b$.

## Erreurs classiques

- Confondre monogène et cyclique : $\mathbb{Z}$ est monogène, pas cyclique.
- Croire que tout élément non neutre engendre un groupe cyclique ($\bar{2}$ dans $\mathbb{Z}/4\mathbb{Z}$).
- Penser qu'un groupe abélien fini est cyclique.

## À l'oral

Bac+3 et bac+5 : au programme sous l'intitulé « groupes monogènes et groupes cycliques ». Le lien entre $\mathbb{Z}/n\mathbb{Z}$, $\mathbb{U}_n$ et les rotations d'angle $2k\pi/n$ illustre bien les leçons 08 et 09. Pour un rappel sur l'ordre, voir [[ordre-element-lagrange]].
