---
id: regle-de-dalembert
titre: "Règle de d'Alembert"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[series-termes-positifs]]"]
ouvre_sur: ["[[series-entieres-rayon]]"]
voir_aussi: ["[[series-reference]]", "[[series-absolument-convergentes]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $(u_n)$ une suite de réels **strictement positifs** (à partir d'un certain rang) telle que

$$
\frac{u_{n+1}}{u_n}\xrightarrow[n\to+\infty]{}\ell\in[0,+\infty[\ \text{ou}\ \ell=+\infty .
$$

- Si $\ell<1$, la série $\sum u_n$ converge.
- Si $\ell>1$ (y compris $\ell=+\infty$), la série $\sum u_n$ diverge grossièrement (et même $u_n\to+\infty$).
- Si $\ell=1$, on ne peut pas conclure.

**Version complexe.** Si $(u_n)$ est une suite complexe non nulle à partir d'un certain rang et si $\left|\frac{u_{n+1}}{u_n}\right|\to\ell$, alors $\sum u_n$ converge absolument si $\ell<1$ et diverge grossièrement si $\ell>1$.

La règle compare $\sum u_n$ à une [[series-reference|série géométrique]] ; elle est adaptée aux termes contenant des factorielles ou des puissances $n$-ièmes, et sert à calculer des [[series-entieres-rayon|rayons de convergence]]. Elle n'est pas nommée explicitement dans les programmes du concours, mais fait partie du cours de licence sur les séries.

## Hypothèses à vérifier

- **Une limite, pas seulement une inégalité.** Pour $u_n=\frac1n$ ($n\geq1$), $\frac{u_{n+1}}{u_n}=\frac{n}{n+1}<1$ pour tout $n$, et pourtant $\sum\frac1n$ diverge. Il faut une constante $q<1$ telle que $\frac{u_{n+1}}{u_n}\leq q$ à partir d'un certain rang ; la limite $\ell<1$ la fournit.
- **Le cas $\ell=1$ est indécidable.** Pour toute série de Riemann, $\frac{u_{n+1}}{u_n}=\left(\frac{n}{n+1}\right)^\alpha\to1$ : $\sum\frac1n$ diverge, $\sum\frac1{n^2}$ converge.
- **La limite peut ne pas exister.** Pour $u_n=\frac{2+(-1)^n}{2^n}$, le rapport vaut $\frac16$ pour $n$ pair et $\frac32$ pour $n$ impair : la règle ne s'applique pas. Pourtant $0<u_n\leq\frac{3}{2^n}$, donc $\sum u_n$ converge.
- **Termes non nuls.** Le quotient n'a de sens que si $u_n\neq0$ ; pour une série de signe quelconque, on raisonne sur $|u_n|$ (version complexe).

## Démonstration

**Cas $\ell<1$.** Posons $q=\frac{1+\ell}{2}$, de sorte que $\ell<q<1$. Comme $\frac{u_{n+1}}{u_n}\to\ell<q$, il existe $N$ tel que pour $n\geq N$, $u_n>0$ et $\frac{u_{n+1}}{u_n}\leq q$, soit $u_{n+1}\leq qu_n$. Par récurrence, $0<u_n\leq u_Nq^{n-N}$ pour $n\geq N$. La série géométrique $\sum u_Nq^{-N}q^n$ converge car $0<q<1$ ; par comparaison de [[series-termes-positifs|séries à termes positifs]], $\sum u_n$ converge.

**Cas $\ell>1$.** Choisissons $q$ avec $1<q<\ell$ (par exemple $q=\frac{1+\ell}{2}$ si $\ell$ est fini, $q=2$ si $\ell=+\infty$). Il existe $N$ tel que pour $n\geq N$, $u_n>0$ et $u_{n+1}\geq qu_n$. Alors $u_n\geq u_Nq^{n-N}\to+\infty$ : le terme général ne tend pas vers $0$, la série diverge grossièrement.

**Version complexe.** On applique ce qui précède à la suite positive $(|u_n|)$ : si $\ell<1$, $\sum|u_n|$ converge ; si $\ell>1$, $|u_n|\to+\infty$.

## Exemples et contre-exemples

- $\sum\frac{n!}{n^n}$ converge : $\frac{u_{n+1}}{u_n}=\frac{(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^n}{n!}=\left(\frac{n}{n+1}\right)^n=\left(1+\frac1n\right)^{-n}\to e^{-1}<1$.
- Pour tout $z\in\mathbb{C}^*$, $\sum\frac{z^n}{n!}$ converge absolument : $\left|\frac{u_{n+1}}{u_n}\right|=\frac{|z|}{n+1}\to0$.
- $\sum\frac{2^n}{n^2}$ diverge grossièrement : $\frac{u_{n+1}}{u_n}=2\left(\frac{n}{n+1}\right)^2\to2$.
- Pour $x>0$ et $k\in\mathbb{N}$, $\sum n^kx^n$ : le rapport tend vers $x$ ; convergence si $x<1$, divergence si $x>1$, et pour $x=1$ la règle ne conclut pas (mais $n^k\geq1$ ne tend pas vers $0$ : divergence grossière).

## Erreurs classiques

- **Conclure à partir de « $\frac{u_{n+1}}{u_n}<1$ pour tout $n$ »** : c'est vrai pour $\frac1n$, dont la série diverge.
- **Conclure quand $\ell=1$**, dans un sens ou dans l'autre.
- **Appliquer la règle à une série de Riemann** : elle échoue toujours ($\ell=1$) ; il faut la comparaison ou le critère de Riemann.
- **Oublier les valeurs absolues** pour une série de signe variable, ou oublier de vérifier que les termes ne s'annulent pas.
- **Mal simplifier le quotient** : $\frac{(n+1)!}{n!}=n+1$, $\frac{(n+1)^{n+1}}{n^n}=(n+1)\left(\frac{n+1}{n}\right)^n$.

## À l'oral

**Bac+5.** Notion hors lycée. Son idée se travaille pourtant en terminale dans la leçon 28 (suites numériques, limites) ou la leçon 29 (suites $u_{n+1}=f(u_n)$) : si $0\leq u_{n+1}\leq\frac12u_n$ pour tout $n$, alors $0\leq u_n\leq\frac{u_0}{2^n}$ et $u_n\to0$ par encadrement. Le recul attendu : savoir dire pourquoi « $u_{n+1}<u_n$ » ne suffit pas et pourquoi il faut un rapport majoré par une constante $q<1$.

**Bac+3.** La règle intervient surtout dans le calcul du rayon de convergence d'une série entière (le sujet 2026 demandait le rayon de la série de l'exponentielle). Comme notion mise en jeu, on attend l'énoncé avec le cas douteux $\ell=1$ illustré par les séries de Riemann, la démonstration par comparaison géométrique, et un exemple avec factorielles.

## Pour aller plus loin

La règle de Cauchy utilise $\sqrt[n]{u_n}\to\ell$ avec les mêmes conclusions ; elle s'applique dès que la règle de d'Alembert s'applique (si $\frac{u_{n+1}}{u_n}\to\ell$, alors $\sqrt[n]{u_n}\to\ell$), mais la réciproque est fausse : pour $u_n=\frac{2+(-1)^n}{2^n}$, $\sqrt[n]{u_n}\to\frac12$.
