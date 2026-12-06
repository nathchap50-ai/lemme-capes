---
id: puissances-croissances-comparees
titre: "Fonctions puissances et croissances comparées"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[fonction-logarithme]]"]
ouvre_sur: ["[[equivalents-usuels]]"]
voir_aussi: ["[[fonction-exponentielle]]", "[[relations-comparaison]]", "[[limite-fonction]]"]
origine: lemme
relecture: a-relire
---

## Définition

Pour $a > 0$ et $b \in \mathbb{R}$, on **pose** $a^b = e^{b \ln a}$. Cette définition prolonge les puissances entières et rationnelles : pour $n \in \mathbb{Z}$, $e^{n\ln a} = a^n$, et $a^{1/q} = \sqrt[q]{a}$ pour $q \in \mathbb{N}^*$.

- **Fonction puissance** d'exposant $\alpha \in \mathbb{R}$ : $x \mapsto x^\alpha = e^{\alpha \ln x}$, définie sur $]0, +\infty[$, dérivable, de dérivée $x \mapsto \alpha x^{\alpha - 1}$.
- **Exponentielle de base $a$** ($a > 0$) : $x \mapsto a^x = e^{x \ln a}$, définie sur $\mathbb{R}$, de dérivée $x \mapsto (\ln a)\, a^x$.

Règles de calcul, pour $x, y > 0$ et $\alpha, \beta$ réels : $x^{\alpha+\beta} = x^\alpha x^\beta$, $(x^\alpha)^\beta = x^{\alpha\beta}$, $(xy)^\alpha = x^\alpha y^\alpha$, $\ln(x^\alpha) = \alpha \ln x$.

## Énoncé

**Croissances comparées.** Pour tous réels $\alpha > 0$ et $\beta > 0$ :
$$
\lim_{x \to +\infty} \frac{e^{\alpha x}}{x^\beta} = +\infty, \qquad \lim_{x \to +\infty} \frac{(\ln x)^\beta}{x^\alpha} = 0, \qquad \lim_{x \to 0^+} x^\alpha\, |\ln x|^\beta = 0 .
$$
Cas particuliers du lycée : $\frac{e^x}{x} \to +\infty$ et $x e^{-x} \to 0$ en $+\infty$, $x e^x \to 0$ en $-\infty$, $\frac{\ln x}{x} \to 0$ en $+\infty$, $x \ln x \to 0$ en $0^+$.

En termes de [[relations-comparaison]] : en $+\infty$, $(\ln x)^\beta = o(x^\alpha)$ et $x^\beta = o(e^{\alpha x})$.

## Hypothèses à vérifier

- **$a > 0$ dans $a^b$.** $(-8)^{1/3}$ n'est pas défini par cette formule. La racine cubique $x \mapsto \sqrt[3]{x}$, définie sur $\mathbb{R}$, ne coïncide avec $x \mapsto x^{1/3}$ que sur $]0, +\infty[$ (et en $0$ par prolongement).
- **Les règles de calcul supposent la base positive.** Avec $-1$ : $\left((-1)^2\right)^{1/2} = 1$, alors que $(-1)^{2 \cdot \frac12} = -1$.
- **$\alpha > 0$ dans les croissances comparées.** Pour $\alpha = 0$, $\frac{\ln x}{x^0} = \ln x \to +\infty$.
- **Prolongement en $0$.** Pour $\alpha > 0$, $x^\alpha \to 0$ quand $x \to 0^+$ et l'on pose $0^\alpha = 0$. La fonction prolongée est dérivable en $0$ si et seulement si $\alpha \geq 1$ : pour $\alpha = \frac12$, $\frac{\sqrt{x}}{x} = \frac{1}{\sqrt x} \to +\infty$.

## Démonstration

**Dérivées.** $x^\alpha = e^{\alpha \ln x}$, donc $(x^\alpha)' = \frac{\alpha}{x} e^{\alpha \ln x} = \alpha x^{\alpha-1}$ ; $(a^x)' = (\ln a)\, e^{x \ln a}$.

**Étape 1 : $\frac{e^x}{x} \to +\infty$.** Soit $g(x) = e^x - \frac{x^2}{2}$ sur $[0, +\infty[$. On a $g'(x) = e^x - x \geq 1 > 0$ (car $e^x \geq 1 + x$, voir [[inegalites-convexite]]), donc $g(x) \geq g(0) = 1 > 0$. Pour $x > 0$ : $\frac{e^x}{x} > \frac{x}{2} \to +\infty$.

**Étape 2 : $\frac{e^{\alpha x}}{x^\beta} \to +\infty$.** Pour $x > 0$, avec $u = \frac{\alpha x}{\beta}$ :
$$
\frac{e^{\alpha x}}{x^\beta} = \left(\frac{e^{\alpha x / \beta}}{x}\right)^\beta = \left(\frac{\alpha}{\beta} \cdot \frac{e^u}{u}\right)^\beta .
$$
Quand $x \to +\infty$, $u \to +\infty$, $\frac{\alpha}{\beta}\frac{e^u}{u} \to +\infty$, et $t \mapsto t^\beta$ tend vers $+\infty$ en $+\infty$ ($\beta > 0$).

**Étape 3 : logarithme.** Avec $x = e^t$ ($t \to +\infty$) : $\frac{(\ln x)^\beta}{x^\alpha} = \frac{t^\beta}{e^{\alpha t}} \to 0$ par l'étape 2.

**Étape 4 : en $0^+$.** Avec $x = \frac1y$ ($y \to +\infty$) : $x^\alpha |\ln x|^\beta = \frac{(\ln y)^\beta}{y^\alpha} \to 0$ par l'étape 3.

## Exemples et contre-exemples

- **$x^x \to 1$ en $0^+$** : $x^x = e^{x \ln x}$ et $x \ln x \to 0$, puis continuité de $\exp$ en $0$.
- **$\left(1 + \frac{a}{x}\right)^x \to e^a$ en $+\infty$** : $x \ln\left(1 + \frac ax\right) = a \cdot \frac{\ln(1 + h)}{h}$ avec $h = \frac ax \to 0$, donc tend vers $a$.
- **Même pour un exposant énorme**, $\frac{x^{100}}{1{,}01^x} \to 0$ : c'est $\frac{x^{100}}{e^{x\ln 1{,}01}}$ avec $\ln 1{,}01 > 0$. Pourtant le quotient croît jusqu'en $x = \frac{100}{\ln 1{,}01} \approx 10\,050$ et ne repasse sous $1$ qu'autour de $x \approx 1{,}17 \times 10^5$ : un tableau de valeurs sur $[0, 1000]$ suggérerait la conclusion inverse.
- **$x^{1/x} \to 1$ en $+\infty$** : $\frac{\ln x}{x} \to 0$.

## Erreurs classiques

- **« $(2^x)' = x\,2^{x-1}$ »** : règle des puissances appliquée à un exposant variable. C'est l'item 6 du vrai-faux de l'épreuve 1 bac+5 2026 ; le rapport du jury note qu'environ un quart des réponses calculent la bonne dérivée sans vérifier que celle proposée est effectivement différente (une valeur numérique suffit : en $x = 0$, $\ln 2 \neq 0$).
- **« $1^{+\infty} = 1$ »** : $\left(1 + \frac1x\right)^x$ tend vers $e$, pas vers $1$. Les formes $1^\infty$, $0^0$, $\infty^0$ sont indéterminées ; on passe à la forme $e^{b\ln a}$.
- **Dériver $x^x$** comme $x \cdot x^{x-1}$ ou comme $x^x \ln x$ : $(x^x)' = (\ln x + 1)\,x^x$.
- **Invoquer les croissances comparées sans écrire la forme exacte** : il faut se ramener à l'une des limites de référence par un changement de variable explicite.

## À l'oral

- **Leçons 33 et 34** : les fonctions $x \mapsto a^x$ et $x \mapsto x^\alpha$ terminent naturellement ces leçons ; en terminale, seules les limites de référence du lycée (cas particuliers ci-dessus) sont exigibles, avec la démonstration de $\frac{e^x}{x} \to +\infty$ (au programme). Un développement possible : étapes 1 à 4 ci-dessus.
- **Leçon 30 (limites de fonctions)** : les croissances comparées sont l'outil principal pour lever les indéterminations.
- **Leçon 40 (modèles d'évolution)** : croissance exponentielle contre croissance polynomiale (complexité d'algorithmes, populations).
- **Oral 1 bac+3** : on attend la définition $a^b = e^{b\ln a}$, la justification de sa cohérence avec les puissances rationnelles, et une preuve d'une croissance comparée.

## Pour aller plus loin

Les croissances comparées donnent la hiérarchie des [[equivalents-usuels]] et la nature des séries de Bertrand $\sum \frac{1}{n^\alpha (\ln n)^\beta}$.
