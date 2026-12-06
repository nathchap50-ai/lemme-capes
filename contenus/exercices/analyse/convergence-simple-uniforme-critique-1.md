---
id: convergence-simple-uniforme-critique-1
type: critique
titre: "Une bosse qui converge uniformément ?"
notions: [convergence-simple-uniforme]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [convergence-simple-donc-uniforme]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $n \geq 1$ et $x \geq 0$, on pose $f_n(x) = nx\,e^{-nx}$. Un candidat affirme que $(f_n)$ converge uniformément vers la fonction nulle sur $[0, +\infty[$. Trouve la ligne fautive, puis tranche la question.

## Raisonnement
1. Soit $\varepsilon > 0$.
2. Pour $x = 0$, $f_n(0) = 0$ pour tout $n$.
3. Pour $x > 0$, $nx\,e^{-nx} \to 0$ par croissances comparées, donc il existe un rang $N$ tel que $|f_n(x)| \leq \varepsilon$ pour tout $n \geq N$.
4. Ainsi, pour tout $n \geq N$ et tout $x \geq 0$, $|f_n(x)| \leq \varepsilon$.
5. La suite $(f_n)$ converge donc uniformément vers la fonction nulle sur $[0, +\infty[$.

## Indices
1. De quoi dépend le rang $N$ obtenu à la ligne 3 ?
2. Évalue $f_n$ en un point qui dépend de $n$.
3. Essaie $x = \frac1n$.

## Étape clé
À la ligne 3, $N$ dépend de $x$ ; la ligne 4 l'utilise comme s'il convenait pour tous les $x$ à la fois.

## Corrigé
**La ligne 4 est fausse.** La ligne 3 fournit, pour chaque $x > 0$, un rang $N$ qui dépend de $x$ (et de $\varepsilon$) : les lignes 1 à 3 prouvent seulement la **convergence simple** vers $0$. Pour passer à « pour tout $n \geq N$ et tout $x$ », il faudrait un rang commun à tous les $x$, ce que rien ne garantit.

**La convergence n'est pas uniforme.** Pour tout $n \geq 1$, $f_n\!\left(\frac1n\right) = 1 \cdot e^{-1} = e^{-1}$. Donc $\sup_{x \geq 0} |f_n(x)| \geq e^{-1}$ pour tout $n$ (c'est même une égalité : $f_n'(x) = n e^{-nx}(1 - nx)$ montre que le maximum est atteint en $\frac1n$). Le sup ne tend pas vers $0$.

**Ce qui est vrai.** Pour $a > 0$, la convergence est uniforme sur $[a, +\infty[$ : si $n \geq \frac1a$, $f_n$ est décroissante sur $[a, +\infty[$, donc $\sup_{[a, +\infty[} |f_n| = na\,e^{-na} \to 0$.

## Erreurs fréquentes
- Ne pas voir le problème parce que chaque ligne « a l'air » correcte isolément : la faute est un échange de quantificateurs.
- Corriger en disant « la limite n'est pas continue » : ici la limite (nulle) est continue, et pourtant la convergence n'est pas uniforme.
