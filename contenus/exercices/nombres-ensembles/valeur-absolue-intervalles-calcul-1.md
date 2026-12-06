---
id: valeur-absolue-intervalles-calcul-1
type: calcul
titre: "Une somme de deux distances"
notions: [valeur-absolue-intervalles]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: 'S = [-3,\ 2]'
origine: lemme
relecture: a-relire
---

## Énoncé
Résous dans $\mathbb{R}$ l'inéquation $|x - 1| + |x + 2| \leq 5$.

## Indices
1. Les expressions $x - 1$ et $x + 2$ changent de signe en $1$ et en $-2$.
2. Découpe $\mathbb{R}$ en trois intervalles et enlève les valeurs absolues sur chacun.
3. Interprète $|x - 1| + |x + 2|$ comme une somme de distances.

## Étape clé
Une disjonction de cas selon la position de $x$ par rapport à $-2$ et $1$.

## Corrigé
- **Si $x \leq -2$** : $|x - 1| + |x + 2| = (1 - x) + (-x - 2) = -2x - 1$, et $-2x - 1 \leq 5 \iff x \geq -3$. Solutions : $[-3, -2]$.
- **Si $-2 \leq x \leq 1$** : la somme vaut $(1 - x) + (x + 2) = 3 \leq 5$. Tout l'intervalle $[-2, 1]$ convient.
- **Si $x \geq 1$** : la somme vaut $(x - 1) + (x + 2) = 2x + 1$, et $2x + 1 \leq 5 \iff x \leq 2$. Solutions : $[1, 2]$.

Donc $S = [-3, -2] \cup [-2, 1] \cup [1, 2] = [-3, 2]$.

**Interprétation.** $|x - 1| + |x + 2|$ est la somme des distances de $x$ à $1$ et à $-2$. Entre ces deux points, elle vaut $3$ ; elle augmente de $2$ par unité quand on s'en éloigne, et vaut $5$ à une distance $1$ des extrémités : en $-3$ et en $2$.

## Erreurs fréquentes
- Écrire $|x - 1| + |x + 2| = |2x + 1|$ : c'est faux dès que $x - 1$ et $x + 2$ sont de signes contraires.
- Oublier l'intersection de chaque solution avec l'intervalle du cas étudié.
