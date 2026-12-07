---
id: variance-ecart-type-calcul-1
type: calcul
titre: "Variance d'une loi à trois valeurs et majoration"
notions: [variance-ecart-type]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: 'V(X)=\frac{27}{16}\text{ ; }V(5-2X)=\frac{27}{4}'
origine: lemme
relecture: a-relire
---

## Énoncé
$X$ prend les valeurs $-1$, $0$ et $2$ avec les probabilités $\frac14$, $\frac14$ et $\frac12$. Calcule $E(X)$, puis $V(X)$ ; en déduis $V(5-2X)$.

Démontre ensuite que, pour toute variable $X$ (sur un univers fini) à valeurs dans $[m,M]$ et tout réel $c$, $E\big((X-c)^2\big)=V(X)+\big(E(X)-c\big)^2$, puis que $V(X)\leq\frac{(M-m)^2}{4}$. Vérifie cette inégalité sur l'exemple et donne un cas d'égalité.

## Indices
1. $E(X)=-\frac14+0+1$.
2. Calcule $E(X^2)$ par le théorème de transfert, puis applique König-Huygens.
3. $V(aX+b)=a^2V(X)$.
4. Pour l'inégalité, choisis $c=\frac{m+M}{2}$ : alors $|X-c|\leq\frac{M-m}{2}$.

## Étape clé
Calculer $E(X^2)$ avec les valeurs $(-1)^2=1$, $0$ et $4$, pondérées par les probabilités de $X$.

## Corrigé
$E(X)=(-1)\times\frac14+0\times\frac14+2\times\frac12=\frac34$.

Par transfert, $E(X^2)=1\times\frac14+0\times\frac14+4\times\frac12=\frac94$. Par König-Huygens,
$$
V(X)=E(X^2)-E(X)^2=\frac94-\frac{9}{16}=\frac{27}{16}.
$$
Enfin $V(5-2X)=(-2)^2V(X)=\frac{27}{4}$.

**Majoration de la variance.** En développant et par linéarité, avec $\mu=E(X)$ :
$$
E\big((X-c)^2\big)=E\big((X-\mu)^2\big)+2(\mu-c)E(X-\mu)+(\mu-c)^2=V(X)+(\mu-c)^2,
$$
car $E(X-\mu)=0$. Donc $V(X)\leq E\big((X-c)^2\big)$ pour tout $c$ : l'espérance minimise l'écart quadratique moyen. Avec $c=\frac{m+M}{2}$, on a $(X-c)^2\leq\frac{(M-m)^2}{4}$, d'où, par croissance de l'espérance, $V(X)\leq\frac{(M-m)^2}{4}$.

Sur l'exemple, $X$ est à valeurs dans $[-1,2]$ : $V(X)=\frac{27}{16}\leq\frac{9}{4}=\frac{36}{16}$. Il y a égalité pour $X$ uniforme sur $\{m,M\}$ : $V(X)=\frac{(M-m)^2}{4}$ (par exemple une variable de Bernoulli de paramètre $\frac12$, de variance $\frac14$).

## Erreurs fréquentes
- Écrire $(-1)^2=-1$ dans le calcul de $E(X^2)$.
- Calculer $V(5-2X)=5-2V(X)$.
