---
id: theoreme-chinois
titre: "Théorème des restes chinois"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[anneaux-z-nz]]"]
ouvre_sur: []
voir_aussi: ["[[theoreme-bezout]]", "[[indicatrice-euler]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $m, n \in \mathbb{N}^*$ **premiers entre eux**.

1. **Forme arithmétique.** Pour tous $a, b \in \mathbb{Z}$, le système formé de $x \equiv a \pmod m$ et $x \equiv b \pmod n$ admet des solutions dans $\mathbb{Z}$, et elles forment une seule classe modulo $mn$.
2. **Forme structurelle.** L'application $\mathbb{Z}/mn\mathbb{Z} \to \mathbb{Z}/m\mathbb{Z} \times \mathbb{Z}/n\mathbb{Z}$, $x \bmod mn \mapsto (x \bmod m,\ x \bmod n)$, est un isomorphisme d'anneaux.

**Construction d'une solution.** Avec $mu + nv = 1$ ([[theoreme-bezout]]), $x_0 = a\,nv + b\,mu$ convient : $nv \equiv 1 \pmod m$ et $mu \equiv 0 \pmod m$, et symétriquement modulo $n$.

**Unicité.** Si $x$ et $x'$ sont solutions, $m \mid x - x'$ et $n \mid x - x'$, donc $mn \mid x - x'$ car $m$ et $n$ sont premiers entre eux.

## Exemples et contre-exemples

- $x \equiv 2 \pmod 3$ et $x \equiv 3 \pmod 5$ : $2 \times 3 - 1 \times 5 = 1$, donc $u = 2$, $v = -1$ et $x_0 = 2 \times 5 \times (-1) + 3 \times 3 \times 2 = 8$. Les solutions sont les $x \equiv 8 \pmod{15}$ ; contrôle : $8 = 2 \times 3 + 2 = 5 + 3$.
- Sans l'hypothèse, existence et unicité peuvent tomber : $x \equiv 0 \pmod 2$ et $x \equiv 1 \pmod 4$ n'a pas de solution ; $\mathbb{Z}/4\mathbb{Z}$ n'est pas isomorphe à $(\mathbb{Z}/2\mathbb{Z})^2$ (il a un élément d'ordre $4$).
- Conséquence : $\varphi(mn) = \varphi(m)\varphi(n)$ si $\operatorname{pgcd}(m, n) = 1$, en comparant les inversibles des deux anneaux (voir [[indicatrice-euler]]).

## Erreurs classiques

- Appliquer le théorème à des modules non premiers entre eux.
- Donner une seule solution et oublier de décrire toutes les solutions (la classe modulo $mn$).
- Écrire la solution $a\,mu + b\,nv$ (coefficients inversés) : vérifier toujours le résultat dans les deux congruences.

## À l'oral

Bac+3 et bac+5 : au programme (« Théorème des restes chinois »). Il illustre la leçon 08, avec des problèmes historiques (le problème de Sunzi, IIIe–Ve siècle, pour la leçon 43) et la résolution algorithmique d'un système de congruences (leçon 41). Hors programme du lycée, il peut apparaître en terminale (option mathématiques expertes) sous forme d'exercice guidé.
