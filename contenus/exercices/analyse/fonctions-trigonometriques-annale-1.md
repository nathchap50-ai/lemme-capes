---
id: fonctions-trigonometriques-annale-1
type: annale-question
titre: "Compter les solutions de cos(nx) = 1"
notions: [fonctions-trigonometriques]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, session 2025, première épreuve écrite, vrai-faux, item 4"
session: 2025
url: https://www.devenirenseignant.gouv.fr/media/16306/download
page: 2
---

## Énoncé
Soit $n \in \mathbb{N}^*$.

1. Détermine l'ensemble des réels $x$ tels que $\cos(nx) = 1$.
2. Combien l'équation $\cos(nx) = 1$ a-t-elle de solutions dans l'intervalle $]-\pi, \pi]$ ? Et dans $[-\pi, \pi]$ ? (Distingue selon la parité de $n$.)
3. Vrai ou faux : « l'équation $\cos(2026x) = 1$ a exactement $2026$ solutions dans $[-\pi, \pi]$ ».

## Indices
1. $\cos \theta = 1 \iff \theta \in 2\pi\mathbb{Z}$.
2. Les solutions sont les $\frac{2k\pi}{n}$ : traduis la condition $-\pi < \frac{2k\pi}{n} \leq \pi$ en une condition sur l'entier $k$.
3. Un intervalle semi-ouvert $]a, a + n]$ contient exactement $n$ entiers. Que se passe-t-il quand on ajoute l'extrémité $-\pi$ ?

## Étape clé
Compter les entiers $k$ tels que $-\frac n2 < k \leq \frac n2$ : l'intervalle est semi-ouvert de longueur $n$, il en contient exactement $n$.

## Corrigé
**1.** $\cos(nx) = 1 \iff nx \in 2\pi\mathbb{Z} \iff x \in \frac{2\pi}{n}\mathbb{Z}$. Les solutions sont les $x_k = \frac{2k\pi}{n}$, $k \in \mathbb{Z}$, deux à deux distinctes.

**2.** $x_k \in \,]-\pi, \pi] \iff -\pi < \frac{2k\pi}{n} \leq \pi \iff -\frac n2 < k \leq \frac n2$. Pour tout réel $a$, l'intervalle $]a, a + n]$ contient exactement $n$ entiers (de $\lfloor a \rfloor + 1$ à $\lfloor a \rfloor + n$). Avec $a = -\frac n2$ : **$n$ solutions dans $]-\pi, \pi]$**.

Dans $[-\pi, \pi]$, il faut ajouter $x = -\pi$ s'il est solution, c'est-à-dire si $k = -\frac n2$ est entier.
- Si $n$ est pair, $-\pi = x_{-n/2}$ est solution : **$n + 1$ solutions**.
- Si $n$ est impair, $-\frac n2$ n'est pas entier : **$n$ solutions**.

**3. Faux.** $2026$ est pair : il y a $2027$ solutions dans $[-\pi, \pi]$ (les $\frac{k\pi}{1013}$ pour $-1013 \leq k \leq 1013$). Dans $]-\pi, \pi]$, il y en aurait exactement $2026$.

## Erreurs fréquentes
- Écrire $\cos(nx) = 1 \iff x \in 2\pi\mathbb{Z}$ (oublier de diviser par $n$).
- Compter les entiers de $-\frac n2$ à $\frac n2$ « à la main » et se tromper de un, en particulier selon la parité de $n$.
- Ne pas remarquer que $\pi$ et $-\pi$ donnent le même point du cercle, donc la même valeur de $\cos(nx)$ quand $n$ est pair.
