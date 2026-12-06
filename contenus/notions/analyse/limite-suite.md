---
id: limite-suite
titre: "Limite d'une suite réelle"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[suites-generalites]]", "[[valeur-absolue-intervalles]]"]
ouvre_sur: ["[[operations-limites-suites]]", "[[comparaison-gendarmes]]", "[[limite-monotone-suites]]", "[[suites-extraites]]", "[[suites-complexes]]", "[[limite-fonction]]", "[[relations-comparaison]]", "[[series-numeriques]]", "[[convergence-simple-uniforme]]"]
voir_aussi: ["[[caracterisation-sequentielle]]", "[[quantificateurs]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $(u_n)_{n\in\mathbb{N}}$ une suite réelle et $\ell \in \mathbb{R}$.

- $(u_n)$ **converge vers $\ell$** si
  $$
  \forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \geq N,\ |u_n - \ell| \leq \varepsilon.
  $$
  On écrit alors $\lim\limits_{n\to+\infty} u_n = \ell$ ou $u_n \xrightarrow[n\to+\infty]{} \ell$. Une suite est **convergente** s'il existe un réel $\ell$ vers lequel elle converge, **divergente** sinon.
- $(u_n)$ **tend vers $+\infty$** si $\forall A \in \mathbb{R},\ \exists N \in \mathbb{N},\ \forall n \geq N,\ u_n \geq A$ ; vers $-\infty$ si $\forall A,\ \exists N,\ \forall n \geq N,\ u_n \leq A$.

Le rang $N$ dépend de $\varepsilon$ (ou de $A$). Une suite qui tend vers $\pm\infty$ est divergente ; une suite divergente peut n'avoir aucune limite, comme $(-1)^n$.

Formulation de terminale : $(u_n)$ converge vers $\ell$ si tout intervalle ouvert contenant $\ell$ contient tous les termes de la suite à partir d'un certain rang ; $(u_n)$ tend vers $+\infty$ si tout intervalle $]A, +\infty[$ contient tous les termes à partir d'un certain rang.

## Énoncé

1. **Unicité.** Si $(u_n)$ converge vers $\ell$ et vers $\ell'$, alors $\ell = \ell'$.
2. **Une suite convergente est bornée.** La réciproque est fausse.
3. **Limite et signe.** Si $u_n \to \ell$ et $\ell > a$, alors $u_n > a$ à partir d'un certain rang. En particulier, une suite de limite strictement positive est strictement positive à partir d'un certain rang.
4. $u_n \to \ell$ si et seulement si $|u_n - \ell| \to 0$.
5. **Limites de référence.** Pour tout entier $k \geq 1$, $\frac{1}{n^k} \to 0$ et $\frac{1}{\sqrt n} \to 0$ ; $n^k \to +\infty$ et $\sqrt n \to +\infty$.

## Hypothèses à vérifier

- **Ordre des quantificateurs.** « $\exists N,\ \forall \varepsilon > 0,\ \forall n \geq N,\ |u_n - \ell| \leq \varepsilon$ » impose $u_n = \ell$ pour tout $n \geq N$ : c'est la définition d'une suite stationnaire, pas d'une suite convergente.
- **Réciproque de 2.** $(-1)^n$ est bornée et n'a pas de limite.
- **Inégalité stricte dans 3.** Pour $\ell = a$, la conclusion tombe : $u_n = \frac{(-1)^n}{n}$ tend vers $0$ et prend une infinité de valeurs négatives.
- **Le passage aux inégalités larges va dans l'autre sens.** Si $u_n > 0$ pour tout $n$ et $u_n \to \ell$, on obtient seulement $\ell \geq 0$ ($u_n = \frac1n$) ; voir [[comparaison-gendarmes]].

## Démonstration

**1.** Par l'absurde, supposons $\ell \neq \ell'$ et posons $\varepsilon = \frac{|\ell - \ell'|}{3} > 0$. Il existe $N_1$ tel que $|u_n - \ell| \leq \varepsilon$ pour $n \geq N_1$, et $N_2$ tel que $|u_n - \ell'| \leq \varepsilon$ pour $n \geq N_2$. Pour $n = \max(N_1, N_2)$, l'inégalité triangulaire donne $|\ell - \ell'| \leq |\ell - u_n| + |u_n - \ell'| \leq 2\varepsilon = \frac23 |\ell - \ell'|$, ce qui est absurde puisque $|\ell - \ell'| > 0$.

**2.** Avec $\varepsilon = 1$, il existe $N$ tel que pour $n \geq N$, $|u_n - \ell| \leq 1$, donc $|u_n| \leq |\ell| + 1$. Il reste un nombre **fini** de termes $u_0, \dots, u_{N-1}$ : en posant $M = \max\big(|u_0|, \dots, |u_{N-1}|, |\ell| + 1\big)$, on a $|u_n| \leq M$ pour tout $n$.

**3.** Avec $\varepsilon = \frac{\ell - a}{2} > 0$, il existe $N$ tel que pour $n \geq N$, $u_n \geq \ell - \varepsilon = \frac{\ell + a}{2} > a$.

**4.** $|u_n - \ell| = \big||u_n - \ell| - 0\big|$ : les deux définitions s'écrivent de la même façon.

**5.** Pour $\frac1n$ : soit $\varepsilon > 0$ ; par la propriété d'Archimède ([[propriete-archimede-partie-entiere]]), il existe un entier $N \geq 1$ tel que $N > \frac1\varepsilon$, et alors pour $n \geq N$, $0 < \frac1n \leq \frac1N < \varepsilon$. Pour $n^k$ : soit $A \in \mathbb{R}$ ; pour $n \geq \max(1, A)$, $n^k \geq n \geq A$. Les autres se traitent de même ou s'en déduisent ([[operations-limites-suites]]).

## Exemples et contre-exemples

- $u_n = \frac{n+1}{n+2}$ : $|u_n - 1| = \frac{1}{n+2}$. Pour $\varepsilon > 0$, tout entier $N \geq \frac1\varepsilon$ convient, car $\frac{1}{n+2} < \frac1n \leq \varepsilon$ pour $n \geq N$. Donc $u_n \to 1$.
- $u_n = \frac{(-1)^n}{n}$ ($n \geq 1$) : $|u_n| = \frac1n \to 0$, donc $u_n \to 0$ ; les termes changent de signe à chaque rang. Une suite à signes alternés peut converger, mais seulement vers $0$.
- $u_n = (-1)^n + \frac1n$ ($n \geq 1$) : bornée, sans limite. Si elle convergeait vers $\ell$, alors $(-1)^n = u_n - \frac1n$ convergerait aussi vers $\ell$, et $|(-1)^{n+1} - (-1)^n| = 2$ ne pourrait pas tendre vers $0$.
- $u_0 = 3$, $u_{n+1} = -4u_n$ : $u_n = 3(-4)^n$, $|u_n| \to +\infty$ mais la suite ne tend pas vers $+\infty$ (ses termes d'indice impair sont négatifs).

## Erreurs classiques

- Écrire $\lim u_n$ avant d'avoir établi l'existence de la limite : le rapport du jury 2025 précise que c'est pénalisé.
- Penser qu'une suite à signes alternés ne peut pas avoir de limite finie (rapport 2025, question 10 de l'épreuve 1).
- Échanger les quantificateurs dans la définition, ou prendre un $N$ qui dépend de $n$.
- Dans la preuve de « convergente $\Rightarrow$ bornée », oublier les premiers termes : la définition ne contrôle $u_n$ qu'à partir du rang $N$. Le rapport bac+5 2026 note que cette démonstration, bien que classique, est souvent mal conduite.
- Confondre « divergente » et « tend vers l'infini ».

## À l'oral

- **Bac+5.** C'est le cœur de la leçon 28 (suites numériques, limites) : définition de terminale par les intervalles, puis exemples de référence, unicité, lien avec le caractère borné. Elle sert aussi dans les leçons 29 (une limite finie est un point fixe), 30 (caractérisation séquentielle, voir [[caracterisation-sequentielle]]) et 42 (raisonnement par l'absurde pour l'unicité). Développement possible : unicité de la limite et « toute suite convergente est bornée », en montrant comment la définition avec $\varepsilon$ se lit sur un dessin.
- **Bac+3, notion mise en jeu.** Définition quantifiée et sa négation, exemples traités avec $\varepsilon$ (trouver explicitement $N$), contre-exemples : suite bornée divergente, suite alternée convergente.

## Pour aller plus loin

La négation de « $(u_n)$ converge vers $\ell$ » est « $\exists \varepsilon > 0,\ \forall N,\ \exists n \geq N,\ |u_n - \ell| > \varepsilon$ » : une infinité de termes restent loin de $\ell$, ce qui fournit une suite extraite ([[suites-extraites]]). La même définition, avec $|\cdot|$ remplacé par le module, donne la convergence des [[suites-complexes]].
