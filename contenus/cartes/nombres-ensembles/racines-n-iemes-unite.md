---
notions: [racines-n-iemes-unite]
origine: lemme
relecture: a-relire
---

## Décris l'ensemble $\mathbb{U}_n$ des racines $n$-ièmes de l'unité {#description}
$\mathbb{U}_n = \left\{ e^{2ik\pi/n} \mid k \in \llbracket 0, n-1 \rrbracket \right\} = \{1, \omega, \dots, \omega^{n-1}\}$ avec $\omega = e^{2i\pi/n}$ : exactement $n$ nombres distincts, tous de module $1$.

## Que vaut $1 + \omega + \omega^2 + \dots + \omega^{n-1}$ pour $\omega = e^{2i\pi/n}$ ? {#somme}
$0$ si $n \geq 2$ : c'est $\frac{1 - \omega^n}{1 - \omega}$ avec $\omega^n = 1$ et $\omega \neq 1$. Pour $n = 1$, la somme vaut $1$.

## Solutions de $z^n = a$, avec $a = re^{i\alpha}$, $r > 0$ {#equation}
Les $n$ nombres $r^{1/n}\, e^{i(\alpha + 2k\pi)/n}$, $k \in \llbracket 0, n-1 \rrbracket$ : une solution particulière multipliée par les éléments de $\mathbb{U}_n$.

## Le nombre $j$ {#j}
$j = e^{2i\pi/3} = -\frac{1}{2} + i\frac{\sqrt{3}}{2}$. On a $j^3 = 1$, $j^2 = \bar{j}$ et $1 + j + j^2 = 0$.

## Interprétation géométrique de $\mathbb{U}_n$ pour $n \geq 3$ {#polygone}
Les points d'affixes les éléments de $\mathbb{U}_n$ sont les sommets d'un polygone régulier à $n$ côtés inscrit dans le cercle unité, dont un sommet est le point d'affixe $1$.
