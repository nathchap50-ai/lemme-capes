---
id: loi-uniforme-continue
titre: "Loi uniforme sur un intervalle"
domaine: probabilites-statistiques
programmes: [licence, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[variables-a-densite]]"]
ouvre_sur: []
voir_aussi: ["[[loi-uniforme-discrete]]", "[[simulation-aleatoire]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soient $a<b$ deux réels. Une variable aléatoire $X$ suit la **loi uniforme sur $[a,b]$**, noté $X\sim\mathcal{U}([a,b])$, si elle admet pour densité
$$
f(t)=\begin{cases}\dfrac{1}{b-a}&\text{si }t\in[a,b],\\[4pt] 0&\text{sinon.}\end{cases}
$$
Pour $[c,d]\subset[a,b]$, $P(c\leq X\leq d)=\dfrac{d-c}{b-a}$ : la probabilité est proportionnelle à la longueur.

## Énoncé

Si $X\sim\mathcal{U}([a,b])$ :

1. Fonction de répartition : $F_X(x)=0$ si $x<a$, $\frac{x-a}{b-a}$ si $a\leq x\leq b$, $1$ si $x>b$.
2. $E(X)=\dfrac{a+b}{2}$ et $V(X)=\dfrac{(b-a)^2}{12}$.
3. Si $U\sim\mathcal{U}([0,1])$, alors $a+(b-a)U\sim\mathcal{U}([a,b])$ ; c'est ainsi qu'on simule la loi à partir de `random()`.

Preuve de 2 : $E(X)=\frac{1}{b-a}\int_a^bt\,\mathrm{d}t=\frac{a+b}{2}$ et $E(X^2)=\frac{a^2+ab+b^2}{3}$, d'où $V(X)=\frac{a^2+ab+b^2}{3}-\frac{(a+b)^2}{4}=\frac{(b-a)^2}{12}$.

## Exemples et contre-exemples

- Un bus passe toutes les 15 minutes ; l'arrivée à l'arrêt est modélisée par $\mathcal{U}([0,15])$. Probabilité d'attendre plus de 10 minutes : $\frac{5}{15}=\frac13$ ; attente moyenne $7{,}5$ min.
- Si $X\sim\mathcal{U}([0,1])$, $X^2$ ne suit pas une loi uniforme : $P(X^2\leq\frac14)=P(X\leq\frac12)=\frac12\neq\frac14$.
- Il n'existe pas de loi uniforme sur $\mathbb{R}$ : une densité constante n'est pas intégrable sur $\mathbb{R}$.

## Erreurs classiques

- Utiliser la variance de la loi uniforme discrète, ou écrire $V(X)=\frac{b-a}{12}$.
- Croire qu'une fonction non affine d'une variable uniforme reste uniforme.
- Écrire la densité $1$ au lieu de $\frac{1}{b-a}$ sur un intervalle autre que $[0,1]$.

## À l'oral

Leçon 04 (variables à densité). Au lycée, la loi uniforme sur $[a,b]$ figure dans l'option Mathématiques complémentaires ; elle sert aussi de modèle pour le choix « au hasard » d'un réel dans les simulations.
