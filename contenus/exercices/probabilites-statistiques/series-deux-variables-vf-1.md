---
id: series-deux-variables-vf-1
type: vrai-faux
titre: "Changer d'unité de température"
notions: [series-deux-variables]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Une série double relie la température $x$ (en degrés Celsius) et la consommation $y$ d'électricité. Vrai ou faux : si l'on exprime les températures en degrés Fahrenheit, $x'=1{,}8x+32$, le coefficient de corrélation linéaire entre température et consommation change.

## Indices
1. Comment la covariance et l'écart-type se transforment-ils quand on remplace $x_i$ par $ax_i+b$ ?
2. Le signe de $a$ compte-t-il ?

## Étape clé
$\operatorname{cov}(x',y)=a\operatorname{cov}(x,y)$ et $\sigma_{x'}=|a|\sigma_x$, donc $r'=\frac{a}{|a|}\,r$.

## Corrigé
**Faux.** Avec $x_i'=ax_i+b$ et $a=1{,}8$, on a $x_i'-\bar x'=a(x_i-\bar x)$. Par conséquent
$$
\operatorname{cov}(x',y)=a\operatorname{cov}(x,y),\qquad\sigma_{x'}=|a|\sigma_x,
$$
et
$$
r'=\frac{a\operatorname{cov}(x,y)}{|a|\sigma_x\sigma_y}=r\quad\text{car }a>0.
$$
Le coefficient de corrélation est sans unité et ne dépend pas du choix d'unités ni d'origine. Seul un changement d'unité avec $a<0$ changerait son signe.

## Erreurs fréquentes
- Penser que l'ajout de $32$ modifie $r$ : une translation ne change ni la covariance ni les écarts-types.
- Confondre $r$ avec la pente de la droite de régression, qui, elle, dépend des unités.
