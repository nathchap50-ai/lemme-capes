---
id: polynomes-generalites
titre: "Polynômes : anneau K[X] et degré"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[anneaux-corps]]"]
ouvre_sur: ["[[division-euclidienne-polynomes]]"]
voir_aussi: ["[[racines-multiplicite]]", "[[derivees-successives]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$. Un **polynôme** à coefficients dans $\mathbb{K}$ est une suite $(a_k)_{k \in \mathbb{N}}$ d'éléments de $\mathbb{K}$ **nulle à partir d'un certain rang** ; on le note $P = \sum_{k=0}^{n} a_k X^k$. On note $\mathbb{K}[X]$ leur ensemble, muni de l'addition terme à terme et du produit
$$
\left(\sum_k a_k X^k\right)\left(\sum_k b_k X^k\right) = \sum_k c_k X^k, \qquad c_k = \sum_{i=0}^{k} a_i b_{k-i}.
$$
$(\mathbb{K}[X], +, \times)$ est un anneau commutatif et un $\mathbb{K}$-espace vectoriel de base $(X^k)_{k \in \mathbb{N}}$.

Le **degré** d'un polynôme non nul $P$ est le plus grand $k$ tel que $a_k \neq 0$ ; $a_k$ est alors le **coefficient dominant**. Par convention, $\deg 0 = -\infty$. On note $\mathbb{K}_n[X]$ l'ensemble des polynômes de degré au plus $n$, sous-espace de dimension $n + 1$.

## Énoncé

Pour $P, Q \in \mathbb{K}[X]$ :

1. $\deg(P + Q) \leq \max(\deg P, \deg Q)$, avec égalité si $\deg P \neq \deg Q$.
2. $\deg(PQ) = \deg P + \deg Q$ (car $\mathbb{K}$ est intègre). Donc $\mathbb{K}[X]$ est intègre et ses inversibles sont les constantes non nulles.
3. $\deg(P \circ Q) = \deg P \times \deg Q$ si $P \neq 0$ et si $Q$ n'est pas constant.
4. Une famille de polynômes non nuls de degrés deux à deux distincts est libre.

À $P$ on associe la **fonction polynomiale** $\tilde{P} : x \mapsto \sum a_k x^k$. Sur $\mathbb{R}$ ou $\mathbb{C}$ (corps infinis), $P \mapsto \tilde{P}$ est injective : deux polynômes qui définissent la même fonction sont égaux (voir [[racines-multiplicite]]).

## Exemples et contre-exemples

- $\deg((X + 1)^2 - X^2) = 1$ : le degré d'une somme peut baisser.
- $(1, X - 1, (X - 1)^2)$ est une base de $\mathbb{K}_2[X]$ (degrés échelonnés).
- Sur le corps fini $\mathbb{Z}/2\mathbb{Z}$, $X^2 + X$ est non nul mais sa fonction polynomiale est nulle : l'identification polynôme / fonction utilise un corps infini.

## Erreurs classiques

- Écrire $\deg(P + Q) = \max(\deg P, \deg Q)$ sans hypothèse.
- Oublier la convention $\deg 0 = -\infty$, qui rend la formule du produit valable pour le polynôme nul.
- Confondre le polynôme $P$ et le nombre $P(x)$, ou $X$ (indéterminée) et $x$ (réel).

## À l'oral

Bac+3 et bac+5 : socle de la partie « Polynômes ». Au lycée, les élèves manipulent des fonctions polynomiales (second degré en première, polynômes de degré 3 et factorisation par une racine connue) ; la distinction polynôme / fonction relève du supérieur. Ouvre sur la [[division-euclidienne-polynomes]].
