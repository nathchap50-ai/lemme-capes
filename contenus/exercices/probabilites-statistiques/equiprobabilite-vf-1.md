---
id: equiprobabilite-vf-1
type: vrai-faux
titre: "Au moins un six en quatre lancers"
notions: [equiprobabilite]
geste: appliquer
difficulte: 1
duree: 8
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
On lance quatre fois un dé équilibré. Vrai ou faux : la probabilité d'obtenir au moins un $6$ est strictement supérieure à $\frac12$.

## Indices
1. Choisis l'univers $\llbracket 1,6\rrbracket^4$ : pourquoi est-il muni de l'équiprobabilité ?
2. Compte plutôt les issues qui ne contiennent aucun $6$.

## Étape clé
Passer à l'événement contraire « aucun $6$ », dont le cardinal se calcule directement : $5^4$.

## Corrigé
**Vrai.** On prend $\Omega=\llbracket 1,6\rrbracket^4$, ensemble des $6^4=1296$ résultats des quatre lancers, muni de la probabilité uniforme (dé équilibré, lancers sans influence les uns sur les autres). L'événement contraire de « au moins un $6$ » est « aucun $6$ », formé des $4$-listes d'éléments de $\llbracket 1,5\rrbracket$, au nombre de $5^4=625$. Donc
$$
P(\text{au moins un }6)=1-\frac{625}{1296}=\frac{671}{1296}\approx 0{,}518>\frac12.
$$
C'est le premier des deux paris du chevalier de Méré ; le second (au moins un double $6$ en $24$ lancers de deux dés) a une probabilité $1-\left(\frac{35}{36}\right)^{24}\approx 0{,}491<\frac12$.

## Erreurs fréquentes
- Additionner $4\times\frac16=\frac23$ : les événements « $6$ au lancer $i$ » ne sont pas incompatibles.
- Compter les issues favorables directement en choisissant la position « du » $6$ : on compte plusieurs fois les issues avec plusieurs $6$.
