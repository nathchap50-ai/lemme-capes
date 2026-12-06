---
id: simulation-aleatoire-calcul-1
type: calcul
titre: "Deux dés, deux modèles"
notions: [simulation-aleatoire]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: [tirage-unique-pour-somme]
reponse: 'P(S \geq 10) = \frac{1}{6}'
origine: lemme
relecture: a-relire
---

## Énoncé
On lance deux dés équilibrés et on note $S$ la somme des résultats. Un élève simule l'expérience avec `randint(1, 6) + randint(1, 6)`, un autre avec `randint(2, 12)`.

1. Calcule $P(S \geq 10)$.
2. Vers quelle valeur tend la fréquence de l'événement « résultat $\geq 10$ » dans chacune des deux simulations, quand le nombre d'essais grandit ?

## Indices
1. Il y a 36 couples équiprobables.
2. Énumère les couples de somme 10, 11 et 12.
3. Avec `randint(2, 12)`, les 11 valeurs sont équiprobables.

## Étape clé
Compter les couples : 3 de somme 10, 2 de somme 11, 1 de somme 12.

## Corrigé
1. Les couples $(1^{\text{er}} \text{ dé}, 2^{\text{e}} \text{ dé})$ sont équiprobables, au nombre de 36. Somme 10 : $(4, 6)$, $(5, 5)$, $(6, 4)$ ; somme 11 : $(5, 6)$, $(6, 5)$ ; somme 12 : $(6, 6)$. Donc $P(S \geq 10) = \frac{6}{36} = \frac{1}{6}$.
2. Pour la première simulation, la fréquence tend vers $\frac{1}{6} \approx 0{,}167$ (loi des grands nombres). Pour la seconde, elle tend vers $\frac{3}{11} \approx 0{,}273$ : cette simulation ne modélise pas l'expérience.

## Erreurs fréquentes
- Compter $(4, 6)$ et $(6, 4)$ comme un seul cas.
- Penser qu'un grand nombre d'essais corrige un mauvais modèle.
