---
id: applications-injections-surjections-vf-1
type: vrai-faux
titre: "Injective de E dans E, donc surjective ?"
notions: [applications-injections-surjections]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [injective-donc-surjective-infini]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : pour tout ensemble $E$, toute application injective $f : E \to E$ est surjective.

## Indices
1. Le résultat est vrai pour un ensemble fini. L'énoncé ne suppose pas $E$ fini.
2. Cherche une application de $\mathbb{N}$ dans $\mathbb{N}$ qui « décale » les entiers.
3. Avec $f(n) = n + 1$, quel entier n'est pas atteint ?

## Étape clé
Repérer que l'équivalence « injective $\iff$ surjective » repose sur la finitude (et l'égalité des cardinaux), puis produire un contre-exemple sur un ensemble infini.

## Corrigé
**Faux.** Prenons $E = \mathbb{N}$ et $f : \mathbb{N} \to \mathbb{N}$, $n \mapsto n + 1$.

- $f$ est injective : si $n + 1 = n' + 1$, alors $n = n'$.
- $f$ n'est pas surjective : $0$ n'a pas d'antécédent, car $n + 1 \geq 1$ pour tout $n \in \mathbb{N}$.

L'énoncé devient vrai si l'on ajoute l'hypothèse « $E$ fini » : une application injective de $E$ dans $E$ a une image de même cardinal que $E$, et une partie de $E$ de même cardinal que $E$ est $E$ tout entier.

## Erreurs fréquentes
- Répondre « vrai » en pensant aux ensembles finis, ou à une fonction strictement monotone de $\mathbb{R}$ dans $\mathbb{R}$, sans regarder l'ensemble d'arrivée.
- Donner un contre-exemple non injectif : il faut une application injective et non surjective.
