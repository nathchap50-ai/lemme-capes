---
id: primitives-fractions-rationnelles-critique-1
type: critique
titre: "Un arc tangente mal normalisé"
notions: [primitives-fractions-rationnelles]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [arctan-sans-coefficient]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat calcule $L = \displaystyle\int_1^3 \frac{\mathrm{d}x}{x^2-2x+5}$. Repère la ligne fausse, explique l'erreur et donne la valeur de $L$.

## Raisonnement
1. Le discriminant de $x^2 - 2x + 5$ vaut $-16 < 0$ : le trinôme ne s'annule pas, l'intégrande est continu sur $[1,3]$.
2. Forme canonique : $x^2 - 2x + 5 = (x-1)^2 + 4 = 4\left(1 + \left(\frac{x-1}{2}\right)^2\right)$.
3. Donc $\dfrac{1}{x^2-2x+5} = \dfrac14\cdot\dfrac{1}{1+\left(\frac{x-1}{2}\right)^2}$.
4. Une primitive de $x \mapsto \dfrac{1}{1+\left(\frac{x-1}{2}\right)^2}$ est $x \mapsto \arctan\dfrac{x-1}{2}$.
5. Ainsi $L = \dfrac14\left(\arctan 1 - \arctan 0\right) = \dfrac{\pi}{16}$.

## Indices
1. Dérive la fonction proposée à la ligne 4.
2. Si $u(x) = \frac{x-1}{2}$, la dérivée de $\arctan u$ est $\frac{u'}{1+u^2}$. Que vaut $u'$ ?
3. Corrige la ligne 4 en multipliant par le bon facteur, puis reprends la ligne 5.

## Étape clé
La dérivée d'une composée $\arctan\circ u$ fait apparaître $u'(x) = \frac12$ : il faut compenser ce facteur.

## Corrigé
Les lignes 1 à 3 sont justes. La **ligne 4** est fausse : la dérivée de $x \mapsto \arctan\frac{x-1}{2}$ est

$$
\frac{1/2}{1 + \left(\frac{x-1}{2}\right)^2},
$$

soit la moitié de la fonction voulue. Une primitive correcte est $x \mapsto 2\arctan\dfrac{x-1}{2}$.

Correction de la ligne 5 :

$$
L = \frac14\cdot 2\left(\arctan 1 - \arctan 0\right) = \frac12\cdot\frac\pi4 = \frac\pi8 .
$$

On retrouve la règle générale : une primitive de $\frac{1}{(x-u)^2 + \beta^2}$ est $\frac1\beta\arctan\frac{x-u}{\beta}$, ici avec $u = 1$ et $\beta = 2$.

## Erreurs fréquentes
- Retenir « primitive de $\frac{1}{x^2+a^2}$ égale $\arctan\frac xa$ » sans le facteur $\frac1a$.
- Vérifier une primitive « de tête » sans dériver : la dérivation prend dix secondes et détecte l'erreur.
