---
id: continuite-ce-1
type: contre-exemple
titre: "Valeur absolue continue, fonction discontinue partout"
notions: [continuite]
utilise: [densite-dans-r, caracterisation-sequentielle]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Donne une fonction $f : \mathbb{R} \to \mathbb{R}$ discontinue en **tout** point de $\mathbb{R}$, mais telle que $|f|$ soit continue sur $\mathbb{R}$. Vérifie les deux propriétés.

## Indices
1. Si $|f|$ est constante, elle est continue.
2. Une fonction qui ne prend que les valeurs $1$ et $-1$ a une valeur absolue constante.
3. Distingue rationnels et irrationnels, et utilise leur densité dans $\mathbb{R}$.

## Étape clé
Pour la discontinuité en un point $a$ quelconque, construire une suite tendant vers $a$ dont les images ne tendent pas vers $f(a)$.

## Corrigé
Posons $f(x) = 1$ si $x \in \mathbb{Q}$ et $f(x) = -1$ si $x \notin \mathbb{Q}$.

**$|f|$ est continue.** $|f(x)| = 1$ pour tout $x$ : $|f|$ est constante, donc continue sur $\mathbb{R}$.

**$f$ est discontinue en tout point.** Soit $a \in \mathbb{R}$.

- Si $a \in \mathbb{Q}$ : pour $n \geq 1$, l'intervalle $\left]a, a + \frac{1}{n}\right[$ contient un irrationnel $y_n$ (densité de $\mathbb{R} \setminus \mathbb{Q}$ dans $\mathbb{R}$). Alors $y_n \to a$ et $f(y_n) = -1 \not\to 1 = f(a)$.
- Si $a \notin \mathbb{Q}$ : l'intervalle $\left]a, a + \frac{1}{n}\right[$ contient un rationnel $x_n$ (densité de $\mathbb{Q}$). Alors $x_n \to a$ et $f(x_n) = 1 \not\to -1 = f(a)$.

Par la caractérisation séquentielle de la continuité, $f$ n'est continue en aucun point.

Ce contre-exemple montre que la réciproque de « $f$ continue $\Rightarrow$ $|f|$ continue » est fausse, de façon radicale.

## Erreurs fréquentes
- Proposer une fonction discontinue en un seul point (par exemple $f = 1$ sur $[0, +\infty[$ et $-1$ ailleurs) : elle ne répond pas à « discontinue en tout point ».
- Oublier de traiter séparément le cas $a$ rationnel et le cas $a$ irrationnel.
- Invoquer la densité sans dire quel ensemble est dense et dans quel intervalle on prend le point.
