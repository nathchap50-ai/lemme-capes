---
id: fonctions-affines-lineaires-critique-1
type: critique
titre: "Une course de taxi et la règle de trois"
notions: [fonctions-affines-lineaires]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: [affine-donc-proportionnel]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un taxi facture $2$ € de prise en charge, puis $1{,}50$ € par kilomètre parcouru. Un élève de troisième rédige la solution ci-dessous pour trouver le prix d'une course de $20$ km. Repère la ligne fausse, corrige, puis propose une question qui aiderait l'élève à voir son erreur.

## Raisonnement
1. Le prix, en euros, d'une course de $d$ kilomètres est $p(d) = 1{,}5d + 2$.
2. La fonction $p$ est une fonction affine.
3. Une fonction affine traduit une situation de proportionnalité, donc le prix est proportionnel à la distance.
4. Une course de $10$ km coûte $p(10) = 17$ €, donc une course de $20$ km coûte $2 \times 17 = 34$ €.

## Indices
1. Le prix d'une course de $0$ km est-il nul ?
2. Compare $p(20)$ calculé directement et $2 \times p(10)$.
3. Qu'est-ce qui est proportionnel à quoi dans une fonction affine ?

## Étape clé
Distinguer la proportionnalité des **valeurs** ($p(d)$ proportionnel à $d$, propre aux fonctions linéaires) et celle des **accroissements** ($p(d_2) - p(d_1)$ proportionnel à $d_2 - d_1$, vraie pour toute fonction affine).

## Corrigé
**La ligne 3 est fausse.** Une fonction affine $x \mapsto ax + b$ ne traduit une proportionnalité que si $b = 0$, c'est-à-dire si elle est linéaire. Ici $b = 2 \neq 0$ : par exemple $p(0) = 2$, alors qu'une grandeur proportionnelle à $d$ serait nulle pour $d = 0$.

**Correction.** $p(20) = 1{,}5 \times 20 + 2 = 32$ €. La ligne 4 compte deux fois la prise en charge : $2 \times p(10) = 2 \times (15 + 2) = 30 + 4$.

**Ce qui est vrai.** Le supplément est proportionnel à la distance ajoutée : $p(20) - p(10) = 1{,}5 \times 10 = 15$ €, d'où $p(20) = 17 + 15 = 32$ €.

**Question pour l'élève** : « Combien coûte une course de $0$ km ? Et deux courses de $10$ km comparées à une course de $20$ km ? » La comparaison concrète fait apparaître la prise en charge payée deux fois.

## Erreurs fréquentes
- Corriger le calcul sans identifier la ligne 3 comme source de l'erreur.
- Affirmer qu'« une fonction affine n'a rien à voir avec la proportionnalité » : ses accroissements sont proportionnels.
