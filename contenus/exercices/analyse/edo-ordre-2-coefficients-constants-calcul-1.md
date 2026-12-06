---
id: edo-ordre-2-coefficients-constants-calcul-1
type: calcul
titre: "Second membre résonant et conditions initiales"
notions: [edo-ordre-2-coefficients-constants]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [resonance-ignoree, conditions-initiales-avant-solution-particuliere]
reponse: 'y(x)=e^{2x}-(x+1)e^{x}'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine l'unique solution sur $\mathbb{R}$ du problème

$$
y'' - 3y' + 2y = e^x, \qquad y(0) = 0, \qquad y'(0) = 0 .
$$

## Indices
1. Résous l'équation homogène : quelles sont les racines de $r^2 - 3r + 2$ ?
2. Le second membre est $e^{1\cdot x}$ et $1$ est racine : cherche une solution particulière $Axe^x$.
3. Écris la solution générale, **puis** impose les deux conditions initiales.

## Étape clé
Reconnaître la résonance ($1$ est racine simple) et chercher $Axe^x$ au lieu de $Ae^x$.

## Corrigé
**Équation homogène.** $r^2 - 3r + 2 = (r-1)(r-2)$ : racines $1$ et $2$. Les solutions sont les $x \mapsto \lambda e^x + \mu e^{2x}$.

**Solution particulière.** $Ae^x$ est solution de l'équation homogène, elle ne peut pas convenir. On cherche $y_p(x) = Axe^x$ : $y_p'(x) = A(x+1)e^x$, $y_p''(x) = A(x+2)e^x$, et

$$
y_p'' - 3y_p' + 2y_p = A\bigl((x+2) - 3(x+1) + 2x\bigr)e^x = -Ae^x .
$$

Donc $A = -1$ et $y_p(x) = -xe^x$.

**Solution générale** : $y(x) = \lambda e^x + \mu e^{2x} - xe^x$, de dérivée $y'(x) = \lambda e^x + 2\mu e^{2x} - (x+1)e^x$.

**Conditions initiales.** $y(0) = \lambda + \mu = 0$ et $y'(0) = \lambda + 2\mu - 1 = 0$. On obtient $\mu = 1$ et $\lambda = -1$, d'où

$$
y(x) = e^{2x} - e^x - xe^x = e^{2x} - (x+1)e^x .
$$

**Vérification.** $y(0) = 1 - 1 = 0$ ; $y'(x) = 2e^{2x} - (x+2)e^x$, donc $y'(0) = 0$ ; $y''(x) = 4e^{2x} - (x+3)e^x$ et $y'' - 3y' + 2y = (4 - 6 + 2)e^{2x} + \bigl(-(x+3) + 3(x+2) - 2(x+1)\bigr)e^x = e^x$.

## Erreurs fréquentes
- Chercher $Ae^x$ et aboutir à « $0 = e^x$ », puis abandonner.
- Imposer $y(0) = 0$ et $y'(0) = 0$ à $\lambda e^x + \mu e^{2x}$ (on trouve $\lambda = \mu = 0$), puis ajouter $-xe^x$ : la fonction obtenue a une dérivée $-1$ en $0$.
- Se tromper dans la dérivée de $-xe^x$ : c'est $-(x+1)e^x$.
