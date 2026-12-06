---
id: valeur-absolue-intervalles-vf-1
type: vrai-faux
titre: "Le cas d'égalité de l'inégalité triangulaire"
notions: [valeur-absolue-intervalles]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : pour tous réels $x$ et $y$, $|x + y| = |x| + |y|$ si et seulement si $xy \geq 0$.

## Indices
1. Les deux membres sont positifs : compare leurs carrés.
2. $|x|\,|y| = |xy|$.

## Étape clé
$|x + y| = |x| + |y| \iff (x + y)^2 = (|x| + |y|)^2 \iff xy = |xy|$.

## Corrigé
**Vrai.** Les deux membres étant positifs, l'égalité équivaut à l'égalité des carrés :
$$
(x + y)^2 = x^2 + 2xy + y^2, \qquad (|x| + |y|)^2 = x^2 + 2|xy| + y^2 .
$$
Donc $|x + y| = |x| + |y| \iff xy = |xy| \iff xy \geq 0$.

Autrement dit, il y a égalité exactement quand $x$ et $y$ sont de même signe (au sens large). Par exemple $|3 + (-1)| = 2 < 4 = |3| + |-1|$.

## Erreurs fréquentes
- Ne démontrer qu'un sens de l'équivalence.
- Oublier les cas où $x$ ou $y$ est nul, couverts par l'inégalité large $xy \geq 0$.
