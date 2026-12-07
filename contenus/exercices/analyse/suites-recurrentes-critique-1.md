---
id: suites-recurrentes-critique-1
type: critique
titre: "Fonction décroissante, suite « décroissante »"
notions: [suites-recurrentes]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: [f-monotone-donc-suite-monotone]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
On considère la suite définie par $u_0 = 1$ et $u_{n+1} = \dfrac{1}{1 + u_n}$ pour tout $n \in \mathbb{N}$. Un candidat étudie sa convergence. Trouve la ligne fausse de son raisonnement, puis rédige une étude correcte.

## Raisonnement
1. Soit $f : x \mapsto \frac{1}{1+x}$. Pour $x \in [0, 1]$, $f(x) \in \left[\frac12, 1\right] \subset [0, 1]$ ; comme $u_0 \in [0, 1]$, on a $u_n \in [0, 1]$ pour tout $n$.
2. La fonction $f$ est décroissante sur $[0, 1]$, donc la suite $(u_n)$ est décroissante.
3. Décroissante et minorée par $0$, la suite converge vers un réel $\ell \in [0, 1]$.
4. Par continuité de $f$ en $\ell$, $\ell = \frac{1}{1+\ell}$, soit $\ell^2 + \ell - 1 = 0$ ; comme $\ell \geq 0$, $\ell = \frac{\sqrt5 - 1}{2}$.

## Indices
1. Calcule $u_0$, $u_1$, $u_2$, $u_3$.
2. Que dit la fiche sur les suites $u_{n+1} = f(u_n)$ quand $f$ est décroissante ?
3. Cherche un intervalle stable sur lequel $|f'|$ est majoré par une constante strictement inférieure à $1$.

## Étape clé
Remplacer l'argument de monotonie, faux, par une contraction : sur l'intervalle stable $\left[\frac12, 1\right]$, $|f'(x)| = \frac{1}{(1+x)^2} \leq \frac49$.

## Corrigé
**La ligne 2 est fausse.** La monotonie de $f$ ne se transmet pas ainsi à la suite. Quand $f$ est décroissante, $f \circ f$ est croissante : ce sont les suites $(u_{2n})$ et $(u_{2n+1})$ qui sont monotones, de sens contraires. Ici $u_0 = 1$, $u_1 = \frac12$, $u_2 = \frac23$, $u_3 = \frac35$ : la suite n'est pas monotone. La ligne 1 est juste, les lignes 3 et 4 reposent sur la ligne 2. La conclusion se trouve être vraie, mais elle n'est pas démontrée.

**Étude correcte.** Posons $J = \left[\frac12, 1\right]$.

- *Stabilité.* $f$ est décroissante sur $J$, $f\left(\frac12\right) = \frac23$ et $f(1) = \frac12$, donc $f(J) = \left[\frac12, \frac23\right] \subset J$. Comme $u_0 = 1 \in J$, on a $u_n \in J$ pour tout $n$.
- *Point fixe.* $\ell = \frac{\sqrt5 - 1}{2} \approx 0{,}618$ appartient à $J$ et vérifie $\ell^2 + \ell = 1$, donc $f(\ell) = \ell$.
- *Contraction.* $f$ est dérivable sur $J$ avec $|f'(x)| = \frac{1}{(1+x)^2} \leq \frac{1}{(3/2)^2} = \frac49$. Par l'inégalité des accroissements finis, $|f(x) - f(y)| \leq \frac49|x - y|$ pour $x, y \in J$, d'où
$$
|u_{n+1} - \ell| = |f(u_n) - f(\ell)| \leq \frac49\,|u_n - \ell|, \qquad\text{puis}\qquad |u_n - \ell| \leq \left(\frac49\right)^n |u_0 - \ell| .
$$
Comme $0 < \frac49 < 1$, $u_n \to \ell = \frac{\sqrt5 - 1}{2}$.

**Remarque.** Les termes sont les quotients $\frac{F_{n+1}}{F_{n+2}}$ de nombres de Fibonacci consécutifs ($1, \frac12, \frac23, \frac35, \frac58, \dots$), alternativement au-dessus et au-dessous de $\ell$.

## Erreurs fréquentes
- Accuser la ligne 3 ou la ligne 4 : elles sont correctes **si** la suite est décroissante.
- Corriger en écrivant « $f$ décroissante, donc $(u_n)$ croissante » : c'est la même erreur.
- Majorer $|f'|$ sur $[0, 1]$ : on obtient seulement $|f'| \leq 1$, ce qui ne permet pas de conclure ; il faut se placer sur l'intervalle stable $\left[\frac12, 1\right]$.
