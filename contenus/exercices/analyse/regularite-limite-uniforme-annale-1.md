---
id: regularite-limite-uniforme-annale-1
type: annale-question
titre: "La suite des intégrales de t^n/(1+t²)"
notions: [regularite-limite-uniforme]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: [integrale-limite-simple, suite-integrales-integrale-impropre]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques (bac+5), session 2026, première épreuve écrite, problème 1 (vrai-faux), question 9 (réécrite et prolongée)"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19853/download
page: 5
---

## Énoncé
Pour $n \in \mathbb{N}$ et $t \in [0,1]$, on pose $f_n(t) = \dfrac{t^n}{1 + t^2}$ et $I_n = \displaystyle\int_0^1 f_n(t)\,\mathrm{d}t$.

1. Montre que la suite $(I_n)$ converge et donne sa limite.
2. Détermine la limite simple $f$ de $(f_n)$ sur $[0,1]$. La convergence est-elle uniforme sur $[0,1]$ ?
3. Un candidat répond à la question 1 ainsi : « par le théorème d'intégration d'une limite uniforme, $\lim I_n = \int_0^1 f = 0$ ». Commente.

## Indices
1. Pour $t \in [0,1]$, compare $\frac{1}{1+t^2}$ à $1$.
2. Utilise la positivité puis la croissance de l'intégrale.
3. Pour la question 2, regarde ce qui se passe en $t = 1$ ; la limite est-elle continue ?

## Étape clé
Comprendre que l'encadrement de la question 1 se passe de tout théorème d'interversion, et que ce théorème ne s'applique d'ailleurs pas ici.

## Corrigé
**1.** Pour $t \in [0,1]$, $1 + t^2 \geq 1$ et $t^n \geq 0$, donc $0 \leq f_n(t) \leq t^n$. Les fonctions sont continues sur le segment $[0,1]$ ; par positivité et croissance de l'intégrale,
$$
0 \leq I_n \leq \int_0^1 t^n\,\mathrm{d}t = \frac{1}{n+1}.
$$
Par le théorème des gendarmes, $(I_n)$ converge et $\lim I_n = 0$.

Chaque $I_n$ est l'intégrale d'une fonction continue sur un segment : il n'y a aucune intégrale généralisée à étudier, seulement la limite d'une suite de nombres.

**2.** Pour $t \in [0,1[$, $t^n \to 0$ donc $f_n(t) \to 0$. En $t = 1$, $f_n(1) = \frac12$ pour tout $n$. La limite simple est $f$ définie par $f(t) = 0$ sur $[0,1[$ et $f(1) = \frac12$.

Les $f_n$ sont continues sur $[0,1]$ et $f$ n'est pas continue en $1$ : si la convergence était uniforme sur $[0,1]$, $f$ serait continue. La convergence n'est donc **pas** uniforme sur $[0,1]$.

**3.** La conclusion du candidat est juste ($\int_0^1 f = 0$ puisque $f$ est nulle sauf en un point), mais la justification est fausse : la question 2 montre que l'hypothèse de convergence uniforme n'est pas satisfaite. Le théorème donne une condition **suffisante** ; ici on obtient l'égalité $\lim I_n = \int_0^1 f$ par un argument direct (l'encadrement de la question 1). Invoquer un théorème dont l'hypothèse n'est pas vérifiée ne constitue pas une justification, même quand la conclusion est juste.

## Erreurs fréquentes
- Étudier la « convergence de l'intégrale » $I_n$ : le rapport du jury 2026 relève cette confusion entre convergence d'une suite et convergence d'une intégrale généralisée.
- Dire « $t^n \to 0$ donc $I_n \to 0$ » sans encadrement ni théorème.
- Oublier le point $t = 1$ dans la limite simple.
