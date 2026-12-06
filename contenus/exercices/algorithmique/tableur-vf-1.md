---
id: tableur-vf-1
type: vrai-faux
titre: "Une suite qui semble atteindre sa limite"
notions: [tableur]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
On calcule au tableur les termes de $u_0 = 2$, $u_{n+1} = 0{,}5\,u_n + 3$. À partir d'une certaine ligne, la colonne affiche exactement 6, même avec le plus grand nombre de décimales possible. Vrai ou faux : la suite $(u_n)$ est stationnaire, égale à 6 à partir d'un certain rang.

## Indices
1. Montre que $v_n = u_n - 6$ définit une suite géométrique.
2. Un nombre de la forme $6 - \varepsilon$, avec $\varepsilon$ très petit, est-il représentable exactement par le logiciel ?

## Étape clé
$u_n = 6 - 4 \times 0{,}5^n$, qui n'est jamais égal à 6 ; l'affichage vient des arrondis du calcul.

## Corrigé
**Faux.** Posons $v_n = u_n - 6$. Alors $v_{n+1} = 0{,}5\,u_n + 3 - 6 = 0{,}5\,(u_n - 6) = 0{,}5\,v_n$, donc $v_n = -4 \times 0{,}5^n$ et
$$
u_n = 6 - 4 \times 0{,}5^n < 6 \quad \text{pour tout } n .
$$
La suite n'est jamais égale à 6. Le tableur calcule avec environ 15 à 16 chiffres significatifs : dès que $4 \times 0{,}5^n$ est de l'ordre de $10^{-16}$ (vers $n = 53$ avec les flottants usuels en double précision), le résultat est arrondi à 6.

Le tableur permet de **conjecturer** la limite (ici 6) ; la preuve, et même la description exacte des termes, demandent un raisonnement.

## Erreurs fréquentes
- Prendre l'affichage du tableur pour une valeur exacte.
- Confondre « tend vers 6 » et « vaut 6 à partir d'un certain rang ».
