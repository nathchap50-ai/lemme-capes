---
id: primitives-usuelles
titre: "Calcul de primitives usuelles"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[theoreme-fondamental-analyse]]"]
ouvre_sur: ["[[edo-lineaire-ordre-1]]"]
voir_aussi: ["[[integration-par-parties]]", "[[changement-de-variable]]", "[[primitives-fractions-rationnelles]]", "[[fonctions-trigonometriques-reciproques]]", "[[fonctions-hyperboliques]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Une primitive se donne **sur un intervalle** ([[theoreme-fondamental-analyse]]) ; les autres s'obtiennent en ajoutant une constante. Chaque ligne se vérifie en dérivant.

| Fonction | Une primitive | Intervalle |
|---|---|---|
| $x^n$, $n\in\mathbb{N}$ | $\frac{x^{n+1}}{n+1}$ | $\mathbb{R}$ |
| $x^n$, $n\in\mathbb{Z}$, $n\leq-2$ | $\frac{x^{n+1}}{n+1}$ | $]-\infty,0[$ ou $]0,+\infty[$ |
| $x^\alpha$, $\alpha\in\mathbb{R}\setminus\{-1\}$ | $\frac{x^{\alpha+1}}{\alpha+1}$ | $]0,+\infty[$ |
| $\frac1x$ | $\ln\lvert x\rvert$ | $]-\infty,0[$ ou $]0,+\infty[$ |
| $\mathrm{e}^{ax}$, $a\neq0$ | $\frac1a\mathrm{e}^{ax}$ | $\mathbb{R}$ |
| $\cos x$, $\sin x$ | $\sin x$, $-\cos x$ | $\mathbb{R}$ |
| $1+\tan^2x=\frac1{\cos^2x}$ | $\tan x$ | $\left]-\frac\pi2+k\pi,\frac\pi2+k\pi\right[$ |
| $\frac1{1+x^2}$ | $\arctan x$ | $\mathbb{R}$ |
| $\frac1{\sqrt{1-x^2}}$ | $\arcsin x$ | $]-1,1[$ |
| $\mathrm{ch}\,x$, $\mathrm{sh}\,x$ | $\mathrm{sh}\,x$, $\mathrm{ch}\,x$ | $\mathbb{R}$ |
| $\ln x$ | $x\ln x-x$ | $]0,+\infty[$ |

**Formes composées.** Soit $u$ dérivable sur un intervalle $I$ (de classe $C^1$ pour pouvoir intégrer sur un segment). Sur $I$ :

- $u'u^n$ ($n\in\mathbb{N}$) a pour primitive $\frac{u^{n+1}}{n+1}$ ; pour $n\in\mathbb{Z}$, $n\leq-2$, de même si $u$ ne s'annule pas sur $I$ ;
- $\frac{u'}{u}$ a pour primitive $\ln|u|$ si $u$ ne s'annule pas sur $I$ ;
- $\frac{u'}{\sqrt u}$ a pour primitive $2\sqrt u$ si $u>0$ sur $I$ ;
- $u'\mathrm{e}^u$, $u'\cos u$, $u'\sin u$, $\frac{u'}{1+u^2}$ ont pour primitives $\mathrm{e}^u$, $\sin u$, $-\cos u$, $\arctan u$.

C'est le cas particulier $(v'\circ u)\,u'$, de primitive $v\circ u$ (dérivée d'une composée).

**Techniques de base.**
- **Linéarisation** : $\cos^2x=\frac{1+\cos2x}2$, $\sin^2x=\frac{1-\cos2x}2$, et plus généralement les formules d'Euler.
- **Trinôme au dénominateur** sans racine réelle : forme canonique puis $\arctan$ ; par exemple $\frac1{x^2+2x+2}=\frac1{(x+1)^2+1}$ a pour primitive $\arctan(x+1)$. Avec des racines réelles : décomposition en éléments simples ([[primitives-fractions-rationnelles]]).
- **Produits** polynôme $\times$ exponentielle, polynôme $\times$ $\sin$ ou $\cos$, $\ln$, $\arctan$ : [[integration-par-parties]].
- Fonctions de $\mathrm{e}^x$, de $\sqrt{\cdots}$ : [[changement-de-variable]].

## Hypothèses à vérifier

- **Intervalle** : $\ln x$ n'est une primitive de $\frac1x$ que sur $]0,+\infty[$ ; sur $]-\infty,0[$, c'est $\ln(-x)$, et sur $\mathbb{R}^*$ la constante peut différer d'un côté à l'autre de $0$.
- **La forme exacte $u'\times(\cdots)$** : le facteur $u'$ doit être présent (à une constante multiplicative près). La dérivée de $\frac{\sin^3x}3$ est $\sin^2x\cos x$, pas $\sin^2x$.
- **Non-annulation** pour $\frac{u'}u$ : sur $[-1,1]$, $x\mapsto\frac{2x}{x^2}=\frac2x$ n'est pas continue en $0$ et $\ln(x^2)$ n'y est pas définie.

## Démonstration

Toutes les lignes se démontrent en dérivant la primitive proposée sur l'intervalle indiqué, puis en invoquant l'unicité à constante près sur un intervalle. Deux exemples :

- pour $x<0$, $\big(\ln(-x)\big)'=\frac{-1}{-x}=\frac1x$, donc $\ln|x|$ est une primitive de $\frac1x$ sur $]-\infty,0[$ ;
- pour $x>0$, $(x\ln x-x)'=\ln x+x\cdot\frac1x-1=\ln x$.

Les formes composées viennent de $(v\circ u)'=(v'\circ u)\,u'$ : par exemple, si $u$ ne s'annule pas sur $I$, $u$ garde un signe constant (théorème des valeurs intermédiaires, $I$ intervalle, $u$ continue), et $(\ln|u|)'=\frac{u'}u$ dans les deux cas.

## Exemples et contre-exemples

- $\int_0^\pi\sin^2x\,\mathrm{d}x=\int_0^\pi\frac{1-\cos2x}2\,\mathrm{d}x=\left[\frac x2-\frac{\sin2x}4\right]_0^\pi=\frac\pi2$.
- $\int_0^{\pi/4}\tan x\,\mathrm{d}x=\big[-\ln(\cos x)\big]_0^{\pi/4}=-\ln\frac{\sqrt2}2=\frac{\ln2}2$ ($\tan=-\frac{u'}u$ avec $u=\cos>0$).
- $\int_0^1\frac{x}{1+x^2}\,\mathrm{d}x=\left[\frac12\ln(1+x^2)\right]_0^1=\frac{\ln2}2$ (il manque un facteur $2$ pour avoir $\frac{u'}u$, on le compense par $\frac12$).
- $\int_0^1\frac{\mathrm{d}x}{x^2+2x+2}=\arctan2-\frac\pi4\approx0{,}322$.
- Contre-exemple : $x\mapsto\frac{\sin^3x}3$ n'est pas une primitive de $\sin^2$.

## Erreurs classiques

- Appliquer $u^n\to\frac{u^{n+1}}{n+1}$ sans le facteur $u'$ : $\frac{\sin^3x}{3}$ proposé comme primitive de $\sin^2x$ est relevé dans le rapport du jury bac+3 2026 (épreuve écrite 1, exercice 1).
- Donner $\ln(x^2+1)$ comme primitive de $\frac1{x^2+1}$.
- Écrire $\ln x$ pour une primitive de $\frac1x$ sur un intervalle de réels négatifs.
- Proposer $\frac{\mathrm{e}^{x^2}}{2x}$ comme primitive de $\mathrm{e}^{x^2}$ : sa dérivée n'est pas $\mathrm{e}^{x^2}$, et cette fonction n'a pas de primitive exprimable avec les fonctions usuelles.
- Oublier de préciser l'intervalle de travail ; le jury valorise la mention explicite que $\frac{u'}u$ s'intègre en $\ln|u|$ (rapport bac+3 2026).

## À l'oral

- **Leçons bac+5** : 36 (primitives, équations différentielles), 37, 38 (calculs d'intégrales). Au programme de terminale : primitives des fonctions de référence et des fonctions de la forme $(v'\circ u)\,u'$. Dans le plan, un tableau des primitives usuelles avec intervalle, puis des exemples où l'on « fait apparaître $u'$ » ; on peut contrôler chaque calcul par dérivation.
- **Développement possible** : calcul de $\int_0^\pi\sin^2x\,\mathrm{d}x$ par linéarisation puis par une astuce de symétrie ($\int_0^\pi\sin^2=\int_0^\pi\cos^2$ et leur somme vaut $\pi$).
- **Oral 1 bac+3** : la notion se présente comme outil ; on attend la justification par dérivation et la précision de l'intervalle.

## Pour aller plus loin

Une primitive de $\frac1{\sqrt{1+x^2}}$ sur $\mathbb{R}$ est $\ln\big(x+\sqrt{1+x^2}\big)$ (fonction argument sinus hyperbolique) ; on le vérifie en dérivant.
