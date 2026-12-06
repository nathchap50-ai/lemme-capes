---
id: edo-lineaire-ordre-1-annale-1
type: annale-question
titre: "Une équation dont le coefficient de y' s'annule"
notions: [edo-lineaire-ordre-1]
geste: verifier-hypotheses
difficulte: 2
duree: 20
profils: []
confusions: [oubli-de-l-intervalle]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+3, première épreuve écrite, exercice 1 (vrai/faux), assertion 7"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19731/download
page: 2
---

## Énoncé
On considère l'équation différentielle

$$
(E) \quad (1-x)\,y'(x) + y(x) = 0 \quad \text{pour tout } x \in \mathbb{R}.
$$

1. L'assertion « $(E)$ admet au moins une solution définie sur $\mathbb{R}$ autre que la fonction nulle » est-elle vraie ou fausse ? Justifie.
2. Détermine toutes les solutions de $(E)$ sur $\mathbb{R}$.
3. Existe-t-il une solution de $(E)$ sur $\mathbb{R}$ telle que $y(1) = 1$ ? Telle que $y(0) = 1$ ? Commente au regard du théorème de Cauchy.

## Indices
1. Pour la question 1, essaie une fonction affine.
2. Pour la question 2, le coefficient $1 - x$ s'annule en $1$ : résous sur $]-\infty,1[$ et sur $]1,+\infty[$ séparément.
3. Une solution sur $\mathbb{R}$ est en particulier dérivable en $1$ : compare les dérivées à gauche et à droite.

## Étape clé
Le recollement en $x = 1$ : une fonction égale à $c(x-1)$ à gauche et à $k(x-1)$ à droite est toujours continue en $1$, mais n'y est dérivable que si $c = k$.

## Corrigé
**1. Vrai.** Soit $f : x \mapsto x - 1$, dérivable sur $\mathbb{R}$. Pour tout réel $x$, $(1-x)f'(x) + f(x) = (1 - x) + (x - 1) = 0$. Le calcul est valable pour **tout** $x \in \mathbb{R}$, y compris $x = 1$ : $f$ est une solution non nulle sur $\mathbb{R}$.

**2.** *Sur $I_1 = \,]1,+\infty[$*, $1 - x \neq 0$ et $(E)$ équivaut à $y' + \frac{1}{1-x}y = 0$. La fonction $x \mapsto \frac{1}{1-x}$ est continue sur $I_1$, de primitive $A(x) = -\ln\lvert 1-x\rvert = -\ln(x-1)$. Les solutions sur $I_1$ sont donc les $x \mapsto ke^{\ln(x-1)} = k(x-1)$, $k \in \mathbb{R}$.

*Sur $I_2 = \,]-\infty,1[$*, de même avec $A(x) = -\ln(1-x)$ : les solutions sont les $x \mapsto c'(1-x)$, c'est-à-dire les $x \mapsto c(x-1)$, $c \in \mathbb{R}$.

*Recollement.* Soit $y$ une solution sur $\mathbb{R}$. Ses restrictions à $I_1$ et $I_2$ sont solutions, donc il existe $k, c$ réels tels que $y(x) = k(x-1)$ pour $x > 1$ et $y(x) = c(x-1)$ pour $x < 1$. En $x = 1$, l'équation donne $0\cdot y'(1) + y(1) = 0$, donc $y(1) = 0$. La dérivabilité en $1$ impose l'égalité des dérivées à droite et à gauche :

$$
\lim_{x\to1^+}\frac{y(x) - y(1)}{x-1} = k, \qquad \lim_{x\to1^-}\frac{y(x)-y(1)}{x-1} = c,
$$

donc $k = c$ et $y(x) = k(x-1)$ pour tout $x$. Réciproquement, ces fonctions sont solutions (question 1). Les solutions sur $\mathbb{R}$ sont les $x \mapsto k(x-1)$, $k \in \mathbb{R}$.

**3.** Toute solution vérifie $y(1) = 0$ : il n'existe **aucune** solution avec $y(1) = 1$. En revanche, $y(0) = 1$ impose $-k = 1$ : l'unique solution est $x \mapsto 1 - x$.

Le théorème de Cauchy suppose l'équation sous la forme $y' + a(x)y = b(x)$ avec $a$ continue sur un intervalle ; ici $a(x) = \frac{1}{1-x}$ n'est pas définie en $1$. On l'applique sur $]-\infty,1[$ (ce qui explique l'unicité pour $y(0) = 1$, puis le recollement prolonge la solution), mais pas au point $x_0 = 1$.

## Erreurs fréquentes
- Diviser par $1 - x$ sur tout $\mathbb{R}$ et conclure « $y = \lambda(1-x)$ » sans étudier le point $1$ : le résultat est juste ici, mais la démonstration est incomplète. Le rapport du jury signale ce défaut et accepte une solution proposée directement si l'on montre que le calcul vaut pour tout réel $x$.
- Répondre « faux » parce que « la solution n'est pas définie en $1$ » : c'est le coefficient $\frac{1}{1-x}$ qui ne l'est pas, pas les solutions.
- Oublier de vérifier l'équation au point de raccord.
