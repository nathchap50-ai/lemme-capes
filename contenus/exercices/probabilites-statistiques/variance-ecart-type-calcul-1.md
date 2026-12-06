---
id: variance-ecart-type-calcul-1
type: calcul
titre: "Variance d'une loi à trois valeurs"
notions: [variance-ecart-type]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: '\frac{27}{16}'
origine: lemme
relecture: a-relire
---

## Énoncé
$X$ prend les valeurs $-1$, $0$ et $2$ avec les probabilités $\frac14$, $\frac14$ et $\frac12$. Calcule $E(X)$, puis $V(X)$ ; en déduis $V(5-2X)$.

## Indices
1. $E(X)=-\frac14+0+1$.
2. Calcule $E(X^2)$ par le théorème de transfert, puis applique König-Huygens.
3. $V(aX+b)=a^2V(X)$.

## Étape clé
Calculer $E(X^2)$ avec les valeurs $(-1)^2=1$, $0$ et $4$, pondérées par les probabilités de $X$.

## Corrigé
$E(X)=(-1)\times\frac14+0\times\frac14+2\times\frac12=\frac34$.

Par transfert, $E(X^2)=1\times\frac14+0\times\frac14+4\times\frac12=\frac94$. Par König-Huygens,
$$
V(X)=E(X^2)-E(X)^2=\frac94-\frac{9}{16}=\frac{27}{16}.
$$
Enfin $V(5-2X)=(-2)^2V(X)=\frac{27}{4}$.

## Erreurs fréquentes
- Écrire $(-1)^2=-1$ dans le calcul de $E(X^2)$.
- Calculer $V(5-2X)=5-2V(X)$.
