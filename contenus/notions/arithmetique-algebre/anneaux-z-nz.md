---
id: anneaux-z-nz
titre: "L'anneau Z/nZ et ses inversibles"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[congruences]]", "[[theoreme-bezout]]", "[[anneaux-corps]]"]
ouvre_sur: ["[[theoreme-chinois]]", "[[indicatrice-euler]]"]
voir_aussi: ["[[groupes-cycliques]]", "[[petit-theoreme-fermat]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $n \in \mathbb{N}^*$. On note $\mathbb{Z}/n\mathbb{Z}$ l'ensemble des classes de la relation de [[congruences|congruence]] modulo $n$ ; la classe de $a \in \mathbb{Z}$ est $\bar{a} = a + n\mathbb{Z}$, et $\mathbb{Z}/n\mathbb{Z} = \{\bar{0}, \bar{1}, \dots, \overline{n-1}\}$ a $n$ éléments.

La compatibilité de la congruence avec $+$ et $\times$ permet de poser, sans dépendre des représentants choisis,
$$
\bar{a} + \bar{b} = \overline{a + b}, \qquad \bar{a} \times \bar{b} = \overline{ab}.
$$
$(\mathbb{Z}/n\mathbb{Z}, +, \times)$ est un anneau commutatif, et $a \mapsto \bar{a}$ est un morphisme d'anneaux surjectif de $\mathbb{Z}$ sur $\mathbb{Z}/n\mathbb{Z}$.

## Énoncé

1. **Inversibles.** $\bar{a}$ est inversible dans $\mathbb{Z}/n\mathbb{Z}$ si et seulement si $\operatorname{pgcd}(a, n) = 1$. Si $au + nv = 1$ ([[theoreme-bezout]]), l'inverse de $\bar{a}$ est $\bar{u}$.
2. Le groupe des inversibles $(\mathbb{Z}/n\mathbb{Z})^\times$ a $\varphi(n)$ éléments (voir [[indicatrice-euler]]).
3. **Corps.** Pour $n \geq 2$, les propriétés suivantes sont équivalentes : $\mathbb{Z}/n\mathbb{Z}$ est un corps ; $\mathbb{Z}/n\mathbb{Z}$ est intègre ; $n$ est premier.
4. Pour le groupe additif, $(\mathbb{Z}/n\mathbb{Z}, +)$ est cyclique, engendré par $\bar{1}$ (voir [[groupes-cycliques]]).

## Exemples et contre-exemples

- Inverse de $\bar{7}$ dans $\mathbb{Z}/26\mathbb{Z}$ : $26 = 3 \times 7 + 5$, $7 = 5 + 2$, $5 = 2 \times 2 + 1$, d'où $1 = 5 - 2 \times 2 = 3 \times 5 - 2 \times 7 = 3 \times 26 - 11 \times 7$. L'inverse est $\overline{-11} = \overline{15}$ ; contrôle : $7 \times 15 = 105 = 4 \times 26 + 1$.
- $(\mathbb{Z}/8\mathbb{Z})^\times = \{\bar{1}, \bar{3}, \bar{5}, \bar{7}\}$ ; chaque élément est son propre inverse, donc aucun élément n'engendre ce groupe : il n'est pas cyclique (voir [[groupes-cycliques]]).
- Dans $\mathbb{Z}/12\mathbb{Z}$, l'équation $\bar{4}x = \bar{2}$ n'a pas de solution (un multiple de $4$ moins $2$ n'est jamais multiple de $12$, car il n'est pas multiple de $4$).

## Erreurs classiques

- Définir les opérations sans justifier qu'elles ne dépendent pas des représentants.
- Confondre le groupe additif $\mathbb{Z}/n\mathbb{Z}$ (toujours cyclique) et le groupe multiplicatif $(\mathbb{Z}/n\mathbb{Z})^\times$ (pas toujours cyclique).
- Croire que $\mathbb{Z}/n\mathbb{Z}$ est un corps dès que $n$ est impair ($\bar{3} \times \bar{3} = \bar{0}$ dans $\mathbb{Z}/9\mathbb{Z}$).

## À l'oral

Bac+3 et bac+5 : au programme (« Anneaux $\mathbb{Z}/n\mathbb{Z}$ »). Le cadre de $\mathbb{Z}/n\mathbb{Z}$ n'est pas utilisé au lycée, où l'on raisonne avec des congruences et des tableaux de restes ; à l'oral, il éclaire la leçon 08 (chiffrement affine, inverse modulaire). Ouvre sur [[theoreme-chinois]] et le [[petit-theoreme-fermat]].
