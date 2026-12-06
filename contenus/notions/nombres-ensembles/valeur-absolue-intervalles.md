---
id: valeur-absolue-intervalles
titre: "Valeur absolue, inégalités et intervalles"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[calcul-litteral]]"]
ouvre_sur: ["[[limite-suite]]", "[[fonctions-deux-variables]]"]
voir_aussi: ["[[complexes-module-conjugue]]", "[[corps-des-reels]]"]
origine: lemme
relecture: a-relire
---

## Définition

Pour $x \in \mathbb{R}$, $|x| = x$ si $x \geq 0$ et $|x| = -x$ si $x < 0$ ; autrement dit $|x| = \max(x, -x) = \sqrt{x^2}$. Pour $a, b$ réels, $|a - b|$ est la **distance** entre $a$ et $b$ sur la droite réelle.

Un **intervalle** de $\mathbb{R}$ est une partie $I$ telle que : $\forall (x,y) \in I^2,\ \forall z \in \mathbb{R},\ x \leq z \leq y \Rightarrow z \in I$. Les intervalles sont $\varnothing$, les singletons, $[a,b]$, $[a,b[$, $]a,b]$, $]a,b[$, $[a,+\infty[$, $]a,+\infty[$, $]-\infty,b]$, $]-\infty,b[$ et $\mathbb{R}$.

## Énoncé

Pour tous réels $x$, $y$ et tout $r \geq 0$ :

1. $|xy| = |x|\,|y|$, et $|x| = 0 \iff x = 0$.
2. **Inégalité triangulaire** : $|x + y| \leq |x| + |y|$, et $\big||x| - |y|\big| \leq |x - y|$.
3. $|x - a| \leq r \iff a - r \leq x \leq a + r \iff x \in [a - r, a + r]$.
4. $|x| \leq r \iff -r \leq x \leq r$, et $|x| \geq r \iff (x \leq -r \text{ ou } x \geq r)$.

Le cas d'égalité dans l'inégalité triangulaire réelle : $|x + y| = |x| + |y| \iff xy \geq 0$.

Au lycée, la valeur absolue est définie en seconde comme distance à zéro, et les intervalles y sont associés aux inégalités ; le point 3 sert ensuite pour les limites.

## Exemples et contre-exemples

- Encadrement d'une différence (vrai-faux n° 1, épreuve 1 bac+5 2026) : si $2 \leq x \leq 6$ et $3 \leq y \leq 4$, alors $-4 \leq -y \leq -3$, donc $-2 \leq x - y \leq 3$. L'encadrement $-1 \leq x - y \leq 2$, obtenu en soustrayant les bornes membre à membre, est faux ($x = 2$, $y = 4$ donne $-2$).
- $|x - 3| < 2 \iff x \in ]1, 5[$.
- $x \mapsto x|x|$ est dérivable en $0$ (taux d'accroissement $|h| \to 0$), alors que $x \mapsto |x|$ ne l'est pas.

## Erreurs classiques

- Soustraire des inégalités membre à membre.
- Écrire $|x + y| = |x| + |y|$, ou $|{-x}| = x$.
- Confondre $|x| \geq r$ avec une conjonction (« $x \geq -r$ et $x \geq r$ »).
- Oublier qu'une borne infinie est toujours ouverte : $[1, +\infty]$ n'a pas de sens dans $\mathbb{R}$.

## À l'oral

Bac+5 : leçons 28 et 30 (limites, écriture $|u_n - \ell| < \varepsilon$) et 25 (inéquations). Le jury 2026 (bac+5) relève des difficultés sur la valeur absolue dès l'écrit.
