---
id: convergence-simple-uniforme-critique-1
type: critique
titre: "Multiplier par 1 − x change tout"
notions: [convergence-simple-uniforme]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: []
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Pour $n \in \mathbb{N}$ et $x \in [0,1]$, on pose $f_n(x) = x^n(1 - x)$. Un candidat affirme que $(f_n)$ ne converge pas uniformément sur $[0,1]$. Trouve la ligne fautive, puis tranche la question.

## Raisonnement
1. Pour $x \in [0,1[$, $x^n \to 0$, donc $f_n(x) \to 0$ ; et $f_n(1) = 0$. La limite simple est la fonction nulle.
2. Pour tout $x \in [0,1]$, $\lvert f_n(x) - 0\rvert = (1 - x)\,x^n$.
3. La suite $(x^n)$ ne converge pas uniformément vers $0$ sur $[0,1[$, puisque $\sup_{[0,1[} x^n = 1$ pour tout $n$.
4. Multiplier par la fonction $x \mapsto 1 - x$, continue et strictement positive sur $[0,1[$, ne peut pas rendre la convergence uniforme : $(f_n)$ ne converge pas uniformément vers $0$ sur $[0,1]$.

## Indices
1. Les lignes 1 à 3 sont-elles justes ?
2. Là où $x^n$ reste proche de $1$, que vaut le facteur $1 - x$ ?
3. Calcule $\sup_{[0,1]} f_n$ par une étude de fonction.

## Étape clé
La non-convergence uniforme de $(x^n)$ vient du voisinage de $1$, précisément là où $1 - x$ est petit : il faut calculer $\sup_{[0,1]} x^n(1-x)$ au lieu de raisonner sur les facteurs.

## Corrigé
**La ligne 4 est fausse.** Les lignes 1 à 3 sont justes. La ligne 4 suppose qu'un facteur qui ne s'annule pas sur $[0,1[$ conserve la non-convergence uniforme. Or le facteur $1 - x$ n'est pas minoré par une constante strictement positive sur $[0,1[$ : il tend vers $0$ exactement là où $x^n$ reste proche de $1$.

**La convergence est uniforme.** Pour $n \geq 1$, $f_n$ est dérivable sur $[0,1]$ et
$$
f_n'(x) = n x^{n-1}(1 - x) - x^n = x^{n-1}\bigl(n - (n+1)x\bigr).
$$
$f_n$ croît sur $\left[0, \frac{n}{n+1}\right]$ et décroît ensuite ; elle est positive, donc
$$
\sup_{[0,1]} \lvert f_n\rvert = f_n\!\left(\frac{n}{n+1}\right) = \left(\frac{n}{n+1}\right)^{\!n} \frac{1}{n+1} \leq \frac{1}{n+1} \xrightarrow[n\to+\infty]{} 0 .
$$
$(f_n)$ converge uniformément vers la fonction nulle sur $[0,1]$.

**Ce qui est vrai.** Si $g_n \to 0$ uniformément sur $I$ et $h$ est bornée sur $I$, alors $h\,g_n \to 0$ uniformément. La réciproque est fausse, comme ici. Et un facteur qui compense trop peu ne suffit pas : pour $g_n(x) = n x^n(1-x)$, le même calcul donne $\sup_{[0,1]} g_n = \left(\frac{n}{n+1}\right)^{n+1} \to e^{-1}$, et la convergence vers $0$ n'est pas uniforme.

## Erreurs fréquentes
- Accuser la ligne 3 : elle est juste, c'est l'exemple de référence de non-convergence uniforme.
- Conclure à la convergence uniforme avec « $x^n(1-x) \leq x^n$ » : ce majorant ne tend pas uniformément vers $0$.
- Annoncer le sup en $x = \frac{n}{n+1}$ sans vérifier par le signe de $f_n'$ que c'est un maximum.
