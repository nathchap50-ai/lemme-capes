---
id: calcul-litteral
titre: "Calcul littéral et identités remarquables"
domaine: nombres-ensembles
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[puissances-racines-carrees]]"]
ouvre_sur: ["[[valeur-absolue-intervalles]]", "[[complexes-forme-algebrique]]", "[[trinome-second-degre]]", "[[equations-inequations]]", "[[theoreme-pythagore]]"]
voir_aussi: ["[[formule-du-binome]]", "[[trinome-second-degre]]"]
origine: lemme
relecture: a-relire
---

## Définition

Le **calcul littéral** consiste à manipuler des expressions où des lettres désignent des nombres (inconnues, variables, paramètres), en s'appuyant sur les propriétés des opérations : commutativité, associativité, distributivité de la multiplication sur l'addition. **Développer**, c'est transformer un produit en somme ; **factoriser**, c'est transformer une somme en produit.

**Identités remarquables.** Pour tous nombres $a$ et $b$ (réels ou complexes) :
$$
(a+b)^2 = a^2 + 2ab + b^2, \qquad (a-b)^2 = a^2 - 2ab + b^2, \qquad (a+b)(a-b) = a^2 - b^2.
$$
Prolongements : $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$, $a^3 - b^3 = (a-b)(a^2 + ab + b^2)$, et pour $n \in \mathbb{N}^*$,
$$
a^n - b^n = (a - b) \sum_{k=0}^{n-1} a^k b^{n-1-k}.
$$
La formule générale de $(a+b)^n$ est la [[formule-du-binome]].

Au collège, le calcul littéral se construit sur le cycle 4 : la lettre apparaît d'abord dans des formules et des tests d'égalité, puis viennent la distributivité simple et double, et enfin les identités remarquables et la factorisation (en troisième), notamment pour résoudre des équations produit.

## Exemples et contre-exemples

- $x^2 - 6x + 5 = (x - 3)^2 - 4 = (x - 1)(x - 5)$ : forme canonique puis différence de deux carrés (voir [[trinome-second-degre]]).
- Une égalité vraie pour une valeur n'est pas une identité : $x^2 = 2x$ est vraie pour $x = 2$ mais fausse pour $x = 1$. Un seul contre-exemple suffit à réfuter une identité.
- $99^2 = (100 - 1)^2 = 9801$ : usage en calcul mental.

## Erreurs classiques

- $(a+b)^2 = a^2 + b^2$.
- Erreurs de signe devant une parenthèse : $x - (2x - 3) = -x + 3$, pas $-x - 3$.
- Diviser les deux membres d'une équation par une expression qui peut s'annuler : $x^2 = x \Rightarrow x = 1$ perd la solution $0$.
- Confondre variable et paramètre (le rapport du jury 2026, bac+5, insiste sur cette distinction).

## À l'oral

Bac+5 : leçons 25 (modélisation par équations ou inéquations) et 27 (second degré). Les productions d'élèves sur le développement et la factorisation sont un support classique d'analyse d'erreurs.
