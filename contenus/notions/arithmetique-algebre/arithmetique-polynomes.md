---
id: arithmetique-polynomes
titre: "Arithmétique des polynômes : PGCD, Bézout, Gauss"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[division-euclidienne-polynomes]]", "[[theoreme-bezout]]"]
ouvre_sur: ["[[factorisation-r-c]]"]
voir_aussi: ["[[pgcd-ppcm]]", "[[lemme-de-gauss]]", "[[algorithme-euclide]]"]
origine: lemme
relecture: a-relire
---

## Définitions

Soit $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$ et $A, B \in \mathbb{K}[X]$ non tous deux nuls. Un polynôme **unitaire** est un polynôme non nul de coefficient dominant $1$.

- Le **PGCD** de $A$ et $B$ est l'unique polynôme unitaire $D$ tel que les diviseurs communs de $A$ et $B$ soient exactement les diviseurs de $D$. De façon équivalente, $A\mathbb{K}[X] + B\mathbb{K}[X] = D\mathbb{K}[X]$.
- $A$ et $B$ sont **premiers entre eux** si leur PGCD vaut $1$.
- Un polynôme $P$ est **irréductible** s'il est non constant et si ses seuls diviseurs sont les constantes non nulles et les $\lambda P$, $\lambda \in \mathbb{K}^*$.

## Énoncé

1. **Algorithme d'Euclide.** Comme dans $\mathbb{Z}$, des divisions euclidiennes successives ([[division-euclidienne-polynomes]]) donnent un dernier reste non nul ; le PGCD est ce reste rendu unitaire.
2. **Bézout.** Il existe $U, V \in \mathbb{K}[X]$ tels que $AU + BV = \operatorname{pgcd}(A, B)$. $A$ et $B$ sont premiers entre eux si et seulement s'il existe $U, V$ avec $AU + BV = 1$.
3. **Gauss.** Si $A \mid BC$ et $\operatorname{pgcd}(A, B) = 1$, alors $A \mid C$.
4. **Décomposition.** Tout polynôme non constant s'écrit $\lambda P_1^{\alpha_1} \cdots P_k^{\alpha_k}$ avec $\lambda \in \mathbb{K}^*$ et des $P_i$ irréductibles unitaires distincts, de façon unique à l'ordre près (voir [[factorisation-r-c]]).
5. Sur $\mathbb{C}$, $A$ et $B$ sont premiers entre eux si et seulement s'ils n'ont aucune racine complexe commune. Le sens direct vient de Bézout ($AU + BV = 1$ ne s'annule pas) ; la réciproque utilise le [[theoreme-dalembert-gauss]], vu plus loin : un PGCD non constant aurait une racine complexe.

## Exemples et contre-exemples

- $\operatorname{pgcd}(X^3 - 1, X^2 - 1) = X - 1$ : $X^3 - 1 = X(X^2 - 1) + (X - 1)$ et $X^2 - 1 = (X + 1)(X - 1)$. D'où $X - 1 = (X^3 - 1) - X(X^2 - 1)$.
- $X^2 + 1$ et $X^2 + 2$ sont premiers entre eux : leur différence vaut $1$.
- Le point 5 est faux sur $\mathbb{R}$ si l'on ne regarde que les racines réelles : $X^2 + 1$ et $(X^2 + 1)X$ n'ont aucune racine réelle commune, mais leur PGCD est $X^2 + 1$.

## Erreurs classiques

- Donner un PGCD non unitaire ($2X - 2$ au lieu de $X - 1$) : il n'est défini qu'à une constante près si l'on n'impose pas la normalisation.
- Appliquer le critère par les racines communes sur $\mathbb{R}$.
- Croire qu'un polynôme sans racine est irréductible : $X^4 + 1$ n'a pas de racine réelle mais $X^4 + 1 = (X^2 + \sqrt{2}X + 1)(X^2 - \sqrt{2}X + 1)$.

## À l'oral

Bac+3 et bac+5 : au programme (« Arithmétique des polynômes à coefficients réels ou complexes »). Le parallèle entre $\mathbb{Z}$ et $\mathbb{K}[X]$ (division euclidienne, Euclide, Bézout, Gauss, décomposition) donne un bon fil conducteur pour une notion mise en jeu à l'oral bac+3.
