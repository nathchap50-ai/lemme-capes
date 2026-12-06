---
id: moindres-carres-critique-1
type: critique
titre: "Une pente confondue avec le coefficient de corrélation"
notions: [moindres-carres]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [regression-y-en-x-et-x-en-y]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Pour la série double $(1,2)$, $(2,3)$, $(3,5)$, $(4,6)$, un élève cherche la droite de régression de $y$ en $x$. Trouve la ligne fautive, puis donne l'équation correcte.

## Raisonnement
1. Le point moyen est $G\left(\frac52\,;\,4\right)$.
2. On calcule $\operatorname{cov}(x,y)=\frac74$, $\sigma_x^2=\frac54$ et $\sigma_y^2=\frac52$.
3. Le coefficient directeur est $\hat a=\frac{\operatorname{cov}(x,y)}{\sigma_x\sigma_y}=\frac{7\sqrt2}{10}\approx 0{,}99$.
4. La droite passe par $G$, donc $\hat b=4-0{,}99\times 2{,}5\approx 1{,}53$.

## Indices
1. Le quotient de la ligne 3 est toujours compris entre $-1$ et $1$ : est-ce plausible pour une pente ?
2. Regarde les données : quand $x$ augmente de $3$, de combien $y$ augmente-t-il ?

## Étape clé
La pente des moindres carrés est $\frac{\operatorname{cov}(x,y)}{\sigma_x^2}$ ; $\frac{\operatorname{cov}(x,y)}{\sigma_x\sigma_y}$ est le coefficient de corrélation $r$.

## Corrigé
Les lignes 1 et 2 sont justes. **La ligne 3 est fausse** : $\frac{\operatorname{cov}(x,y)}{\sigma_x\sigma_y}$ est le coefficient de corrélation, qui mesure la qualité de l'alignement mais n'est pas une pente (il ne dépend pas des unités). La ligne 4 utilise correctement le point moyen, mais avec une pente fausse.

Calcul correct :
$$
\hat a=\frac{\operatorname{cov}(x,y)}{\sigma_x^2}=\frac{7/4}{5/4}=\frac75=1{,}4,\qquad\hat b=4-1{,}4\times\frac52=0{,}5.
$$
La droite de régression est $y=1{,}4x+0{,}5$, cohérente avec les données (de $x=1$ à $x=4$, $y$ passe de $2$ à $6$).

## Erreurs fréquentes
- Accuser la ligne 4 : la droite passe bien par $G$, c'est la pente qui est fausse.
- Arrondir $\hat a$ avant de calculer $\hat b$ : on garde les valeurs exactes jusqu'au bout.
