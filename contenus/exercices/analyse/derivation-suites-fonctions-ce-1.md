---
id: derivation-suites-fonctions-ce-1
type: contre-exemple
titre: "Limite uniforme non dérivable de fonctions lisses"
notions: [derivation-suites-fonctions]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: [uniforme-donc-derivee-converge]
origine: lemme
relecture: a-relire
---

## Énoncé
1. Donne une suite $(f_n)_{n \geq 1}$ de fonctions de classe $C^1$ sur $[-1,1]$ qui converge uniformément sur $[-1,1]$ vers une fonction non dérivable en $0$. Vérifie toutes les propriétés.
2. Quelle hypothèse du théorème de dérivation est en défaut ? Justifie-le directement.

## Indices
1. La valeur absolue est la fonction non dérivable la plus simple ; cherche à « arrondir » son coin.
2. Essaie $f_n(x) = \sqrt{x^2 + \varepsilon_n^2}$ avec $\varepsilon_n \to 0$.
3. Pour majorer l'écart, multiplie $\sqrt{x^2 + \varepsilon^2} - |x|$ par la quantité conjuguée.

## Étape clé
Obtenir un majorant de $\left|\sqrt{x^2 + \frac{1}{n^2}} - |x|\right|$ **indépendant de $x$**.

## Corrigé
**1.** Pour $n \geq 1$ et $x \in [-1,1]$, posons $f_n(x) = \sqrt{x^2 + \frac{1}{n^2}}$.

- *Régularité.* $x \mapsto x^2 + \frac{1}{n^2}$ est $C^1$ et à valeurs dans $\left[\frac{1}{n^2}, +\infty\right[ \subset \,]0, +\infty[$, où la racine carrée est $C^1$ : $f_n$ est $C^1$ sur $[-1,1]$, avec $f_n'(x) = \dfrac{x}{\sqrt{x^2 + 1/n^2}}$.
- *Convergence uniforme vers $|x|$.* Pour tout $x$,
$$
0 \leq f_n(x) - |x| = \frac{x^2 + \frac{1}{n^2} - x^2}{\sqrt{x^2 + \frac{1}{n^2}} + |x|} = \frac{1/n^2}{\sqrt{x^2 + \frac{1}{n^2}} + |x|} \leq \frac{1/n^2}{1/n} = \frac1n,
$$
car $\sqrt{x^2 + 1/n^2} \geq \frac1n$. Donc $\sup_{[-1,1]} |f_n(x) - |x|| \leq \frac1n \to 0$.
- *La limite n'est pas dérivable en $0$* : le taux d'accroissement $\frac{|x|}{x}$ vaut $1$ à droite et $-1$ à gauche.

**2.** L'hypothèse en défaut est la convergence uniforme des dérivées sur $[-1,1]$ (les autres hypothèses sont satisfaites : $f_n$ de classe $C^1$, convergence de $(f_n(0))$). En effet $f_n'(0) = 0$ et, pour $x \neq 0$, $f_n'(x) \to \frac{x}{|x|}$ : la limite simple $g$ des dérivées vaut $-1$ sur $[-1,0[$, $0$ en $0$, $1$ sur $]0,1]$. Elle n'est pas continue, alors que les $f_n'$ le sont : la convergence de $(f_n')$ n'est pas uniforme sur $[-1,1]$.

## Erreurs fréquentes
- Proposer une suite qui converge seulement simplement : l'énoncé demande la convergence uniforme.
- Majorer l'écart par $\frac{1}{n^2 |x|}$, qui dépend de $x$ et explose en $0$.
- Dire que « l'hypothèse de convergence uniforme des $f_n$ » est en défaut : elle est satisfaite, ce n'est pas elle que le théorème demande.
