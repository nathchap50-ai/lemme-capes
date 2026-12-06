---
id: morphismes-groupes-critique-1
type: critique
titre: "Le mauvais neutre"
notions: [morphismes-groupes]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: []
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève veut montrer que $f : (\mathbb{R}^*, \times) \to (\mathbb{R}^*, \times)$, $x \mapsto x^2$, est injectif. Trouve la ligne fautive et conclus correctement.

## Raisonnement
1. $f$ est un morphisme de groupes, car $(xy)^2 = x^2 y^2$.
2. Son noyau est l'ensemble des $x \in \mathbb{R}^*$ tels que $f(x) = 0$.
3. Aucun réel non nul n'a un carré nul, donc le noyau est vide.
4. Un morphisme de noyau trivial est injectif, donc $f$ est injectif.

## Indices
1. Quel est le neutre du groupe d'arrivée ?
2. Le noyau d'un morphisme peut-il être vide ?

## Étape clé
Le noyau est l'image réciproque du **neutre** du groupe d'arrivée, ici $1$.

## Corrigé
**La ligne 2 est fausse** : le neutre de $(\mathbb{R}^*, \times)$ est $1$, pas $0$ (qui n'est même pas dans $\mathbb{R}^*$). Le noyau est $\{x \in \mathbb{R}^*,\ x^2 = 1\} = \{-1, 1\}$. Un noyau n'est jamais vide : il contient le neutre.

Comme $\operatorname{Ker} f = \{-1, 1\} \neq \{1\}$, $f$ n'est pas injectif ; en effet $f(-1) = f(1)$.
