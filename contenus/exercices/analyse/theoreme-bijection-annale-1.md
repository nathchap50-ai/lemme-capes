---
id: theoreme-bijection-annale-1
type: annale-question
titre: "Combien de solutions pour x + ln|e^x - 1| = 0 ?"
notions: [theoreme-bijection]
geste: verifier-hypotheses
difficulte: 2
duree: 20
profils: []
confusions: [tvi-donne-unicite]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+5, première épreuve écrite, problème 1 (vrai-faux), item 13"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19853/download
page: 6
---

## Énoncé
Soit $f$ la fonction définie sur $\mathbb{R}^*$ par $f(x) = x + \ln\left|e^x - 1\right|$.

L'assertion suivante est-elle vraie ou fausse ? Justifie.

« L'équation $f(x) = 0$ admet exactement deux solutions réelles. »

## Indices
1. $\mathbb{R}^*$ n'est pas un intervalle : étudie séparément $]0,+\infty[$ et $]-\infty,0[$, en enlevant la valeur absolue sur chacun.
2. Sur $]0,+\infty[$, $f$ est une somme de fonctions croissantes. Quelles sont ses limites aux bornes ?
3. Sur $]-\infty,0[$, écris $f(x) = \ln\big(e^x(1-e^x)\big)$ et majore $t(1-t)$ pour $t \in \,]0,1[$.
4. Tu peux aussi poser $t = e^x$ et résoudre une équation du second degré sur chaque intervalle.

## Étape clé
Traiter séparément les deux intervalles qui composent $\mathbb{R}^*$ : sur $]0,+\infty[$, le théorème de la bijection donne exactement une solution ; sur $]-\infty,0[$, $f$ est majorée par $-\ln 4 < 0$.

## Corrigé
**Faux** : l'équation a exactement une solution, $x = \ln\dfrac{1+\sqrt5}{2}$.

*Sur $]0,+\infty[$.* On a $e^x - 1 > 0$, donc $f(x) = x + \ln(e^x - 1)$. La fonction $f$ est continue et strictement croissante sur l'intervalle $]0,+\infty[$ (somme de $x \mapsto x$, strictement croissante, et de $\ln \circ (\exp - 1)$, croissante comme composée de fonctions croissantes). Quand $x \to 0^+$, $e^x - 1 \to 0^+$, donc $f(x) \to -\infty$ ; quand $x \to +\infty$, $f(x) \to +\infty$. Par le théorème de la bijection, $f$ réalise une bijection de $]0,+\infty[$ sur $\mathbb{R}$ : l'équation $f(x) = 0$ y a exactement une solution.

On peut l'expliciter : $f(x) = 0 \iff \ln\big(e^x(e^x - 1)\big) = 0 \iff e^{2x} - e^x - 1 = 0$. Avec $t = e^x > 1$ : $t^2 - t - 1 = 0$, de racines $\frac{1 \pm \sqrt5}{2}$ ; seule $\frac{1+\sqrt5}{2}$ est supérieure à $1$. D'où $x = \ln\frac{1+\sqrt5}{2}$, qui est bien strictement positif.

*Sur $]-\infty,0[$.* On a $0 < e^x < 1$, donc $f(x) = x + \ln(1 - e^x) = \ln\big(e^x(1 - e^x)\big)$. Pour $t \in \,]0,1[$, $t(1-t) = \frac14 - \left(t - \frac12\right)^2 \leq \frac14$. Donc $f(x) \leq \ln\frac14 = -\ln 4 < 0$ : pas de solution.

Au total, une seule solution réelle : l'assertion est fausse.

## Erreurs fréquentes
- Étudier $f$ « sur $\mathbb{R}^*$ » comme sur un intervalle, ou oublier la valeur absolue pour $x < 0$.
- Conclure à l'unicité sur $]0,+\infty[$ par le seul théorème des valeurs intermédiaires.
- Garder la racine $\frac{1-\sqrt5}{2}$, qui est négative et ne peut pas être une valeur de $e^x$.
- Affirmer « faux » sans exhiber le bon nombre de solutions : il faut prouver qu'il y en a exactement une (ou au moins que ce n'est pas deux).
