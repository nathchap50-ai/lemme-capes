---
id: series-deux-variables-calcul-1
type: calcul
titre: "Corrélation de quatre points et effet d'un point aberrant"
notions: [series-deux-variables]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: '\frac{7\sqrt{2}}{10}\text{ ; }t=\frac43\text{ ; }\frac{\sqrt{15}}{5}'
origine: lemme
relecture: a-relire
---

## Énoncé
On considère la série double $(1,2)$, $(2,3)$, $(3,5)$, $(4,6)$.
1. Calcule la valeur exacte du coefficient de corrélation linéaire $r$.
2. On remplace le dernier point par $(4,t)$, avec $t$ réel, et l'on note $r(t)$ le nouveau coefficient (il est défini pour tout $t$, puisque $2\neq 3$ assure $\sigma_y>0$). Pour quelle valeur de $t$ a-t-on $r(t)=0$ ? Détermine la limite de $r(t)$ quand $t\to+\infty$ et commente.

## Indices
1. Calcule d'abord le point moyen $G$.
2. Les écarts à la moyenne simplifient les calculs : $x_i-\bar x$ vaut $-1{,}5$, $-0{,}5$, $0{,}5$, $1{,}5$.
3. Pour la question 2, écris $\operatorname{cov}(x,y)=\frac1n\sum_i(x_i-\bar x)\,y_i$ : seul le dernier terme dépend de $t$.

## Étape clé
$\operatorname{cov}(x,y)=\frac74$, $\sigma_x^2=\frac54$, $\sigma_y^2=\frac52$.

## Corrigé
**1.** Point moyen : $\bar x=\frac{10}{4}=\frac52$ et $\bar y=\frac{16}{4}=4$.

Écarts : $x_i-\bar x\in\{-\frac32,-\frac12,\frac12,\frac32\}$ et $y_i-\bar y\in\{-2,-1,1,2\}$, dans cet ordre.

- $\operatorname{cov}(x,y)=\frac14\left(3+\frac12+\frac12+3\right)=\frac74$ ;
- $\sigma_x^2=\frac14\left(\frac94+\frac14+\frac14+\frac94\right)=\frac54$ ;
- $\sigma_y^2=\frac14(4+1+1+4)=\frac52$.

Donc
$$
r=\frac{\frac74}{\sqrt{\frac54\times\frac52}}=\frac{\frac74}{\frac{5\sqrt2}{4}}=\frac{7}{5\sqrt2}=\frac{7\sqrt2}{10}\approx 0{,}990.
$$
Les points sont presque alignés, avec une tendance croissante.

**2.** Comme $\sum_i(x_i-\bar x)=0$, on a $\operatorname{cov}(x,y)=\frac1n\sum_i(x_i-\bar x)\,y_i$, donc
$$
\operatorname{cov}(x,y)=\frac14\left(-\frac32\times 2-\frac12\times 3+\frac12\times 5+\frac32\,t\right)=\frac{3t-4}{8}.
$$
Comme $\sigma_x>0$ et $\sigma_y>0$, on a $r(t)=0$ si et seulement si $t=\frac43$.

Quand $t\to+\infty$ : $\bar y=\frac{10+t}{4}$ et
$$
\sigma_y^2=\frac{4+9+25+t^2}{4}-\frac{(10+t)^2}{16}=\frac{3t^2-20t+52}{16},
$$
donc $\sigma_y\sim\frac{\sqrt3}{4}\,t$ (pour $t=6$ on retrouve bien $\sigma_y^2=\frac52$). Avec $\sigma_x=\frac{\sqrt5}{2}$,
$$
r(t)=\frac{(3t-4)/8}{\frac{\sqrt5}{2}\,\sigma_y}\xrightarrow[t\to+\infty]{}\frac{3/8}{\sqrt{15}/8}=\frac{3}{\sqrt{15}}=\frac{\sqrt{15}}{5}\approx 0{,}775.
$$
Un seul point très éloigné fixe à lui seul la valeur de $r$, qui ne tend ni vers $1$ ni vers $0$ : le coefficient de corrélation est très sensible aux valeurs aberrantes. Avant de l'interpréter, on regarde le nuage.

## Erreurs fréquentes
- Diviser par $n-1=3$ dans la covariance et par $n=4$ dans les variances : il faut la même convention partout (elle se simplifie alors dans $r$).
- Oublier la racine carrée au dénominateur et diviser par $\sigma_x^2\sigma_y^2$.
