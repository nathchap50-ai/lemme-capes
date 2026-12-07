---
id: theoreme-bezout-calcul-1
type: calcul
titre: "Tous les couples de Bézout"
notions: [lemme-de-gauss, theoreme-bezout, algorithme-euclide]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [coefficients-bezout-uniques]
reponse: '(u, v) = (-7 + 30k,\ 11 - 47k),\ k \in \mathbb{Z}'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Justifie que $47$ et $30$ sont premiers entre eux et trouve un couple $(u, v) \in \mathbb{Z}^2$ tel que $47u + 30v = 1$.
2. Détermine tous les couples $(u, v) \in \mathbb{Z}^2$ tels que $47u + 30v = 1$.

## Indices
1. Algorithme d'Euclide : $47 = 30 + 17$, puis continue.
2. Pour la question 2, soustrais la relation trouvée à une relation quelconque.
3. $30$ divise $47(u - u_0)$ et $\operatorname{pgcd}(30, 47) = 1$ : applique le lemme de Gauss.

## Étape clé
Passer d'une solution particulière à toutes les solutions par le lemme de Gauss, puis vérifier la réciproque.

## Corrigé
1. $47 = 30 \times 1 + 17$, $30 = 17 \times 1 + 13$, $17 = 13 \times 1 + 4$, $13 = 4 \times 3 + 1$, $4 = 1 \times 4 + 0$. Le PGCD vaut $1$. En remontant :
$$
1 = 13 - 3 \times 4 = 13 - 3(17 - 13) = 4 \times 13 - 3 \times 17 = 4(30 - 17) - 3 \times 17 = 4 \times 30 - 7 \times 17,
$$
$$
1 = 4 \times 30 - 7(47 - 30) = 11 \times 30 - 7 \times 47.
$$
Donc $(u_0, v_0) = (-7, 11)$ convient : $-329 + 330 = 1$.

2. Si $47u + 30v = 1$, en soustrayant $47u_0 + 30v_0 = 1$ : $47(u - u_0) = -30(v - v_0)$. Ainsi $30 \mid 47(u - u_0)$ et $\operatorname{pgcd}(30, 47) = 1$, donc $30 \mid u - u_0$ (Gauss) : $u = -7 + 30k$ avec $k \in \mathbb{Z}$. En reportant, $47 \times 30k = -30(v - 11)$, d'où $v = 11 - 47k$.

Réciproquement, $47(-7 + 30k) + 30(11 - 47k) = -329 + 330 + 1410k - 1410k = 1$.

Les solutions sont les couples $(-7 + 30k,\ 11 - 47k)$, $k \in \mathbb{Z}$.

## Erreurs fréquentes
- Oublier la réciproque.
- Se tromper de signe dans $v = 11 - 47k$ : contrôle avec $k = 1$, $(23, -36)$ donne $1081 - 1080 = 1$.
