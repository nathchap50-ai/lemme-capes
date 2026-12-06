---
id: developpements-serie-entiere-ce-1
type: contre-exemple
titre: "Une fonction de classe C infini non développable"
notions: [developpements-serie-entiere]
geste: rediger-preuve
difficulte: 3
duree: 30
profils: []
confusions: [dl-confondu-avec-dse]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne une fonction $f$ de classe $C^\infty$ sur $\mathbb{R}$ qui n'est développable en série entière sur aucun intervalle $]-r, r[$ avec $r > 0$. Démontre toutes ses propriétés.

## Indices
1. Cherche une fonction dont toutes les dérivées en $0$ sont nulles, sans être nulle au voisinage de $0$.
2. Essaie $f(x) = e^{-1/x^2}$ pour $x \neq 0$ et $f(0) = 0$.
3. Montre par récurrence que, pour $x \neq 0$, $f^{(n)}(x) = P_n\!\left(\frac1x\right) e^{-1/x^2}$ avec $P_n$ polynomiale.
4. Utilise le théorème de la limite de la dérivée pour passer de $f^{(n)}$ à $f^{(n+1)}$ en $0$.

## Étape clé
Établir, par récurrence, que $f^{(n)}$ est dérivable en $0$ avec $f^{(n+1)}(0) = 0$, grâce à la continuité de $f^{(n)}$ en $0$ et à la limite nulle de $f^{(n+1)}$ en $0$.

## Corrigé
Soit $f(x) = e^{-1/x^2}$ pour $x \neq 0$ et $f(0) = 0$.

**Étape 1 : forme des dérivées hors de $0$.** Sur $\mathbb{R}^*$, $f$ est $C^\infty$ (composée de fonctions $C^\infty$). Montrons par récurrence qu'il existe une fonction polynomiale $P_n$ telle que $f^{(n)}(x) = P_n\!\left(\frac1x\right) e^{-1/x^2}$ pour $x \neq 0$. Pour $n = 0$, $P_0 = 1$. Si c'est vrai au rang $n$, en dérivant :
$$
f^{(n+1)}(x) = \left( -\frac{1}{x^2} P_n'\!\left(\frac1x\right) + \frac{2}{x^3} P_n\!\left(\frac1x\right) \right) e^{-1/x^2},
$$
d'où le rang $n+1$ avec $P_{n+1}(u) = 2u^3 P_n(u) - u^2 P_n'(u)$.

**Étape 2 : limites en $0$.** Pour tout entier $k \geq 0$, avec $u = \frac1x$, $|u|^k e^{-u^2} \to 0$ quand $|u| \to +\infty$ (croissances comparées). Donc $P\!\left(\frac1x\right) e^{-1/x^2} \to 0$ quand $x \to 0$ pour tout polynôme $P$ ; en particulier $f^{(n)}(x) \to 0$ pour tout $n$.

**Étape 3 : dérivées en $0$.** Montrons par récurrence que $f$ est $n$ fois dérivable sur $\mathbb{R}$, avec $f^{(n)}$ continue en $0$ et $f^{(n)}(0) = 0$. Pour $n = 0$ : $f(x) \to 0 = f(0)$. Si c'est vrai au rang $n$ : $f^{(n)}$ est continue sur $\mathbb{R}$, dérivable sur $\mathbb{R}^*$, et $f^{(n+1)}(x) \to 0$ quand $x \to 0$. Par le théorème de la limite de la dérivée, $f^{(n)}$ est dérivable en $0$ et $f^{(n+1)}(0) = 0$ ; $f^{(n+1)}$ est continue en $0$ par l'étape 2. Ainsi $f$ est $C^\infty$ sur $\mathbb{R}$ et $f^{(n)}(0) = 0$ pour tout $n$.

**Étape 4 : $f$ n'est pas DSE.** Si $f$ était égale sur $]-r, r[$ ($r > 0$) à la somme d'une série entière $\sum a_n x^n$, on aurait $a_n = \frac{f^{(n)}(0)}{n!} = 0$ pour tout $n$, donc $f = 0$ sur $]-r, r[$. Or $f\!\left(\frac r2\right) = e^{-4/r^2} > 0$. Contradiction.

**Remarque.** $f$ admet en $0$ le développement limité nul à tout ordre : $f(x) = o(x^n)$ pour tout $n$. Avoir des DL à tout ordre ne donne pas un DSE.

## Erreurs fréquentes
- Calculer $f'(0)$ par « dérivée de $e^{-1/x^2}$ en $0$ » : l'expression n'a pas de sens en $0$, il faut le taux d'accroissement ou la limite de la dérivée.
- Oublier la continuité de $f^{(n)}$ en $0$, hypothèse du théorème de la limite de la dérivée.
- Conclure « $f$ n'est pas DSE car sa série de Taylor diverge » : elle converge (elle est nulle), mais pas vers $f$.
