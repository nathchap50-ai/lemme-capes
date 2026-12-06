---
id: exponentielle-complexe-vf-1
type: vrai-faux
titre: "Paramétrer le cercle unité"
notions: [exponentielle-complexe]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [egalite-exp-sans-modulo]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
On note $\mathbb{U}$ l'ensemble des complexes de module $1$. Vrai ou faux : l'application $\theta \mapsto e^{i\theta}$ est une bijection de $[0, 2\pi]$ sur $\mathbb{U}$.

## Indices
1. Est-elle surjective ? Tout complexe de module $1$ a-t-il un argument dans $[0, 2\pi]$ ?
2. Est-elle injective ? Compare les images de $0$ et de $2\pi$.
3. Quel intervalle faudrait-il prendre ?

## Étape clé
Repérer que $0$ et $2\pi$, deux éléments distincts de $[0, 2\pi]$, ont la même image.

## Corrigé
**Faux.** L'application est surjective (tout $z \in \mathbb{U}$ a un argument dans $[0, 2\pi[$), mais elle n'est pas injective : $e^{i \cdot 0} = e^{2i\pi} = 1$ avec $0 \neq 2\pi$.

En revanche, $\theta \mapsto e^{i\theta}$ est une bijection de $[0, 2\pi[$ sur $\mathbb{U}$ : si $e^{i\theta} = e^{i\theta'}$ avec $\theta, \theta' \in [0, 2\pi[$, alors $\theta - \theta' \in 2\pi\mathbb{Z} \cap\, ]-2\pi, 2\pi[ = \{0\}$. On peut aussi prendre $]-\pi, \pi]$.

## Erreurs fréquentes
- Répondre « vrai » en ne vérifiant que la surjectivité.
- Ne pas savoir quel intervalle choisir : il doit être de longueur $2\pi$ et semi-ouvert.
