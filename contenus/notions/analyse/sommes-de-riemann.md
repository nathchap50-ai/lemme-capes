---
id: sommes-de-riemann
titre: "Sommes de Riemann"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[integrale-segment]]"]
ouvre_sur: ["[[methodes-approchees-integrales]]"]
voir_aussi: ["[[continuite-uniforme]]", "[[series-reference]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $a<b$, $f$ définie sur $[a,b]$ et $n\in\mathbb{N}^*$. On note $x_k=a+k\frac{b-a}{n}$ pour $k\in\llbracket 0,n\rrbracket$ (subdivision régulière de pas $\frac{b-a}{n}$). Les **sommes de Riemann** de $f$ (rectangles à gauche et à droite) sont

$$
R_n(f)=\frac{b-a}{n}\sum_{k=0}^{n-1}f\!\left(a+k\frac{b-a}{n}\right),\qquad R'_n(f)=\frac{b-a}{n}\sum_{k=1}^{n}f\!\left(a+k\frac{b-a}{n}\right).
$$

Plus généralement, pour une subdivision $a=x_0<\dots<x_n=b$ et des points $\xi_k\in[x_{k-1},x_k]$, on appelle somme de Riemann le nombre $\sum_{k=1}^n(x_k-x_{k-1})f(\xi_k)$ ; le **pas** de la subdivision est $\max_k(x_k-x_{k-1})$.

## Énoncé

Soit $f$ **continue** sur $[a,b]$, $a<b$. Alors

$$
\lim_{n\to+\infty}R_n(f)=\lim_{n\to+\infty}R'_n(f)=\int_a^b f(x)\,\mathrm{d}x .
$$

Plus généralement, les sommes de Riemann $\sum_{k}(x_k-x_{k-1})f(\xi_k)$ tendent vers $\int_a^b f$ lorsque le pas tend vers $0$, quel que soit le choix des $\xi_k$.

Cas le plus utilisé ($a=0$, $b=1$) : $\displaystyle\lim_{n\to+\infty}\frac1n\sum_{k=1}^{n}f\!\left(\frac kn\right)=\int_0^1 f(x)\,\mathrm{d}x$.

Majorations de l'erreur :
- si $f$ est **monotone** sur $[a,b]$ : $|R_n(f)-\int_a^b f|\leq\frac{(b-a)\,|f(b)-f(a)|}{n}$ ;
- si $f$ est de classe $C^1$ sur $[a,b]$, avec $M_1=\max_{[a,b]}|f'|$ : $|R_n(f)-\int_a^b f|\leq\frac{(b-a)^2M_1}{2n}$ (voir [[methodes-approchees-integrales]]).

## Hypothèses à vérifier

- **$f$ continue (ou continue par morceaux) sur le segment** : pour $f=\mathbf{1}_{\mathbb{Q}}$ sur $[0,1]$, $\frac1n\sum_{k=1}^nf(k/n)=1$ pour tout $n$ (les $k/n$ sont rationnels), alors qu'en choisissant des $\xi_k$ irrationnels on obtient $0$. Les sommes ne déterminent pas une limite unique : $f$ n'est pas intégrable.
- **Segment** : pour $f(x)=1/x$ sur $]0,1]$, $\frac1n\sum_{k=1}^n f(k/n)=\sum_{k=1}^n\frac1k\to+\infty$ ; et $R_n$ n'est même pas défini ($f(0)$ n'existe pas).
- **Pas qui tend vers $0$** (cas général) : il ne suffit pas que le nombre de points tende vers l'infini si un intervalle de la subdivision garde une longueur fixe.

## Démonstration

Notons $h=\frac{b-a}{n}$. Par la relation de Chasles et la linéarité ([[integrale-segment]]),

$$
\int_a^b f-R_n(f)=\sum_{k=0}^{n-1}\int_{x_k}^{x_{k+1}}\big(f(t)-f(x_k)\big)\,\mathrm{d}t .
$$

**Cas continu.** Soit $\varepsilon>0$. Par le théorème de Heine ([[continuite-uniforme]]), il existe $\delta>0$ tel que $|t-s|\leq\delta\Rightarrow|f(t)-f(s)|\leq\varepsilon$. Pour $n$ tel que $h\leq\delta$, chaque intégrande est majoré en valeur absolue par $\varepsilon$, donc $\left|\int_a^b f-R_n(f)\right|\leq\sum_{k=0}^{n-1}h\varepsilon=(b-a)\varepsilon$. Pour $R'_n$, on remarque que $R'_n(f)-R_n(f)=h\big(f(b)-f(a)\big)\to 0$.

**Cas $C^1$.** Par l'[[accroissements-finis|inégalité des accroissements finis]], $|f(t)-f(x_k)|\leq M_1(t-x_k)$ pour $t\in[x_k,x_{k+1}]$, donc chaque terme est majoré par $M_1\int_{x_k}^{x_{k+1}}(t-x_k)\,\mathrm{d}t=M_1\frac{h^2}{2}$ ; en sommant les $n$ termes, l'erreur est au plus $nM_1\frac{h^2}{2}=\frac{(b-a)^2M_1}{2n}$.

**Cas monotone** (par exemple croissant). Sur $[x_k,x_{k+1}]$, $f(x_k)\leq f(t)\leq f(x_{k+1})$, d'où $R_n(f)\leq\int_a^b f\leq R'_n(f)$ et $R'_n(f)-R_n(f)=h\big(f(b)-f(a)\big)$.

## Exemples et contre-exemples

- $\displaystyle\sum_{k=1}^n\frac{n}{n^2+k^2}=\frac1n\sum_{k=1}^n\frac{1}{1+(k/n)^2}\longrightarrow\int_0^1\frac{\mathrm{d}x}{1+x^2}=\frac\pi4$.
- $\displaystyle\sum_{k=1}^n\frac{1}{n+k}=\frac1n\sum_{k=1}^n\frac{1}{1+k/n}\longrightarrow\int_0^1\frac{\mathrm{d}x}{1+x}=\ln 2$, bien que chaque terme tende vers $0$.
- $\displaystyle\sum_{k=1}^n\frac{k}{n^2}=\frac1n\sum_{k=1}^n\frac kn\longrightarrow\int_0^1x\,\mathrm{d}x=\frac12$ (on le vérifie directement : la somme vaut $\frac{n+1}{2n}$).
- Contre-exemple : $\mathbf{1}_{\mathbb{Q}}$ sur $[0,1]$ (voir plus haut).

## Erreurs classiques

- **Confondre sommes de Riemann et séries de Riemann** $\sum\frac{1}{n^\alpha}$ ; le rapport du jury bac+3 2026 (épreuve écrite 1) signale cette confusion comme fréquente.
- Oublier le facteur $\frac{b-a}{n}$, ou ne pas faire apparaître $f(k/n)$ : il faut factoriser par la bonne puissance de $n$ avant de reconnaître $f$.
- Conclure qu'une somme de $n$ termes tendant chacun vers $0$ tend vers $0$ : le nombre de termes dépend de $n$.
- Appliquer le théorème à une fonction non continue sur le segment fermé (par exemple $\ln$ ou $x\mapsto 1/\sqrt x$ sur $[0,1]$) sans argument supplémentaire.

## À l'oral

- **Leçons bac+5** : 38 (calculs d'intégrales exacts et approchés), 37, 28 (limites de suites définies par une somme), 41 (algorithmes). Au lycée (terminale), la méthode des rectangles apparaît comme algorithme d'approximation, souvent pour une fonction monotone ; l'encadrement $R_n\leq\int\leq R'_n$ et l'écart $\frac{(b-a)(f(b)-f(a))}{n}$ sont accessibles et se programment en Python.
- **Développement possible** : convergence des sommes de Riemann pour une fonction monotone avec la majoration de l'erreur, puis application au calcul de $\lim\sum\frac{n}{n^2+k^2}$.
- **Oral 1 bac+3** : annoncer la définition avec le pas, la démonstration par continuité uniforme, la version quantitative $C^1$, et distinguer explicitement des séries de Riemann.

## Pour aller plus loin

Le théorème ne s'applique pas tel quel à $\ln$ sur $]0,1]$, dont l'intégrale est généralisée (convergente, égale à $-1$). La croissance de $\ln$ donne cependant l'encadrement $\int_0^1\ln\leq\frac1n\sum_{k=1}^n\ln\frac kn\leq\int_{1/n}^1\ln$, d'où $\frac1n\ln\frac{n!}{n^n}\to-1$, soit $\frac{(n!)^{1/n}}{n}\to\frac1{\mathrm{e}}$.
