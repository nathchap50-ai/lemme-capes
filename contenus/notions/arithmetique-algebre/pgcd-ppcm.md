---
id: pgcd-ppcm
titre: "PGCD et PPCM"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5, lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[divisibilite-division-euclidienne]]"]
ouvre_sur: ["[[algorithme-euclide]]"]
voir_aussi: ["[[decomposition-facteurs-premiers]]", "[[sous-groupes-de-z]]", "[[theoreme-bezout]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $a, b \in \mathbb{Z}$ non tous deux nuls. L'ensemble des diviseurs communs à $a$ et $b$ est fini et contient $1$ ; son plus grand élément est le **PGCD** de $a$ et $b$, noté $\operatorname{pgcd}(a, b)$ ou $a \wedge b$. On pose $\operatorname{pgcd}(0, 0) = 0$.

Soit $a, b \in \mathbb{Z}^*$. Le **PPCM** de $a$ et $b$, noté $\operatorname{ppcm}(a, b)$ ou $a \vee b$, est le plus petit multiple commun **strictement positif** de $a$ et $b$. On pose $\operatorname{ppcm}(a, 0) = 0$.

$a$ et $b$ sont **premiers entre eux** si $\operatorname{pgcd}(a, b) = 1$.

## Énoncé

Pour $a, b \in \mathbb{Z}$ :

1. **Caractérisation par les diviseurs** : les diviseurs communs à $a$ et $b$ sont exactement les diviseurs de $\operatorname{pgcd}(a, b)$. De même, les multiples communs sont les multiples de $\operatorname{ppcm}(a, b)$. Avec les idéaux : $a\mathbb{Z} + b\mathbb{Z} = (a \wedge b)\mathbb{Z}$ et $a\mathbb{Z} \cap b\mathbb{Z} = (a \vee b)\mathbb{Z}$ (voir [[sous-groupes-de-z]]).
2. **Lemme de calcul** : si $a = bq + r$, alors $\operatorname{pgcd}(a, b) = \operatorname{pgcd}(b, r)$, car $a$, $b$ et $b$, $r$ ont les mêmes diviseurs communs. C'est le principe de l'[[algorithme-euclide]].
3. **Homogénéité** : $\operatorname{pgcd}(ka, kb) = |k| \operatorname{pgcd}(a, b)$ pour $k \in \mathbb{Z}$.
4. **Produit** : pour $a, b \in \mathbb{N}$, $\operatorname{pgcd}(a, b) \times \operatorname{ppcm}(a, b) = ab$.

## Exemples et contre-exemples

- $\operatorname{pgcd}(84, 360) = 12$ et $\operatorname{ppcm}(84, 360) = 84 \times 360 / 12 = 2\,520$.
- Si $d = \operatorname{pgcd}(a, b) \neq 0$, alors $a = da'$, $b = db'$ avec $\operatorname{pgcd}(a', b') = 1$.
- Pour trois entiers, l'égalité du produit tombe : $\operatorname{pgcd}(2, 2, 2) \times \operatorname{ppcm}(2, 2, 2) = 4 \neq 8$.

## Erreurs classiques

- Affirmer sans justification que tout diviseur commun divise le PGCD : c'est le point 1, qui se démontre par l'algorithme d'Euclide, par Bézout ou par la décomposition en facteurs premiers.
- Croire que deux entiers premiers entre eux sont premiers ($4$ et $9$).
- Confondre « premiers entre eux deux à deux » et « premiers entre eux dans leur ensemble » : $6$, $10$, $15$ ont un PGCD égal à $1$ sans être deux à deux premiers entre eux.

## À l'oral

Bac+5 : leçon 07 (PGCD) et leçon 06. Le collège calcule des PGCD pour simplifier des fractions ; les propriétés générales relèvent de la terminale (option mathématiques expertes). À l'oral bac+3, préparer une définition qui traite le cas $(0, 0)$ et savoir relier PGCD et sous-groupes de $\mathbb{Z}$.
