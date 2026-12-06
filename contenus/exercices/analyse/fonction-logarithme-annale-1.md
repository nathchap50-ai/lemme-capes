---
id: fonction-logarithme-annale-1
type: annale-question
titre: "Nombre de solutions d'une équation avec ln et exp"
notions: [fonction-logarithme]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [ln-carre-sans-valeur-absolue]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+5, première épreuve écrite, problème 1 (vrai-faux), item 13"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19853/download
page: 2
---

## Énoncé
Pour $x \neq 0$, on pose $f(x) = x + \ln\left|e^x - 1\right|$.

1. Justifie que $f$ est bien définie sur $\mathbb{R}^*$.
2. Vrai ou faux : « l'équation $f(x) = 0$ admet exactement deux solutions réelles ». Justifie en résolvant l'équation.

## Indices
1. Transforme $f(x) = 0$ en une égalité entre $|e^x - 1|$ et une exponentielle.
2. Distingue $x > 0$ et $x < 0$ pour enlever la valeur absolue.
3. Pose $X = e^x$ : dans chaque cas, tu obtiens une équation du second degré en $X$, avec une contrainte sur $X$.

## Étape clé
L'équivalence $\ln|e^x - 1| = -x \iff |e^x - 1| = e^{-x}$, qui repose sur la bijectivité de $\ln$ de $]0, +\infty[$ sur $\mathbb{R}$, puis la disjonction de cas sur le signe de $x$.

## Corrigé
**1.** Pour $x \neq 0$, $e^x \neq e^0 = 1$ ($\exp$ est injective), donc $|e^x - 1| > 0$ et le logarithme est défini.

**2.** Pour $x \neq 0$ : $f(x) = 0 \iff \ln|e^x - 1| = -x \iff |e^x - 1| = e^{-x}$, car pour $u > 0$ et $y$ réel, $\ln u = y \iff u = e^y$.

*Cas $x > 0$.* Alors $e^x > 1$ et l'équation devient $e^x - 1 = e^{-x}$. En multipliant par $e^x > 0$ et en posant $X = e^x > 1$ : $X^2 - X - 1 = 0$, de racines $\frac{1 \pm \sqrt5}{2}$. Seule $\frac{1 + \sqrt5}{2} \approx 1{,}618$ est strictement supérieure à $1$ (l'autre est négative). D'où l'unique solution $x = \ln\frac{1+\sqrt5}{2} > 0$.

*Cas $x < 0$.* Alors $0 < e^x < 1$ et l'équation devient $1 - e^x = e^{-x}$. Or $1 - e^x < 1$ et $e^{-x} > 1$ : aucune solution. (Par le calcul : $X^2 - X + 1 = 0$ a un discriminant $-3 < 0$.)

L'équation admet donc **une seule** solution, $x = \ln\frac{1 + \sqrt5}{2}$ : **l'assertion est fausse**.

## Erreurs fréquentes
- Supprimer la valeur absolue sans distinguer les cas, et obtenir une seule équation valable pour $x > 0$ seulement.
- Garder la racine négative $\frac{1 - \sqrt5}{2}$ et écrire son logarithme.
- Écrire $\ln|e^x - 1| = \ln(e^x) - \ln 1 = x$ : le logarithme d'une différence ne se découpe pas.
