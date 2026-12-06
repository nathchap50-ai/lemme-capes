---
id: puissances-racines-carrees-vf-1
type: vrai-faux
titre: "Racine d'une somme et somme des racines"
notions: [puissances-racines-carrees]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [racine-somme]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : pour tous réels $a, b \geq 0$, $\sqrt{a + b} \leq \sqrt{a} + \sqrt{b}$.

## Indices
1. Les deux membres sont positifs : compare leurs carrés.
2. Développe $(\sqrt{a} + \sqrt{b})^2$.
3. Quand y a-t-il égalité ?

## Étape clé
Comparer des nombres positifs en comparant leurs carrés (la fonction carré est croissante sur $[0, +\infty[$).

## Corrigé
**Vrai.** Les deux membres sont positifs, et
$$
(\sqrt{a} + \sqrt{b})^2 = a + 2\sqrt{ab} + b \geq a + b = \left(\sqrt{a + b}\right)^2 .
$$
Comme la fonction carré est strictement croissante sur $[0, +\infty[$, $\sqrt{a + b} \leq \sqrt{a} + \sqrt{b}$, avec égalité si et seulement si $ab = 0$.

## Erreurs fréquentes
- Croire que $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$.
- Comparer les carrés sans préciser que les nombres sont positifs.
