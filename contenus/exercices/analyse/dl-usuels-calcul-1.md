---
id: dl-usuels-calcul-1
type: calcul
titre: "DL d'ordre 5 de arc sinus"
notions: [dl-usuels]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: 'x + \frac{x^3}{6} + \frac{3x^5}{40} + o(x^5)'
origine: lemme
relecture: a-relire
---

## Énoncé
Détermine le développement limité d'ordre $5$ en $0$ de $\arcsin$.

## Indices
1. $\arcsin$ est dérivable sur $]-1, 1[$, de dérivée $x \mapsto \frac{1}{\sqrt{1 - x^2}}$.
2. Écris $\frac{1}{\sqrt{1-x^2}} = (1 + u)^{-1/2}$ avec $u = -x^2$.
3. Il suffit d'un DL d'ordre $4$ de la dérivée, donc d'un DL d'ordre $2$ en $u$.

## Étape clé
Le DL de la dérivée s'obtient par composition avec $u = -x^2 \to 0$, puis on **intègre** (et non dérive) terme à terme, sans oublier $\arcsin 0 = 0$.

## Corrigé
Pour $x \in \,]-1, 1[$, $\arcsin'(x) = (1 - x^2)^{-1/2}$. Avec $\alpha = -\frac12$ :

$$
(1+u)^{-1/2} = 1 - \frac{u}{2} + \frac{\left(-\frac12\right)\left(-\frac32\right)}{2}u^2 + o(u^2) = 1 - \frac u2 + \frac{3}{8}u^2 + o(u^2).
$$

On substitue $u = -x^2$, qui tend vers $0$ ; $o(u^2) = o(x^4)$ :

$$
\arcsin'(x) = 1 + \frac{x^2}{2} + \frac{3x^4}{8} + o(x^4).
$$

$\arcsin$ est dérivable sur $]-1,1[$ et $\arcsin 0 = 0$ ; par primitivation des DL :

$$
\arcsin x = x + \frac{x^3}{6} + \frac{3x^5}{40} + o(x^5).
$$

Contrôle : $\arcsin$ est impaire, seuls des termes impairs apparaissent ; le premier terme redonne $\arcsin x \sim x$.

## Erreurs fréquentes
- Écrire $\frac{3}{8} \cdot \frac{1}{4}$ au lieu de $\frac38 \cdot \frac15$ en intégrant $x^4$.
- Oublier de remplacer $u^2$ par $x^4$ (et non $-x^4$).
- Annoncer un DL d'ordre $4$ : l'intégration fait gagner un ordre, et la parité en donne un de plus ($o(x^6)$ serait même correct).
