---
id: inegalites-convexite-annale-1
type: annale-question
titre: "Encadrer ln(1+t) et en déduire une limite"
notions: [inegalites-convexite]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+3, première épreuve écrite, exercice 2, question 4 (inégalités entre exp et ln sur [0,1])"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19731/download
page: 3
---

## Énoncé
1. Justifie que, pour tout réel $t$, $1 + t \leq e^t$.
2. Montre que, pour tout réel $t \geq 0$, $t - \frac{t^2}{2} \leq \ln(1+t) \leq t$.
3. En déduire que, pour tout $t \geq 0$, $e^{t - t^2/2} \leq 1 + t \leq e^t$.
4. Application : montre que la suite de terme général $u_n = \left(1 + \frac1n\right)^n$ ($n \geq 1$) converge vers $e$, et que $e^{1 - \frac{1}{2n}} \leq u_n \leq e$.

## Indices
1. Pour la question 1, deux voies : la convexité de $\exp$ (à justifier), ou l'étude de $x \mapsto e^x - 1 - x$.
2. Pour la minoration de la question 2, étudie $h(t) = \ln(1+t) - t + \frac{t^2}{2}$ sur $[0, +\infty[$ et factorise $h'(t)$.
3. Pour la question 4, applique la question 2 avec $t = \frac1n$, multiplie par $n$, puis compose par $\exp$.

## Étape clé
Le calcul $h'(t) = \frac{1}{1+t} - 1 + t = \frac{t^2}{1+t}$ : une fois la dérivée mise sous forme d'un seul quotient, son signe est évident.

## Corrigé
**1.** La fonction $\exp$ est deux fois dérivable sur $\mathbb{R}$ et $\exp'' = \exp > 0$, donc $\exp$ est convexe sur $\mathbb{R}$ ; sa courbe est au-dessus de sa tangente en $0$, d'équation $y = 1 + t$. Donc $e^t \geq 1 + t$ pour tout réel $t$.

(Autre voie : $\varphi(t) = e^t - 1 - t$ a pour dérivée $e^t - 1$, négative sur $]-\infty, 0]$, positive sur $[0, +\infty[$ ; $\varphi$ a un minimum en $0$, égal à $0$.)

**2.** *Majoration.* $\ln$ est concave sur $]0, +\infty[$ (sa dérivée $x \mapsto \frac1x$ est décroissante), donc sous sa tangente en $1$ : $\ln x \leq x - 1$ pour $x > 0$. Avec $x = 1 + t$ : $\ln(1+t) \leq t$.

*Minoration.* Soit $h(t) = \ln(1+t) - t + \frac{t^2}{2}$ pour $t \geq 0$. $h$ est dérivable et
$$
h'(t) = \frac{1}{1+t} - 1 + t = \frac{1 - (1+t) + t(1+t)}{1+t} = \frac{t^2}{1+t} \geq 0.
$$
Donc $h$ est croissante sur $[0, +\infty[$ et $h(t) \geq h(0) = 0$.

**3.** La fonction $\exp$ est croissante ; en l'appliquant à l'encadrement de la question 2 et en utilisant $e^{\ln(1+t)} = 1 + t$, on obtient $e^{t - t^2/2} \leq 1 + t \leq e^t$.

**4.** Pour $n \geq 1$, $u_n = e^{n \ln(1 + 1/n)}$. La question 2 avec $t = \frac1n \geq 0$ donne
$$
\frac1n - \frac{1}{2n^2} \leq \ln\left(1 + \frac1n\right) \leq \frac1n, \quad\text{donc}\quad 1 - \frac{1}{2n} \leq n \ln\left(1 + \frac1n\right) \leq 1 .
$$
Par croissance de $\exp$ : $e^{1 - \frac{1}{2n}} \leq u_n \leq e$. Comme $\exp$ est continue en $1$, $e^{1 - \frac{1}{2n}} \to e$, et le théorème des gendarmes donne $u_n \to e$.

## Erreurs fréquentes
- Invoquer la convexité de $\exp$ sans la justifier (signe de la dérivée seconde).
- Étudier $h$ sur $]-1, +\infty[$ et conclure $h \geq 0$ partout : $h$ est croissante, donc $h(t) \leq 0$ pour $t \in \,]-1, 0]$. L'inégalité n'est vraie que pour $t \geq 0$.
- Écrire « $\left(1 + \frac1n\right)^n \to 1^\infty = 1$ » : c'est une forme indéterminée, que l'on lève en passant à la forme exponentielle.
