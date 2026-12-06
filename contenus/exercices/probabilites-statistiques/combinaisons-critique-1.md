---
id: combinaisons-critique-1
type: critique
titre: "Mains contenant au moins un as"
notions: [combinaisons]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [au-moins-un-compte-double]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
On tire au hasard une main de $5$ cartes dans un jeu de $32$ cartes qui contient $4$ as. Un candidat calcule la probabilité que la main contienne au moins un as. Trouve la ligne fautive, puis donne le bon résultat.

## Raisonnement
1. Il y a $\binom{32}{5}=201\,376$ mains, toutes équiprobables.
2. Pour construire une main contenant au moins un as, on choisit un as ($4$ choix), puis on complète par $4$ cartes parmi les $31$ restantes ($\binom{31}{4}=31\,465$ choix).
3. Par le principe multiplicatif, il y a $4\times 31\,465=125\,860$ mains contenant au moins un as.
4. La probabilité cherchée est $\frac{125\,860}{201\,376}\approx 0{,}625$.

## Indices
1. La construction de la ligne 2 permet bien d'obtenir toutes les mains voulues. Mais combien de fois obtient-on une main qui contient deux as ?
2. Passe par l'événement contraire : « aucun as ».

## Étape clé
Comprendre que le principe multiplicatif compte des suites de choix, et qu'il ne compte des objets que si chaque objet correspond à **une seule** suite de choix.

## Corrigé
**La ligne 3 est fausse.** La procédure de la ligne 2 fabrique bien toutes les mains contenant au moins un as, mais une main contenant $j$ as est fabriquée $j$ fois (une fois pour chaque as choisi en premier). Le nombre $125\,860$ compte des couples (as distingué, main), pas des mains.

**Calcul correct.** Les mains sans as sont formées de $5$ cartes parmi les $28$ qui ne sont pas des as : il y en a $\binom{28}{5}=98\,280$. Donc
$$
P(\text{au moins un as})=1-\frac{98\,280}{201\,376}=\frac{103\,096}{201\,376}=\frac{1841}{3596}\approx 0{,}512.
$$

## Erreurs fréquentes
- Placer l'erreur en ligne 2 : la construction est correcte, c'est le comptage qui en est tiré qui est faux.
- Croire qu'un résultat inférieur à $1$ valide le calcul : la surestimation ici reste sous $1$ et ne se voit pas.
