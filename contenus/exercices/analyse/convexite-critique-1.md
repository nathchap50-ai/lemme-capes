---
id: convexite-critique-1
type: critique
titre: "Composée de deux fonctions convexes"
notions: [convexite]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [operations-convexes]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat affirme : « si $f$ et $g$ sont deux fois dérivables et convexes sur $\mathbb{R}$, alors $g \circ f$ est convexe sur $\mathbb{R}$ ». Trouve la ligne fautive, donne un contre-exemple, puis corrige l'énoncé.

## Raisonnement
1. $f$ et $g$ sont deux fois dérivables sur $\mathbb{R}$, donc $g \circ f$ aussi.
2. $(g \circ f)' = f' \times (g' \circ f)$.
3. $(g \circ f)'' = f'' \times (g' \circ f) + (f')^2 \times (g'' \circ f)$.
4. Comme $f$ et $g$ sont convexes, $f'' \geq 0$ et $g'' \geq 0$, donc chaque terme est positif et $(g \circ f)'' \geq 0$.
5. Donc $g \circ f$ est convexe sur $\mathbb{R}$.

## Indices
1. Les lignes 1 à 3 sont des calculs de dérivées : vérifie-les.
2. Quels facteurs apparaissent dans le premier terme de la ligne 3 ? Leur signe est-il connu ?
3. Essaie avec $g$ affine décroissante.

## Étape clé
Repérer que le premier terme contient $g' \circ f$, dont le signe n'est donné par aucune hypothèse : la convexité de $g$ porte sur $g''$, pas sur $g'$.

## Corrigé
**La ligne 4 est fausse.** Le second terme $(f')^2 (g'' \circ f)$ est bien positif. Mais le premier, $f'' \times (g' \circ f)$, contient $g' \circ f$, qui peut être négatif : la convexité de $g$ ne dit rien du signe de $g'$.

**Contre-exemple.** $f(x) = x^2$ et $g(x) = -x$ sont deux fois dérivables et convexes ($f'' = 2$, $g'' = 0$). Mais $(g \circ f)(x) = -x^2$ a pour dérivée seconde $-2 < 0$ : elle est concave, pas convexe.

**Énoncé correct.** Si $f$ est convexe et $g$ convexe **et croissante**, alors $g \circ f$ est convexe. Dans le cas deux fois dérivable, la ligne 4 devient juste : $g' \geq 0$ rend le premier terme positif.

Ce résultat reste vrai sans dérivabilité : pour $x, y$ réels et $t \in [0,1]$, la convexité de $f$ donne $f(tx + (1-t)y) \leq t f(x) + (1-t) f(y)$ ; la croissance de $g$ puis sa convexité donnent
$$
g\big(f(tx + (1-t)y)\big) \leq g\big(t f(x) + (1-t) f(y)\big) \leq t\, g(f(x)) + (1-t)\, g(f(y)).
$$

## Erreurs fréquentes
- Accuser la ligne 3 : la formule de la dérivée seconde d'une composée est juste.
- Corriger en demandant $f$ croissante : cela ne suffit pas ($f(x) = e^x$, croissante et convexe, et $g(x) = -x$ donnent $-e^x$, concave).
