---
id: listes-arrangements-calcul-1
type: calcul
titre: "Composer un bureau avec une contrainte"
notions: [listes-arrangements]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: [ordre-ou-pas-ordre]
reponse: '1260'
origine: lemme
relecture: a-relire
---

## Énoncé
Une association de $12$ membres, parmi lesquels Alice et Bruno, élit un bureau formé d'un président, d'un trésorier et d'un secrétaire, trois personnes distinctes.

1. Combien de bureaux sont possibles ?
2. Alice et Bruno refusent de siéger ensemble au bureau. Combien de bureaux restent possibles ?

## Indices
1. Les fonctions sont distinctes : un bureau est une liste ordonnée (président, trésorier, secrétaire).
2. Pour la question 2, compte d'abord les bureaux où Alice et Bruno siègent tous les deux.
3. S'ils siègent tous les deux, il faut choisir leurs deux fonctions (dans l'ordre), puis la troisième personne.

## Étape clé
Passer par le complémentaire : compter les bureaux interdits plutôt que les bureaux autorisés.

## Corrigé
**1.** Un bureau est un arrangement de $3$ membres parmi $12$ : $A_{12}^3=12\times 11\times 10=1320$.

**2.** Comptons les bureaux qui contiennent Alice et Bruno. On choisit la fonction d'Alice ($3$ choix), puis celle de Bruno ($2$ choix), puis la personne qui occupe la fonction restante parmi les $10$ autres membres ($10$ choix) : $3\times 2\times 10=60$ bureaux. Les bureaux autorisés sont les autres :
$$
1320-60=1260.
$$

Vérification directe : bureaux sans Alice ni Bruno, $A_{10}^3=720$ ; bureaux avec exactement l'un des deux, $2\times 3\times A_{10}^2=2\times 3\times 90=540$ ; total $720+540=1260$.

## Erreurs fréquentes
- Utiliser $\binom{12}{3}$ alors que les fonctions sont distinctes.
- Compter les bureaux interdits comme $\binom{10}{1}=10$, en oubliant la répartition des fonctions entre Alice, Bruno et le troisième membre.
