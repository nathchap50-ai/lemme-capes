---
id: integrales-generalisees-positives-ce-1
type: contre-exemple
titre: "Intégrale convergente sur une demi-droite, intégrale du carré divergente"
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
Sur $]0,1]$, $f(t) = \frac{1}{\sqrt t}$ a une intégrale convergente et $f^2$ une intégrale divergente. On cherche la même chose sur $[1,+\infty[$.

1. Soit $f$ continue et positive sur $[1,+\infty[$, **bornée**, telle que $\int_1^{+\infty} f$ converge. Montre que $\int_1^{+\infty} f^2$ converge.
2. Construis une fonction $f$ continue et positive sur $[1,+\infty[$ telle que $\int_1^{+\infty} f$ converge et $\int_1^{+\infty} f^2$ diverge.

## Indices
1. Pour la question 1, compare $f^2$ à $Mf$, où $M$ majore $f$.
2. La question 1 impose que $f$ ne soit pas bornée : reprends les « triangles » de la fiche, de hauteur $n$.
3. Un triangle de hauteur $h$ et de demi-base $\delta$ a pour aire $h\delta$, et l'intégrale de son carré vaut $\frac{2h^2\delta}{3}$. Cherche $\delta$ pour que la première série converge et la seconde diverge.

## Étape clé
Choisir $h = n$ et $\delta = \frac{1}{n^3}$ : les aires $\frac{1}{n^2}$ forment une série convergente, tandis que les intégrales des carrés $\frac{2}{3n}$ forment une série divergente.

## Corrigé
**1.** Soit $M \geq 0$ tel que $0 \leq f \leq M$. Alors $0 \leq f^2 \leq Mf$ sur $[1,+\infty[$, et $\int_1^{+\infty} Mf$ converge : par comparaison de fonctions positives, $\int_1^{+\infty} f^2$ converge. Une fonction qui répond à la question 2 est donc nécessairement **non bornée**.

**2.** Pour $n \geq 2$, posons $\delta_n = \frac{1}{n^3}$ et $B_n = [n - \delta_n, n + \delta_n]$. Comme $\delta_n \leq \frac18$, ces intervalles sont deux à deux disjoints et inclus dans $[1,+\infty[$. On pose

$$
f(t) = n\left(1 - \frac{\lvert t - n\rvert}{\delta_n}\right) \text{ si } t \in B_n\ (n \geq 2), \qquad f(t) = 0 \text{ sinon.}
$$

*Continuité et positivité.* Sur $B_n$, $f$ est affine par morceaux, positive, nulle aux extrémités ; elle est nulle ailleurs.

*Intégrale de $f$.* Sur $B_n$, c'est l'aire d'un triangle : $n\,\delta_n = \frac{1}{n^2}$. La fonction $x \mapsto \int_1^x f$ est croissante ($f \geq 0$) et majorée par $\sum_{n \geq 2}\frac{1}{n^2}$ : $\int_1^{+\infty} f$ converge.

*Intégrale de $f^2$.* Par symétrie et avec $s = \lvert t - n\rvert$,

$$
\int_{B_n} f^2 = 2\int_0^{\delta_n} n^2\left(1 - \frac{s}{\delta_n}\right)^2\mathrm{d}s = 2n^2\left[-\frac{\delta_n}{3}\left(1 - \frac{s}{\delta_n}\right)^3\right]_0^{\delta_n} = \frac{2n^2\delta_n}{3} = \frac{2}{3n} .
$$

Pour $N \geq 2$, $[1, N+1] \supset B_2 \cup \dots \cup B_N$, et $f^2 \geq 0$, donc

$$
\int_1^{N+1} f^2 \geq \frac23\sum_{n=2}^{N}\frac1n \xrightarrow[N\to+\infty]{} +\infty .
$$

La fonction croissante $x \mapsto \int_1^x f^2$ n'est pas majorée : $\int_1^{+\infty} f^2$ diverge.

**À retenir.** Sur un intervalle borné, c'est l'explosion de $f$ en un point qui fait diverger $\int f^2$ ; sur une demi-droite, il faut des pics de plus en plus hauts et de plus en plus fins. Dans les deux cas, $f$ n'est pas bornée.

## Erreurs fréquentes
- Chercher une fonction de la forme $\frac{1}{t^\alpha}$ sur $[1,+\infty[$ : si $\int_1^{+\infty} \frac{\mathrm{d}t}{t^\alpha}$ converge ($\alpha > 1$), alors $\int_1^{+\infty} \frac{\mathrm{d}t}{t^{2\alpha}}$ converge aussi.
- Choisir des triangles de hauteur $1$ : $f$ est alors bornée, et la question 1 interdit la divergence de $\int f^2$.
- Conclure à la convergence par « la somme des aires est finie » sans invoquer la positivité et la croissance de $x \mapsto \int_1^x f$.
