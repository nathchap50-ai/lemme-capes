---
id: relations-coefficients-racines
titre: "Relations entre coefficients et racines"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[racines-multiplicite]]"]
ouvre_sur: []
voir_aussi: ["[[trinome-second-degre]]", "[[theoreme-dalembert-gauss]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$ et $P = \sum_{k=0}^{n} a_k X^k \in \mathbb{K}[X]$ de degré $n \geq 1$ **scindé** sur $\mathbb{K}$ : $P = a_n \prod_{i=1}^{n} (X - x_i)$, les racines $x_1, \dots, x_n$ étant répétées selon leur multiplicité. Les **fonctions symétriques élémentaires** des racines
$$
\sigma_k = \sum_{1 \leq i_1 < i_2 < \cdots < i_k \leq n} x_{i_1} x_{i_2} \cdots x_{i_k}, \qquad k \in \llbracket 1, n \rrbracket,
$$
vérifient
$$
\sigma_k = (-1)^k \frac{a_{n-k}}{a_n}.
$$
En particulier $\sigma_1 = x_1 + \cdots + x_n = -\dfrac{a_{n-1}}{a_n}$ et $\sigma_n = x_1 \cdots x_n = (-1)^n \dfrac{a_0}{a_n}$.

On l'obtient en développant le produit $\prod (X - x_i)$ et en identifiant les coefficients. Sur $\mathbb{C}$, l'hypothèse « scindé » est toujours satisfaite ([[theoreme-dalembert-gauss]], vu plus loin) ; en degré $2$ ou $3$ à coefficients réels, on le voit directement (discriminant, valeurs intermédiaires).

## Cas usuels

- Degré 2 : $aX^2 + bX + c$ de racines $x_1, x_2$ : $x_1 + x_2 = -\dfrac{b}{a}$, $x_1 x_2 = \dfrac{c}{a}$.
- Réciproque utile : $x_1$ et $x_2$ sont les racines de $X^2 - sX + p$ si et seulement si $x_1 + x_2 = s$ et $x_1 x_2 = p$.
- Degré 3 : $aX^3 + bX^2 + cX + d$ : $\sigma_1 = -\dfrac{b}{a}$, $\sigma_2 = \dfrac{c}{a}$, $\sigma_3 = -\dfrac{d}{a}$.

## Exemples et contre-exemples

- Deux réels de somme $5$ et de produit $6$ : racines de $X^2 - 5X + 6$, soit $2$ et $3$.
- Si $x_1, x_2, x_3$ sont les racines complexes de $X^3 - 2X + 5$, alors $x_1^2 + x_2^2 + x_3^2 = \sigma_1^2 - 2\sigma_2 = 0 - 2 \times (-2) = 4$.
- L'hypothèse « scindé » compte : $X^3 - 1$ n'a qu'une racine réelle, $1$, alors que $-a_2/a_3 = 0$ ; la formule porte sur les trois racines complexes $1$, $j$, $j^2$, dont la somme est bien nulle.

## Erreurs classiques

- Oublier le signe $(-1)^k$, en particulier $\sigma_n = (-1)^n a_0 / a_n$.
- Oublier de diviser par le coefficient dominant.
- Compter une racine double une seule fois dans les sommes.

## À l'oral

Bac+5 : la somme et le produit des racines figurent dans la leçon 27 (second degré) ; au lycée (première, spécialité mathématiques), ils servent à trouver une racine connaissant l'autre. Le cas général relève du supérieur.
