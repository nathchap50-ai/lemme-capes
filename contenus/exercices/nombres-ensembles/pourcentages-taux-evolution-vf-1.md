---
id: pourcentages-taux-evolution-vf-1
type: vrai-faux
titre: "Taux annuel moyen sur dix ans"
notions: [pourcentages-taux-evolution]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [taux-moyen-divise]
reponse: faux
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques (bac+5), épreuve d'admissibilité 1, vrai-faux n° 2 (réécrit)"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19853/download
---

## Énoncé
Une population a augmenté de $35$ % en dix ans. Vrai ou faux : elle a augmenté en moyenne de $3{,}5$ % par an.

## Indices
1. Le taux moyen $t_m$ est défini par l'égalité des coefficients multiplicateurs.
2. Que vaut $1{,}035^{10}$ ? Compare à $1{,}35$.
3. On peut minorer $(1 + t)^{10}$ par l'inégalité de Bernoulli.

## Étape clé
Traduire « taux moyen » par $(1 + t_m)^{10} = 1{,}35$, puis comparer.

## Corrigé
**Faux.** Le taux annuel moyen $t_m$ vérifie $(1 + t_m)^{10} = 1{,}35$, soit $t_m = 1{,}35^{1/10} - 1 \approx 0{,}0305$ : environ $3{,}05$ % par an.

Sans calculatrice : par l'inégalité de Bernoulli et un terme de plus du binôme,
$$
1{,}035^{10} \geq 1 + 10 \times 0{,}035 + \binom{10}{2} \times 0{,}035^2 = 1 + 0{,}35 + 45 \times 0{,}001225 \approx 1{,}405 > 1{,}35 .
$$
Un taux de $3{,}5$ % par an donnerait donc plus de $35$ % en dix ans.

## Erreurs fréquentes
- Diviser le taux global par le nombre d'années.
- Confondre le taux moyen et la moyenne arithmétique des taux annuels.
