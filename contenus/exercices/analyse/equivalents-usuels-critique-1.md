---
id: equivalents-usuels-critique-1
type: critique
titre: "Composer un équivalent par le logarithme"
notions: [equivalents-usuels]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [composer-un-equivalent]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un étudiant cherche $\displaystyle\lim_{x \to 0} \frac{\ln(\cos 2x)}{\ln(\cos x)}$. Trouve la ligne fautive, explique pourquoi elle est fausse et calcule la bonne limite.

## Raisonnement
1. Quand $x \to 0$, $\cos 2x \to 1$ et $\cos x \to 1$.
2. Deux fonctions qui ont la même limite réelle non nulle sont équivalentes : $\cos 2x \sim \cos x$.
3. En composant par $\ln$ : $\ln(\cos 2x) \sim \ln(\cos x)$.
4. Donc $\dfrac{\ln(\cos 2x)}{\ln(\cos x)} \to 1$.

## Indices
1. La ligne 2 est juste : le quotient $\frac{\cos 2x}{\cos x}$ tend bien vers $1$.
2. Relis la fiche : à quelle condition sur la limite peut-on composer un équivalent par $\ln$ ?
3. Écris $\ln(\cos x) = \ln\bigl(1 + (\cos x - 1)\bigr)$.

## Étape clé
On ne compose pas un équivalent par $\ln$ quand la limite commune vaut $1$ : $\ln$ s'annule en $1$, et toute l'information est dans l'écart à $1$. On passe par $\ln(1+u) \sim u$.

## Corrigé
**La ligne 3 est fausse.** La composition $u \sim v \Rightarrow \ln u \sim \ln v$ demande que la limite commune $\ell$ soit différente de $1$. Ici $\ell = 1$ : $\ln(\cos 2x)$ et $\ln(\cos x)$ tendent toutes deux vers $0$, et rien n'oblige leur quotient à tendre vers $1$. Les lignes 1 et 2 sont justes ; la ligne 4 hérite de l'erreur.

**Calcul correct.** Pour $0 < \lvert x\rvert < \frac\pi4$, $\cos x$ et $\cos 2x$ sont dans $]0, 1[$, donc les deux logarithmes sont définis et non nuls. Posons $w(x) = \cos x - 1$ : $w(x) \to 0$ et $w(x) \neq 0$. Par substitution dans $\ln(1+u) \sim u$ puis dans $1 - \cos u \sim \frac{u^2}{2}$ :

$$
\ln(\cos x) = \ln\bigl(1 + w(x)\bigr) \sim \cos x - 1 \sim -\frac{x^2}{2}, \qquad \ln(\cos 2x) \sim \cos 2x - 1 \sim -\frac{(2x)^2}{2} = -2x^2 .
$$

Par quotient d'équivalents, $\dfrac{\ln(\cos 2x)}{\ln(\cos x)} \sim \dfrac{-2x^2}{-x^2/2} = 4$, et la limite vaut $4$.

**Remarque.** Plus généralement, pour $a \neq 0$, $\frac{\ln(\cos ax)}{\ln(\cos x)} \to a^2$ : le rapport des écarts à $1$, et non celui des fonctions.

## Erreurs fréquentes
- Accuser la ligne 2 : deux fonctions de même limite réelle **non nulle** sont bien équivalentes.
- Écrire $\ln(\cos x) \sim \ln 1 = 0$ : une fonction équivalente à $0$ serait nulle au voisinage de $0$.
- Oublier le carré de $2$ et trouver $2$ au lieu de $4$.
