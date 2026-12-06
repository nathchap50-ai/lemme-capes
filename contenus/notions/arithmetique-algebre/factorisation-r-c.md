---
id: factorisation-r-c
titre: "Décomposition en facteurs irréductibles dans R[X] et C[X]"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[theoreme-dalembert-gauss]]", "[[arithmetique-polynomes]]"]
ouvre_sur: ["[[decomposition-elements-simples]]"]
voir_aussi: ["[[polynomes-generalites]]", "[[racines-n-iemes-unite]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

**Dans $\mathbb{C}[X]$.** Les irréductibles sont les polynômes de degré $1$. Tout $P \in \mathbb{C}[X]$ de degré $n \geq 1$ s'écrit de façon unique (à l'ordre près)
$$
P = a \prod_{i=1}^{k} (X - z_i)^{m_i},
$$
avec $a$ le coefficient dominant, $z_1, \dots, z_k$ les racines distinctes et $m_i$ leurs multiplicités. C'est une conséquence du [[theoreme-dalembert-gauss]].

**Dans $\mathbb{R}[X]$.** Les irréductibles sont les polynômes de degré $1$ et ceux de degré $2$ à **discriminant strictement négatif**. Tout $P \in \mathbb{R}[X]$ de degré $n \geq 1$ s'écrit de façon unique (à l'ordre près)
$$
P = a \prod_{i=1}^{k} (X - x_i)^{m_i} \prod_{j=1}^{\ell} (X^2 + p_j X + q_j)^{n_j}, \qquad p_j^2 - 4q_j < 0.
$$

**Clé du passage de $\mathbb{C}$ à $\mathbb{R}$.** Si $P \in \mathbb{R}[X]$ et $z \in \mathbb{C} \setminus \mathbb{R}$ est racine de multiplicité $m$, alors $\bar{z}$ est aussi racine de multiplicité $m$ (car $\overline{P(z)} = P(\bar{z})$, et de même pour les dérivées). On regroupe $(X - z)(X - \bar{z}) = X^2 - 2\operatorname{Re}(z) X + |z|^2$, polynôme réel de discriminant $-4(\operatorname{Im} z)^2 < 0$.

## Exemples et contre-exemples

- $X^4 + 1$ : racines $e^{\pm i\pi/4}$, $e^{\pm 3i\pi/4}$ ; dans $\mathbb{R}[X]$, $X^4 + 1 = (X^2 - \sqrt{2}X + 1)(X^2 + \sqrt{2}X + 1)$.
- $X^n - 1 = \prod_{k=0}^{n-1} (X - e^{2ik\pi/n})$ dans $\mathbb{C}[X]$ (voir [[racines-n-iemes-unite]]) ; dans $\mathbb{R}[X]$, $X^3 - 1 = (X - 1)(X^2 + X + 1)$.
- Un polynôme réel sans racine réelle n'est pas forcément irréductible dans $\mathbb{R}[X]$ ($X^4 + 1$) ; un polynôme réel de degré impair a toujours une racine réelle.

## Erreurs classiques

- Considérer $X^2 + 1$ comme irréductible dans $\mathbb{C}[X]$, ou $X^4 + 1$ comme irréductible dans $\mathbb{R}[X]$.
- Oublier le coefficient dominant $a$ dans la factorisation.
- Appliquer la règle des racines conjuguées à un polynôme à coefficients non réels : $X - i$ a la racine $i$ mais pas $-i$.

## À l'oral

Bac+3 et bac+5 : au programme (« Décomposition dans $\mathbb{R}[X]$ et $\mathbb{C}[X]$ »). Elle prépare la [[decomposition-elements-simples]] et le calcul de primitives de fractions rationnelles ; en leçon 09, la factorisation de $X^n - 1$ relie polynômes et racines de l'unité.
