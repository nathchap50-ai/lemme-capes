---
id: exponentielle-complexe-critique-1
type: critique
titre: "Une équation trigonométrique trop vite résolue"
notions: [exponentielle-complexe]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [egalite-exp-sans-modulo]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
On cherche les réels $\theta$ tels que $e^{2i\theta} = 1$. Trouve la ligne fautive du raisonnement suivant et donne l'ensemble des solutions.

## Raisonnement
1. On cherche $\theta \in \mathbb{R}$ tel que $e^{2i\theta} = 1$.
2. On a $1 = e^{i \cdot 0}$.
3. L'équation s'écrit donc $e^{2i\theta} = e^{i \cdot 0}$.
4. On en déduit $2\theta = 0$.
5. La seule solution est $\theta = 0$.

## Indices
1. Vérifie si $\theta = \pi$ est solution.
2. Quand a-t-on $e^{ia} = e^{ib}$ pour des réels $a$, $b$ ?
3. Traduis « $2\theta \equiv 0 \pmod{2\pi}$ ».

## Étape clé
L'égalité $e^{ia} = e^{ib}$ ne donne $a = b$ que modulo $2\pi$.

## Corrigé
**La ligne 4 est fausse.** Pour des réels $a$ et $b$, $e^{ia} = e^{ib}$ équivaut à $a - b \in 2\pi\mathbb{Z}$, et non à $a = b$ : l'application $\theta \mapsto e^{i\theta}$ n'est pas injective. On a par exemple $e^{2i\pi} = 1$, alors que $\theta = \pi$ n'est pas trouvé.

**Résolution correcte.** $e^{2i\theta} = 1 \iff 2\theta \in 2\pi\mathbb{Z} \iff \theta \in \pi\mathbb{Z}$. L'ensemble des solutions est $\{k\pi \mid k \in \mathbb{Z}\}$ ; sur $[0, 2\pi[$, ce sont $0$ et $\pi$.

**Contrôle** : $e^{2i\theta} = \cos 2\theta + i\sin 2\theta = 1$ équivaut à $\cos 2\theta = 1$, c'est-à-dire $2\theta \in 2\pi\mathbb{Z}$.

## Erreurs fréquentes
- Écrire $\theta \equiv 0 \pmod{2\pi}$ : en divisant la congruence $2\theta \equiv 0 \pmod{2\pi}$ par $2$, le module est aussi divisé par $2$.
- Accuser la ligne 2, qui est juste.
