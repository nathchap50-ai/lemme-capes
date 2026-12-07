---
id: fonctions-deux-variables-ce-1
type: contre-exemple
titre: "Limite nulle le long des droites et des paraboles, pas de limite"
notions: [fonctions-deux-variables]
geste: verifier-hypotheses
difficulte: 3
duree: 20
profils: []
confusions: [limite-le-long-des-droites]
origine: lemme
relecture: a-relire
---

## Énoncé
La fiche montre que les droites ne suffisent pas à établir une limite en $(0,0)$, avec $\frac{x^2y}{x^4+y^2}$ et la parabole $y = x^2$. Va plus loin : donne une fonction $f$, définie sur $\mathbb{R}^2 \setminus \{(0,0)\}$ et **bornée**, telle que :

- $f(x,y) \to 0$ quand $(x,y)$ tend vers $(0,0)$ le long de toute droite passant par l'origine ;
- $f(x, cx^2) \to 0$ quand $x \to 0$, pour tout réel $c$ ;
- $f$ n'a pas de limite en $(0,0)$.

Vérifie toutes les propriétés.

## Indices
1. Dans $\frac{x^2y}{x^4+y^2}$, les deux termes du dénominateur sont du même ordre le long de $y = x^2$. Quelle courbe joue ce rôle pour $\frac{x^3y}{x^6+y^2}$ ?
2. Pour la bornitude, utilise $2\lvert uv\rvert \leq u^2 + v^2$.
3. N'oublie pas la droite $x = 0$.

## Étape clé
Avec $f(x,y) = \frac{x^3y}{x^6+y^2}$, le dénominateur est « équilibré » le long de $y = x^3$, où $f$ vaut $\frac12$ ; le long des droites et des paraboles $y = cx^2$, le terme $y^2$ l'emporte et $f$ tend vers $0$.

## Corrigé
Soit $f(x,y) = \dfrac{x^3y}{x^6 + y^2}$ pour $(x,y) \neq (0,0)$ ; le dénominateur ne s'annule qu'en $(0,0)$.

**Bornée.** Avec $u = x^3$ et $v = y$, $x^6 + y^2 \geq 2\lvert x^3y\rvert$, donc $\lvert f\rvert \leq \frac12$.

**Droites.** Sur la droite $x = 0$, $f(0,y) = 0$. Sur la droite $y = mx$, pour $x \neq 0$,
$$
f(x, mx) = \frac{m x^4}{x^6 + m^2x^2} = \frac{m x^2}{x^4 + m^2} \xrightarrow[x\to0]{} 0
$$
(si $m = 0$, $f$ est nulle ; sinon le dénominateur tend vers $m^2 > 0$).

**Paraboles $y = cx^2$.** Pour $x \neq 0$, $f(x, cx^2) = \dfrac{c x^5}{x^6 + c^2x^4} = \dfrac{c x}{x^2 + c^2} \to 0$ (même distinction selon que $c = 0$ ou non).

**Pas de limite.** Pour $x \neq 0$, $f(x, x^3) = \dfrac{x^6}{2x^6} = \dfrac12$. Les suites $\left(\frac1n, \frac{1}{n^3}\right)$ et $\left(\frac1n, 0\right)$ tendent vers $(0,0)$ et leurs images tendent vers $\frac12$ et $0$ : $f$ n'a pas de limite en $(0,0)$.

**Généralisation.** Pour tout entier $k \geq 1$, $\frac{x^ky}{x^{2k} + y^2}$ tend vers $0$ le long de toutes les courbes $y = cx^j$ avec $j < k$, et vaut $\frac12$ sur $y = x^k$. Aucune famille de courbes fixée à l'avance ne suffit : il faut une majoration qui ne dépend que de la distance à l'origine.

## Erreurs fréquentes
- Oublier la droite $x = 0$, qui n'est pas de la forme $y = mx$.
- Traiter les paraboles $y = cx^2$ seulement pour $c = 1$.
- Conclure à l'absence de limite avec une seule suite : il en faut deux qui donnent des limites différentes, ou une suite le long de laquelle $f$ n'a pas de limite.
