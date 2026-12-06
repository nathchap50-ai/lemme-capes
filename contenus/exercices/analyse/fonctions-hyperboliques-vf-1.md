---
id: fonctions-hyperboliques-vf-1
type: vrai-faux
titre: "Formule d'addition du cosinus hyperbolique"
notions: [fonctions-hyperboliques]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux ? Justifie, puis donne la formule correcte avec une preuve.

« Pour tous réels $a$ et $b$, $\operatorname{ch}(a + b) = \operatorname{ch} a \operatorname{ch} b - \operatorname{sh} a \operatorname{sh} b$. »

## Indices
1. Teste avec $b = a$ et compare à $\operatorname{ch}^2 a - \operatorname{sh}^2 a$.
2. Pour la formule correcte, développe $\operatorname{ch} a \operatorname{ch} b$ et $\operatorname{sh} a \operatorname{sh} b$ avec les exponentielles.

## Étape clé
Le test $b = a$ : le membre de droite vaut alors $\operatorname{ch}^2 a - \operatorname{sh}^2 a = 1$, alors que $\operatorname{ch}(2a)$ n'est pas constant.

## Corrigé
**Faux.** Avec $a = b = 1$ : le membre de droite vaut $\operatorname{ch}^2 1 - \operatorname{sh}^2 1 = 1$, alors que $\operatorname{ch} 2 = \frac{e^2 + e^{-2}}{2} > 1$ (car $\operatorname{ch} x > 1$ pour $x \neq 0$, ou $e^2 > 2$).

**Formule correcte** : $\operatorname{ch}(a+b) = \operatorname{ch} a \operatorname{ch} b + \operatorname{sh} a \operatorname{sh} b$. En effet,
$$
4\operatorname{ch} a\operatorname{ch} b = e^{a+b} + e^{a-b} + e^{-a+b} + e^{-a-b}, \qquad 4\operatorname{sh} a\operatorname{sh} b = e^{a+b} - e^{a-b} - e^{-a+b} + e^{-a-b}.
$$
En additionnant : $4(\operatorname{ch} a \operatorname{ch} b + \operatorname{sh} a \operatorname{sh} b) = 2\left(e^{a+b} + e^{-(a+b)}\right) = 4\operatorname{ch}(a+b)$.

## Erreurs fréquentes
- Recopier la formule de $\cos(a+b)$ : le changement de signe vient de $\operatorname{ch} x = \cos(ix)$ et $\operatorname{sh} x = -i\sin(ix)$.
- Tester avec $a = 0$ ou $b = 0$ : les deux formules donnent alors le même résultat, le test ne conclut pas.
