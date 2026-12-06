---
id: primitives-fractions-rationnelles-annale-1
type: annale-question
titre: "Intégrales de produits de facteurs affines"
notions: [primitives-fractions-rationnelles]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+3, première épreuve écrite, exercice 2 (une suite d'intégrales), questions 2(a) à 2(c)"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19731/download
page: 2
---

## Énoncé
Pour tout entier $n \geq 1$, on pose $I_n = \displaystyle\int_0^1 \frac{\mathrm{d}x}{(x+1)(x+2)\cdots(x+n)}$.

1. Calcule $I_1$.
2. Détermine deux réels $a$ et $b$ tels que, pour tout $x \in [0,1]$, $\dfrac{1}{(x+1)(x+2)} = \dfrac{a}{x+1} + \dfrac{b}{x+2}$. Déduis-en $I_2$.
3. Prolongement : décompose $\dfrac{1}{(x+1)(x+2)(x+3)}$ en éléments simples et calcule $I_3$. Vérifie que $\frac{1}{4!} \leq I_3 \leq \frac{1}{3!}$.

## Indices
1. Sur $[0,1]$, $x + k > 0$ pour tout $k \geq 1$ : les logarithmes s'écrivent sans valeur absolue.
2. Pour un pôle simple $-k$, multiplie par $x + k$ puis évalue en $x = -k$.
3. Pour $I_3$, tu dois trouver les coefficients $\frac12$, $-1$, $\frac12$.
4. Regroupe les logarithmes à la fin : $I_3$ s'écrit $\frac12\ln$ d'un rationnel.

## Étape clé
Justifier que chaque primitive est valable sur $[0,1]$ (aucun pôle dans le segment) puis regrouper proprement les logarithmes.

## Corrigé
Pour tout $n \geq 1$, la fonction intégrée est continue sur $[0,1]$ (ses pôles $-1, \dots, -n$ sont négatifs), donc $I_n$ existe.

**1.** Sur $[0,1]$, $x \mapsto \ln(x+1)$ est une primitive de $x \mapsto \frac{1}{x+1}$, donc $I_1 = \ln 2 - \ln 1 = \ln 2$.

**2.** En multipliant l'égalité cherchée par $x+1$ et en évaluant en $-1$, $a = \frac{1}{-1+2} = 1$ ; en multipliant par $x+2$ et en évaluant en $-2$, $b = \frac{1}{-2+1} = -1$. Réciproquement, $\frac{1}{x+1} - \frac{1}{x+2} = \frac{(x+2)-(x+1)}{(x+1)(x+2)} = \frac{1}{(x+1)(x+2)}$. Donc

$$
I_2 = \Bigl[\ln(x+1) - \ln(x+2)\Bigr]_0^1 = (\ln 2 - \ln 3) - (0 - \ln 2) = 2\ln 2 - \ln 3 = \ln\frac43 .
$$

**3.** On cherche $\frac{1}{(x+1)(x+2)(x+3)} = \frac{\alpha}{x+1} + \frac{\beta}{x+2} + \frac{\gamma}{x+3}$. Par la même méthode :

$$
\alpha = \frac{1}{(1)(2)} = \frac12, \qquad \beta = \frac{1}{(-1)(1)} = -1, \qquad \gamma = \frac{1}{(-2)(-1)} = \frac12 .
$$

Contrôle en $x = 0$ : $\frac12 - \frac12 + \frac16 = \frac16 = \frac{1}{1\cdot2\cdot3}$. Alors

$$
I_3 = \frac12\ln 2 - (\ln 3 - \ln 2) + \frac12(\ln 4 - \ln 3) = \frac52\ln 2 - \frac32\ln 3 = \frac12\ln\frac{32}{27} .
$$

Numériquement $I_3 \approx 0{,}0849$, et l'on a bien $\frac{1}{24} \approx 0{,}0417 \leq I_3 \leq \frac16 \approx 0{,}1667$. (Ces bornes viennent de l'encadrement $n! \leq (x+1)\cdots(x+n) \leq (n+1)!$ sur $[0,1]$.)

## Erreurs fréquentes
- Écrire $\ln\lvert x+1\rvert$ sans dire pourquoi la valeur absolue peut être retirée, ou au contraire ne jamais justifier l'existence de l'intégrale.
- Se tromper de signe sur $b$ : en $x = -2$, le facteur $x + 1$ vaut $-1$.
- Laisser $I_2 = \ln 2 - \ln 3 + \ln 2$ sans simplifier, ou simplifier faussement en $\ln\frac23$.
