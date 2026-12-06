---
id: integrales-generalisees-positives-ce-1
type: contre-exemple
titre: "Intégrale convergente, fonction non bornée"
notions: [integrales-generalisees-positives]
geste: verifier-hypotheses
difficulte: 3
duree: 20
profils: []
confusions: [integrale-converge-donc-f-tend-vers-0]
origine: lemme
relecture: a-relire
---

## Énoncé
Construis une fonction $f$ **continue et positive** sur $[0,+\infty[$ telle que $\int_0^{+\infty} f(t)\,\mathrm{d}t$ converge, mais telle que $f$ ne soit **pas bornée** (et donc ne tende pas vers $0$ en $+\infty$). Vérifie toutes les propriétés.

## Indices
1. Concentre la masse de $f$ sur de petits intervalles autour des entiers, en dehors desquels $f$ est nulle.
2. Un triangle de hauteur $h$ et de demi-base $\delta$ a pour aire $h\delta$. Choisis $h = n$ et $\delta$ pour que l'aire soit $\frac{1}{n^2}$.
3. Pour montrer la convergence, majore $\int_0^x f$ et utilise la positivité.

## Étape clé
Choisir les largeurs pour que la **somme des aires** soit finie alors que les **hauteurs** tendent vers $+\infty$, puis invoquer le théorème de majoration (qui demande la positivité).

## Corrigé
Pour $n \geq 2$, posons $\delta_n = \frac{1}{n^3}$ et définissons $f$ par

$$
f(t) = n\left(1 - \frac{\lvert t - n\rvert}{\delta_n}\right) \text{ si } \lvert t - n\rvert \leq \delta_n \text{ pour un entier } n \geq 2, \qquad f(t) = 0 \text{ sinon.}
$$

**Bonne définition.** Pour $n \geq 2$, $\delta_n \leq \frac18 < \frac12$, donc les intervalles $[n - \delta_n, n + \delta_n]$ sont deux à deux disjoints : $f$ est bien définie.

**Continuité et positivité.** Sur chaque $[n - \delta_n, n + \delta_n]$, $f$ est affine par morceaux, positive, et nulle aux extrémités ; elle est nulle ailleurs. Elle est donc continue et positive sur $[0,+\infty[$.

**Non bornée.** $f(n) = n$ pour tout $n \geq 2$.

**Convergence.** Le triangle centré en $n$ a pour aire $\frac12\cdot 2\delta_n\cdot n = \frac{1}{n^2}$. Pour $x \geq 0$, l'intervalle $[0,x]$ ne rencontre qu'un nombre fini de triangles, et, $f$ étant positive,

$$
\int_0^x f(t)\,\mathrm{d}t \leq \sum_{n=2}^{+\infty}\frac{1}{n^2} = \frac{\pi^2}{6} - 1 .
$$

La fonction $x \mapsto \int_0^x f$ est croissante (car $f \geq 0$) et majorée : elle a une limite finie en $+\infty$. Donc $\int_0^{+\infty} f$ converge (et vaut exactement $\frac{\pi^2}{6} - 1$).

**Conclusion.** $f$ n'est pas bornée ; a fortiori, elle ne tend pas vers $0$ en $+\infty$.

## Erreurs fréquentes
- Proposer une fonction qui n'est pas continue (des « créneaux ») alors que l'énoncé l'exige.
- Choisir des triangles de hauteur $n$ et de demi-base $\frac{1}{n^2}$ : l'aire vaut alors $\frac1n$ et la somme diverge.
- Conclure à la convergence par « la somme des aires est finie » sans invoquer la positivité et la croissance de $x \mapsto \int_0^x f$.
