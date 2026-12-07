---
id: theoreme-de-rolle-demo-1
type: demonstration
titre: "Rolle itéré et nombre de solutions"
notions: [derivees-successives, theoreme-de-rolle]
geste: rediger-preuve
difficulte: 2
duree: 25
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $I$ un intervalle de $\mathbb{R}$ et $n \geq 1$ un entier.

1. Soit $f : I \to \mathbb{R}$ une fonction $n$ fois dérivable sur $I$ qui s'annule en $n+1$ points distincts de $I$. Montre que $f^{(n)}$ s'annule en au moins un point de $I$.
2. Soit $a, b, c$ trois réels. Montre que l'équation $e^x = ax^2 + bx + c$ a au plus trois solutions réelles.

## Indices
1. Range les zéros dans l'ordre croissant : $x_0 < x_1 < \dots < x_n$.
2. Applique Rolle sur chaque $[x_{k}, x_{k+1}]$ : combien de zéros distincts obtiens-tu pour $f'$ ?
3. Fais une récurrence sur $k$ : « $f^{(k)}$ a au moins $n+1-k$ zéros distincts dans $I$ ».
4. Pour la question 2, calcule la dérivée troisième de $g(x) = e^x - ax^2 - bx - c$.

## Étape clé
Justifier que les zéros obtenus pour $f'$ sont **distincts** : chacun est dans un intervalle ouvert $]x_k, x_{k+1}[$, et ces intervalles sont deux à deux disjoints.

## Corrigé
**1.** Montrons par récurrence finie, pour $k \in \llbracket 0, n \rrbracket$, la propriété $\mathcal{P}(k)$ : « $f^{(k)}$ s'annule en au moins $n+1-k$ points distincts de $I$ ».

*Initialisation.* $\mathcal{P}(0)$ est l'hypothèse.

*Hérédité.* Soit $k \in \llbracket 0, n-1 \rrbracket$ tel que $\mathcal{P}(k)$ soit vraie : il existe $y_0 < y_1 < \dots < y_{n-k}$ dans $I$ avec $f^{(k)}(y_j) = 0$. Comme $k \leq n-1$, $f^{(k)}$ est dérivable sur $I$, donc continue sur chaque $[y_j, y_{j+1}] \subset I$ et dérivable sur $]y_j, y_{j+1}[$, avec $f^{(k)}(y_j) = f^{(k)}(y_{j+1}) = 0$. Le théorème de Rolle fournit $z_j \in \,]y_j, y_{j+1}[$ tel que $f^{(k+1)}(z_j) = 0$, pour $j \in \llbracket 0, n-k-1 \rrbracket$. Les intervalles $]y_j, y_{j+1}[$ étant deux à deux disjoints, les $z_j$ sont distincts : $f^{(k+1)}$ a au moins $n-k$ zéros distincts, d'où $\mathcal{P}(k+1)$.

*Conclusion.* $\mathcal{P}(n)$ : $f^{(n)}$ s'annule au moins une fois sur $I$.

**2.** Soit $g(x) = e^x - ax^2 - bx - c$, de classe $\mathcal{C}^\infty$ sur $\mathbb{R}$, avec $g'''(x) = e^x > 0$. Si l'équation avait au moins quatre solutions distinctes, $g$ s'annulerait en $4 = 3+1$ points distincts, et la question 1 (avec $n = 3$) donnerait un zéro de $g'''$ : impossible. L'équation a donc au plus trois solutions réelles.

## Erreurs fréquentes
- Appliquer Rolle à $f^{(k)}$ sans vérifier qu'elle est continue et dérivable : c'est là que sert l'hypothèse « $n$ fois dérivable » (et $k \leq n-1$).
- Ne pas justifier que les nouveaux zéros sont distincts.
- Dans la question 2, conclure « exactement trois solutions » : l'équation $e^x = 0 \cdot x^2 + 0 \cdot x + 0$ n'en a aucune.
