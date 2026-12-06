---
id: espaces-probabilises-generaux
titre: "Espaces probabilisés : tribu et sigma-additivité"
domaine: probabilites-statistiques
programmes: [licence]
profils: [capes-ext-bac3-2027]
prerequis: ["[[espaces-probabilises-finis]]"]
ouvre_sur: []
voir_aussi: ["[[ensembles-denombrables]]", "[[series-termes-positifs]]", "[[variables-discretes]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $\Omega$ un ensemble non vide.

- Une **tribu** sur $\Omega$ est une partie $\mathcal{A}$ de $\mathcal{P}(\Omega)$ telle que : $\Omega\in\mathcal{A}$ ; $\mathcal{A}$ est stable par passage au complémentaire ; $\mathcal{A}$ est stable par réunion dénombrable (si $A_n\in\mathcal{A}$ pour tout $n\in\mathbb{N}$, alors $\bigcup_{n}A_n\in\mathcal{A}$). Les éléments de $\mathcal{A}$ sont les **événements**.
- Une **probabilité** sur $(\Omega,\mathcal{A})$ est une application $P:\mathcal{A}\to[0,1]$ telle que $P(\Omega)=1$ et, pour toute suite $(A_n)_{n\in\mathbb{N}}$ d'événements deux à deux incompatibles,
  $$
  P\Big(\bigcup_{n=0}^{+\infty}A_n\Big)=\sum_{n=0}^{+\infty}P(A_n)\qquad(\sigma\text{-additivité}).
  $$
  Le triplet $(\Omega,\mathcal{A},P)$ est un **espace probabilisé**.

Une tribu est aussi stable par intersection dénombrable, par réunion et intersection finies, et contient $\varnothing$.

## Énoncé

Soit $(\Omega,\mathcal{A},P)$ un espace probabilisé et $(A_n)_{n\in\mathbb{N}}$ une suite d'événements.

1. **Continuité croissante.** Si $A_n\subset A_{n+1}$ pour tout $n$, alors $P\big(\bigcup_n A_n\big)=\lim_{n\to+\infty}P(A_n)$.
2. **Continuité décroissante.** Si $A_{n+1}\subset A_n$ pour tout $n$, alors $P\big(\bigcap_n A_n\big)=\lim_{n\to+\infty}P(A_n)$.
3. **Sous-additivité.** $P\big(\bigcup_n A_n\big)\leq\sum_{n=0}^{+\infty}P(A_n)$ (le membre de droite pouvant valoir $+\infty$).
4. **Univers dénombrable.** Si $\Omega$ est fini ou dénombrable et $\mathcal{A}=\mathcal{P}(\Omega)$, une probabilité est entièrement déterminée par les $P(\{\omega\})$, qui sont positifs et de somme $1$.

## Exemples et contre-exemples

- On lance indéfiniment une pièce équilibrée. L'événement « ne jamais obtenir pile » est l'intersection décroissante des $B_n$ = « face aux $n$ premiers lancers », donc sa probabilité vaut $\lim_{n\to+\infty}2^{-n}=0$.
- Il n'existe pas de probabilité « uniforme » sur $\mathbb{N}$ (avec $\mathcal{A}=\mathcal{P}(\mathbb{N})$) : si $P(\{n\})=c$ pour tout $n$, la $\sigma$-additivité donne $1=\sum_n c$, impossible pour $c=0$ comme pour $c>0$.

## Erreurs classiques

- Passer à la limite dans $P(A_n)$ sans vérifier la monotonie de la suite d'événements.
- Confondre « de probabilité nulle » et « impossible » : dans l'exemple ci-dessus, « ne jamais obtenir pile » est non vide mais de probabilité nulle (événement négligeable).
- Croire qu'on peut toujours prendre $\mathcal{A}=\mathcal{P}(\Omega)$ : pour $\Omega=\mathbb{R}$ et les lois à densité, ce n'est pas possible ; on prend la tribu borélienne.

## À l'oral

Oral 1 bac+3 : notion mise en jeu dès qu'un exercice fait intervenir une infinité d'épreuves (temps d'attente, loi géométrique). Le jury attend que l'on sache justifier un passage à la limite par la continuité monotone.
