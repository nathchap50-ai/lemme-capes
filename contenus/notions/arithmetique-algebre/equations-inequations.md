---
id: equations-inequations
titre: "Équations et inéquations : résolution et modélisation"
domaine: arithmetique-algebre
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[calcul-litteral]]"]
ouvre_sur: ["[[systemes-lineaires]]"]
voir_aussi: ["[[trinome-second-degre]]", "[[valeur-absolue-intervalles]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une **équation** d'inconnue $x \in E$ est une égalité $f(x) = g(x)$ entre deux expressions ; la **résoudre**, c'est déterminer l'ensemble $S = \{x \in E,\ f(x) = g(x)\}$. Une **inéquation** est définie de même avec $<$, $\leq$, $>$ ou $\geq$ dans $E \subset \mathbb{R}$.

Deux équations sont **équivalentes** si elles ont le même ensemble de solutions. Toute la résolution repose sur des transformations qui préservent cet ensemble.

## Énoncé (transformations licites)

Pour $x$ dans le domaine d'étude :

1. $A = B \iff A + C = B + C$, et $A \leq B \iff A + C \leq B + C$.
2. Pour $k \neq 0$, $A = B \iff kA = kB$. Pour $k > 0$, $A \leq B \iff kA \leq kB$ ; pour $k < 0$, $A \leq B \iff kA \geq kB$.
3. **Produit nul.** $AB = 0 \iff A = 0$ ou $B = 0$ (intégrité de $\mathbb{R}$).
4. Si $h$ est strictement croissante sur un intervalle contenant $A$ et $B$, $A \leq B \iff h(A) \leq h(B)$ ; par exemple $\exp$, $\ln$ sur $\mathbb{R}_+^*$, $t \mapsto t^2$ sur $\mathbb{R}_+$.

Pour une inéquation de la forme $P(x)/Q(x) \geq 0$, on étudie le signe par un **tableau de signes**, sans multiplier par $Q(x)$ dont le signe varie.

## Exemples et contre-exemples

- $\sqrt{x + 2} = x$ : en élevant au carré, $x^2 - x - 2 = 0$, soit $x \in \{-1, 2\}$ ; mais $-1$ ne convient pas ($\sqrt{1} \neq -1$). Ici l'élévation au carré n'est qu'une implication ; la condition $x \geq 0$ rétablit l'équivalence. $S = \{2\}$.
- $\dfrac{1}{x} \leq 1$ sur $\mathbb{R}^*$ : on écrit $\dfrac{x - 1}{x} \geq 0$, d'où $S = ]-\infty, 0[ \cup [1, +\infty[$. Multiplier par $x$ aurait fait perdre les $x < 0$.
- $x^2 = 3x$ : diviser par $x$ fait perdre la solution $0$ ; $x(x - 3) = 0$ donne $S = \{0, 3\}$.

## Erreurs classiques

- Diviser par une expression qui peut être nulle, ou multiplier une inéquation par une expression de signe inconnu.
- Élever au carré sans vérifier les solutions ni préciser le signe des membres.
- Enchaîner des « $\iff$ » qui ne sont que des « $\Rightarrow$ ».
- Oublier le domaine de définition (dénominateurs, racines, logarithmes).

## À l'oral

Bac+5 : leçons 25 (modélisation par équations ou inéquations) et 39 (résolution exacte ou approchée). Le collège introduit la résolution d'équations du premier degré et la mise en équation (cycle 4) ; la seconde travaille les inéquations, les tableaux de signes et la résolution graphique. Ouvre sur les [[systemes-lineaires]] et le [[trinome-second-degre]].
