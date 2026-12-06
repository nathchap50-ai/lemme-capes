---
id: arbres-ponderes-critique-1
type: critique
titre: "Une branche mal étiquetée"
notions: [arbres-ponderes]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [conditionnelle-et-intersection]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Dans un lycée, $40\,\%$ des élèves sont des filles, et $30\,\%$ des élèves sont des filles qui pratiquent un sport en club. On choisit un élève au hasard ; $F$ = « fille », $S$ = « pratique un sport en club ». Un élève construit un arbre et calcule $P(F\cap S)$. Trouve la ligne fautive.

## Raisonnement
1. Au premier niveau, la branche vers $F$ porte $0{,}4$.
2. La branche de $F$ vers $S$ porte $0{,}3$.
3. Par la règle du produit, $P(F\cap S)=0{,}4\times 0{,}3=0{,}12$.

## Indices
1. Que représente l'énoncé « $30\,\%$ des élèves sont des filles qui pratiquent un sport » : $P(F\cap S)$ ou $P_F(S)$ ?
2. Que doit porter la branche de $F$ vers $S$ ?

## Étape clé
Lire précisément l'énoncé : le pourcentage est rapporté à tous les élèves, pas aux seules filles.

## Corrigé
**La ligne 2 est fausse.** L'énoncé donne directement $P(F\cap S)=0{,}3$ ; aucun calcul n'est nécessaire. La branche de $F$ vers $S$ doit porter $P_F(S)=\frac{P(F\cap S)}{P(F)}=\frac{0{,}3}{0{,}4}=0{,}75$ : trois filles sur quatre pratiquent un sport en club. On vérifie alors la règle du produit : $0{,}4\times 0{,}75=0{,}3$.

## Erreurs fréquentes
- Lire « $30\,\%$ des filles » au lieu de « $30\,\%$ des élèves sont des filles qui… » : la population de référence change tout.
