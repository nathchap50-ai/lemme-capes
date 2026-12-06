---
id: integrales-generalisees-annale-1
type: annale-question
titre: "Fonction définie par une intégrale à borne variable"
notions: [integrales-generalisees]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques 2025, première épreuve écrite, exercice vrai/faux, item 15"
session: 2025
url: https://www.devenirenseignant.gouv.fr/media/16306/download
page: 3
---

## Énoncé
Pour tout réel $x$, on pose $F(x) = \displaystyle\int_0^x e^{-t}\,\mathrm{d}t$.

1. L'assertion « $F$ est bornée sur $[0,+\infty[$ » est-elle vraie ou fausse ? Justifie.
2. Déduis-en que $\int_0^{+\infty} e^{-t}\,\mathrm{d}t$ converge et donne sa valeur.
3. Soit $g$ continue sur $[0,+\infty[$ et $G(x) = \int_0^x g(t)\,\mathrm{d}t$. L'assertion « si $G$ est bornée sur $[0,+\infty[$, alors $\int_0^{+\infty} g$ converge » est-elle vraie ou fausse ?

## Indices
1. Calcule $F(x)$ explicitement à l'aide d'une primitive de $t \mapsto e^{-t}$.
2. Pour la question 2, la définition demande une limite finie de $F$ en $+\infty$, pas seulement une borne.
3. Pour la question 3, pense à une fonction dont la primitive oscille.

## Étape clé
Distinguer « bornée » et « admet une limite finie » : c'est la limite qui définit la convergence.

## Corrigé
**1. Vrai.** La fonction $t \mapsto -e^{-t}$ est une primitive de $t \mapsto e^{-t}$ sur $\mathbb{R}$, donc $F(x) = 1 - e^{-x}$. Pour $x \geq 0$, $0 < e^{-x} \leq 1$, d'où $0 \leq F(x) < 1$ : $F$ est bornée sur $[0,+\infty[$.

**2.** Comme $e^{-x} \to 0$ quand $x \to +\infty$, $F(x) \to 1$. La limite est finie, donc $\int_0^{+\infty} e^{-t}\,\mathrm{d}t$ converge et vaut $1$.

**3. Faux.** Avec $g = \cos$, on a $G(x) = \sin x$, bornée par $1$, mais $\sin$ n'a pas de limite en $+\infty$ (elle vaut $0$ en $x = k\pi$ et $1$ en $x = \frac\pi2 + 2k\pi$) : $\int_0^{+\infty}\cos t\,\mathrm{d}t$ diverge.

En revanche, si $g$ est **positive**, $G$ est croissante, et une fonction croissante majorée admet une limite finie : dans ce cas, $G$ bornée entraîne la convergence. C'est le point de départ de l'étude des intégrales de fonctions positives.

## Erreurs fréquentes
- Justifier la question 1 par « $e^{-t} \leq 1$ donc $F(x) \leq 1$ » sans contrôler la longueur de l'intervalle : $\int_0^x 1\,\mathrm{d}t = x$ n'est pas borné.
- Confondre bornée et convergente à la question 3.
- Oublier que $F(x) \geq 0$ fait aussi partie de « bornée » (minorée et majorée).
