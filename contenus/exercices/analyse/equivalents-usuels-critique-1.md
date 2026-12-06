---
id: equivalents-usuels-critique-1
type: critique
titre: "Une limite calculée en additionnant des équivalents"
notions: [equivalents-usuels]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [sommer-des-equivalents]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un étudiant cherche $\displaystyle\lim_{x \to 0} \frac{\tan x - \sin x}{x^3}$. Trouve la ligne fautive, explique pourquoi elle est fausse et calcule la bonne limite.

## Raisonnement
1. Quand $x \to 0$, $\tan x \sim x$.
2. Quand $x \to 0$, $\sin x \sim x$.
3. Donc $\tan x - \sin x \sim x - x = 0$.
4. Ainsi $\dfrac{\tan x - \sin x}{x^3} \sim \dfrac{0}{x^3} = 0$.
5. La limite cherchée vaut $0$.

## Indices
1. Les lignes 1 et 2 sont des équivalents usuels exacts. Le problème est dans leur usage.
2. Que signifierait « $f(x) \sim 0$ » ?
3. Écris $\tan x - \sin x$ comme un produit, en mettant $\tan x$ en facteur.

## Étape clé
On n'a le droit de remplacer une expression par un équivalent que dans un produit ou un quotient. Dans une différence, les termes principaux se compensent et toute l'information est dans les termes suivants.

## Corrigé
**La ligne 3 est fausse.** On ne peut pas soustraire des équivalents : $f_1 \sim g_1$ et $f_2 \sim g_2$ n'entraînent pas $f_1 - f_2 \sim g_1 - g_2$. Ici la conclusion « $\tan x - \sin x \sim 0$ » signifierait que $\tan x - \sin x$ est nul sur un voisinage de $0$ privé de $0$ ; or pour $x \in \,]0, \frac\pi2[$, $\cos x \in \,]0,1[$, donc $\tan x = \frac{\sin x}{\cos x} > \sin x > 0$. La ligne 4 hérite de l'erreur.

**Calcul correct.** Pour $x \in \,]-\frac\pi2, \frac\pi2[$,

$$
\tan x - \sin x = \frac{\sin x}{\cos x} - \sin x = \tan x\,(1 - \cos x).
$$

Quand $x \to 0$, $\tan x \sim x$ et $1 - \cos x \sim \frac{x^2}{2}$. Le produit d'équivalents est licite :

$$
\tan x - \sin x \sim \frac{x^3}{2}, \qquad \text{donc} \qquad \frac{\tan x - \sin x}{x^3} \sim \frac{1}{2},
$$

et la limite vaut $\dfrac12$.

**Autre méthode.** Avec les [[dl-usuels]] à l'ordre $3$ : $\tan x - \sin x = \left(x + \frac{x^3}{3}\right) - \left(x - \frac{x^3}{6}\right) + o(x^3) = \frac{x^3}{2} + o(x^3)$.

## Erreurs fréquentes
- Corriger en disant « c'est une forme indéterminée $\frac00$ » sans aller plus loin.
- Écrire $\tan x - \sin x \sim \frac{x^3}{6}$ en oubliant la contribution de $\tan x$ au terme d'ordre $3$.
