---
id: statistique-dispersion
titre: "Indicateurs de dispersion : étendue, écart interquartile, écart-type"
domaine: probabilites-statistiques
programmes: [licence, lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[statistique-position]]"]
ouvre_sur: ["[[series-deux-variables]]"]
voir_aussi: ["[[variance-ecart-type]]", "[[representations-donnees]]"]
origine: lemme
relecture: a-relire
---

## Définition

Avec les notations de [[statistique-position]] (valeurs $x_i$, effectifs $n_i$, effectif total $N$, moyenne $\bar x$) :

- **Étendue** : $\max x_i-\min x_i$.
- **Écart interquartile** : $Q_3-Q_1$ ; l'intervalle $[Q_1,Q_3]$ contient au moins la moitié des données.
- **Variance** : $V=\dfrac1N\sum_{i=1}^pn_i(x_i-\bar x)^2$ ; **écart-type** : $\sigma=\sqrt V$, dans l'unité des données.

## Énoncé

1. **König-Huygens.** $V=\dfrac1N\sum_{i=1}^pn_ix_i^2-\bar x^2$ (moyenne des carrés moins carré de la moyenne).
2. Si $y_i=ax_i+b$, alors $V_y=a^2V_x$ et $\sigma_y=|a|\sigma_x$ ; l'étendue et l'écart interquartile sont multipliés par $|a|$.
3. $V=0$ si et seulement si toutes les données sont égales.
4. Interprétation : $\sigma$ est la distance quadratique moyenne à $\bar x$ ; le couple (moyenne, écart-type) se lit avec la moyenne, le couple (médiane, écart interquartile) avec la médiane, et ce dernier est **robuste** aux valeurs extrêmes.

## Exemples et contre-exemples

- Série $2,4,4,4,5,5,7,9$ : $\bar x=5$, $V=\frac{9+1+1+1+0+0+4+16}{8}=4$, $\sigma=2$ ; étendue $7$.
- Deux séries peuvent avoir même moyenne et même étendue mais des écarts-types différents : $0,5,5,5,10$ ($\sigma=\sqrt{10}$) et $0,0,5,10,10$ ($\sigma=\sqrt{20}$).
- En statistique inférentielle, on rencontre aussi la variance corrigée $\frac{1}{N-1}\sum(x_i-\bar x)^2$ (calculatrices : $s$ ou $\sigma_{n-1}$) ; au lycée, la variance d'une série est celle divisée par $N$.

## Erreurs classiques

- Lire la mauvaise touche de la calculatrice ($s_x$ au lieu de $\sigma_x$).
- Écrire $V_y=aV_x+b$ pour un changement affine.
- Comparer les dispersions de deux séries avec des indicateurs de natures différentes (écart-type pour l'une, écart interquartile pour l'autre).
- Additionner des écarts-types de sous-groupes pour obtenir celui de la série totale.

## À l'oral

Leçon 05. Étendue au cycle 4 ; écart interquartile et écart-type en seconde ; le diagramme en boîte (voir [[representations-donnees]]) visualise médiane, quartiles et étendue.
