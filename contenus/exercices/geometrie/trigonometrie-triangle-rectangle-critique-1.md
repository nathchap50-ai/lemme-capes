---
id: trigonometrie-triangle-rectangle-critique-1
type: critique
titre: "Un cosinus dans un triangle qui n'est pas rectangle"
notions: [trigonometrie-triangle-rectangle]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [trigonometrie-hors-triangle-rectangle]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Dans un triangle $ABC$, $AB=4$, $AC=6$ et $\widehat A=60°$. Un élève calcule $BC$. Trouve la ligne fautive, puis calcule correctement $BC$.

## Raisonnement
1. On connaît $AB=4$, $AC=6$ et $\widehat A=60°$.
2. Dans le triangle $ABC$, $\cos\widehat A=\frac{AB}{BC}$ (côté adjacent sur hypoténuse).
3. Donc $BC=\frac{AB}{\cos 60°}=\frac{4}{1/2}=8$.

## Indices
1. Quelle hypothèse la formule « adjacent sur hypoténuse » suppose-t-elle ?
2. L'énoncé dit-il que le triangle est rectangle ?

## Étape clé
Le triangle n'est pas supposé rectangle : il faut la formule d'Al-Kashi.

## Corrigé
**La ligne 2 est fausse** : la définition du cosinus comme rapport de longueurs n'est valable que dans un triangle rectangle, et $ABC$ ne l'est pas (on le vérifie a posteriori : $4^2+6^2=52\neq 28=BC^2$, et les autres égalités de Pythagore échouent aussi).

Avec la formule d'Al-Kashi :
$$
BC^2=AB^2+AC^2-2\,AB\cdot AC\cos\widehat A=16+36-2\times 4\times 6\times\frac12=28,\qquad BC=2\sqrt7\approx 5{,}29.
$$

## Erreurs fréquentes
- Placer l'erreur en ligne 3 : le calcul est juste, c'est la formule de la ligne 2 qui n'a pas de sens ici.
- Utiliser le côté $AC$ comme « hypoténuse » parce qu'il est le plus long des côtés connus.
