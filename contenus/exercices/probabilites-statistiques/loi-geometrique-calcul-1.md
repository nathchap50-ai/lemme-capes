---
id: loi-geometrique-calcul-1
type: calcul
titre: "Probabilité d'un premier succès à un rang pair"
notions: [loi-geometrique]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [geometrique-conventions]
reponse: '\frac{2}{5}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $X\sim\mathcal{G}(p)$ avec $p\in\,]0,1[$ (rang du premier succès).

1. Montre que $P(X\text{ est pair})=\dfrac{1-p}{2-p}$.
2. Calcule cette probabilité pour $p=\frac13$.

## Indices
1. $P(X\text{ pair})=\sum_{j\geq 1}P(X=2j)=\sum_{j\geq 1}(1-p)^{2j-1}p$.
2. Factorise $p(1-p)$ et reconnais une série géométrique de raison $q=(1-p)^2$.
3. $1-(1-p)^2=p(2-p)$.

## Étape clé
La simplification $\frac{p(1-p)}{1-(1-p)^2}=\frac{p(1-p)}{p(2-p)}$, possible car $p\neq 0$.

## Corrigé
**1.** Les événements $(X=2j)$, $j\geq 1$, sont deux à deux incompatibles, de réunion $(X\text{ pair})$. Par $\sigma$-additivité,
$$
P(X\text{ pair})=\sum_{j=1}^{+\infty}(1-p)^{2j-1}p=p(1-p)\sum_{j=1}^{+\infty}\big((1-p)^2\big)^{j-1}=\frac{p(1-p)}{1-(1-p)^2},
$$
la série géométrique convergeant car $0<(1-p)^2<1$. Comme $1-(1-p)^2=p(2-p)$ et $p\neq 0$, on obtient $P(X\text{ pair})=\frac{1-p}{2-p}$.

**2.** Pour $p=\frac13$ : $\frac{2/3}{5/3}=\frac25$.

Contrôle : $\frac{1-p}{2-p}<\frac12$ pour tout $p\in\,]0,1[$, car $2(1-p)<2-p$ ; le rang $1$, impair, est le plus probable.

## Erreurs fréquentes
- Utiliser la convention $P(X=k)=(1-p)^kp$ et trouver $\frac{1}{2-p}$, probabilité que $X-1$ soit pair.
