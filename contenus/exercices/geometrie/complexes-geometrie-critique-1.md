---
id: complexes-geometrie-critique-1
type: critique
titre: "Un angle orienté de signe faux"
notions: [complexes-geometrie]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [argument-quotient-inverse]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Dans le plan complexe, $A$, $B$, $C$ ont pour affixes $a=0$, $b=1$ et $c=i$. Un élève calcule l'angle orienté $(\overrightarrow{AB},\overrightarrow{AC})$. Trouve la ligne fautive, puis donne la bonne valeur.

## Raisonnement
1. On a $a=0$, $b=1$ et $c=i$.
2. $(\overrightarrow{AB},\overrightarrow{AC})\equiv\arg\frac{b-a}{c-a}\pmod{2\pi}$.
3. Or $\frac{b-a}{c-a}=\frac1i=-i$.
4. Donc $(\overrightarrow{AB},\overrightarrow{AC})\equiv-\frac\pi2\pmod{2\pi}$.

## Indices
1. Fais une figure : pour aller de $\overrightarrow{AB}$ (vers la droite) à $\overrightarrow{AC}$ (vers le haut), on tourne dans quel sens ?
2. Quel vecteur doit être au numérateur ?

## Étape clé
$(\vec u,\vec v)\equiv\arg\frac{z_{\vec v}}{z_{\vec u}}$ : le vecteur d'arrivée au numérateur.

## Corrigé
**La ligne 2 est fausse** : $(\overrightarrow{AB},\overrightarrow{AC})\equiv\arg\frac{c-a}{b-a}$, avec l'affixe de $\overrightarrow{AC}$ au numérateur. Le calcul de la ligne 3 est juste, mais il donne l'angle $(\overrightarrow{AC},\overrightarrow{AB})$.

Correctement : $\frac{c-a}{b-a}=\frac i1=i$, donc $(\overrightarrow{AB},\overrightarrow{AC})\equiv\frac\pi2\pmod{2\pi}$, ce qui correspond au quart de tour direct de l'axe des abscisses vers l'axe des ordonnées.

## Erreurs fréquentes
- Accuser la ligne 3 : $\frac1i=-i$ est exact.
- Se contenter d'un angle géométrique ($90°$) sans signe, alors que l'énoncé demande un angle orienté.
