---
id: loi-grands-nombres
titre: "Loi faible des grands nombres"
domaine: probabilites-statistiques
programmes: [licence, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[inegalite-bienayme-tchebychev]]", "[[variables-independantes]]"]
ouvre_sur: []
voir_aussi: ["[[echantillonnage]]", "[[simulation-aleatoire]]", "[[loi-binomiale]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

**Loi faible des grands nombres.** Soit $(X_n)_{n\geq 1}$ une suite de variables aléatoires **indépendantes, de même loi**, admettant une espérance $\mu$ et une variance $\sigma^2$. On pose $M_n=\dfrac{X_1+\dots+X_n}{n}$. Alors, pour tout $\varepsilon>0$,
$$
P\big(|M_n-\mu|\geq\varepsilon\big)\xrightarrow[n\to+\infty]{}0.
$$
On dit que $(M_n)$ **converge en probabilité** vers $\mu$.

Preuve : $E(M_n)=\mu$ et, par indépendance, $V(M_n)=\frac{\sigma^2}{n}$ ; l'inégalité de [[inegalite-bienayme-tchebychev|Bienaymé-Tchebychev]] donne $P(|M_n-\mu|\geq\varepsilon)\leq\dfrac{\sigma^2}{n\varepsilon^2}$, qui tend vers $0$. L'hypothèse « deux à deux indépendantes » suffit pour cette preuve.

**Cas de Bernoulli.** Si les $X_i$ suivent $\mathcal{B}(p)$, $M_n$ est la fréquence de succès sur $n$ épreuves et $P(|M_n-p|\geq\varepsilon)\leq\dfrac{p(1-p)}{n\varepsilon^2}\leq\dfrac{1}{4n\varepsilon^2}$. C'est la justification de l'approche fréquentiste des probabilités.

## Exemples et contre-exemples

- Pièce équilibrée : pour garantir $P(|M_n-\frac12|\geq 0{,}01)\leq 0{,}05$ par cette majoration, il suffit que $\frac{1}{4n\times 10^{-4}}\leq 0{,}05$, soit $n\geq 50\,000$.
- Sans indépendance, le résultat tombe : si $X_1\sim\mathcal{B}(\frac12)$ et $X_n=X_1$ pour tout $n$, alors $M_n=X_1$ et $P(|M_n-\frac12|\geq\frac14)=1$ pour tout $n$.
- La loi faible ne dit **pas** que $M_n$ finit par être égale à $\mu$, ni que les écarts se « compensent » à court terme.

## Erreurs classiques

- Croire qu'après une série de « pile », « face » devient plus probable (illusion du joueur) : les épreuves restent indépendantes ; c'est la proportion, pas l'écart absolu entre nombres de piles et de faces, qui se stabilise.
- Énoncer le théorème sans l'hypothèse d'indépendance ou de même loi (ou au moins de même espérance et variances bornées).
- Confondre convergence en probabilité et convergence de la suite des valeurs $M_n(\omega)$.

## À l'oral

Leçon 03 et leçon 05 (lien entre fréquence et probabilité) ; leçon 43 (Jacques Bernoulli, *Ars conjectandi*, 1713). En terminale (spécialité), la loi faible des grands nombres est démontrée à partir de l'inégalité de concentration ; au collège et en seconde, elle est approchée par la stabilisation des fréquences dans des simulations.
