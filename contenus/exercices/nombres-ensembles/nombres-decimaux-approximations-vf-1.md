---
id: nombres-decimaux-approximations-vf-1
type: vrai-faux
titre: "Somme d'inverses d'entiers et nombre décimal"
notions: [nombres-decimaux-approximations]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques (bac+5), épreuve d'admissibilité 1, vrai-faux n° 4 (réécrit)"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19853/download
---

## Énoncé
Vrai ou faux : la somme des inverses de trois entiers naturels non nuls deux à deux distincts n'est jamais un nombre décimal.

## Indices
1. Cherche des entiers dont l'inverse est décimal.
2. Les inverses de $2$, $4$, $5$, $8$, $10$ sont décimaux.
3. Une somme de décimaux est décimale.

## Étape clé
Remarquer que $\frac{1}{n}$ est décimal dès que $n$ n'a pas d'autres facteurs premiers que $2$ et $5$, et que $\mathbb{D}$ est stable par addition.

## Corrigé
**Faux.** $\frac{1}{2} + \frac{1}{4} + \frac{1}{5} = 0{,}5 + 0{,}25 + 0{,}2 = 0{,}95$, qui est décimal ($\frac{95}{100}$). Les entiers $2$, $4$, $5$ sont distincts et non nuls.

Un seul contre-exemple suffit à réfuter cette assertion universelle. On trouve même des sommes entières : $\frac{1}{2} + \frac{1}{3} + \frac{1}{6} = 1$, avec des inverses non décimaux.

## Erreurs fréquentes
- Ne tester que des entiers comme $3$, $6$, $7$ dont les inverses ne sont pas décimaux, puis répondre « vrai ».
- Croire qu'un exemple qui marche prouve l'énoncé.
