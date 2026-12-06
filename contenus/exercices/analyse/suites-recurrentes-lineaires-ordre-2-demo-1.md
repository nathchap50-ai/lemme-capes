---
id: suites-recurrentes-lineaires-ordre-2-demo-1
type: demonstration
titre: "Formule de Binet et nombre d'or"
notions: [suites-recurrentes-lineaires-ordre-2]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
La suite de Fibonacci est définie par $F_0 = 0$, $F_1 = 1$ et $F_{n+2} = F_{n+1} + F_n$. On note $\varphi = \frac{1 + \sqrt{5}}{2}$ et $\varphi' = \frac{1 - \sqrt{5}}{2}$.

1. Montre que pour tout $n \in \mathbb{N}$, $F_n = \frac{\varphi^n - \varphi'^n}{\sqrt{5}}$.
2. Montre que $F_n \geq 1$ pour $n \geq 1$, puis que $\frac{F_{n+1}}{F_n} \to \varphi$.

## Indices
1. $\varphi$ et $\varphi'$ sont les racines de $r^2 - r - 1 = 0$.
2. Détermine $\lambda$ et $\mu$ avec $F_0$ et $F_1$. Tu peux aussi conclure par une récurrence double sans citer le théorème général.
3. Pour la limite, factorise $\varphi^n$ et utilise $|\varphi'| < 1$.

## Étape clé
Justifier $\left|\frac{\varphi'}{\varphi}\right| < 1$ pour faire tendre $\left(\frac{\varphi'}{\varphi}\right)^n$ vers $0$.

## Corrigé
**1.** Le discriminant de $r^2 - r - 1$ est $5 > 0$, ses racines sont $\varphi$ et $\varphi'$, distinctes. D'après le théorème sur les suites récurrentes linéaires d'ordre $2$, il existe $\lambda, \mu \in \mathbb{R}$ tels que $F_n = \lambda\varphi^n + \mu\varphi'^n$ pour tout $n$. Les rangs $0$ et $1$ donnent $\lambda + \mu = 0$ et $\lambda\varphi + \mu\varphi' = 1$, donc $\lambda(\varphi - \varphi') = 1$. Comme $\varphi - \varphi' = \sqrt{5}$, $\lambda = \frac{1}{\sqrt{5}}$ et $\mu = -\frac{1}{\sqrt{5}}$.

*Variante par récurrence double.* Posons $G_n = \frac{\varphi^n - \varphi'^n}{\sqrt{5}}$. On a $G_0 = 0$, $G_1 = \frac{\varphi - \varphi'}{\sqrt{5}} = 1$, et comme $\varphi^2 = \varphi + 1$ et $\varphi'^2 = \varphi' + 1$, en multipliant par $\varphi^n$ et $\varphi'^n$ : $G_{n+2} = G_{n+1} + G_n$. Les suites $(F_n)$ et $(G_n)$ ont mêmes deux premiers termes et même relation : une récurrence double donne $F_n = G_n$ pour tout $n$.

**2.** On a $F_1 = F_2 = 1$. Si $F_n \geq 1$ et $F_{n+1} \geq 1$ pour un entier $n \geq 1$, alors $F_{n+2} = F_{n+1} + F_n \geq 2 \geq 1$. Par récurrence double, $F_n \geq 1$ pour tout $n \geq 1$ ; le quotient $\frac{F_{n+1}}{F_n}$ est donc bien défini pour $n \geq 1$.

Posons $q = \frac{\varphi'}{\varphi}$. Comme $2 < \sqrt{5} < 3$, on a $-1 < \varphi' < 0$ et $\varphi > 1$, donc $|q| < 1$ et $q^n \to 0$. Alors, pour $n \geq 1$,
$$
\frac{F_{n+1}}{F_n} = \frac{\varphi^{n+1} - \varphi'^{n+1}}{\varphi^n - \varphi'^n} = \varphi \cdot \frac{1 - q^{n+1}}{1 - q^n} \longrightarrow \varphi ,
$$
la factorisation étant licite car $\varphi^n - \varphi'^n = \sqrt{5}F_n \neq 0$.

## Erreurs fréquentes
- Écrire l'équation caractéristique $r^2 + r + 1 = 0$, ou $r^2 = r - 1$.
- Inverser $\lambda$ et $\mu$ (on obtient alors $F_1 = -1$) : vérifie toujours $F_1$ avec la formule obtenue.
- Passer à la limite dans $\frac{F_{n+1}}{F_n}$ en supposant qu'elle existe et en résolvant $\ell = 1 + \frac{1}{\ell}$ : cela donne la bonne valeur seulement **si** la limite existe, ce qu'il faut prouver.
