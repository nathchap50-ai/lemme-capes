---
id: fonctions-deux-variables-vf-1
type: vrai-faux
titre: "Continuité séparée et continuité"
notions: [fonctions-deux-variables]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: [capes-ext-bac3-2027]
confusions: [continuite-partielle-donc-continuite]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : \mathbb{R}^2 \to \mathbb{R}$. On suppose qu'en **tout** point $(a,b)$ de $\mathbb{R}^2$, les deux fonctions partielles $x \mapsto f(x,b)$ et $y \mapsto f(a,y)$ sont continues sur $\mathbb{R}$.

Assertion : « $f$ est continue sur $\mathbb{R}^2$. » Vrai ou faux ? Justifie.

## Indices
1. Les fonctions partielles ne regardent $f$ que sur des droites horizontales et verticales.
2. Cherche une fonction nulle sur les deux axes mais qui vaut une constante non nulle sur la première bissectrice privée de l'origine.
3. Essaie $f(x,y) = \frac{xy}{x^2+y^2}$ prolongée par $0$ en $(0,0)$, et vérifie l'hypothèse en **tous** les points, pas seulement à l'origine.

## Étape clé
Vérifier que l'hypothèse porte sur tous les points $(a,b)$, y compris ceux qui ne sont pas sur les axes : il faut contrôler $x \mapsto f(x,b)$ pour $b \neq 0$.

## Corrigé
**L'assertion est fausse.** Soit $f(x,y) = \dfrac{xy}{x^2+y^2}$ si $(x,y) \neq (0,0)$ et $f(0,0) = 0$.

**L'hypothèse est vérifiée.** Soit $(a,b) \in \mathbb{R}^2$.
- Si $b \neq 0$, $x \mapsto f(x,b) = \dfrac{bx}{x^2+b^2}$ est une fraction rationnelle dont le dénominateur ne s'annule pas : elle est continue sur $\mathbb{R}$.
- Si $b = 0$, $f(x,0) = 0$ pour tout $x$ (y compris $x=0$) : fonction nulle, continue.

Par symétrie des rôles de $x$ et $y$, $y \mapsto f(a,y)$ est continue sur $\mathbb{R}$ pour tout $a$.

**$f$ n'est pas continue en $(0,0)$.** La suite $u_n = (\frac1n, \frac1n)$ tend vers $(0,0)$ et $f(u_n) = \dfrac{1/n^2}{2/n^2} = \dfrac12$ pour tout $n \geq 1$. Donc $f(u_n) \to \frac12 \neq 0 = f(0,0)$ : par la caractérisation séquentielle, $f$ n'est pas continue en $(0,0)$.

## Erreurs fréquentes
- Vérifier l'hypothèse seulement en $(0,0)$ : l'énoncé la demande en tout point, il faut le faire.
- Croire qu'il suffit de calculer $f(x,0)$ et $f(0,y)$ pour conclure à la continuité ; c'est exactement ce que l'assertion prétend.
- Conclure à la discontinuité sans exhiber de suite (ou de chemin) précis tendant vers $(0,0)$.
