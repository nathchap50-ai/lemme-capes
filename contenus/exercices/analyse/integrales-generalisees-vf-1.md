---
id: integrales-generalisees-vf-1
type: vrai-faux
titre: "Intégrale convergente et limite de la fonction"
notions: [integrales-generalisees]
geste: rediger-preuve
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ une fonction continue sur $[0,+\infty[$. On suppose que $\displaystyle\int_0^{+\infty} f(t)\,\mathrm{d}t$ converge et que $f$ admet une limite $\ell \in \mathbb{R}$ en $+\infty$.

Assertion : « $\ell = 0$ ». Vrai ou faux ? Justifie.

## Indices
1. Raisonne par l'absurde en supposant $\ell > 0$.
2. Applique la définition de la limite avec $\varepsilon = \frac\ell2$.
3. Minore $\int_A^x f(t)\,\mathrm{d}t$ pour $x \geq A$ et fais tendre $x$ vers $+\infty$.

## Étape clé
Transformer l'information « $f(t) \to \ell > 0$ » en une minoration $f \geq \frac\ell2$ sur **tout** un intervalle $[A,+\infty[$, puis intégrer cette inégalité.

## Corrigé
L'assertion est **vraie**.

Supposons $\ell > 0$. Par définition de la limite avec $\varepsilon = \frac\ell2$, il existe $A \geq 0$ tel que pour tout $t \geq A$, $\lvert f(t) - \ell\rvert \leq \frac\ell2$, donc $f(t) \geq \frac\ell2$. Pour $x \geq A$, par croissance de l'intégrale sur le segment $[A,x]$,

$$
\int_0^x f(t)\,\mathrm{d}t = \int_0^A f(t)\,\mathrm{d}t + \int_A^x f(t)\,\mathrm{d}t \geq \int_0^A f(t)\,\mathrm{d}t + \frac\ell2(x - A).
$$

Le membre de droite tend vers $+\infty$ quand $x \to +\infty$, donc $\int_0^x f$ aussi : l'intégrale diverge, ce qui contredit l'hypothèse. Donc $\ell \leq 0$.

Si $\ell < 0$, on applique ce qui précède à $-f$, dont l'intégrale converge aussi et dont la limite $-\ell$ est strictement positive : contradiction. Finalement $\ell = 0$.

**Remarque.** L'hypothèse « $f$ admet une limite » est indispensable : il existe des fonctions continues positives dont l'intégrale sur $[0,+\infty[$ converge sans qu'elles tendent vers $0$ (voir la notion d'intégrales de fonctions positives).

## Erreurs fréquentes
- Répondre « vrai, car l'intégrale converge donc $f$ tend vers $0$ » : c'est le résultat, pas une preuve, et c'est faux sans l'hypothèse de limite.
- Écrire « $\int_0^{+\infty} \ell\,\mathrm{d}t$ diverge, donc $\int_0^{+\infty} f$ diverge » : il faut une inégalité sur un intervalle $[A,+\infty[$, pas une égalité « à l'infini ».
- Oublier le cas $\ell < 0$.
