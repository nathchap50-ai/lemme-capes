---
id: series-deux-variables-demo-1
type: demonstration
titre: "Le coefficient de corrélation est compris entre -1 et 1"
notions: [series-deux-variables]
geste: rediger-preuve
difficulte: 3
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(x_i,y_i)_{1\leq i\leq n}$ une série double avec $\sigma_x>0$ et $\sigma_y>0$, et $r=\frac{\operatorname{cov}(x,y)}{\sigma_x\sigma_y}$.

1. Démontre que $|r|\leq 1$.
2. Démontre que $|r|=1$ si et seulement s'il existe des réels $a\neq 0$ et $b$ tels que $y_i=ax_i+b$ pour tout $i$.

## Indices
1. Introduis les vecteurs $u=(x_i-\bar x)_i$ et $v=(y_i-\bar y)_i$ de $\mathbb{R}^n$ muni du produit scalaire usuel.
2. Exprime $\operatorname{cov}(x,y)$, $\sigma_x$ et $\sigma_y$ à l'aide de $u\cdot v$, $\|u\|$ et $\|v\|$.

## Étape clé
$r=\frac{u\cdot v}{\|u\|\,\|v\|}$, puis l'inégalité de Cauchy-Schwarz et son cas d'égalité.

## Corrigé
Posons $u=(x_1-\bar x,\dots,x_n-\bar x)$ et $v=(y_1-\bar y,\dots,y_n-\bar y)$. Alors
$$
\operatorname{cov}(x,y)=\frac1n\,u\cdot v,\qquad\sigma_x=\frac{1}{\sqrt n}\|u\|,\qquad\sigma_y=\frac{1}{\sqrt n}\|v\|,
$$
donc $r=\frac{u\cdot v}{\|u\|\,\|v\|}$, avec $u\neq 0$ et $v\neq 0$ puisque $\sigma_x,\sigma_y>0$.

1. L'inégalité de Cauchy-Schwarz donne $|u\cdot v|\leq\|u\|\,\|v\|$, d'où $|r|\leq 1$.

2. Le cas d'égalité de Cauchy-Schwarz affirme que $|u\cdot v|=\|u\|\,\|v\|$ si et seulement si $u$ et $v$ sont colinéaires. Comme $u\neq 0$ et $v\neq 0$, cela équivaut à l'existence d'un réel $a\neq 0$ tel que $v=au$, c'est-à-dire $y_i-\bar y=a(x_i-\bar x)$ pour tout $i$, soit $y_i=ax_i+b$ avec $b=\bar y-a\bar x$.

Réciproquement, si $y_i=ax_i+b$ avec $a\neq 0$, alors $\bar y=a\bar x+b$, donc $v=au$ et $|r|=1$. Dans ce cas $r=\frac{a\|u\|^2}{|a|\,\|u\|^2}$ a le signe de $a$.

## Erreurs fréquentes
- Oublier de vérifier que $u$ et $v$ sont non nuls, ce qui est nécessaire pour définir $r$ et pour le cas d'égalité.
- Écrire « $v=au$ » sans exclure $a=0$ : $a=0$ donnerait $v=0$, donc $\sigma_y=0$.
