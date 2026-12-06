---
id: decomposition-facteurs-premiers
titre: "Décomposition en facteurs premiers"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5, lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[nombres-premiers]]"]
ouvre_sur: []
voir_aussi: ["[[pgcd-ppcm]]", "[[lemme-de-gauss]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

**Théorème fondamental de l'arithmétique.** Tout entier $n \geq 2$ s'écrit
$$
n = p_1^{\alpha_1} p_2^{\alpha_2} \cdots p_k^{\alpha_k}
$$
avec $k \geq 1$, $p_1 < p_2 < \cdots < p_k$ des nombres premiers et $\alpha_1, \dots, \alpha_k \in \mathbb{N}^*$, et cette écriture est **unique**.

- **Existence** : récurrence forte sur $n$, à partir de l'existence d'un diviseur premier (voir [[nombres-premiers]]).
- **Unicité** : repose sur le lemme d'Euclide ($p$ premier, $p \mid ab \Rightarrow p \mid a$ ou $p \mid b$), donc sur [[lemme-de-gauss]] ou [[theoreme-bezout]].

On note $v_p(n)$ l'exposant de $p$ dans cette décomposition ($v_p(n) = 0$ si $p \nmid n$).

## Conséquences

Pour $a, b \in \mathbb{N}^*$ :

- $a \mid b \iff v_p(a) \leq v_p(b)$ pour tout premier $p$ ;
- $v_p(\operatorname{pgcd}(a,b)) = \min(v_p(a), v_p(b))$ et $v_p(\operatorname{ppcm}(a,b)) = \max(v_p(a), v_p(b))$ ;
- si $n = \prod p_i^{\alpha_i}$, le nombre de diviseurs positifs de $n$ est $\prod (\alpha_i + 1)$.

## Exemples et contre-exemples

- $360 = 2^3 \times 3^2 \times 5$ a $(3+1)(2+1)(1+1) = 24$ diviseurs positifs.
- $\operatorname{pgcd}(360, 84)$ avec $84 = 2^2 \times 3 \times 7$ : $2^2 \times 3 = 12$ ; le ppcm vaut $2^3 \times 3^2 \times 5 \times 7 = 2\,520$.
- L'unicité n'est pas « évidente » : dans l'ensemble $\{1, 5, 9, 13, \dots\}$ des entiers $\equiv 1 \pmod 4$, stable par produit, $441 = 9 \times 49 = 21 \times 21$ et $9$, $21$, $49$ ne s'y décomposent pas davantage.

## Erreurs classiques

- Présenter l'unicité comme allant de soi, sans le lemme d'Euclide.
- Calculer un PGCD en prenant les exposants maximaux (c'est le PPCM).
- Compter les diviseurs par $\prod \alpha_i$ au lieu de $\prod (\alpha_i + 1)$.

## À l'oral

Bac+5 : leçons 06 et 07 (PGCD via les valuations). Au collège, la décomposition de petits entiers sert à simplifier des fractions (cycle 4) ; l'énoncé avec unicité est démontré en terminale (option mathématiques expertes). Sur des entiers grands, la décomposition est coûteuse : l'algorithme d'Euclide est alors préférable pour le PGCD.
