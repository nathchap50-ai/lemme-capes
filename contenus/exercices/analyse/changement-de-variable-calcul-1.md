---
id: changement-de-variable-calcul-1
type: calcul
titre: "Le changement de variable t = eˣ"
notions: [changement-de-variable]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [changement-variable-mal-pose]
reponse: '1+\ln 2-\ln(1+\mathrm{e})'
origine: lemme
relecture: a-relire
---

## Énoncé
Calcule $K=\displaystyle\int_0^1\frac{\mathrm{d}x}{1+\mathrm{e}^x}$.

## Indices
1. Pose $t=\mathrm{e}^x$ : $x=\ln t$, et $\mathrm{d}x=\frac{\mathrm{d}t}t$.
2. Les nouvelles bornes sont $1$ et $\mathrm{e}$.
3. Décompose $\frac1{t(1+t)}$ en $\frac at+\frac b{1+t}$.
4. Autre voie, sans changement de variable : $\frac1{1+\mathrm{e}^x}=1-\frac{\mathrm{e}^x}{1+\mathrm{e}^x}$.

## Étape clé
Écrire correctement les trois changements : fonction, élément différentiel $\mathrm{d}x=\frac{\mathrm{d}t}{t}$, bornes.

## Corrigé
On applique la formule avec $\varphi=\ln$, de classe $C^1$ sur $[1,\mathrm{e}]$, $\varphi(1)=0$, $\varphi(\mathrm{e})=1$, et $f:x\mapsto\frac1{1+\mathrm{e}^x}$ continue sur $\mathbb{R}$ :

$$
K=\int_{\ln1}^{\ln\mathrm{e}}f(x)\,\mathrm{d}x=\int_1^{\mathrm{e}}f(\ln t)\cdot\frac1t\,\mathrm{d}t=\int_1^{\mathrm{e}}\frac{\mathrm{d}t}{t(1+t)} .
$$

Pour $t>0$, $\frac1{t(1+t)}=\frac1t-\frac1{1+t}$ (on vérifie en réduisant au même dénominateur). Donc

$$
K=\big[\ln t-\ln(1+t)\big]_1^{\mathrm{e}}=\big(1-\ln(1+\mathrm{e})\big)-\big(0-\ln2\big)=1+\ln2-\ln(1+\mathrm{e}) .
$$

Valeur approchée : $K\approx0{,}380$. Contrôle : sur $[0,1]$, l'intégrande décroît de $\frac12$ à $\frac1{1+\mathrm{e}}\approx0{,}269$, donc $0{,}269\leq K\leq0{,}5$.

Vérification par l'autre voie : $\int_0^1\left(1-\frac{\mathrm{e}^x}{1+\mathrm{e}^x}\right)\mathrm{d}x=1-\big[\ln(1+\mathrm{e}^x)\big]_0^1=1-\ln(1+\mathrm{e})+\ln2$.

## Erreurs fréquentes
- Écrire $\mathrm{d}x=\mathrm{d}t$ et obtenir $\int\frac{\mathrm{d}t}{1+t}$.
- Garder les bornes $0$ et $1$ après le changement de variable.
- Se tromper de signe dans la décomposition $\frac1t-\frac1{1+t}$.
