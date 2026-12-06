---
id: congruences
titre: "Congruences dans Z"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[divisibilite-division-euclidienne]]", "[[relations-equivalence]]"]
ouvre_sur: ["[[anneaux-z-nz]]", "[[petit-theoreme-fermat]]"]
voir_aussi: ["[[criteres-divisibilite]]", "[[lemme-de-gauss]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $n \in \mathbb{N}^*$ et $a, b \in \mathbb{Z}$. On dit que $a$ est **congru à $b$ modulo $n$**, et l'on note $a \equiv b \pmod n$, si $n \mid a - b$. De façon équivalente, $a$ et $b$ ont le même reste dans la division euclidienne par $n$.

La congruence modulo $n$ est une [[relations-equivalence|relation d'équivalence]] sur $\mathbb{Z}$, avec exactement $n$ classes, celles de $0, 1, \dots, n-1$ ; l'ensemble des classes est $\mathbb{Z}/n\mathbb{Z}$ (voir [[anneaux-z-nz]]).

## Énoncé (compatibilité avec les opérations)

Soit $n \in \mathbb{N}^*$ et $a, b, c, d \in \mathbb{Z}$ avec $a \equiv b \pmod n$ et $c \equiv d \pmod n$. Alors :

- $a + c \equiv b + d \pmod n$ et $ac \equiv bd \pmod n$ ;
- $a^k \equiv b^k \pmod n$ pour tout $k \in \mathbb{N}$.

Pour le produit : $ac - bd = a(c - d) + d(a - b)$.

**Simplification.** Si $\operatorname{pgcd}(k, n) = 1$, alors $ka \equiv kb \pmod n$ entraîne $a \equiv b \pmod n$ ([[lemme-de-gauss]]). Sans cette hypothèse, c'est faux.

## Exemples et contre-exemples

- Reste de $3^{100}$ modulo $7$ : $3^3 = 27 \equiv -1$, donc $3^6 \equiv 1$ et $3^{100} = (3^6)^{16} \times 3^4 \equiv 3^4 = 81 \equiv 4 \pmod 7$.
- Un carré est congru à $0$ ou $1$ modulo $4$ ; donc aucun entier $\equiv 3 \pmod 4$ n'est somme de deux carrés.
- Pas de compatibilité avec les exposants : $2 \equiv 7 \pmod 5$, mais $2^2 = 4$ et $2^7 = 128 \equiv 3 \pmod 5$.
- Pas de simplification sans hypothèse : $2 \times 3 \equiv 2 \times 0 \pmod 6$, mais $3 \not\equiv 0 \pmod 6$.

## Erreurs classiques

- Réduire l'exposant modulo $n$ (contre-exemple ci-dessus) ; c'est modulo l'ordre de l'élément qu'on peut le faire (voir [[petit-theoreme-fermat]]).
- Diviser les deux membres d'une congruence par un entier non premier avec $n$.
- Écrire $a \equiv b \pmod n$ avec $n = 0$ ou sans préciser le module.

## À l'oral

Bac+5 : cœur de la leçon 08 (congruences), avec applications aux [[criteres-divisibilite]], aux clés de contrôle (numéro INSEE, ISBN) et au chiffrement. Les congruences sont introduites en terminale (option mathématiques expertes) ; elles ne figurent pas au collège, où l'on raisonne sur les restes.
