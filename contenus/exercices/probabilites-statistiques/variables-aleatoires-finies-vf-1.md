---
id: variables-aleatoires-finies-vf-1
type: vrai-faux
titre: "Même loi et somme"
notions: [variables-aleatoires-finies]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [loi-egale-donc-variables-egales]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $X$ et $Y$ sont deux variables aléatoires sur le même univers fini, de même loi, alors $X+Y$ a la même loi que $2X$.

## Indices
1. Deux variables de même loi ne sont pas forcément égales.
2. Pense à $X$ de loi $\mathcal{B}\left(\frac12\right)$ et $Y=1-X$.

## Étape clé
Comprendre que la loi de $X+Y$ dépend de la loi du **couple** $(X,Y)$, pas seulement des lois de $X$ et de $Y$.

## Corrigé
**Faux.** On lance une pièce équilibrée ; soit $X=1$ si pile et $X=0$ sinon, et $Y=1-X$. Alors $P(Y=1)=P(X=0)=\frac12$ : $X$ et $Y$ suivent la même loi $\mathcal{B}\left(\frac12\right)$. Pourtant $X+Y=1$ pour toute issue, tandis que $2X$ vaut $0$ ou $2$ avec probabilité $\frac12$ chacun. Les lois de $X+Y$ et de $2X$ sont différentes.

L'énoncé devient vrai si l'on suppose $X=Y$ ; il est faux en général même pour des variables indépendantes : pour $X$, $Y$ indépendantes de loi $\mathcal{B}\left(\frac12\right)$, $X+Y\sim\mathcal{B}\left(2,\frac12\right)$ prend la valeur $1$.

## Erreurs fréquentes
- Raisonner comme si « même loi » voulait dire « même variable ».
