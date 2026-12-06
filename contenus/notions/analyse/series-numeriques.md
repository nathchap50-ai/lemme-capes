---
id: series-numeriques
titre: "Séries numériques : convergence et premières propriétés"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[limite-suite]]"]
ouvre_sur: ["[[series-reference]]", "[[series-alternees]]"]
voir_aussi: ["[[suites-arithmetiques-geometriques]]", "[[operations-limites-suites]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $(u_n)_{n\in\mathbb{N}}$ une suite de nombres réels ou complexes. Pour $n\in\mathbb{N}$, on pose

$$
S_n=\sum_{k=0}^{n}u_k .
$$

La **série de terme général $u_n$**, notée $\sum u_n$, est la suite $(S_n)_{n\in\mathbb{N}}$ de ses **sommes partielles**. On dit que la série **converge** si la suite $(S_n)$ converge ; sa limite s'appelle alors la **somme** de la série et se note $\sum_{n=0}^{+\infty}u_n$. Sinon, la série **diverge**. Déterminer la **nature** d'une série, c'est dire si elle converge ou diverge.

Si $\sum u_n$ converge, de somme $S$, le **reste d'ordre $n$** est $R_n=S-S_n=\sum_{k=n+1}^{+\infty}u_k$ ; on a $R_n\to 0$.

Trois objets à ne pas confondre : la suite $(u_n)$, la série $\sum u_n$ (c'est-à-dire la suite $(S_n)$) et, quand elle existe, la somme $\sum_{n=0}^{+\infty}u_n$, qui est un nombre.

## Énoncé

1. **Condition nécessaire.** Si $\sum u_n$ converge, alors $u_n\to 0$. Par contraposée, si $(u_n)$ ne tend pas vers $0$, la série diverge : on dit qu'elle **diverge grossièrement**.
2. **Linéarité.** Si $\sum u_n$ et $\sum v_n$ convergent et $\lambda,\mu\in\mathbb{C}$, alors $\sum(\lambda u_n+\mu v_n)$ converge et sa somme vaut $\lambda\sum_{n=0}^{+\infty}u_n+\mu\sum_{n=0}^{+\infty}v_n$. Si $\sum u_n$ converge et $\sum v_n$ diverge, alors $\sum(u_n+v_n)$ diverge.
3. **Premiers termes.** Modifier un nombre fini de termes ne change pas la nature de la série (la somme, elle, peut changer).
4. **Lien suite-série (télescopage).** Une suite $(a_n)$ converge si et seulement si la série $\sum(a_{n+1}-a_n)$ converge, et dans ce cas $\sum_{n=0}^{+\infty}(a_{n+1}-a_n)=\lim a_n-a_0$.
5. **Cas complexe.** $\sum u_n$ converge si et seulement si $\sum \operatorname{Re}(u_n)$ et $\sum \operatorname{Im}(u_n)$ convergent.

## Hypothèses à vérifier

- **La condition nécessaire n'est pas suffisante.** $\ln\left(1+\frac1n\right)\to 0$, mais $\sum_{k=1}^{n}\ln\left(1+\frac1k\right)=\sum_{k=1}^{n}\big(\ln(k+1)-\ln k\big)=\ln(n+1)\to+\infty$ : la série diverge. De même pour la série harmonique $\sum\frac1n$ (voir la démonstration).
- **La linéarité demande que les deux séries convergent.** $\sum 1$ et $\sum(-1)$ divergent, leur somme terme à terme $\sum 0$ converge. Deux séries divergentes peuvent donc avoir une somme convergente ; on ne conclut rien dans ce cas.
- **Écrire $\sum_{n=0}^{+\infty}u_n$ suppose la convergence établie.** Avec $u_n=(-1)^n$, les sommes partielles valent $1,0,1,0,\dots$ : la série diverge. Les « calculs » $(1-1)+(1-1)+\dots=0$ et $1-(1-1)-(1-1)-\dots=1$ montrent qu'on ne peut pas regrouper librement les termes d'une série dont on n'a pas prouvé la convergence.

## Démonstration

**Condition nécessaire.** Pour $n\geq 1$, $u_n=S_n-S_{n-1}$. Si $S_n\to S$, alors $S_{n-1}\to S$, donc $u_n\to S-S=0$.

**Linéarité.** Les sommes partielles de $\sum(\lambda u_n+\mu v_n)$ valent $\lambda S_n+\mu T_n$, où $T_n=\sum_{k=0}^{n}v_k$ ; on conclut par les [[operations-limites-suites|opérations sur les limites]]. Si $\sum u_n$ converge et $\sum v_n$ diverge, et si $\sum(u_n+v_n)$ convergeait, alors $\sum v_n=\sum\big((u_n+v_n)-u_n\big)$ convergerait par linéarité : contradiction.

**Premiers termes.** Si $u_n=v_n$ pour $n\geq N$, alors pour $n\geq N$, $S_n-T_n=\sum_{k=0}^{N-1}(u_k-v_k)$ est une constante : $(S_n)$ et $(T_n)$ sont de même nature.

**Télescopage.** $\sum_{k=0}^{n}(a_{k+1}-a_k)=a_{n+1}-a_0$, qui converge si et seulement si $(a_n)$ converge.

**Divergence de la série harmonique.** Soit $H_n=\sum_{k=1}^{n}\frac1k$. Pour $n\geq1$,

$$
H_{2n}-H_n=\sum_{k=n+1}^{2n}\frac1k\geq n\cdot\frac{1}{2n}=\frac12 .
$$

Si $(H_n)$ convergeait vers $\ell$, la suite extraite $(H_{2n})$ convergerait aussi vers $\ell$ et $H_{2n}-H_n\to 0$, ce qui contredit la minoration. Donc $\sum\frac1n$ diverge, bien que $\frac1n\to 0$. Comme $(H_n)$ est croissante, on a même $H_n\to+\infty$.

## Exemples et contre-exemples

- **Série télescopique.** Pour $n\geq1$, $\frac{1}{n(n+1)}=\frac1n-\frac1{n+1}$, donc $\sum_{k=1}^{n}\frac{1}{k(k+1)}=1-\frac{1}{n+1}\to 1$ : la série converge et $\sum_{n=1}^{+\infty}\frac{1}{n(n+1)}=1$.
- **Série géométrique.** Pour $q\neq1$, $\sum_{k=0}^{n}q^k=\frac{1-q^{n+1}}{1-q}$ ; la série converge si et seulement si $|q|<1$, de somme $\frac{1}{1-q}$ (voir [[series-reference]]).
- **$\sum(-1)^n$** diverge grossièrement : son terme général ne tend pas vers $0$. Ses sommes partielles sont bornées et ne tendent pas vers $+\infty$ : une série divergente n'a pas forcément des sommes partielles qui tendent vers l'infini.
- **$\sum\frac{1}{n!}$** converge et a pour somme $e$ : la formule de Taylor avec reste intégral donne $e=\sum_{k=0}^{n}\frac1{k!}+\int_0^1\frac{(1-t)^n}{n!}e^t\,dt$, et le reste intégral est compris entre $0$ et $\frac{e}{(n+1)!}$ (voir [[taylor-reste-integral]]).

## Erreurs classiques

- **Confondre suite et série.** Le rapport du jury du CAPES bac+3 2026 (épreuve 1, exercice 2, question 3b) signale que cette confusion est « particulièrement fréquente » : montrer que $I_n\to0$ ne prouve pas la convergence de la série de terme général $I_n$.
- **Utiliser $\sum_{n=0}^{+\infty}u_n$ avant d'avoir établi la convergence** (même rapport) : manipuler des sommes infinies, les regrouper ou les comparer n'a de sens qu'une fois la convergence prouvée.
- **Croire qu'une série divergente a ses sommes partielles qui tendent vers $+\infty$.** C'est vrai pour une série à termes positifs (sommes partielles croissantes), faux en général : $\sum(-1)^n$.
- **Écrire $\sum(u_n+v_n)=\sum u_n+\sum v_n$ sans vérifier que les deux séries convergent.**
- **Mal gérer l'indice de départ** : $\sum_{n=1}^{+\infty}q^n=\frac{q}{1-q}$ et non $\frac{1}{1-q}$.

## À l'oral

**Bac+5.** Les séries ne sont pas au programme du lycée, mais leur germe y est : somme $1+q+\dots+q^n$ des termes d'une suite géométrique (première) et limite de $q^n$ (terminale). Dans la leçon 28 (suites numériques, limites), un exemple naturel est la limite de $1+q+\dots+q^n$ pour $|q|<1$, ou celle de $\sum_{k=1}^{n}\frac{1}{k(k+1)}$ par télescopage. Un développement possible, accessible en terminale : la divergence de $(H_n)$ par la minoration $H_{2n}-H_n\geq\frac12$ (raisonnement par l'absurde, leçon 42), avec un éclairage historique sur Nicole Oresme et le paradoxe d'Achille et la tortue (leçon 43). Il faut savoir dire au jury ce qu'est une série et pourquoi « $u_n\to0$ » ne suffit pas.

**Bac+3.** Comme notion mise en jeu, on attend : la définition par les sommes partielles, la condition nécessaire et sa démonstration, le contre-exemple de la série harmonique démontré, le lien suite-série, et la distinction claire entre $(u_n)$, $\sum u_n$ et $\sum_{n=0}^{+\infty}u_n$.

## Pour aller plus loin

Critère de Cauchy : $\sum u_n$ converge si et seulement si pour tout $\varepsilon>0$, il existe $N$ tel que pour tous $q>p\geq N$, $\left|\sum_{k=p+1}^{q}u_k\right|\leq\varepsilon$. La minoration $H_{2n}-H_n\geq\frac12$ montre exactement que $(H_n)$ n'est pas de Cauchy.
