---
id: derivees-successives-demo-1
type: demonstration
titre: "Démontrer la formule de Leibniz"
notions: [derivees-successives]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $I$ un intervalle et $n \in \mathbb{N}$. Démontre que si $f$ et $g$ sont $n$ fois dérivables sur $I$, alors $fg$ est $n$ fois dérivable sur $I$ et
$$
(fg)^{(n)} = \sum_{k=0}^{n} \binom{n}{k} f^{(k)} g^{(n-k)} .
$$

## Indices
1. Récurrence sur $n$ : la propriété au rang $n$ doit porter sur **toutes** les fonctions $n$ fois dérivables.
2. Au rang $n+1$, dérive chaque terme de la somme du rang $n$ avec la règle du produit.
3. Réindexe une des deux sommes pour faire apparaître $f^{(j)}g^{(n+1-j)}$ dans les deux.
4. Formule de Pascal : $\binom{n}{j-1} + \binom{n}{j} = \binom{n+1}{j}$ pour $1 \leq j \leq n$.

## Étape clé
Justifier que chaque terme $f^{(k)}g^{(n-k)}$ est dérivable (c'est là qu'on utilise que $f$ et $g$ sont $n+1$ fois dérivables), puis traiter à part les termes extrêmes $j = 0$ et $j = n+1$ lors du regroupement.

## Corrigé
Pour $n \in \mathbb{N}$, notons $\mathcal{P}(n)$ : « pour toutes $f, g$ $n$ fois dérivables sur $I$, $fg$ est $n$ fois dérivable sur $I$ et $(fg)^{(n)} = \sum_{k=0}^{n} \binom{n}{k} f^{(k)} g^{(n-k)}$ ».

*Initialisation.* Pour $n = 0$ : $(fg)^{(0)} = fg = \binom{0}{0} f^{(0)} g^{(0)}$.

*Hérédité.* Soit $n \in \mathbb{N}$ tel que $\mathcal{P}(n)$ soit vraie, et $f, g$ $n+1$ fois dérivables sur $I$. Elles sont en particulier $n$ fois dérivables, donc $(fg)^{(n)} = \sum_{k=0}^{n} \binom{n}{k} f^{(k)} g^{(n-k)}$. Pour $0 \leq k \leq n$, $f^{(k)}$ et $g^{(n-k)}$ sont dérivables (car $k \leq n < n+1$ et $n - k \leq n$), donc chaque produit l'est, et $(fg)^{(n)}$ est dérivable : $fg$ est $n+1$ fois dérivable, avec
$$
(fg)^{(n+1)} = \sum_{k=0}^{n} \binom{n}{k} f^{(k+1)} g^{(n-k)} + \sum_{k=0}^{n} \binom{n}{k} f^{(k)} g^{(n+1-k)} .
$$
Dans la première somme, on pose $j = k + 1$ ; dans la seconde, on renomme $k$ en $j$ :
$$
(fg)^{(n+1)} = \sum_{j=1}^{n+1} \binom{n}{j-1} f^{(j)} g^{(n+1-j)} + \sum_{j=0}^{n} \binom{n}{j} f^{(j)} g^{(n+1-j)} .
$$
On isole le terme $j = n+1$ de la première somme et le terme $j = 0$ de la seconde :
$$
(fg)^{(n+1)} = f^{(n+1)}g + \sum_{j=1}^{n} \left[ \binom{n}{j-1} + \binom{n}{j} \right] f^{(j)} g^{(n+1-j)} + f\,g^{(n+1)} .
$$
Par la formule de Pascal et $\binom{n+1}{0} = \binom{n+1}{n+1} = 1$, on obtient $(fg)^{(n+1)} = \sum_{j=0}^{n+1} \binom{n+1}{j} f^{(j)} g^{(n+1-j)}$ : $\mathcal{P}(n+1)$ est vraie.

*Conclusion.* $\mathcal{P}(n)$ est vraie pour tout $n \in \mathbb{N}$.

## Erreurs fréquentes
- Supposer au départ que $f$ et $g$ sont $\mathcal{C}^\infty$ : l'énoncé ne demande que $n$ fois dérivables.
- Oublier de justifier que $(fg)^{(n)}$ est dérivable avant de la dériver.
- Mal gérer les bornes après réindexation et perdre un des termes extrêmes.
