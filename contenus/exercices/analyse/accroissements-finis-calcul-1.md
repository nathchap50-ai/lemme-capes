---
id: accroissements-finis-calcul-1
type: calcul
titre: "Encadrer une racine carrée"
notions: [accroissements-finis]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: '\frac{5}{101} < \sqrt{101} - 10 < \frac{1}{20}'
origine: lemme
relecture: a-relire
---

## Énoncé
À l'aide de l'égalité des accroissements finis appliquée à la fonction racine carrée sur $[100, 101]$, encadre $\sqrt{101} - 10$ par deux rationnels. Tu pourras utiliser que $\sqrt{101} < 10{,}1$, après l'avoir justifié.

## Indices
1. La fonction $x \mapsto \sqrt x$ est continue sur $[100,101]$ et dérivable sur $]100,101[$, de dérivée $\frac{1}{2\sqrt x}$.
2. Il existe $c \in \,]100, 101[$ tel que $\sqrt{101} - 10 = \frac{1}{2\sqrt c}$.
3. Encadre $\sqrt c$ : $10 < \sqrt c < \sqrt{101} < 10{,}1$.

## Étape clé
Inverser l'encadrement de $\sqrt c$ dans le bon sens : $c$ plus grand donne $\frac{1}{2\sqrt c}$ plus petit.

## Corrigé
La fonction $f : x \mapsto \sqrt x$ est continue sur $[100,101]$ et dérivable sur $]100,101[$ avec $f'(x) = \frac{1}{2\sqrt x}$. L'égalité des accroissements finis donne $c \in \,]100,101[$ tel que
$$
\sqrt{101} - \sqrt{100} = \frac{1}{2\sqrt c}\,(101 - 100) = \frac{1}{2\sqrt c}.
$$
Comme $10{,}1^2 = 102{,}01 > 101$ et que la racine carrée est strictement croissante, $\sqrt{101} < 10{,}1$. Par stricte croissance encore, $10 = \sqrt{100} < \sqrt c < \sqrt{101} < 10{,}1$, donc $20 < 2\sqrt c < 20{,}2$ et
$$
\frac{1}{20{,}2} < \sqrt{101} - 10 < \frac{1}{20}, \quad \text{c'est-à-dire} \quad \frac{5}{101} < \sqrt{101} - 10 < \frac{1}{20}.
$$
Numériquement : $0{,}04950 < \sqrt{101} - 10 < 0{,}05$ (valeur approchée : $0{,}04988$).

## Erreurs fréquentes
- Inverser les inégalités en passant à l'inverse.
- Majorer $\sqrt c$ par $\sqrt{101}$ et s'arrêter : l'encadrement obtenu, $\frac{1}{2\sqrt{101}} < \sqrt{101} - 10$, contient encore la quantité cherchée ; il faut une valeur rationnelle.
