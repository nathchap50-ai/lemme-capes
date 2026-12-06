---
id: racines-n-iemes-unite
titre: "Racines n-ièmes de l'unité"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[exponentielle-complexe]]"]
ouvre_sur: ["[[groupe-racines-unite]]"]
voir_aussi: ["[[complexes-geometrie]]", "[[suites-arithmetiques-geometriques]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $n \in \mathbb{N}^*$. Une **racine $n$-ième de l'unité** est un nombre complexe $z$ tel que $z^n = 1$. On note $\mathbb{U}_n$ leur ensemble.

## Énoncé

1. $\mathbb{U}_n = \left\{ e^{2ik\pi/n} \mid k \in \llbracket 0, n-1 \rrbracket \right\}$ ; ces $n$ nombres sont deux à deux distincts, donc $\mathbb{U}_n$ a exactement $n$ éléments. Avec $\omega = e^{2i\pi/n}$, on a $\mathbb{U}_n = \{1, \omega, \omega^2, \dots, \omega^{n-1}\}$.
2. Pour $n \geq 2$, la somme des racines $n$-ièmes de l'unité est nulle : $\sum_{k=0}^{n-1} \omega^k = \frac{1 - \omega^n}{1 - \omega} = 0$, car $\omega \neq 1$.
3. **Racines $n$-ièmes d'un complexe non nul.** Si $a = re^{i\alpha}$ avec $r > 0$, les solutions de $z^n = a$ sont les $n$ nombres $r^{1/n}e^{i(\alpha + 2k\pi)/n}$, $k \in \llbracket 0, n-1 \rrbracket$ : ce sont les produits de l'une d'elles par les éléments de $\mathbb{U}_n$.
4. $\mathbb{U}_n$ est un sous-groupe cyclique d'ordre $n$ du groupe $(\mathbb{C}^*, \times)$ (voir [[groupe-racines-unite]]).

**Preuve de 1.** Si $z^n = 1$, alors $|z|^n = 1$ donc $|z| = 1$ ; avec $z = e^{i\theta}$, $e^{in\theta} = 1$ donne $n\theta \in 2\pi\mathbb{Z}$, donc $\theta = \frac{2k\pi}{n}$ avec $k \in \mathbb{Z}$, et la division euclidienne de $k$ par $n$ ramène $k$ à $\llbracket 0, n-1 \rrbracket$. Pour $0 \leq k < k' \leq n-1$, $0 < \frac{2(k'-k)\pi}{n} < 2\pi$, donc les racines sont distinctes.

## Exemples et contre-exemples

- $\mathbb{U}_3 = \{1, j, j^2\}$ avec $j = e^{2i\pi/3} = -\frac{1}{2} + i\frac{\sqrt{3}}{2}$, et $1 + j + j^2 = 0$.
- $\mathbb{U}_4 = \{1, i, -1, -i\}$.
- Pour $n \geq 3$, les points d'affixes les éléments de $\mathbb{U}_n$ sont les sommets d'un polygone régulier à $n$ côtés inscrit dans le cercle unité (voir [[complexes-geometrie]]).

## Erreurs classiques

- Oublier des racines (n'en donner que les réelles, ou se limiter à $k \in \llbracket 1, n \rrbracket$ en comptant deux fois $1$).
- Écrire « $z = 1^{1/n} = 1$ ».
- Appliquer la formule de la somme géométrique avec $\omega = 1$ (cas $n = 1$).
- Pour $z^n = a$, prendre $\alpha / n$ sans ajouter les $\frac{2k\pi}{n}$.

## À l'oral

Bac+5 : leçons 09 (écritures d'un nombre complexe), 10 (complexes et géométrie : polygones réguliers) et 39 (résolution d'équations).
