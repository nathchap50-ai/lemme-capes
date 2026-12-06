---
id: primitives-usuelles-critique-1
type: critique
titre: "Un logarithme de trop"
notions: [primitives-usuelles]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [primitive-sans-derivee-interieure]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
On veut calculer $K=\displaystyle\int_0^1\frac{\mathrm{d}x}{x^2+2x+2}$. Repère la ligne fausse, explique l'erreur et donne la valeur de $K$.

## Raisonnement
1. Pour tout réel $x$, $x^2+2x+2=(x+1)^2+1>0$, donc l'intégrande est continu sur $[0,1]$.
2. Si $u$ est dérivable et ne s'annule pas sur un intervalle, une primitive de $\frac{u'}u$ est $\ln|u|$.
3. Donc une primitive de $x\mapsto\frac1{x^2+2x+2}$ sur $\mathbb{R}$ est $x\mapsto\ln(x^2+2x+2)$.
4. Ainsi $K=\ln5-\ln2=\ln\frac52$.

## Indices
1. Dérive $x\mapsto\ln(x^2+2x+2)$.
2. Le numérateur vaut-il $u'(x)$ ?
3. Utilise la forme canonique de la ligne 1 et une primitive de $\frac1{1+t^2}$.

## Étape clé
Une règle de primitivation s'applique à une forme précise : ici, le numérateur $1$ n'est pas la dérivée $2x+2$ du dénominateur.

## Corrigé
Les lignes 1 et 2 sont justes. La **ligne 3** est fausse : la dérivée de $x\mapsto\ln(x^2+2x+2)$ est $x\mapsto\frac{2x+2}{x^2+2x+2}$, qui n'est pas l'intégrande. La règle de la ligne 2 demande que le numérateur soit $u'$.

Correction : d'après la ligne 1, $\frac1{x^2+2x+2}=\frac1{1+(x+1)^2}$, qui est de la forme $\frac{u'}{1+u^2}$ avec $u(x)=x+1$. Une primitive sur $\mathbb{R}$ est $x\mapsto\arctan(x+1)$. Donc

$$
K=\arctan2-\arctan1=\arctan2-\frac\pi4\approx0{,}322 .
$$

Contrôle : sur $[0,1]$, l'intégrande décroît de $\frac12$ à $\frac15$, donc $\frac15\leq K\leq\frac12$ ; la valeur $\ln\frac52\approx0{,}916$ était hors de cet encadrement.

## Erreurs fréquentes
- Accuser la ligne 1 : la forme canonique est correcte.
- Corriger en $\frac12\ln(x^2+2x+2)$ : la dérivée vaut $\frac{x+1}{x^2+2x+2}$, toujours pas l'intégrande.
