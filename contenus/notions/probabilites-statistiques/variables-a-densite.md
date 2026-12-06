---
id: variables-a-densite
titre: "Variables aléatoires à densité"
domaine: probabilites-statistiques
programmes: [licence, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[integrales-generalisees]]", "[[esperance]]"]
ouvre_sur: ["[[loi-uniforme-continue]]", "[[loi-exponentielle]]"]
voir_aussi: ["[[espaces-probabilises-generaux]]", "[[integrales-absolument-convergentes]]", "[[theoreme-fondamental-analyse]]"]
origine: lemme
relecture: a-relire
---

## Définition

- Une **densité de probabilité** est une fonction $f:\mathbb{R}\to\mathbb{R}$ positive, continue sauf éventuellement en un nombre fini de points, et telle que $\int_{-\infty}^{+\infty}f(t)\,\mathrm{d}t$ converge et vaut $1$.
- Une variable aléatoire réelle $X$ est **à densité** $f$ si, pour tous réels $a\leq b$, $P(a\leq X\leq b)=\int_a^b f(t)\,\mathrm{d}t$. Sa fonction de répartition est alors $F_X(x)=P(X\leq x)=\int_{-\infty}^x f(t)\,\mathrm{d}t$.
- $X$ **admet une espérance** si $\int_{-\infty}^{+\infty}t f(t)\,\mathrm{d}t$ converge **absolument** ; on pose alors $E(X)=\int_{-\infty}^{+\infty}tf(t)\,\mathrm{d}t$. Si $\int t^2f(t)\,\mathrm{d}t$ converge, $V(X)=E(X^2)-E(X)^2$.

## Énoncé

1. Pour tout $a\in\mathbb{R}$, $P(X=a)=0$ ; par suite $P(a<X<b)=P(a\leq X\leq b)$ (les inégalités larges ou strictes donnent la même probabilité).
2. $F_X$ est continue sur $\mathbb{R}$, croissante, de limites $0$ en $-\infty$ et $1$ en $+\infty$ ; elle est dérivable en tout point $x$ où $f$ est continue, avec $F_X'(x)=f(x)$.
3. **Transfert.** Si $g$ est continue par morceaux et si $\int g(t)f(t)\,\mathrm{d}t$ converge absolument, alors $E(g(X))=\int_{-\infty}^{+\infty}g(t)f(t)\,\mathrm{d}t$.
4. Une densité n'est pas unique : modifier $f$ en un nombre fini de points donne une autre densité de la même loi.

## Exemples et contre-exemples

- $f(t)=\frac{1}{\pi(1+t^2)}$ (loi de Cauchy) est une densité, mais $\int\frac{|t|}{\pi(1+t^2)}\,\mathrm{d}t$ diverge : pas d'espérance.
- Une densité peut prendre des valeurs supérieures à $1$ : $f=2\cdot\mathbf{1}_{[0,1/2]}$ est la densité de $\mathcal{U}([0,\frac12])$.
- Lois usuelles : [[loi-uniforme-continue]], [[loi-exponentielle]].

## Erreurs classiques

- Lire $f(x)$ comme la probabilité $P(X=x)$ (qui est nulle).
- Oublier de vérifier la positivité de $f$ ou la normalisation $\int f=1$ quand on détermine une constante.
- Calculer $E(X)$ sans établir la convergence (absolue) de l'intégrale.

## À l'oral

Leçon 04 (variables aléatoires réelles à densité). Au lycée, les lois à densité (uniforme, exponentielle) ne figurent plus qu'en option Mathématiques complémentaires de terminale.
