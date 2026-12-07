---
id: fonctions-hyperboliques-calcul-1
type: calcul
titre: "Une intégrale qui fait apparaître argsh"
notions: [changement-de-variable, fonctions-hyperboliques]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '\ln\left(1 + \sqrt{2}\right)'
origine: lemme
relecture: a-relire
---

## Énoncé
Calcule $I = \displaystyle \int_0^1 \frac{\mathrm{d}t}{\sqrt{1 + t^2}}$ de deux façons :
1. en reconnaissant la dérivée d'une fonction usuelle ;
2. par le changement de variable $t = \operatorname{sh} u$.

## Indices
1. Dérive $t \mapsto \ln\left(t + \sqrt{1 + t^2}\right)$.
2. Avec $t = \operatorname{sh} u$, $\mathrm{d}t = \operatorname{ch} u\,\mathrm{d}u$ et $\sqrt{1 + \operatorname{sh}^2 u} = \operatorname{ch} u$.
3. Pour les bornes : $\operatorname{sh} u = 0$ donne $u = 0$, et $\operatorname{sh} u = 1$ donne $u = \operatorname{argsh} 1$.

## Étape clé
Justifier $\sqrt{1 + \operatorname{sh}^2 u} = \operatorname{ch} u$ : la racine carrée est positive et $\operatorname{ch} u > 0$.

## Corrigé
**1.** Soit $F(t) = \ln\left(t + \sqrt{1+t^2}\right)$, bien définie car $\sqrt{1 + t^2} > |t| \geq -t$. Elle est dérivable sur $\mathbb{R}$ et
$$
F'(t) = \frac{1 + \frac{t}{\sqrt{1+t^2}}}{t + \sqrt{1+t^2}} = \frac{\frac{\sqrt{1+t^2} + t}{\sqrt{1+t^2}}}{t + \sqrt{1+t^2}} = \frac{1}{\sqrt{1+t^2}}.
$$
La fonction intégrée étant continue sur $[0,1]$, $I = F(1) - F(0) = \ln\left(1 + \sqrt2\right) - \ln 1 = \ln\left(1 + \sqrt2\right)$.

**2.** La fonction $\operatorname{sh}$ est de classe $C^1$ sur $[0, \operatorname{argsh} 1]$, avec $\operatorname{sh} 0 = 0$ et $\operatorname{sh}(\operatorname{argsh} 1) = 1$. Le changement de variable $t = \operatorname{sh} u$ donne
$$
I = \int_0^{\operatorname{argsh} 1} \frac{\operatorname{ch} u}{\sqrt{1 + \operatorname{sh}^2 u}}\,\mathrm{d}u = \int_0^{\operatorname{argsh} 1} \frac{\operatorname{ch} u}{\operatorname{ch} u}\,\mathrm{d}u = \operatorname{argsh} 1,
$$
car $1 + \operatorname{sh}^2 u = \operatorname{ch}^2 u$ et $\operatorname{ch} u > 0$. Enfin $\operatorname{argsh} 1 = \ln\left(1 + \sqrt{1 + 1}\right) = \ln\left(1 + \sqrt2\right)$.

$I = \ln\left(1 + \sqrt2\right) \approx 0{,}8814$.

## Erreurs fréquentes
- Confondre avec $\int_0^1 \frac{\mathrm{d}t}{\sqrt{1 - t^2}} = \arcsin 1 = \frac{\pi}{2}$.
- Oublier de changer les bornes dans le changement de variable.
- Écrire $\sqrt{1 + \operatorname{sh}^2 u} = \pm\operatorname{ch} u$, ou $\operatorname{ch}^2 = 1 - \operatorname{sh}^2$.
