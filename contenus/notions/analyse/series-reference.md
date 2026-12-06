---
id: series-reference
titre: "Séries de référence : géométriques et de Riemann"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[series-numeriques]]"]
ouvre_sur: ["[[series-termes-positifs]]"]
voir_aussi: ["[[suites-arithmetiques-geometriques]]", "[[comparaison-serie-integrale]]", "[[sommes-de-riemann]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

**Séries géométriques.** Soit $q\in\mathbb{C}$. La série $\sum_{n\geq0}q^n$ converge si et seulement si $|q|<1$, et dans ce cas

$$
\sum_{n=0}^{+\infty}q^n=\frac{1}{1-q},\qquad\text{plus généralement}\qquad\sum_{n=n_0}^{+\infty}q^n=\frac{q^{n_0}}{1-q}\quad(n_0\in\mathbb{N}).
$$

En particulier, le reste d'ordre $n$ vaut $\sum_{k=n+1}^{+\infty}q^k=\frac{q^{n+1}}{1-q}$.

**Séries de Riemann.** Soit $\alpha\in\mathbb{R}$. La série $\sum_{n\geq1}\frac{1}{n^\alpha}$ converge si et seulement si $\alpha>1$.

Ces deux familles servent d'étalons : on détermine la nature d'une série à termes positifs en la comparant à l'une d'elles (voir [[series-termes-positifs]]).

## Hypothèses à vérifier

- **$|q|<1$ strictement.** Pour $q=1$, $\sum_{k=0}^{n}1=n+1\to+\infty$. Pour $q=-1$, le terme général $(-1)^n$ ne tend pas vers $0$. Pour $q=e^{i\theta}$, $|q^n|=1$ : divergence grossière.
- **L'exposant $\alpha$ est une constante.** Pour $n\geq1$, $u_n=\frac{1}{n^{1+1/n}}$ a un exposant strictement supérieur à $1$, et pourtant $\sum u_n$ diverge : $n^{1/n}=e^{\ln(n)/n}\to1$, donc $u_n=\frac{1}{n\cdot n^{1/n}}\sim\frac1n$, et la comparaison par équivalents de séries à termes positifs conclut à la divergence.
- **Indice de départ.** La série de Riemann commence à $n=1$ ; la somme géométrique dépend de $n_0$ : $\sum_{n=1}^{+\infty}\frac{1}{2^n}=1$, alors que $\sum_{n=0}^{+\infty}\frac{1}{2^n}=2$.

## Démonstration

**Géométrique.** Pour $q\neq1$, $\sum_{k=0}^{n}q^k=\frac{1-q^{n+1}}{1-q}$. Si $|q|<1$, $|q^{n+1}|=|q|^{n+1}\to0$, d'où la convergence vers $\frac1{1-q}$. Si $|q|\geq1$, $|q^n|\geq1$ pour tout $n$ : le terme général ne tend pas vers $0$, la série diverge grossièrement. La formule avec $n_0$ s'obtient en factorisant $q^{n_0}$.

**Riemann.** Notons $S_N=\sum_{n=1}^{N}\frac{1}{n^\alpha}$ ; la suite $(S_N)$ est croissante.

- Si $\alpha\leq0$, $\frac{1}{n^\alpha}\geq1$ : divergence grossière.
- Si $0<\alpha\leq1$, pour $n\geq1$, $n^\alpha\leq n$, donc $S_N\geq H_N=\sum_{n=1}^{N}\frac1n$. Comme $H_N\to+\infty$ (voir [[series-numeriques]]), $S_N\to+\infty$.
- Si $\alpha>1$, soit $n\geq2$. La fonction $t\mapsto t^{1-\alpha}$ est dérivable sur $[n-1,n]$, de dérivée $t\mapsto(1-\alpha)t^{-\alpha}$. Par le théorème des [[accroissements-finis]], il existe $c\in\,]n-1,n[$ tel que

$$
(n-1)^{1-\alpha}-n^{1-\alpha}=(\alpha-1)\,c^{-\alpha}\geq(\alpha-1)\,n^{-\alpha},
$$

car $c<n$ et $t\mapsto t^{-\alpha}$ est décroissante sur $]0,+\infty[$. Donc $\frac{1}{n^\alpha}\leq\frac{1}{\alpha-1}\left(\frac{1}{(n-1)^{\alpha-1}}-\frac{1}{n^{\alpha-1}}\right)$. En sommant de $n=2$ à $N$ (télescopage) :

$$
S_N\leq1+\frac{1}{\alpha-1}\left(1-\frac{1}{N^{\alpha-1}}\right)\leq1+\frac{1}{\alpha-1}=\frac{\alpha}{\alpha-1}.
$$

La suite $(S_N)$ est croissante et majorée, donc converge ([[limite-monotone-suites]]).

Une autre preuve, plus courante, passe par la [[comparaison-serie-integrale]] avec $t\mapsto t^{-\alpha}$.

## Exemples et contre-exemples

- $0{,}999\ldots=\sum_{n=1}^{+\infty}\frac{9}{10^n}=9\cdot\frac{1/10}{1-1/10}=1$.
- $\sum_{n\geq1}\frac{1}{n\sqrt n}$ converge ($\alpha=\frac32$) ; $\sum_{n\geq1}\frac1{\sqrt n}$ diverge ($\alpha=\frac12$).
- $\sum_{n=0}^{+\infty}\left(\frac{i}{2}\right)^n=\frac{1}{1-i/2}=\frac{4+2i}{5}$ : la formule vaut pour une raison complexe de module $<1$.
- $\sum_{n\geq1}\frac{1}{n^{1+1/n}}$ diverge (voir plus haut), bien que chaque exposant soit $>1$.
- On sait (Euler, 1735) que $\sum_{n=1}^{+\infty}\frac{1}{n^2}=\frac{\pi^2}{6}$ ; la majoration ci-dessus donne seulement $\sum_{n=1}^{+\infty}\frac1{n^2}\leq2$, ce qui est cohérent ($\frac{\pi^2}{6}\approx1{,}645$).

## Erreurs classiques

- **Confondre séries de Riemann et sommes de Riemann** : le rapport du jury bac+3 2026 (épreuve 1, exercice 2, question 5) le relève et demande de connaître précisément le critère $\alpha>1$.
- Énoncer « converge si $\alpha\geq1$ » : la série harmonique ($\alpha=1$) diverge.
- Appliquer le critère de Riemann à un exposant qui dépend de $n$.
- Oublier que la formule $\frac{1}{1-q}$ correspond à une somme commençant à $n=0$, ou l'utiliser avec $|q|\geq1$ (par exemple « $1+2+4+\dots=-1$ »).

## À l'oral

**Bac+5.** La série géométrique se prépare au lycée : en première, somme $1+q+\dots+q^n$ ; en terminale, limite de $q^n$, d'où la limite de $1+q+\dots+q^n$ pour $-1<q<1$. Elle trouve sa place dans la leçon 28 (suites numériques, limites), dans la leçon 40 (modèles d'évolution, par exemple une dose de médicament répétée dont la quantité résiduelle tend vers une limite), et dans la leçon 43 (approche historique : paradoxe de Zénon, problème de Bâle). L'écriture $0{,}999\ldots=1$ est un bon exemple pour discuter du sens d'une somme infinie. Les séries de Riemann sont hors lycée ; elles nourrissent le recul : savoir pourquoi $\sum\frac1n$ diverge et $\sum\frac1{n^2}$ converge.

**Bac+3.** Le sujet 2026 demandait de rappeler la définition d'une série de Riemann et la condition nécessaire et suffisante de convergence. À l'oral, on attend la démonstration (par accroissements finis ou par comparaison à une intégrale) et l'usage comme étalon dans les comparaisons.

## Pour aller plus loin

Pour $|q|<1$, $\sum_{n=1}^{+\infty}nq^{n-1}=\frac{1}{(1-q)^2}$, formule utilisée pour l'espérance d'une loi géométrique (voir [[loi-geometrique]]). Les séries de Bertrand $\sum\frac{1}{n^\alpha(\ln n)^\beta}$ affinent l'échelle de Riemann ; elles ne figurent pas au programme.
