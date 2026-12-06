---
id: primitives-usuelles-calcul-1
type: calcul
titre: "Deux intégrales de la forme u'/u"
notions: [primitives-usuelles]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: [primitive-sans-derivee-interieure]
reponse: '\frac{\ln 2}{2}'
origine: lemme
relecture: a-relire
---

## Énoncé
Calcule $I=\displaystyle\int_0^{\pi/4}\tan x\,\mathrm{d}x$ et $J=\displaystyle\int_0^1\frac{x}{1+x^2}\,\mathrm{d}x$. Que remarques-tu ?

## Indices
1. Écris $\tan x=\frac{\sin x}{\cos x}$ : le numérateur est presque la dérivée du dénominateur.
2. Pour $J$, la dérivée de $1+x^2$ est $2x$ : il faut compenser le facteur $2$.
3. Vérifie le signe de chaque dénominateur sur l'intervalle d'intégration.

## Étape clé
Reconnaître la forme $\frac{u'}{u}$ à une constante multiplicative près, et vérifier que $u$ ne s'annule pas sur le segment.

## Corrigé
**Calcul de $I$.** Sur $\left[0,\frac\pi4\right]$, $u=\cos$ est de classe $C^1$ et strictement positive, et $\tan=-\frac{u'}u$. Une primitive de $\tan$ sur cet intervalle est donc $-\ln(\cos x)$, et

$$
I=\big[-\ln(\cos x)\big]_0^{\pi/4}=-\ln\frac{\sqrt2}2+\ln1=-\ln\left(2^{-1/2}\right)=\frac{\ln2}2 .
$$

**Calcul de $J$.** Avec $u(x)=1+x^2>0$ et $u'(x)=2x$, $\frac{x}{1+x^2}=\frac12\cdot\frac{u'(x)}{u(x)}$, donc

$$
J=\left[\frac12\ln(1+x^2)\right]_0^1=\frac{\ln2}2 .
$$

**Remarque.** $I=J=\frac{\ln2}2$. Ce n'est pas un hasard : le changement de variable $x=\tan t$ ($\mathrm{d}x=(1+\tan^2t)\,\mathrm{d}t$) transforme $J$ en $\int_0^{\pi/4}\frac{\tan t}{1+\tan^2t}(1+\tan^2t)\,\mathrm{d}t=I$.

## Erreurs fréquentes
- Écrire $\ln(1+x^2)$ pour $J$ et trouver $\ln2$.
- Écrire $\ln(\cos x)$ sans le signe moins pour $I$, ce qui donne un résultat négatif pour l'intégrale d'une fonction positive.
- Écrire $\ln\frac{\sqrt2}{2}=\frac{\ln2}2$ : c'est $-\frac{\ln2}2$.
