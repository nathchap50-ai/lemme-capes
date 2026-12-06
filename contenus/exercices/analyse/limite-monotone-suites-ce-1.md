---
id: limite-monotone-suites-ce-1
type: contre-exemple
titre: "Le théorème de la limite monotone dans Q"
notions: [limite-monotone-suites]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Montre que l'énoncé « toute suite croissante et majorée de nombres **rationnels** converge vers un nombre **rationnel** » est faux. Donne une suite précise et vérifie toutes les propriétés. Tu peux admettre que $\sqrt2$ est irrationnel.

## Indices
1. Approche $\sqrt2$ par des décimaux.
2. Pose $a_n = \dfrac{\lfloor 10^n \sqrt2 \rfloor}{10^n}$ ; c'est un rationnel.
3. Pour la croissance, compare les entiers $10\lfloor 10^n\sqrt2 \rfloor$ et $\lfloor 10^{n+1}\sqrt2 \rfloor$.
4. Pour la limite, encadre $a_n$ entre $\sqrt2 - 10^{-n}$ et $\sqrt2$.

## Étape clé
Utiliser l'unicité de la limite dans $\mathbb{R}$ : si la suite convergeait vers un rationnel $r$, alors $r = \sqrt2$.

## Corrigé
Pour $n \in \mathbb{N}$, soit $a_n = \dfrac{\lfloor 10^n \sqrt2 \rfloor}{10^n}$ (approximation décimale par défaut de $\sqrt2$ à $10^{-n}$ près : $a_0 = 1$, $a_1 = 1{,}4$, $a_2 = 1{,}41$).

**Rationnels.** $a_n$ est le quotient d'un entier par l'entier non nul $10^n$.

**Encadrement.** Par définition de la partie entière, $10^n\sqrt2 - 1 < \lfloor 10^n\sqrt2 \rfloor \leq 10^n\sqrt2$, donc $\sqrt2 - 10^{-n} < a_n \leq \sqrt2$. En particulier $(a_n)$ est majorée par $\sqrt2 < 2$.

**Croissance.** L'entier $10\lfloor 10^n\sqrt2 \rfloor$ est inférieur ou égal à $10^{n+1}\sqrt2$ ; comme $\lfloor 10^{n+1}\sqrt2 \rfloor$ est le plus grand entier inférieur ou égal à $10^{n+1}\sqrt2$, on a $10\lfloor 10^n\sqrt2 \rfloor \leq \lfloor 10^{n+1}\sqrt2 \rfloor$. En divisant par $10^{n+1}$, $a_n \leq a_{n+1}$.

**Limite.** D'après l'encadrement et le théorème des gendarmes, $a_n \to \sqrt2$ dans $\mathbb{R}$. Si $(a_n)$ convergeait vers un rationnel $r$, l'unicité de la limite donnerait $r = \sqrt2$, qui est irrationnel : contradiction. Ainsi $(a_n)$ est une suite croissante et majorée de rationnels qui n'a pas de limite rationnelle.

Ce contre-exemple montre que le théorème de la limite monotone traduit une propriété de $\mathbb{R}$ que $\mathbb{Q}$ n'a pas : l'existence d'une borne supérieure pour toute partie non vide majorée ([[borne-superieure]]).

## Erreurs fréquentes
- Donner une suite de rationnels qui converge vers un rationnel : cela ne contredit rien.
- Affirmer la croissance des approximations décimales « par évidence » sans l'argument sur la partie entière.
- Oublier l'argument d'unicité de la limite.
