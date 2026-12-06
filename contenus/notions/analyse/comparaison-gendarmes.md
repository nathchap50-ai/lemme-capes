---
id: comparaison-gendarmes
titre: "Théorèmes de comparaison et des gendarmes"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[limite-suite]]"]
ouvre_sur: []
voir_aussi: ["[[operations-limites-suites]]", "[[series-termes-positifs]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soient $(u_n)$, $(v_n)$, $(w_n)$ des suites réelles et $\ell$, $\ell'$ des réels.

1. **Passage à la limite dans une inégalité large.** Si $u_n \leq v_n$ à partir d'un certain rang, $u_n \to \ell$ et $v_n \to \ell'$, alors $\ell \leq \ell'$.
2. **Comparaison (limites infinies).** Si $u_n \leq v_n$ à partir d'un certain rang et $u_n \to +\infty$, alors $v_n \to +\infty$. Si $u_n \leq v_n$ à partir d'un certain rang et $v_n \to -\infty$, alors $u_n \to -\infty$.
3. **Théorème des gendarmes (d'encadrement).** Si $u_n \leq w_n \leq v_n$ à partir d'un certain rang et si $(u_n)$ et $(v_n)$ convergent vers **la même** limite $\ell$, alors $(w_n)$ converge et $w_n \to \ell$.
4. **Variante.** S'il existe une suite $(\varepsilon_n)$ de limite nulle telle que $|w_n - \ell| \leq \varepsilon_n$ à partir d'un certain rang, alors $w_n \to \ell$.

Les énoncés 2, 3 et 4 donnent l'**existence** de la limite ; l'énoncé 1 la suppose.

## Hypothèses à vérifier

- **Inégalités strictes : seule l'inégalité large passe à la limite.** $0 < \frac1n$ pour tout $n \geq 1$, mais les limites sont égales.
- **Même limite pour les deux gendarmes.** $-1 \leq (-1)^n \leq 1$ et $(-1)^n$ n'a pas de limite.
- **L'énoncé 1 ne prouve pas la convergence.** $(-1)^n \leq 1$ et $(1)$ converge, mais $((-1)^n)$ diverge.
- **Le bon sens de l'inégalité pour l'énoncé 2.** Il faut **minorer** par une suite qui tend vers $+\infty$ : $\frac1n \leq n$ et $n \to +\infty$ ne disent rien de $\frac1n$.
- **Manipuler les inégalités avec leurs conditions.** Multiplier une inégalité exige un argument de signe, composer par une fonction exige un argument de monotonie (rapport du jury bac+3 2026).

## Démonstration

**1.** La suite $(v_n - u_n)$ est positive à partir d'un certain rang et converge vers $\ell' - \ell$. Si l'on avait $\ell' - \ell < 0$, la suite $(v_n - u_n)$ serait strictement négative à partir d'un certain rang ([[limite-suite]], limite et signe), ce qui est absurde. Donc $\ell \leq \ell'$.

**2.** Soit $A \in \mathbb{R}$. Il existe $N_1$ tel que $u_n \geq A$ pour $n \geq N_1$, et $N_0$ tel que $u_n \leq v_n$ pour $n \geq N_0$. Pour $n \geq \max(N_0, N_1)$, $v_n \geq u_n \geq A$. Le second cas s'obtient en changeant les signes.

**3.** Soit $\varepsilon > 0$. Il existe $N_1$ tel que $u_n \geq \ell - \varepsilon$ pour $n \geq N_1$, $N_2$ tel que $v_n \leq \ell + \varepsilon$ pour $n \geq N_2$, et $N_0$ à partir duquel l'encadrement est vrai. Pour $n \geq \max(N_0, N_1, N_2)$,
$$
\ell - \varepsilon \leq u_n \leq w_n \leq v_n \leq \ell + \varepsilon, \quad\text{donc}\quad |w_n - \ell| \leq \varepsilon.
$$

**4.** C'est l'énoncé 3 appliqué à $\ell - \varepsilon_n \leq w_n \leq \ell + \varepsilon_n$.

## Exemples et contre-exemples

- $\dfrac{\sin n}{n} \to 0$ : pour $n \geq 1$, $\left|\frac{\sin n}{n}\right| \leq \frac1n$.
- $n + \sin n \to +\infty$ : $n + \sin n \geq n - 1$ et $n - 1 \to +\infty$.
- $\dfrac{n!}{n^n} \to 0$ : $\dfrac{n!}{n^n} = \dfrac1n \times \dfrac2n \times \cdots \times \dfrac nn$, et chaque facteur à partir du deuxième est dans $]0,1]$, donc $0 < \dfrac{n!}{n^n} \leq \dfrac1n$.
- $S_n = \displaystyle\sum_{k=1}^{n} \frac{n}{n^2 + k}$ : chacun des $n$ termes est compris entre $\frac{n}{n^2 + n}$ et $\frac{n}{n^2 + 1}$, donc $\dfrac{n^2}{n^2 + n} \leq S_n \leq \dfrac{n^2}{n^2 + 1}$ ; les deux bornes tendent vers $1$, donc $S_n \to 1$.
- Pour $x$ réel, $\dfrac{\lfloor nx \rfloor}{n} \to x$ : $nx - 1 < \lfloor nx \rfloor \leq nx$ donne $x - \frac1n < \frac{\lfloor nx \rfloor}{n} \leq x$.

## Erreurs classiques

- Conserver une inégalité stricte à la limite : « $u_n < 1$ pour tout $n$, donc $\lim u_n < 1$ ».
- Encadrer par deux suites de limites différentes et conclure quand même.
- Appliquer l'énoncé 1 pour obtenir une convergence : il faut connaître l'existence des deux limites avant d'écrire $\ell \leq \ell'$.
- Majorer une somme de $n$ termes qui tendent chacun vers $0$ en affirmant que la somme tend vers $0$ : $\sum_{k=1}^{n} \frac{k}{n^2} = \frac{n+1}{2n} \to \frac12$ (question du sujet bac+5 2026).
- Multiplier des inégalités sans vérifier les signes.

## À l'oral

- **Bac+5.** Leçon 28 (suites numériques, limites) : les théorèmes de comparaison viennent après les opérations, avec des exemples qui ne se traitent pas par opérations ($\frac{\sin n}{n}$, $n + \sin n$). Mêmes énoncés pour les fonctions en leçon 30, et utilisation en leçons 37-38 (limite d'une suite d'intégrales encadrée). Niveau : terminale. Développement possible : démonstration du théorème des gendarmes à partir de la définition, puis la limite de $\sum_{k=1}^{n} \frac{n}{n^2+k}$.
- **Bac+3, notion mise en jeu.** Énoncés précis (inégalité large, même limite, « à partir d'un certain rang »), démonstration de l'encadrement, et les contre-exemples $\frac1n > 0$ et $-1 \leq (-1)^n \leq 1$.

## Pour aller plus loin

Le même principe s'énonce avec les relations de comparaison : si $|w_n| \leq \varepsilon_n$ avec $\varepsilon_n \to 0$, alors $w_n = o(1)$ ([[relations-comparaison]]). Pour les séries, la comparaison exige des termes positifs ([[series-termes-positifs]]).
