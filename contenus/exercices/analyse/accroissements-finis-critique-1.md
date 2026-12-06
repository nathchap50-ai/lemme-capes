---
id: accroissements-finis-critique-1
type: critique
titre: "Limite de f et limite de f' en l'infini"
notions: [accroissements-finis]
geste: verifier-hypotheses
difficulte: 3
duree: 15
profils: []
confusions: [point-c-maitrise]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat veut démontrer : « si $f$ est dérivable sur $]0, +\infty[$ et admet une limite finie $\ell$ en $+\infty$, alors $f'(x) \to 0$ quand $x \to +\infty$ ». Trouve la ligne fautive, puis montre que l'affirmation est fausse.

## Raisonnement
1. Soit $x > 0$. La fonction $f$ est continue sur $[x, x+1]$ et dérivable sur $]x, x+1[$.
2. Par l'égalité des accroissements finis, il existe $c_x \in \,]x, x+1[$ tel que $f(x+1) - f(x) = f'(c_x)$.
3. Quand $x \to +\infty$, $f(x+1) - f(x) \to \ell - \ell = 0$, donc $f'(c_x) \to 0$, et $c_x \to +\infty$ puisque $c_x > x$.
4. Comme $c_x$ tend vers $+\infty$, on en déduit que $f'(y) \to 0$ quand $y \to +\infty$.

## Indices
1. Les lignes 1 à 3 sont correctes. Que sait-on exactement à la fin de la ligne 3 ?
2. Les points $c_x$ sont imposés par le théorème : remplissent-ils tous les grands réels ?
3. Pense à une fonction qui tend vers $0$ en oscillant de plus en plus vite, par exemple $\frac{\sin(x^2)}{x}$.

## Étape clé
Distinguer « $f'$ tend vers $0$ le long de certains points $c_x$ » et « $f'(y)$ tend vers $0$ quand $y$ parcourt tous les réels assez grands ».

## Corrigé
**La ligne 4 est fausse.** La ligne 3 montre seulement que $f'$ tend vers $0$ le long des points particuliers $c_x$, que l'on ne choisit pas et que l'on ne connaît pas. Rien n'assure que, pour $y$ grand quelconque, $f'(y)$ soit petit : entre deux points $c_x$, $f'$ peut prendre de grandes valeurs.

**Contre-exemple.** Soit $f(x) = \dfrac{\sin(x^2)}{x}$ sur $]0, +\infty[$. On a $|f(x)| \leq \frac1x$, donc $f(x) \to 0$. La fonction est dérivable et
$$
f'(x) = \frac{2x \cdot x\cos(x^2) - \sin(x^2)}{x^2} = 2\cos(x^2) - \frac{\sin(x^2)}{x^2}.
$$
Pour $y_k = \sqrt{2k\pi}$ ($k \geq 1$), $\cos(y_k^2) = 1$ et $\sin(y_k^2) = 0$, donc $f'(y_k) = 2$, alors que $y_k \to +\infty$. Donc $f'$ ne tend pas vers $0$ en $+\infty$.

**Ce qui est vrai.** Si $f$ a une limite finie en $+\infty$ **et** si $f'$ admet une limite $L$ en $+\infty$, alors $L = 0$ : dans ce cas, la ligne 3 donne $f'(c_x) \to L$ (composition de limites, car $c_x \to +\infty$) et $f'(c_x) \to 0$, d'où $L = 0$.

## Erreurs fréquentes
- Placer la faute en ligne 3 : $c_x > x$ entraîne bien $c_x \to +\infty$.
- Croire qu'une fonction qui se stabilise a nécessairement une courbe « qui s'aplatit » : la pente peut rester grande sur des intervalles de plus en plus courts.
