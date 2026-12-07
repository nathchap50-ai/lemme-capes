---
id: echantillonnage-critique-1
type: critique
titre: "Interpréter une fréquence observée"
notions: [inegalite-bienayme-tchebychev, echantillonnage]
geste: expliquer-oral
difficulte: 3
duree: 15
profils: []
confusions: [fluctuation-et-confiance]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Un fabricant annonce que $10\,\%$ de ses pièces sont défectueuses. Sur un échantillon de $100$ pièces, assimilé à un tirage avec remise, on en trouve $18$ défectueuses. Un candidat raisonne ainsi ; trouve la ligne fautive.

## Raisonnement
1. Si l'annonce est vraie, la fréquence $F$ de pièces défectueuses vérifie $100F\sim\mathcal{B}(100;\,0{,}1)$.
2. Alors $E(F)=0{,}1$ et $V(F)=\frac{0{,}1\times 0{,}9}{100}=0{,}0009$.
3. Par Bienaymé-Tchebychev, $P(|F-0{,}1|\geq 0{,}08)\leq\frac{0{,}0009}{0{,}0064}\approx 0{,}14$.
4. Donc la probabilité que l'annonce du fabricant soit vraie est au plus $14\,\%$.

## Indices
1. Dans les lignes 1 à 3, l'annonce est-elle une hypothèse ou un événement aléatoire ?
2. Que mesure exactement la probabilité calculée en ligne 3 ?

## Étape clé
Distinguer « probabilité d'observer un tel écart **si** l'annonce est vraie » et « probabilité que l'annonce soit vraie ».

## Corrigé
**La ligne 4 est fausse.** Les lignes 1 à 3 supposent l'annonce vraie ($p=0{,}1$) et majorent la probabilité d'observer un écart d'au moins $0{,}08$ entre $F$ et $0{,}1$ : c'est une probabilité **sous l'hypothèse**. Dans ce modèle, $p$ n'est pas aléatoire, et « l'annonce est vraie » n'est pas un événement dont on calcule la probabilité.

Conclusion correcte : si l'annonce était vraie, un écart au moins aussi grand que celui observé ($|0{,}18-0{,}1|=0{,}08$) se produirait avec une probabilité au plus $\frac{9}{64}\approx 0{,}14$. Ce n'est pas assez faible pour rejeter l'annonce avec un seuil de $5\,\%$ par cette méthode. Le calcul binomial exact donnerait une probabilité bien plus faible (environ $1\,\%$ pour $F\geq 0{,}18$), car Bienaymé-Tchebychev est grossière.

## Erreurs fréquentes
- Confondre $P(\text{observation}\mid\text{hypothèse})$ et $P(\text{hypothèse}\mid\text{observation})$ : c'est le même renversement que dans le sophisme du procureur.
