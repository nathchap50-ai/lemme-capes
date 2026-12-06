---
id: complexes-module-conjugue-calcul-1
type: calcul
titre: "Module d'une expression sans la développer"
notions: [complexes-module-conjugue]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: []
reponse: '\frac{25\sqrt{5}}{4}'
origine: lemme
relecture: a-relire
---

## Énoncé
Calcule le module de $Z = \dfrac{(1 + 2i)^3\,(3 - 4i)}{(1 - i)^4}$ sans développer.

## Indices
1. Le module d'un produit est le produit des modules ; celui d'un quotient, le quotient des modules.
2. $|z^n| = |z|^n$.
3. $|1 + 2i| = \sqrt{5}$, $|3 - 4i| = 5$, $|1 - i| = \sqrt{2}$.

## Étape clé
Utiliser la multiplicativité du module au lieu de calculer la forme algébrique de $Z$.

## Corrigé
Par multiplicativité du module :
$$
|Z| = \frac{|1 + 2i|^3\,|3 - 4i|}{|1 - i|^4} = \frac{(\sqrt{5})^3 \times 5}{(\sqrt{2})^4} = \frac{5\sqrt{5} \times 5}{4} = \frac{25\sqrt{5}}{4}.
$$

## Erreurs fréquentes
- Développer $(1 + 2i)^3$ : c'est possible ($(1 + 2i)^3 = -11 - 2i$) mais inutile.
- Écrire $(\sqrt{5})^3 = 5$ ou $(\sqrt{2})^4 = 2$.
