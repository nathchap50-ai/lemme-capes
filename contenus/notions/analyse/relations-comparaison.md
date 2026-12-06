---
id: relations-comparaison
titre: "Relations de comparaison : négligeabilité, domination, équivalence"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[limite-fonction]]", "[[limite-suite]]"]
ouvre_sur: ["[[equivalents-usuels]]", "[[formule-taylor-young]]", "[[integrales-generalisees-positives]]", "[[series-termes-positifs]]"]
voir_aussi: ["[[puissances-croissances-comparees]]", "[[comparaison-gendarmes]]"]
origine: lemme
relecture: a-relire
---

## Définition

On compare deux suites réelles $(u_n)_{n\in\mathbb{N}}$ et $(v_n)_{n\in\mathbb{N}}$ quand $n \to +\infty$.

- **Négligeabilité.** $u_n = o(v_n)$ s'il existe une suite $(\varepsilon_n)$ de limite $0$ et un rang $N$ tels que $u_n = \varepsilon_n v_n$ pour tout $n \geq N$.
- **Domination.** $u_n = O(v_n)$ s'il existe une suite bornée $(b_n)$ et un rang $N$ tels que $u_n = b_n v_n$ pour tout $n \geq N$.
- **Équivalence.** $u_n \sim v_n$ si $u_n - v_n = o(v_n)$, c'est-à-dire s'il existe une suite $(h_n)$ de limite $1$ et un rang $N$ tels que $u_n = h_n v_n$ pour tout $n \geq N$.

**Caractérisation par le quotient.** Si $v_n \neq 0$ à partir d'un certain rang :

$$
u_n = o(v_n) \iff \frac{u_n}{v_n} \to 0, \qquad u_n = O(v_n) \iff \left(\frac{u_n}{v_n}\right) \text{ est bornée}, \qquad u_n \sim v_n \iff \frac{u_n}{v_n} \to 1.
$$

Pour deux fonctions $f$ et $g$ définies sur un intervalle $I$ et un point $a$ de $I$ ou extrémité de $I$ (éventuellement $\pm\infty$), les définitions sont les mêmes avec « pour tout $x \in I \cap V$, où $V$ est un voisinage de $a$ » à la place de « pour tout $n \geq N$ », et une fonction $\varepsilon$ de limite $0$ en $a$. On écrit $f(x) = o(g(x))$ quand $x \to a$, ou $f = o_a(g)$. **Le point $a$ fait partie de l'énoncé** : $x \sim x+1$ quand $x \to +\infty$, mais $x = o(x+1)$ quand $x \to 0$.

**Propriétés de calcul.**
- $\sim$ est une relation d'équivalence (réflexive, symétrique, transitive).
- $o$ et $O$ sont transitives ; $u_n = o(v_n)$ entraîne $u_n = O(v_n)$.
- Si $u_n \sim u'_n$ et $v_n \sim v'_n$, alors $u_n v_n \sim u'_n v'_n$, $\dfrac{u_n}{v_n} \sim \dfrac{u'_n}{v'_n}$ (dénominateurs non nuls) et $u_n^{\alpha} \sim {u'_n}^{\alpha}$ pour un réel $\alpha$ **fixé** (termes strictement positifs).
- Si $u_n \sim v_n$ et $v_n \to \ell \in \overline{\mathbb{R}}$, alors $u_n \to \ell$. Deux suites équivalentes ont le même signe à partir d'un certain rang.
- Pour $\ell$ réel **non nul**, $u_n \to \ell \iff u_n \sim \ell$. En revanche $u_n \sim 0$ signifie que $u_n = 0$ à partir d'un certain rang.

## Hypothèses à vérifier

- **Le quotient demande $v_n \neq 0$.** La définition par $(\varepsilon_n)$ reste valable quand $v_n$ s'annule ; le quotient, non. Si $v_n = 0$ pour une infinité d'indices, $u_n = o(v_n)$ force $u_n = 0$ pour ces indices.
- **Même limite ne veut pas dire équivalent.** $n$ et $n^2$ tendent vers $+\infty$, $\frac1n$ et $\frac1{n^2}$ tendent vers $0$, sans être équivalentes : $\frac{n}{n^2} \to 0$. Ce n'est vrai que pour une limite réelle non nulle.
- **Somme : il faut un signe commun.** Si $u_n \sim u'_n$ et $v_n \sim v'_n$ avec $u'_n > 0$ et $v'_n > 0$, alors $u_n + v_n \sim u'_n + v'_n$. Sans signe : $n+1 \sim n$ et $-n \sim -n$, mais $(n+1) + (-n) = 1$ n'est pas équivalent à $n + (-n) = 0$.
- **Composition : interdite en général.** $n + 1 \sim n$, mais $\frac{e^{n+1}}{e^n} = e$ : $e^{n+1} \not\sim e^n$. Pour l'exponentielle, il faut $u_n - v_n \to 0$.
- **Exposant fixé.** $1 + \frac1n \sim 1$, mais $\left(1 + \frac1n\right)^n \to e$ alors que $1^n = 1$ : l'exposant ne doit pas dépendre de $n$.

## Démonstration

**$\sim$ est une relation d'équivalence.** Réflexivité : $h_n = 1$. Symétrie : si $u_n = h_n v_n$ pour $n \geq N$ avec $h_n \to 1$, il existe $N' \geq N$ tel que $h_n \geq \frac12$ pour $n \geq N'$ ; alors $v_n = \frac{1}{h_n} u_n$ et $\frac1{h_n} \to 1$ ([[operations-limites-suites]]). Transitivité : si $u_n = h_n v_n$ et $v_n = k_n w_n$, alors $u_n = (h_n k_n) w_n$ et $h_n k_n \to 1$.

**Produit.** Si $u_n = h_n u'_n$ et $v_n = k_n v'_n$, alors $u_n v_n = (h_n k_n) u'_n v'_n$ avec $h_n k_n \to 1$.

**Limite.** Si $u_n = h_n v_n$ avec $h_n \to 1$ et $v_n \to \ell$, le produit tend vers $\ell$, y compris pour $\ell = \pm\infty$ car $h_n \to 1 > 0$. Le signe : pour $n$ assez grand, $h_n > 0$, donc $u_n$ et $v_n$ ont le même signe.

**Somme de termes positifs.** Soit $\varepsilon > 0$. Pour $n$ assez grand, $|u_n - u'_n| \leq \varepsilon u'_n$ et $|v_n - v'_n| \leq \varepsilon v'_n$, d'où, par l'inégalité triangulaire,

$$
\bigl|(u_n + v_n) - (u'_n + v'_n)\bigr| \leq \varepsilon\,(u'_n + v'_n).
$$

Comme $u'_n + v'_n > 0$, on obtient $\frac{u_n+v_n}{u'_n+v'_n} \to 1$. Le signe sert exactement à écrire $\varepsilon u'_n + \varepsilon v'_n = \varepsilon (u'_n + v'_n)$ sans valeur absolue autour de la somme.

## Exemples et contre-exemples

- **Polynômes.** Si $P(x) = a_p x^p + \dots + a_q x^q$ avec $p \leq q$, $a_p \neq 0$ et $a_q \neq 0$, alors $P(x) \sim a_q x^q$ en $+\infty$ et $P(x) \sim a_p x^p$ en $0$.
- **Croissances comparées** ([[puissances-croissances-comparees]]) : pour $\alpha > 0$ et $\beta > 0$, $(\ln n)^\beta = o(n^\alpha)$ et $n^\alpha = o(e^{n})$.
- **$n! = o(n^n)$** : $\frac{n!}{n^n} = \prod_{k=1}^{n} \frac{k}{n} \leq \frac1n$ pour $n \geq 1$.
- **Dominée sans être équivalente à un multiple** : $u_n = (2 + (-1)^n)\,n$ vérifie $u_n = O(n)$, car $1 \leq \frac{u_n}{n} \leq 3$, mais $\frac{u_n}{n}$ vaut alternativement $1$ et $3$ : $u_n$ n'est équivalente à $cn$ pour aucun réel $c$.
- **Deux suites incomparables** : $u_n = n^{(-1)^n}$ et $v_n = 1$. Ni $u_n = O(v_n)$ (les termes pairs valent $n$), ni $v_n = O(u_n)$ (les termes impairs valent $\frac1n$).

## Erreurs classiques

- **Écrire $u_n \sim 0$** pour dire que $u_n$ tend vers $0$. Cette écriture affirme que la suite est nulle à partir d'un certain rang.
- **Additionner des équivalents** : de $\sin x \sim x$ et $-x \sim -x$ en $0$, on ne tire pas $\sin x - x \sim 0$ (en réalité $\sin x - x \sim -\frac{x^3}{6}$).
- **Composer par une fonction** : $u_n \sim v_n$ n'entraîne ni $e^{u_n} \sim e^{v_n}$, ni $f(u_n) \sim f(v_n)$ pour $f$ quelconque.
- **Confondre « équivalent » et « différence de limite nulle ».** $n^2 + n \sim n^2$ alors que la différence tend vers $+\infty$ ; $\frac1n - \frac1{n^2} \to 0$ sans que $\frac1n \sim \frac1{n^2}$.
- **Simplifier des $o$** : $o(x) - o(x)$ n'est pas $0$, c'est encore un $o(x)$. Le symbole désigne une fonction inconnue, pas un nombre fixé.
- **Oublier le point** : une relation de comparaison sans « quand $x \to a$ » n'a pas de sens.

## À l'oral

Les symboles $o$, $O$ et $\sim$ ne figurent pas dans les programmes du lycée ; les croissances comparées de terminale ($\frac{e^x}{x} \to +\infty$, $\frac{\ln x}{x} \to 0$) en sont la trace.

- **Leçons 28 (suites numériques, limites) et 30 (limites de fonctions)** : ces notations servent au professeur pour organiser ses calculs et anticiper les formes indéterminées ; en classe, on les remplace par la factorisation du terme dominant ($n^2 + n = n^2(1 + \frac1n)$). Savoir le dire montre le recul attendu.
- **Leçons 33 et 34 (exponentielle, logarithme)** : les croissances comparées se prêtent à un développement (preuve de $\frac{e^x}{x} \to +\infty$ par l'inégalité $e^x \geq 1 + x$ appliquée à $\frac{x}{2}$).
- **Oral 1 bac+3** : attends-toi à donner les définitions avec $(\varepsilon_n)$, la caractérisation par le quotient et son hypothèse, puis à justifier par un contre-exemple que l'on ne somme pas et que l'on ne compose pas des équivalents.

## Pour aller plus loin

Pour des séries à termes positifs, deux termes généraux équivalents donnent des séries de même nature ([[series-termes-positifs]]) ; c'est l'usage principal des équivalents dans les sujets de concours. Voir aussi [[equivalents-usuels]].
