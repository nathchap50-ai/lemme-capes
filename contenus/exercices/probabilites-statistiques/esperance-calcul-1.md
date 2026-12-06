---
id: esperance-calcul-1
type: calcul
titre: "Un jeu de dé est-il équitable ?"
notions: [esperance]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: '\frac{5}{6}'
origine: lemme
relecture: a-relire
---

## Énoncé
On lance un dé équilibré. On gagne $10$ euros si l'on obtient $6$, $2$ euros si l'on obtient $4$ ou $5$, et l'on perd $3$ euros sinon. Soit $G$ le gain algébrique. Calcule $E(G)$. Le jeu est-il favorable au joueur ? Quelle mise d'entrée le rendrait équitable ?

## Indices
1. $G$ prend les valeurs $10$, $2$ et $-3$.
2. Donne la loi de $G$ avant de calculer l'espérance.
3. Une mise $m$ transforme le gain en $G-m$.

## Étape clé
Écrire la loi de $G$ correctement : $P(G=2)=\frac26$ et $P(G=-3)=\frac36$.

## Corrigé
Loi de $G$ : $P(G=10)=\frac16$, $P(G=2)=\frac26$, $P(G=-3)=\frac36$ (somme $1$). Donc
$$
E(G)=10\times\frac16+2\times\frac26-3\times\frac36=\frac{10+4-9}{6}=\frac56\approx 0{,}83.
$$
$E(G)>0$ : le jeu est favorable au joueur, qui gagne en moyenne environ $0{,}83$ euro par partie sur un grand nombre de parties. Avec une mise d'entrée $m$, le gain devient $G-m$ et $E(G-m)=\frac56-m$, nul pour $m=\frac56$ euro.

## Erreurs fréquentes
- Faire la moyenne des trois gains possibles, $\frac{10+2-3}{3}=3$, sans pondérer par les probabilités.
- Oublier le signe moins de la perte.
