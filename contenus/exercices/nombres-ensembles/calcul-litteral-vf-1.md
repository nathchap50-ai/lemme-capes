---
id: calcul-litteral-vf-1
type: vrai-faux
titre: "Une inégalité entre carré d'une somme et produit"
notions: [calcul-litteral]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : pour tous réels $a$ et $b$, $(a + b)^2 \geq 4ab$.

## Indices
1. Teste quelques valeurs, y compris négatives : l'inégalité semble-t-elle résister ?
2. Étudie le signe de la différence $(a + b)^2 - 4ab$.
3. Reconnais une identité remarquable.

## Étape clé
Transformer l'inégalité en l'étude du signe d'une différence, puis reconnaître $(a - b)^2$.

## Corrigé
**Vrai.** Pour tous réels $a$ et $b$ :
$$
(a + b)^2 - 4ab = a^2 + 2ab + b^2 - 4ab = a^2 - 2ab + b^2 = (a - b)^2 \geq 0 .
$$
Donc $(a + b)^2 \geq 4ab$, avec égalité si et seulement si $a = b$.

Pour $a, b \geq 0$, on en déduit l'inégalité entre moyennes arithmétique et géométrique : $\sqrt{ab} \leq \frac{a + b}{2}$.

## Erreurs fréquentes
- Croire qu'il faut supposer $a$ et $b$ positifs : ce n'est utile que pour passer à la racine carrée.
- Vérifier sur des exemples et conclure « vrai » sans démonstration.
