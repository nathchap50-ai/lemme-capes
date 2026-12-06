---
id: moindres-carres-vf-1
type: vrai-faux
titre: "Quand les deux droites de régression coïncident"
notions: [moindres-carres]
geste: verifier-hypotheses
difficulte: 3
duree: 12
profils: []
confusions: [regression-y-en-x-et-x-en-y]
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soit une série double avec $\sigma_x>0$ et $\sigma_y>0$. Vrai ou faux : la droite de régression de $y$ en $x$ et celle de $x$ en $y$ sont confondues si et seulement si $|r|=1$.

## Indices
1. Écris les deux droites sous la forme d'équations passant par $G(\bar x,\bar y)$.
2. Traite à part le cas $\operatorname{cov}(x,y)=0$.

## Étape clé
Pour $\operatorname{cov}(x,y)\neq 0$, les deux droites passent par $G$ et ont pour pentes $\frac{\operatorname{cov}}{\sigma_x^2}$ et $\frac{\sigma_y^2}{\operatorname{cov}}$ : elles coïncident si et seulement si $\operatorname{cov}^2=\sigma_x^2\sigma_y^2$.

## Corrigé
**Vrai.** Notons $c=\operatorname{cov}(x,y)$. Les deux droites passent par $G$ :
- régression de $y$ en $x$ : $y-\bar y=\frac{c}{\sigma_x^2}(x-\bar x)$ ;
- régression de $x$ en $y$ : $x-\bar x=\frac{c}{\sigma_y^2}(y-\bar y)$.

Si $c=0$ (donc $r=0$), la première est horizontale et la seconde verticale : elles sont distinctes, et $|r|\neq 1$.

Si $c\neq 0$, la seconde s'écrit $y-\bar y=\frac{\sigma_y^2}{c}(x-\bar x)$. Deux droites passant par $G$ sont confondues si et seulement si elles ont la même pente :
$$
\frac{c}{\sigma_x^2}=\frac{\sigma_y^2}{c}\iff c^2=\sigma_x^2\sigma_y^2\iff r^2=1.
$$
D'où l'équivalence. En général $|r|<1$, et les deux droites forment un angle d'autant plus ouvert que $|r|$ est petit.

## Erreurs fréquentes
- Écrire la seconde droite avec la pente $\frac{c}{\sigma_y^2}$ dans le repère $(x,y)$ sans l'inverser.
- Oublier le cas $c=0$, où l'on ne peut pas diviser par $c$.
