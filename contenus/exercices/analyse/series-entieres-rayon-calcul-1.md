---
id: series-entieres-rayon-calcul-1
type: calcul
titre: "Rayon et comportement au bord"
notions: [series-entieres-rayon]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [rayon-ensemble-de-convergence]
reponse: '\frac{1}{3}'
origine: lemme
relecture: a-relire
---

## Énoncé
On considère la série entière réelle $\displaystyle\sum_{n \geq 1} \frac{3^n + (-2)^n}{n}\, x^n$.

1. Détermine son rayon de convergence $R$.
2. Étudie la convergence en $x = R$ et en $x = -R$.

## Indices
1. Trouve un équivalent simple du coefficient $a_n = \frac{3^n + (-2)^n}{n}$.
2. Deux séries entières dont les coefficients sont équivalents ont le même rayon.
3. Au bord, sépare la série en deux séries dont tu connais la nature.

## Étape clé
Justifier $3^n + (-2)^n \sim 3^n$ (car $\left(-\frac23\right)^n \to 0$), puis traiter le bord en scindant la somme **après** avoir vérifié que l'une des deux séries converge.

## Corrigé
**1.** $a_n = \dfrac{3^n}{n}\left(1 + \left(-\dfrac23\right)^n\right)$ et $\left(-\frac23\right)^n \to 0$, donc $a_n \sim \dfrac{3^n}{n}$. Les séries $\sum a_n x^n$ et $\sum \frac{3^n}{n} x^n$ ont donc le même rayon. Pour la seconde, $\dfrac{3^{n+1}/(n+1)}{3^n/n} = \dfrac{3n}{n+1} \to 3$, d'où $R = \dfrac13$.

**2.** *En $x = \frac13$* : le terme général vaut $\dfrac{1}{n} + \dfrac{1}{n}\left(-\dfrac23\right)^n$. La série $\sum \frac1n \left(-\frac23\right)^n$ converge absolument ($\left|\cdot\right| \leq \left(\frac23\right)^n$), et $\sum \frac1n$ diverge : la somme d'une série convergente et d'une série divergente diverge. **Divergence en $\frac13$.**

*En $x = -\frac13$* : le terme général vaut $\dfrac{(-1)^n}{n} + \dfrac{1}{n}\left(\dfrac23\right)^n$. La série $\sum \frac{(-1)^n}{n}$ converge (critère des séries alternées) et $\sum \frac1n\left(\frac23\right)^n$ converge (majorée par $\left(\frac23\right)^n$). **Convergence en $-\frac13$** (non absolue).

Le rayon vaut donc $\frac13$ et le domaine de convergence réel est $\left[-\frac13, \frac13\right[$.

## Erreurs fréquentes
- Répondre « $R = \left[-\frac13, \frac13\right[$ » : le rayon est un nombre ; l'intervalle est le domaine de convergence.
- Prendre la limite du quotient $\frac{a_{n+1}}{a_n}$ sans équivalent : le calcul direct avec $(-2)^n$ est lourd et source d'erreurs de signe.
- Affirmer « converge en $\pm\frac13$ » ou « diverge en $\pm\frac13$ » sans étudier les deux bords séparément.
