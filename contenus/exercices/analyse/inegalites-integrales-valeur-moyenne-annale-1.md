---
id: inegalites-integrales-valeur-moyenne-annale-1
type: annale-question
titre: "Monotonie d'une suite d'intégrales"
notions: [inegalites-integrales-valeur-moyenne]
geste: verifier-hypotheses
difficulte: 1
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, session 2025, première épreuve écrite, vrai-faux, question 16 (réécrite et prolongée)"
session: 2025
url: https://www.devenirenseignant.gouv.fr/media/16306/download
page: 3
---

## Énoncé
Pour $n\in\mathbb{N}^*$, on pose $I_n=\displaystyle\int_0^1x^n\mathrm{e}^{-x}\,\mathrm{d}x$.

1. Vrai ou faux : la suite $(I_n)_{n\in\mathbb{N}^*}$ est croissante. Justifie.
2. Montre que $(I_n)$ converge et détermine sa limite.
3. Calcule $I_1$ et $I_2$, et vérifie la cohérence avec la question 1.

## Indices
1. Compare $x^{n+1}$ et $x^n$ pour $x\in[0,1]$.
2. Étudie le signe de $I_{n+1}-I_n$, en citant la propriété utilisée.
3. Pour la limite, majore $\mathrm{e}^{-x}$ par $1$ sur $[0,1]$.
4. Pour $I_1$ et $I_2$, intègre par parties.

## Étape clé
Écrire $I_{n+1}-I_n=\int_0^1x^n(x-1)\mathrm{e}^{-x}\,\mathrm{d}x$, étudier le signe de l'intégrande sur $[0,1]$, puis invoquer la positivité (ou la croissance) de l'intégrale, bornes dans l'ordre.

## Corrigé
**1. Faux** : la suite est strictement décroissante. Soit $n\in\mathbb{N}^*$. Par linéarité,

$$
I_{n+1}-I_n=\int_0^1x^n(x-1)\mathrm{e}^{-x}\,\mathrm{d}x .
$$

Pour $x\in[0,1]$ : $x^n\geq0$, $x-1\leq0$ et $\mathrm{e}^{-x}>0$, donc l'intégrande est négatif. Il est continu et n'est pas identiquement nul (il vaut $-\frac{1}{2^{n+1}}\mathrm{e}^{-1/2}$ en $\frac12$). Comme $0<1$, la stricte positivité de l'intégrale (appliquée à son opposé) donne $I_{n+1}-I_n<0$.

**2.** Pour $x\in[0,1]$, $0\leq x^n\mathrm{e}^{-x}\leq x^n$ car $0<\mathrm{e}^{-x}\leq1$. Par croissance de l'intégrale ($0\leq1$),

$$
0\leq I_n\leq\int_0^1x^n\,\mathrm{d}x=\frac1{n+1} .
$$

Par le théorème d'encadrement, $(I_n)$ converge vers $0$.

**3.** Avec les fonctions $C^1$ $x\mapsto x$ et $x\mapsto-\mathrm{e}^{-x}$ :
$I_1=\big[-x\mathrm{e}^{-x}\big]_0^1+\int_0^1\mathrm{e}^{-x}\,\mathrm{d}x=-\mathrm{e}^{-1}+1-\mathrm{e}^{-1}=1-\frac2{\mathrm{e}}\approx0{,}264$.
De même $I_2=\big[-x^2\mathrm{e}^{-x}\big]_0^1+2I_1=-\frac1{\mathrm{e}}+2-\frac4{\mathrm{e}}=2-\frac5{\mathrm{e}}\approx0{,}161$.
On a bien $I_2<I_1$, et $I_1\leq\frac12$, $I_2\leq\frac13$.

## Erreurs fréquentes
- Conclure « croissante » parce que l'exposant $n$ augmente, sans regarder que $x\in[0,1]$.
- Intégrer l'inégalité sans citer la croissance de l'intégrale, ou sans vérifier l'ordre des bornes.
- Annoncer la limite $0$ parce que « $x^n\to0$ » : la convergence n'a pas lieu en $x=1$, et l'échange limite-intégrale n'est pas justifié. L'encadrement est la bonne méthode.
