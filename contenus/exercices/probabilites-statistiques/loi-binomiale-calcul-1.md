---
id: loi-binomiale-calcul-1
type: calcul
titre: "Répondre au hasard à un QCM"
notions: [loi-binomiale]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [binomiale-sans-justification]
reponse: '\frac{109}{262144}'
origine: lemme
relecture: a-relire
---

## Énoncé
Un QCM comporte $10$ questions ; chacune propose $4$ réponses dont une seule est juste. Un candidat répond au hasard à chaque question, indépendamment. Soit $X$ le nombre de bonnes réponses.

1. Justifie que $X$ suit une loi binomiale, dont tu préciseras les paramètres.
2. Calcule la probabilité que le candidat ait au moins $8$ bonnes réponses, sous forme de fraction irréductible.

## Indices
1. Chaque question est une épreuve de Bernoulli de succès « répondre juste ».
2. $P(X\geq 8)=P(X=8)+P(X=9)+P(X=10)$.
3. $4^{10}=1\,048\,576$.

## Étape clé
Écrire les trois termes avec un dénominateur commun $4^{10}$ : $P(X=k)=\binom{10}{k}\frac{3^{10-k}}{4^{10}}$.

## Corrigé
**1.** Chaque question est une épreuve de Bernoulli, de succès « la réponse est juste », de probabilité $p=\frac14$ (choix au hasard parmi $4$ réponses). Les $10$ épreuves sont identiques et indépendantes par hypothèse ; $X$ compte les succès, donc $X\sim\mathcal{B}\left(10,\frac14\right)$.

**2.** Pour $k\in\llbracket 0,10\rrbracket$, $P(X=k)=\binom{10}{k}\left(\frac14\right)^k\left(\frac34\right)^{10-k}=\binom{10}{k}\frac{3^{10-k}}{4^{10}}$. Donc
$$
P(X\geq 8)=\frac{\binom{10}{8}3^2+\binom{10}{9}3+\binom{10}{10}}{4^{10}}=\frac{405+30+1}{1\,048\,576}=\frac{436}{1\,048\,576}=\frac{109}{262\,144}\approx 4{,}2\times 10^{-4}.
$$

## Erreurs fréquentes
- Oublier le facteur $3^{10-k}$, c'est-à-dire la probabilité des échecs.
- Calculer seulement $P(X=8)$.
