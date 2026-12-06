---
id: derivee-reciproque-critique-1
type: critique
titre: "Dériver ln en dérivant exp(ln x) = x"
notions: [derivee-reciproque]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [reciproque-toujours-derivable]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
On veut démontrer que $\ln$ est dérivable sur $]0,+\infty[$ et que $\ln'(x) = \frac1x$, sachant que $\ln$ est la réciproque de la bijection $\exp : \mathbb{R} \to \,]0,+\infty[$. Voici une rédaction. Trouve la ligne qui ne démontre pas ce qu'elle affirme, et propose une démonstration complète.

## Raisonnement
1. Pour tout $x > 0$, on a $\exp(\ln x) = x$.
2. On dérive les deux membres : par la formule de la dérivée d'une composée, $\ln'(x) \exp(\ln x) = 1$.
3. Comme $\exp(\ln x) = x$, on obtient $x \ln'(x) = 1$.
4. Donc $\ln$ est dérivable sur $]0,+\infty[$ et $\ln'(x) = \frac1x$.

## Indices
1. Quelles hypothèses demande la formule de la dérivée d'une composée $u \circ v$ ?
2. Ici $v = \ln$ : sait-on, à la ligne 2, que $\ln$ est dérivable ?
3. Pour la preuve, écris le taux d'accroissement de $\ln$ en $b$ avec $x = \ln y$ et $a = \ln b$, et utilise la continuité de $\ln$.

## Étape clé
Voir que la ligne 2 utilise la dérivabilité de $\ln$, qui est précisément ce qu'on cherche à démontrer : le calcul donne la valeur de $\ln'$ **si** elle existe.

## Corrigé
La ligne **2** est en défaut : pour dériver $x \mapsto \exp(\ln x)$ par la formule de la composée, il faut savoir que $\ln$ est dérivable en $x$. C'est la conclusion visée : le raisonnement est circulaire. Les lignes 2 à 4 prouvent seulement : *si* $\ln$ est dérivable en $x$, *alors* $\ln'(x) = \frac1x$. (Au lycée, on admet la dérivabilité de $\ln$, et ce calcul est alors légitime.)

**Démonstration complète.** $\exp$ est continue et strictement croissante sur l'intervalle $\mathbb{R}$, donc (théorème de la bijection) $\ln$ est continue sur $]0,+\infty[$. Soit $b > 0$ et $a = \ln b$. Pour $y > 0$, $y \neq b$, posons $x = \ln y$ ; alors $x \neq a$ (injectivité) et
$$
\frac{\ln y - \ln b}{y - b} = \frac{x - a}{e^x - e^a}.
$$
Quand $y \to b$, $x = \ln y \to a$ par continuité de $\ln$, avec $x \neq a$, donc $\frac{e^x - e^a}{x - a} \to \exp'(a) = e^a = b \neq 0$. Par passage à l'inverse, $\frac{\ln y - \ln b}{y - b} \to \frac{1}{b}$. Ainsi $\ln$ est dérivable en $b$ et $\ln'(b) = \frac1b$.

## Erreurs fréquentes
- Désigner la ligne 4 : elle découle correctement des lignes 2 et 3 ; le défaut est en amont.
- Croire que la circularité est sans conséquence : le même calcul appliqué à $f(x) = x^3$ donnerait $(\sqrt[3]{\cdot})'(0) = \frac{1}{0}$, ce qui signale que la dérivabilité doit être établie d'abord.
- Dans la preuve complète, oublier de citer la continuité de $\ln$, qui permet de faire tendre $x$ vers $a$.
