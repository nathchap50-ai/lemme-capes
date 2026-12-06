---
id: continuite-uniforme-demo-1
type: demonstration
titre: "La racine carrée : uniformément continue, pas lipschitzienne"
notions: [continuite-uniforme]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: [capes-ext-bac3-2027]
confusions: [uniformement-continue-donc-lipschitzienne]
origine: lemme
relecture: a-relire
---

## Énoncé
1. Montre que pour tous réels $x \geq y \geq 0$, $\sqrt x - \sqrt y \leq \sqrt{x - y}$.
2. En déduire que $\sqrt{\cdot}$ est uniformément continue sur $[0,+\infty[$.
3. Montre que $\sqrt{\cdot}$ n'est lipschitzienne sur aucun intervalle $[0,a]$ avec $a > 0$.
4. Montre qu'elle est lipschitzienne sur $[1,+\infty[$, et donne une constante.

## Indices
1. Les deux membres de l'inégalité de la question 1 sont positifs : compare $x$ et $\left(\sqrt y + \sqrt{x-y}\right)^2$.
2. Pour la question 2, choisis $\eta$ en fonction de $\varepsilon$ seulement.
3. Pour la question 3, regarde le taux d'accroissement entre $0$ et $x$.
4. Pour la question 4, utilise l'inégalité des accroissements finis.

## Étape clé
Choisir $\eta = \varepsilon^2$ indépendamment du point : c'est ce qui distingue la continuité uniforme de la continuité.

## Corrigé
**1.** Pour $x \geq y \geq 0$ :
$$
\left(\sqrt y + \sqrt{x - y}\right)^2 = y + (x - y) + 2\sqrt{y(x-y)} = x + 2\sqrt{y(x-y)} \geq x.
$$
Les nombres $\sqrt y + \sqrt{x-y}$ et $\sqrt x$ sont positifs et la fonction racine carrée est croissante, donc $\sqrt y + \sqrt{x - y} \geq \sqrt x$, soit $\sqrt x - \sqrt y \leq \sqrt{x - y}$.

**2.** Par symétrie, pour tous $x, y \geq 0$, $|\sqrt x - \sqrt y| \leq \sqrt{|x - y|}$. Soit $\varepsilon > 0$ et $\eta = \varepsilon^2$. Si $|x - y| \leq \eta$, alors $|\sqrt x - \sqrt y| \leq \sqrt{\eta} = \varepsilon$. Comme $\eta$ ne dépend que de $\varepsilon$, $\sqrt{\cdot}$ est uniformément continue sur $[0,+\infty[$.

**3.** Soit $a > 0$. Si $\sqrt{\cdot}$ était $k$-lipschitzienne sur $[0,a]$, on aurait pour tout $x \in \,]0,a]$ : $\sqrt x = |\sqrt x - \sqrt 0| \leq k x$, soit $\frac{1}{\sqrt x} \leq k$. Or $\frac{1}{\sqrt x} \to +\infty$ quand $x \to 0^+$ : contradiction.

**4.** Sur $[1,+\infty[$, $\sqrt{\cdot}$ est dérivable et $0 < \frac{1}{2\sqrt x} \leq \frac12$. Par l'inégalité des accroissements finis, $|\sqrt x - \sqrt y| \leq \frac12 |x - y|$ pour $x, y \geq 1$ : elle est $\frac12$-lipschitzienne.

Conclusion : la continuité uniforme est strictement plus faible que le caractère lipschitzien.

## Erreurs fréquentes
- Élever au carré une inégalité sans vérifier que les deux membres sont positifs.
- Prendre $\eta$ dépendant de $x$ (par exemple $\eta = 2\sqrt x\,\varepsilon$) : on ne prouve alors que la continuité.
- À la question 3, se contenter de dire que la dérivée n'est pas bornée sans relier cela à la définition de « lipschitzienne ».
