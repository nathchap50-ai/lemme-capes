---
id: equiprobabilite-calcul-1
type: calcul
titre: "Exactement deux as dans une main"
notions: [equiprobabilite, combinaisons]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [denombrements-univers-differents]
reponse: '\frac{351}{3596}'
origine: lemme
relecture: a-relire
---

## Énoncé
On tire au hasard $5$ cartes simultanément dans un jeu de $32$ cartes, qui contient $4$ as. Calcule la probabilité que la main contienne exactement $2$ as, sous forme de fraction irréductible. Précise l'univers et justifie l'équiprobabilité.

## Indices
1. Univers : l'ensemble des parties à $5$ éléments du jeu.
2. Une main favorable est formée de $2$ as et de $3$ cartes qui ne sont pas des as.
3. $\binom{28}{3}=3276$ et $\binom{32}{5}=201\,376$.

## Étape clé
Compter les cas favorables comme le produit de deux choix indépendants (les as, puis les autres cartes), dans le même univers non ordonné que les cas possibles.

## Corrigé
On prend pour univers $\Omega$ l'ensemble des parties à $5$ éléments de l'ensemble des $32$ cartes : $\operatorname{card}(\Omega)=\binom{32}{5}=201\,376$. Le tirage étant fait au hasard, les cartes jouent des rôles symétriques et l'on munit $\Omega$ de la probabilité uniforme.

Une main contenant exactement $2$ as est déterminée par le choix de ses $2$ as parmi $4$ et de ses $3$ autres cartes parmi les $28$ qui ne sont pas des as. Il y a donc $\binom42\binom{28}3=6\times 3276=19\,656$ mains favorables, et
$$
P=\frac{19\,656}{201\,376}=\frac{351}{3596}\approx 0{,}098.
$$
(On simplifie par $56=8\times 7$ : $19\,656=56\times 351$ et $201\,376=56\times 3596$.)

## Erreurs fréquentes
- Compter $\binom42\binom{30}{3}$ : les trois autres cartes ne doivent pas être des as, sinon on obtient des mains à $3$ ou $4$ as.
- Utiliser des listes ordonnées au dénominateur et des parties au numérateur.
