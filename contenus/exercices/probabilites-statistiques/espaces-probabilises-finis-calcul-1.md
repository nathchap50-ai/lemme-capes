---
id: espaces-probabilises-finis-calcul-1
type: calcul
titre: "Une probabilité proportionnelle au carré"
notions: [espaces-probabilises-finis]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: '\frac{1}{3}'
origine: lemme
relecture: a-relire
---

## Énoncé
Sur $\Omega=\llbracket 1,4\rrbracket$, on cherche une probabilité $P$ telle que $P(\{k\})=c\,k^2$ pour tout $k\in\Omega$, où $c$ est un réel.

1. Détermine $c$ et justifie que $P$ est bien une probabilité.
2. Calcule la probabilité de l'événement $I$ = « obtenir un nombre impair ».

## Indices
1. Les $P(\{k\})$ doivent être positifs et de somme $1$.
2. $1+4+9+16=30$.

## Étape clé
Utiliser le théorème de détermination d'une probabilité par ses valeurs sur les issues : positivité et somme égale à $1$ suffisent.

## Corrigé
**1.** Il faut $\sum_{k=1}^4ck^2=30c=1$, donc $c=\frac{1}{30}$. Alors les réels $p_k=\frac{k^2}{30}$ sont positifs et de somme $1$ : il existe une unique probabilité $P$ sur $\Omega$ telle que $P(\{k\})=p_k$.

**2.** $I=\{1,3\}$, donc $P(I)=p_1+p_3=\frac{1+9}{30}=\frac13$.

## Erreurs fréquentes
- Oublier de vérifier la positivité des $p_k$ (ici évidente, mais elle fait partie de la justification).
- Supposer l'équiprobabilité et répondre $\frac12$.
