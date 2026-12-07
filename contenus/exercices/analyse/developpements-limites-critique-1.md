---
id: developpements-limites-critique-1
type: critique
titre: "Un développement à un ordre insuffisant"
notions: [developpements-limites]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [o-un-egal-zero]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Une étudiante cherche $\displaystyle\lim_{x \to 0}\left(\frac1x - \frac{1}{\ln(1+x)}\right)$. Trouve la ligne fautive, explique l'erreur et donne le bon résultat.

## Raisonnement
1. Quand $x \to 0$, $\ln(1+x) = x + o(x) = x\bigl(1 + o(1)\bigr)$.
2. Donc $\dfrac{1}{\ln(1+x)} = \dfrac1x\cdot\dfrac{1}{1 + o(1)} = \dfrac1x\bigl(1 + o(1)\bigr) = \dfrac1x + o\!\left(\dfrac1x\right)$.
3. Ainsi $\dfrac1x - \dfrac{1}{\ln(1+x)} = o\!\left(\dfrac1x\right)$, et cette quantité tend vers $0$.
4. La limite cherchée vaut $0$.

## Indices
1. Les lignes 1 et 2 sont justes : vérifie-le.
2. Une quantité négligeable devant $\frac1x$ tend-elle forcément vers $0$ ? Pense à une constante.
3. Pour connaître la limite, il faut le terme constant de $\frac{1}{\ln(1+x)}$ : développe $\ln(1+x)$ à l'ordre $2$.

## Étape clé
Un $o\left(\frac1x\right)$ peut tendre vers une constante non nulle, ou même vers l'infini. Pour obtenir une limite, le reste doit être un $o(1)$ : le facteur $\frac1x$ fait perdre un ordre, il faut donc développer $\ln(1+x)$ un ordre au-delà de son terme principal.

## Corrigé
**La ligne 3 est fausse.** « $o\left(\frac1x\right)$ » signifie seulement « négligeable devant $\frac1x$ » ; une constante $c$ en est un, puisque $\frac{c}{1/x} = cx \to 0$. On ne peut donc rien conclure sur la limite. Les lignes 1 et 2 sont justes (avec $\frac{1}{1+u} \to 1$ quand $u \to 0$), mais elles ne vont pas assez loin.

**Calcul correct.** Quand $x \to 0$, $\ln(1+x) = x - \frac{x^2}{2} + o(x^2) = x\left(1 - \frac x2 + o(x)\right)$. Avec $u = -\frac x2 + o(x) \to 0$ et $\frac{1}{1+u} = 1 - u + o(u)$ :

$$
\frac{1}{\ln(1+x)} = \frac1x\left(1 + \frac x2 + o(x)\right) = \frac1x + \frac12 + o(1).
$$

Donc $\dfrac1x - \dfrac{1}{\ln(1+x)} = -\dfrac12 + o(1)$, et la limite vaut $-\dfrac12$.

## Erreurs fréquentes
- Accuser la ligne 1 ou la ligne 2 : elles sont exactes.
- Développer $\ln(1+x)$ à l'ordre $2$ mais $\frac{1}{1+u}$ à l'ordre $0$ seulement : on perd le terme $\frac12$.
- Se tromper de signe à la fin : c'est $\frac1x - \frac{1}{\ln(1+x)}$, donc $-\frac12$.
