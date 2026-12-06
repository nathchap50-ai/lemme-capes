---
id: limite-monotone-suites
titre: "Théorème de la limite monotone"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[limite-suite]]", "[[borne-superieure]]"]
ouvre_sur: ["[[suites-adjacentes]]", "[[suites-recurrentes]]"]
voir_aussi: ["[[corps-des-reels]]", "[[series-termes-positifs]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

**Théorème de la limite monotone.** Soit $(u_n)_{n\in\mathbb{N}}$ une suite réelle croissante.

- Si $(u_n)$ est majorée, elle converge, et sa limite est $\ell = \sup\{u_n,\ n\in\mathbb{N}\}$ ; en particulier $u_n \leq \ell$ pour tout $n$.
- Si $(u_n)$ n'est pas majorée, elle tend vers $+\infty$.

De même, une suite décroissante minorée converge vers $\inf\{u_n,\ n\in\mathbb{N}\}$, et une suite décroissante non minorée tend vers $-\infty$.

**Conséquences.** Une suite monotone a toujours une limite, finie ou infinie. Une suite croissante converge si et seulement si elle est majorée. Les énoncés restent vrais si la monotonie n'a lieu qu'à partir d'un certain rang (la borne est alors celle des termes à partir de ce rang).

## Hypothèses à vérifier

- **Majorée.** $u_n = n$ est croissante et tend vers $+\infty$.
- **Monotone.** $(-1)^n$ est bornée et n'a pas de limite.
- **La limite n'est pas le majorant donné.** $u_n = 1 - \frac{1}{n+1}$ est croissante, majorée par $2$, et tend vers $1$. La limite est le **plus petit** majorant.
- **On travaille dans $\mathbb{R}$.** Les approximations décimales par défaut de $\sqrt2$ ($1$ ; $1{,}4$ ; $1{,}41$ ; $1{,}414$ ; …) forment une suite croissante de rationnels, majorée par $2$, sans limite dans $\mathbb{Q}$ : sa limite dans $\mathbb{R}$ est $\sqrt2$, irrationnel. Le théorème repose sur la propriété de la borne supérieure ([[borne-superieure]]).

## Démonstration

**Cas majoré.** L'ensemble $A = \{u_n,\ n\in\mathbb{N}\}$ est une partie non vide et majorée de $\mathbb{R}$ ; elle admet donc une borne supérieure $\ell$. Soit $\varepsilon > 0$. Le réel $\ell - \varepsilon$ n'est pas un majorant de $A$ (car $\ell$ est le plus petit), donc il existe $N$ tel que $u_N > \ell - \varepsilon$. Pour tout $n \geq N$, par croissance et parce que $\ell$ majore $A$,
$$
\ell - \varepsilon < u_N \leq u_n \leq \ell,
$$
donc $|u_n - \ell| \leq \varepsilon$. Ainsi $u_n \to \ell$.

**Cas non majoré.** Soit $A \in \mathbb{R}$. Comme $(u_n)$ n'est pas majorée, il existe $N$ tel que $u_N > A$. Pour $n \geq N$, $u_n \geq u_N > A$. Donc $u_n \to +\infty$.

**Cas décroissant.** On applique ce qui précède à $(-u_n)$.

## Exemples et contre-exemples

- $S_n = \displaystyle\sum_{k=1}^{n} \frac{1}{k^2}$ : croissante car $S_{n+1} - S_n = \frac{1}{(n+1)^2} > 0$. Pour $k \geq 2$, $\frac{1}{k^2} \leq \frac{1}{k(k-1)} = \frac{1}{k-1} - \frac1k$, donc par télescopage $S_n \leq 1 + 1 - \frac1n < 2$. La suite converge (sa limite est $\frac{\pi^2}{6}$, résultat d'Euler hors de portée de cette méthode).
- $H_n = \displaystyle\sum_{k=1}^{n} \frac1k$ : croissante et non majorée, car $H_{2n} - H_n = \sum_{k=n+1}^{2n} \frac1k \geq n \times \frac{1}{2n} = \frac12$, d'où $H_{2^m} \geq 1 + \frac m2$. Donc $H_n \to +\infty$.
- $u_0 = 1$, $u_{n+1} = \sqrt{2 + u_n}$ : par récurrence, $0 \leq u_n \leq u_{n+1} \leq 2$ pour tout $n$ (initialisation : $u_0 = 1 \leq u_1 = \sqrt3 \leq 2$ ; hérédité : on applique la fonction croissante $x \mapsto \sqrt{2 + x}$ à l'encadrement $u_n \leq u_{n+1} \leq 2$). La suite converge vers un réel $\ell \in [1, 2]$ qui vérifie $\ell = \sqrt{2 + \ell}$, d'où $\ell = 2$ (voir [[suites-recurrentes]]).

## Erreurs classiques

- « Croissante, donc convergente » sans la majoration ; c'est l'erreur de la réponse à analyser dans le sujet bac+3 2026 (épreuve 2).
- « Croissante et majorée par $M$, donc tend vers $M$ ».
- « Bornée, donc convergente » : il faut la monotonie.
- Oublier de citer le théorème, ou l'appliquer à une suite seulement monotone à partir d'un rang sans le dire.
- Annoncer la valeur de la limite par le théorème : il donne l'existence, pas la valeur. La valeur s'obtient ensuite (passage à la limite dans une relation, encadrement…).

## À l'oral

- **Bac+5.** Leçon 28 (suites numériques, limites) et surtout leçon 29 (suites $u_{n+1} = f(u_n)$), dont c'est l'outil principal : montrer monotonie et bornes, puis identifier la limite comme point fixe. Niveau : terminale, où le théorème de convergence monotone est admis et où « une suite croissante non majorée tend vers $+\infty$ » fait partie des démonstrations à connaître. Développement possible : la démonstration par la borne supérieure, en expliquant pourquoi elle échoue dans $\mathbb{Q}$.
- **Bac+3, notion mise en jeu.** Énoncé complet, démonstration à partir de la borne supérieure, contre-exemples sur chaque hypothèse ; lien avec les [[suites-adjacentes]].

## Pour aller plus loin

Le théorème de la limite monotone est équivalent à la propriété de la borne supérieure (on parle de complétude de $\mathbb{R}$, voir [[corps-des-reels]]). Il fonde le théorème des suites adjacentes et, pour les séries à termes positifs, le critère « convergente si et seulement si les sommes partielles sont majorées » ([[series-termes-positifs]]).
