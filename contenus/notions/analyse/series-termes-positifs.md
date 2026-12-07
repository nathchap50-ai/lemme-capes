---
id: series-termes-positifs
titre: "Séries à termes positifs : comparaison"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[series-reference]]", "[[relations-comparaison]]"]
ouvre_sur: ["[[comparaison-serie-integrale]]", "[[series-absolument-convergentes]]", "[[regle-de-dalembert]]"]
voir_aussi: ["[[limite-monotone-suites]]", "[[equivalents-usuels]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soient $(u_n)$ et $(v_n)$ deux suites **réelles positives** (au moins à partir d'un certain rang). On note $S_n=\sum_{k=0}^{n}u_k$.

1. **Sommes partielles.** La suite $(S_n)$ est croissante. La série $\sum u_n$ converge si et seulement si $(S_n)$ est majorée ; sinon $S_n\to+\infty$.
2. **Comparaison.** Si $0\leq u_n\leq v_n$ à partir d'un certain rang :
   - si $\sum v_n$ converge, alors $\sum u_n$ converge ;
   - si $\sum u_n$ diverge, alors $\sum v_n$ diverge.
3. **Domination.** Si $v_n\geq0$, $u_n\geq0$ et $u_n=O(v_n)$ (en particulier si $u_n=o(v_n)$), et si $\sum v_n$ converge, alors $\sum u_n$ converge.
4. **Équivalents.** Si $v_n>0$ à partir d'un certain rang et $u_n\sim v_n$, alors $\sum u_n$ et $\sum v_n$ sont de même nature.

La méthode usuelle : trouver un équivalent ou une majoration simple du terme général, puis comparer à une [[series-reference|série de référence]] (géométrique ou de Riemann).

## Hypothèses à vérifier

- **Le signe, pour la comparaison.** Pour $n\geq1$, $-\frac1n\leq\frac1{n^2}$ et $\sum\frac1{n^2}$ converge, mais $\sum\left(-\frac1n\right)$ diverge. Ce contre-exemple figure dans le rapport du jury bac+3 2026.
- **Le signe constant, pour les équivalents.** Pour $n\geq2$, posons $v_n=\frac{(-1)^n}{\sqrt n}$ et $u_n=\frac{(-1)^n}{\sqrt n}+\frac1n$. Alors $\frac{u_n}{v_n}=1+\frac{(-1)^n}{\sqrt n}\to1$, donc $u_n\sim v_n$. Pourtant $\sum v_n$ converge (critère des [[series-alternees|séries alternées]], au programme bac+3 ; directement : par les accroissements finis, $0\leq\frac{1}{\sqrt{2k}}-\frac{1}{\sqrt{2k+1}}\leq\frac{1}{2(2k)^{3/2}}$, donc les sommes partielles d'indice impair convergent par comparaison, et celles d'indice pair aussi puisque $v_n\to0$) et $\sum u_n$ diverge (somme d'une série convergente et d'une série divergente).
- **Le sens de l'implication.** Si $0\leq u_n\leq v_n$ et $\sum u_n$ converge, on ne peut rien dire de $\sum v_n$ : $\frac{1}{n^2}\leq\frac1n$.
- **Les équivalents donnent la nature, pas la somme.** $\frac{1}{n(n+1)}\sim\frac1{n^2}$, mais $\sum_{n=1}^{+\infty}\frac{1}{n(n+1)}=1$ alors que $\sum_{n=1}^{+\infty}\frac1{n^2}=\frac{\pi^2}{6}$.

## Démonstration

**1.** $S_{n+1}-S_n=u_{n+1}\geq0$. Une suite croissante converge si et seulement si elle est majorée, et tend vers $+\infty$ sinon ([[limite-monotone-suites]]).

**2.** Les premiers termes ne changent pas la nature : on suppose $0\leq u_n\leq v_n$ pour tout $n$. Alors $S_n\leq T_n=\sum_{k=0}^{n}v_k$. Si $\sum v_n$ converge, $(T_n)$ est croissante de limite $T$, donc $T_n\leq T$ et $S_n\leq T$ : $(S_n)$ est majorée, $\sum u_n$ converge par le point 1. Le second point est la contraposée.

**3.** Il existe $M>0$ et $N$ tels que $0\leq u_n\leq Mv_n$ pour $n\geq N$. Comme $\sum Mv_n$ converge, on applique 2. Si $u_n=o(v_n)$, alors $u_n=O(v_n)$.

**4.** Comme $\frac{u_n}{v_n}\to1$, il existe $N$ tel que pour $n\geq N$, $v_n>0$ et $\frac12\leq\frac{u_n}{v_n}\leq\frac32$, soit $0<\frac12v_n\leq u_n\leq\frac32v_n$. La première inégalité et le point 2 montrent que si $\sum u_n$ converge, $\sum v_n$ converge ; la seconde montre la réciproque.

## Exemples et contre-exemples

- $\sum_{n\geq0}\frac{1}{n^2+1}$ converge : $0\leq\frac{1}{n^2+1}\leq\frac1{n^2}$ pour $n\geq1$.
- $\sum_{n\geq1}\sin\frac1n$ diverge : pour $n\geq1$, $\frac1n\in\,]0,\pi[$ donc $\sin\frac1n>0$, et $\sin\frac1n\sim\frac1n$.
- $\sum_{n\geq1}\ln\left(1+\frac1{n^2}\right)$ converge : terme positif, équivalent à $\frac1{n^2}$.
- $\sum n^2e^{-n}$ converge : $n^2e^{-n}=o\left(\frac1{n^2}\right)$ car $n^4e^{-n}\to0$ (croissances comparées).
- $\sum_{n\geq0}\frac1{n!}$ converge : pour $n\geq1$, $n!\geq2^{n-1}$, donc $0<\frac1{n!}\leq\frac{1}{2^{n-1}}$, terme d'une série géométrique convergente.

## Erreurs classiques

- **Comparer sans mentionner le signe.** Le rapport du jury bac+3 2026 (épreuve 1, exercice 2, question 3b) insiste : l'argument de comparaison « doit s'accompagner impérativement d'une précision sur le signe ».
- **Utiliser des équivalents pour une série de signe non constant** (voir le contre-exemple ci-dessus) : c'est l'erreur la plus fréquente dans l'étude des séries alternées.
- **Utiliser la comparaison à l'envers** : majorer par le terme d'une série divergente ne prouve rien.
- **Additionner des équivalents** pour obtenir un équivalent du terme général : $\frac1n+\frac1{n^2}-\frac1n$ n'est pas équivalent à $0$. Mieux vaut passer par un développement limité.

## À l'oral

**Bac+5.** Notion hors lycée, mais son moteur, le théorème de la limite monotone, est au programme de terminale. Dans la leçon 28 (suites numériques, limites) ou la leçon 33 (fonctions exponentielles), un exemple accessible : la suite $S_n=\sum_{k=0}^{n}\frac1{k!}$ est croissante et majorée par $1+\sum_{k=1}^{n}\frac{1}{2^{k-1}}<3$, donc converge. On y fait travailler une inégalité par récurrence ($n!\geq2^{n-1}$) et une somme géométrique. Le recul attendu : savoir dire pourquoi la positivité est indispensable.

**Bac+3.** Comme notion mise en jeu : énoncer et démontrer les théorèmes de comparaison (majoration, domination, équivalents), donner les contre-exemples sans hypothèse de signe, et montrer la démarche « équivalent puis série de référence » sur deux ou trois exemples.

## Pour aller plus loin

Si $u_n\sim v_n$ avec $v_n>0$ : en cas de convergence, les restes sont équivalents ($\sum_{k>n}u_k\sim\sum_{k>n}v_k$) ; en cas de divergence, les sommes partielles le sont. Par exemple $\sum_{k=1}^{n}\sin\frac1k\sim\ln n$.
