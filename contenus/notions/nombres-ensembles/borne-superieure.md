---
id: borne-superieure
titre: "Bornes supérieure et inférieure"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[corps-des-reels]]"]
ouvre_sur: ["[[limite-monotone-suites]]", "[[theoreme-valeurs-intermediaires]]"]
voir_aussi: ["[[relations-ordre]]", "[[limite-suite]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $A$ une partie de $\mathbb{R}$. Un réel $M$ est la **borne supérieure** de $A$, notée $\sup A$, si $M$ est le plus petit des majorants de $A$ :

- $M$ majore $A$ : $\forall a \in A,\ a \leq M$ ;
- aucun réel strictement plus petit ne majore $A$ : $\forall \varepsilon > 0,\ \exists a \in A,\ M - \varepsilon < a$.

La borne inférieure $\inf A$ est le plus grand des minorants. Si elle existe, la borne supérieure est unique. $A$ admet un **plus grand élément** si et seulement si $\sup A$ existe et appartient à $A$ ; alors $\max A = \sup A$.

## Énoncé

1. **Axiome de la borne supérieure.** Toute partie de $\mathbb{R}$ non vide et majorée admet une borne supérieure ; toute partie non vide et minorée admet une borne inférieure (voir [[corps-des-reels]]).
2. **Caractérisation séquentielle.** Si $A$ est non vide et $M$ majore $A$, alors $M = \sup A$ si et seulement s'il existe une suite $(a_n)$ d'éléments de $A$ qui converge vers $M$.
3. Si $A \subset B$ sont non vides et $B$ majorée, alors $\sup A \leq \sup B$.

Ce résultat fonde le théorème de la [[limite-monotone-suites|limite monotone]], le théorème des valeurs intermédiaires (preuve par borne supérieure) et l'existence de la partie entière.

## Exemples et contre-exemples

- $A = [0,1[$ : $\sup A = 1$ (pour $\varepsilon \in ]0,1]$, $a = 1 - \varepsilon/2$ convient), et $A$ n'a pas de plus grand élément.
- $A = \{1 - \frac{1}{n} \mid n \in \mathbb{N}^*\}$ : $\inf A = \min A = 0$, $\sup A = 1 \notin A$.
- $\mathbb{N}$ n'est pas majorée dans $\mathbb{R}$ : elle n'a pas de borne supérieure réelle. $\varnothing$ n'en a pas non plus (tout réel le majore).

## Erreurs classiques

- Confondre borne supérieure et maximum, ou affirmer que $\sup A \in A$.
- Ne prouver que « $M$ est un majorant » et oublier la seconde condition.
- Passer à la borne supérieure dans une inégalité stricte : si $a < M$ pour tout $a \in A$, on obtient seulement $\sup A \leq M$.
- Appliquer l'axiome sans vérifier que la partie est non vide.

## À l'oral

Bac+5 : leçons 28 (suites, limites) et 31 (théorème des valeurs intermédiaires), pour la démonstration au niveau du supérieur. Bac+3 : notion mise en jeu possible, avec la caractérisation par $\varepsilon$.
