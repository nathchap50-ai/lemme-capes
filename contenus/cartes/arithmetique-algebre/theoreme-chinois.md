---
notions: [theoreme-chinois]
origine: lemme
relecture: a-relire
---

## Énonce le théorème des restes chinois (forme arithmétique) {#enonce}
Si $m, n \in \mathbb{N}^*$ sont premiers entre eux, pour tous $a, b \in \mathbb{Z}$ le système $x \equiv a \pmod m$, $x \equiv b \pmod n$ a des solutions, qui forment une seule classe modulo $mn$.

## Construis une solution à partir de $mu + nv = 1$ {#construction}
$x_0 = a\,nv + b\,mu$ : $nv \equiv 1$ et $mu \equiv 0 \pmod m$, et symétriquement modulo $n$.

## Pourquoi la solution est-elle unique modulo $mn$ ? {#unicite}
Si $x$ et $x'$ sont solutions, $m \mid x - x'$ et $n \mid x - x'$, donc $mn \mid x - x'$ car $\operatorname{pgcd}(m, n) = 1$.

## Forme structurelle du théorème {#structure}
$\mathbb{Z}/mn\mathbb{Z} \to \mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}$, $x \bmod mn \mapsto (x \bmod m, x \bmod n)$, est un isomorphisme d'anneaux si $\operatorname{pgcd}(m, n) = 1$.

## Un système sans solution {#contre-exemple}
$x \equiv 0 \pmod 2$ et $x \equiv 1 \pmod 4$ : la seconde impose $x$ impair. Et $\mathbb{Z}/4\mathbb{Z} \not\simeq (\mathbb{Z}/2\mathbb{Z})^2$.

## Quelle conséquence pour l'indicatrice d'Euler ? {#phi}
$\varphi(mn) = \varphi(m)\varphi(n)$ si $\operatorname{pgcd}(m, n) = 1$ : l'isomorphisme envoie les inversibles sur les couples d'inversibles.
