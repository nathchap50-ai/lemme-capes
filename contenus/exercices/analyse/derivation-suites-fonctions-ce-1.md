---
id: derivation-suites-fonctions-ce-1
type: contre-exemple
titre: "Des polynômes qui convergent uniformément vers |x|"
notions: [derivation-suites-fonctions]
utilise: [suites-recurrentes]
geste: verifier-hypotheses
difficulte: 3
duree: 30
profils: []
confusions: [uniforme-donc-derivee-converge]
origine: lemme
relecture: a-relire
---

## Énoncé
On définit une suite de polynômes par $P_0 = 0$ et, pour tout $n \in \mathbb{N}$ et tout réel $x$,
$$
P_{n+1}(x) = P_n(x) + \frac{x^2 - P_n(x)^2}{2}.
$$

1. Soit $x \in [-1,1]$ et $t = \lvert x\rvert$. Montre que, pour tout $n$, $0 \leq P_n(x) \leq t$ et
$$
t - P_{n+1}(x) = \bigl(t - P_n(x)\bigr)\left(1 - \frac{t + P_n(x)}{2}\right).
$$
2. En déduire que $0 \leq t - P_n(x) \leq t\left(1 - \frac t2\right)^n$, puis que $\sup_{[-1,1]} \bigl\lvert\, \lvert x\rvert - P_n(x)\bigr\rvert \leq \frac{2}{n+1}$ pour $n \geq 1$.
3. Les $P_n$ sont de classe $C^\infty$ et convergent uniformément sur $[-1,1]$ vers une fonction non dérivable en $0$. Quelle hypothèse du théorème de dérivation est en défaut ? Justifie-le sans calculer $P_n'$.

## Indices
1. Factorise $t^2 - P_n(x)^2$ en remarquant que $x^2 = t^2$.
2. Pour l'encadrement, une récurrence suffit : si $0 \leq P_n \leq t \leq 1$, que dire du facteur $1 - \frac{t + P_n}{2}$ ?
3. Pour la borne uniforme, étudie $\varphi(t) = t\left(1 - \frac t2\right)^n$ sur $[0,1]$.
4. Pour la question 3, raisonne par l'absurde avec le théorème lui-même.

## Étape clé
L'identité $t - P_{n+1} = (t - P_n)\left(1 - \frac{t + P_n}{2}\right)$, avec un facteur dans $\left[1 - t, 1 - \frac t2\right]$, donne à la fois l'encadrement et la vitesse $t\left(1 - \frac t2\right)^n$ ; le maximum de cette borne en $t = \frac{2}{n+1}$ la rend uniforme.

## Corrigé
Par récurrence, chaque $P_n$ est un polynôme (pair) : $P_{n+1}$ s'obtient à partir de $P_n$ et de $x^2$ par sommes et produits.

**1.** Comme $x^2 = t^2$,
$$
t - P_{n+1}(x) = t - P_n(x) - \frac{(t - P_n(x))(t + P_n(x))}{2} = \bigl(t - P_n(x)\bigr)\left(1 - \frac{t + P_n(x)}{2}\right).
$$
Montrons $0 \leq P_n(x) \leq t$ par récurrence. C'est vrai pour $n = 0$. Si $0 \leq P_n(x) \leq t$, alors $t^2 - P_n(x)^2 \geq 0$, donc $P_{n+1}(x) \geq P_n(x) \geq 0$ ; et $0 \leq \frac{t + P_n(x)}{2} \leq t \leq 1$, donc le facteur $1 - \frac{t + P_n(x)}{2}$ est dans $[0,1]$ et $t - P_{n+1}(x) \geq 0$.

**2.** D'après la question 1, $P_n(x) \geq 0$ donne $1 - \frac{t + P_n(x)}{2} \leq 1 - \frac t2$, d'où $0 \leq t - P_{n+1}(x) \leq \left(1 - \frac t2\right)(t - P_n(x))$, puis, par récurrence, $0 \leq t - P_n(x) \leq t\left(1 - \frac t2\right)^n$.

Soit $n \geq 1$ et $\varphi(t) = t\left(1 - \frac t2\right)^n$ sur $[0,1]$. On a $\varphi'(t) = \left(1 - \frac t2\right)^{n-1}\left(1 - \frac{(n+1)t}{2}\right)$ : $\varphi$ croît sur $\left[0, \frac{2}{n+1}\right]$ et décroît ensuite (et $\frac{2}{n+1} \leq 1$). Donc
$$
0 \leq \lvert x\rvert - P_n(x) \leq \varphi\!\left(\frac{2}{n+1}\right) = \frac{2}{n+1}\left(\frac{n}{n+1}\right)^{\!n} \leq \frac{2}{n+1},
$$
majorant indépendant de $x \in [-1,1]$ qui tend vers $0$ : $(P_n)$ converge uniformément vers $x \mapsto \lvert x\rvert$ sur $[-1,1]$.

**3.** Les $P_n$ sont de classe $C^1$ sur $[-1,1]$ et $(P_n(0)) = (0)$ converge. Si $(P_n')$ convergeait uniformément sur $[-1,1]$, le théorème de dérivation donnerait une limite de classe $C^1$ sur $[-1,1]$ ; or cette limite est $\lvert x\rvert$, non dérivable en $0$ (taux d'accroissement $1$ à droite, $-1$ à gauche). C'est donc la convergence uniforme des dérivées qui fait défaut : elle n'a lieu sur aucun segment contenant $0$, par le même argument.

**Remarque.** On obtient ainsi, sans le théorème de Weierstrass, une approximation polynomiale explicite de la valeur absolue. Sur $[-A, A]$, $A\,P_n\!\left(\frac{x}{A}\right)$ approche $\lvert x\rvert$ à $\frac{2A}{n+1}$ près.

## Erreurs fréquentes
- Oublier de prouver $P_n \geq 0$ : c'est lui qui donne $1 - \frac{t + P_n}{2} \leq 1 - \frac t2$.
- Majorer $t\left(1 - \frac t2\right)^n$ par $\left(1 - \frac t2\right)^n$ : ce majorant vaut $1$ en $t = 0$ et ne tend pas uniformément vers $0$.
- Conclure que $(P_n')$ ne converge pas simplement : en fait $P_n'(0) = 0$ (polynômes pairs), et la convergence simple des dérivées n'est pas exclue. Seule l'uniformité est en cause.
