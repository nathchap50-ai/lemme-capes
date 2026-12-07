---
id: integrales-absolument-convergentes-calcul-1
type: calcul
titre: "Exponentielle amortie et sinus en valeur absolue"
notions: [integrales-absolument-convergentes]
utilise: [series-reference]
geste: appliquer
difficulte: 3
duree: 25
profils: []
confusions: []
reponse: '\frac{1+e^{-\pi}}{2(1-e^{-\pi})}'
origine: lemme
relecture: a-relire
---

## Énoncé
On pose $K = \displaystyle\int_0^{+\infty} e^{-t}\lvert\sin t\rvert\,\mathrm{d}t$.

1. Montre que $K$ converge.
2. Calcule $c = \displaystyle\int_0^{\pi} e^{-s}\sin s\,\mathrm{d}s$.
3. Pour $k \in \mathbb{N}$, exprime $\displaystyle\int_{k\pi}^{(k+1)\pi} e^{-t}\lvert\sin t\rvert\,\mathrm{d}t$ à l'aide de $c$, puis calcule $K$.

## Indices
1. Majore l'intégrande par une fonction positive d'intégrale convergente.
2. Pour $c$, écris $\sin s = \mathrm{Im}(e^{is})$ et intègre $s \mapsto e^{(-1+i)s}$.
3. Sur $[k\pi, (k+1)\pi]$, pose $t = k\pi + s$ : que vaut $\lvert\sin(k\pi + s)\rvert$ ?
4. L'intégrande est positif : il suffit de calculer la limite de $\int_0^{n\pi}$, qui est une somme géométrique.

## Étape clé
Découper $[0, n\pi]$ en intervalles de longueur $\pi$ : chaque morceau vaut $e^{-k\pi}c$, et l'on somme une série géométrique de raison $e^{-\pi}$. La positivité de l'intégrande permet de passer de la limite le long des $n\pi$ à la limite en $+\infty$.

## Corrigé
**1.** $h : t \mapsto e^{-t}\lvert\sin t\rvert$ est continue et positive sur $[0,+\infty[$, et $0 \leq h(t) \leq e^{-t}$. Comme $\int_0^{+\infty} e^{-t}\,\mathrm{d}t$ converge, $K$ converge par comparaison.

**2.** $\int_0^\pi e^{(-1+i)s}\,\mathrm{d}s = \dfrac{e^{(-1+i)\pi} - 1}{-1+i} = \dfrac{-e^{-\pi} - 1}{-1+i} = \dfrac{1 + e^{-\pi}}{1 - i} = \dfrac{(1 + e^{-\pi})(1 + i)}{2}$. En prenant la partie imaginaire, $c = \dfrac{1 + e^{-\pi}}{2}$.

**3.** Avec $t = k\pi + s$, $s \in [0, \pi]$ : $\lvert\sin(k\pi + s)\rvert = \lvert(-1)^k\sin s\rvert = \sin s$, donc

$$
\int_{k\pi}^{(k+1)\pi} e^{-t}\lvert\sin t\rvert\,\mathrm{d}t = \int_0^\pi e^{-k\pi - s}\sin s\,\mathrm{d}s = e^{-k\pi}c .
$$

Par la relation de Chasles, pour $n \in \mathbb{N}$,

$$
\int_0^{n\pi} h = c\sum_{k=0}^{n-1}\left(e^{-\pi}\right)^k = c\,\frac{1 - e^{-n\pi}}{1 - e^{-\pi}} \xrightarrow[n\to+\infty]{} \frac{c}{1 - e^{-\pi}} .
$$

Comme $K$ converge (question 1), $\int_0^x h \to K$ quand $x \to +\infty$, et en particulier le long de $x = n\pi$. Donc

$$
K = \frac{1 + e^{-\pi}}{2(1 - e^{-\pi})} \approx 0{,}545 .
$$

**Contrôle.** $K \leq \int_0^{+\infty} e^{-t}\,\mathrm{d}t = 1$ et $K \geq \int_0^{+\infty} e^{-t}\sin^2 t\,\mathrm{d}t = \frac12 - \frac12\cdot\frac15 = \frac25$ : la valeur trouvée est cohérente.

## Erreurs fréquentes
- Justifier la convergence de $\int_0^{+\infty} e^{-t}\sin t\,\mathrm{d}t$ par « $e^{-t}\sin t \leq e^{-t}$ » : sans valeur absolue, la comparaison ne vaut rien. Ici l'intégrande est positif, ce qui règle la question.
- Conclure $K = \lim \int_0^{n\pi} h$ sans avoir établi la convergence de $K$ : une limite le long d'une suite ne suffit pas en général.
- Oublier que $\lvert\sin(k\pi + s)\rvert = \sin s$ pour $s \in [0,\pi]$ et garder un facteur $(-1)^k$.
