---
id: theoreme-chinois-vf-1
type: vrai-faux
titre: "Z/8Z et Z/2Z × Z/4Z"
notions: [theoreme-chinois, groupes-cycliques]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [chinois-modules-non-premiers]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : les groupes $(\mathbb{Z}/8\mathbb{Z}, +)$ et $(\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/4\mathbb{Z}, +)$ sont isomorphes.

## Indices
1. Les deux groupes ont $8$ éléments. Le théorème chinois s'applique-t-il ?
2. Un isomorphisme conserve l'ordre des éléments.
3. Quel est l'ordre maximal d'un élément de $\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/4\mathbb{Z}$ ?

## Étape clé
Comparer un invariant : $\mathbb{Z}/8\mathbb{Z}$ a un élément d'ordre $8$, l'autre groupe non.

## Corrigé
**Faux.** Dans $\mathbb{Z}/8\mathbb{Z}$, $\bar 1$ est d'ordre $8$. Dans $\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/4\mathbb{Z}$, tout élément $(x, y)$ vérifie $4(x, y) = (4x, 4y) = (0, 0)$, donc a un ordre qui divise $4$. Un isomorphisme $f$ conserverait l'ordre ($n f(g) = f(ng)$ et $f$ injectif), ce qui est impossible.

Le théorème chinois ne s'applique pas car $\operatorname{pgcd}(2, 4) = 2 \neq 1$. En revanche $\mathbb{Z}/12\mathbb{Z} \simeq \mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/4\mathbb{Z}$.
