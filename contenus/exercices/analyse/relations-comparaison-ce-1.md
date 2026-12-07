---
id: relations-comparaison-ce-1
type: contre-exemple
titre: "Deux suites croissantes qu'on ne peut pas comparer"
notions: [relations-comparaison]
geste: verifier-hypotheses
difficulte: 3
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
La fiche donne deux suites incomparables, $n^{(-1)^n}$ et $1$ ; la première oscille. Un élève objecte : « pour des suites **croissantes**, l'une domine forcément l'autre ».

Trouve deux suites croissantes $(u_n)_{n \geq 2}$ et $(v_n)_{n \geq 2}$ de réels strictement positifs telles que l'on n'ait **ni** $u_n = O(v_n)$, **ni** $v_n = O(u_n)$.

## Indices
1. Pour des termes strictement positifs, il faut que $\frac{u_n}{v_n}$ prenne des valeurs arbitrairement grandes **et** des valeurs arbitrairement proches de $0$.
2. Prends $v_n = n$ et une suite $(u_n)$ en escalier : constante sur des blocs d'indices, avec un saut au début de chaque bloc.
3. Au début d'un bloc, $u_n$ doit être très au-dessus de $n$ ; à la fin, $n$ doit l'avoir largement dépassée. Les blocs doivent donc s'allonger très vite.
4. Essaie les blocs $[p_k, p_{k+1}[$ avec $p_k = 2^{2^k}$, de sorte que $p_{k+1} = p_k^2$, et la valeur $p_k^{3/2}$ sur le bloc.

## Étape clé
Choisir une valeur de palier intermédiaire entre le début et la fin du bloc, au sens multiplicatif : $p_k^{3/2}$ est à un facteur $\sqrt{p_k}$ au-dessus de $p_k$ et à un facteur $\sqrt{p_k}$ au-dessous de $p_{k+1} = p_k^2$.

## Corrigé
Posons $p_k = 2^{2^k}$ pour $k \in \mathbb{N}$ : $p_0 = 2$, $p_1 = 4$, $p_2 = 16$, et $p_{k+1} = p_k^2$. Les intervalles $[p_k, p_{k+1}[$ partitionnent $[2, +\infty[$. Pour $n \geq 2$, soit $k$ l'unique entier tel que $p_k \leq n < p_{k+1}$ ; on pose

$$
u_n = p_k^{3/2}, \qquad v_n = n .
$$

**Croissance et positivité.** $(v_n)$ est croissante. $(u_n)$ est constante sur chaque bloc et passe de $p_k^{3/2}$ à $p_{k+1}^{3/2} > p_k^{3/2}$ d'un bloc au suivant : elle est croissante. Les termes sont strictement positifs, donc les dominations se lisent sur les quotients.

**On n'a pas $u_n = O(v_n)$.** Au début du bloc $k$ :

$$
\frac{u_{p_k}}{v_{p_k}} = \frac{p_k^{3/2}}{p_k} = \sqrt{p_k} \xrightarrow[k\to+\infty]{} +\infty ,
$$

donc $\left(\frac{u_n}{v_n}\right)$ n'est pas bornée.

**On n'a pas $v_n = O(u_n)$.** À la fin du bloc $k$, pour $n = p_{k+1} - 1 = p_k^2 - 1$ :

$$
\frac{v_n}{u_n} = \frac{p_k^2 - 1}{p_k^{3/2}} = \sqrt{p_k} - \frac{1}{p_k^{3/2}} \geq \sqrt{p_k} - 1 \xrightarrow[k\to+\infty]{} +\infty ,
$$

donc $\left(\frac{v_n}{u_n}\right)$ n'est pas bornée.

**Conclusion.** La monotonie ne rend pas deux suites comparables : la domination n'est pas un ordre total, même sur les suites croissantes. Ce qui rend comparables les suites de référence $n^\alpha(\ln n)^\beta e^{\gamma n}$, ce sont les croissances comparées, pas leur monotonie.

## Erreurs fréquentes
- Choisir des blocs de longueur géométrique ($p_k = 2^k$) : le quotient $\frac{u_n}{v_n}$ reste alors coincé entre deux constantes strictement positives, et chaque suite domine l'autre.
- Ne vérifier qu'une des deux non-dominations.
- Oublier de vérifier que la suite en escalier est croissante d'un bloc au suivant.
