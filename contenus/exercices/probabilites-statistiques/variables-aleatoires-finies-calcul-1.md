---
id: variables-aleatoires-finies-calcul-1
type: calcul
titre: "Écart entre deux dés"
notions: [variables-aleatoires-finies]
geste: appliquer
difficulte: 1
duree: 12
profils: []
confusions: [variable-evenement-nombre]
reponse: '\frac{1}{3}'
origine: lemme
relecture: a-relire
---

## Énoncé
On lance deux dés équilibrés et on note $D$ la valeur absolue de la différence des deux résultats.

1. Donne la loi de $D$ et vérifie que la somme des probabilités vaut $1$.
2. Calcule $P(D\geq 3)$.

## Indices
1. Travaille sur $\Omega=\llbracket 1,6\rrbracket^2$, muni de l'équiprobabilité.
2. $D(\Omega)=\llbracket 0,5\rrbracket$. Pour $k\geq 1$, les couples avec $|a-b|=k$ sont ceux avec $a-b=k$ et ceux avec $b-a=k$.
3. Le nombre de couples avec $a-b=k$ (pour $0\leq k\leq 5$) est $6-k$.

## Étape clé
Compter les couples de chaque valeur sans oublier le facteur $2$ pour $k\geq 1$ (et pas pour $k=0$).

## Corrigé
**1.** Sur $\Omega=\llbracket 1,6\rrbracket^2$ ($36$ couples équiprobables), pour $k\in\llbracket 0,5\rrbracket$ il y a $6-k$ couples $(a,b)$ tels que $a-b=k$ (choisir $b\in\llbracket 1,6-k\rrbracket$). Donc $P(D=0)=\frac{6}{36}$ et, pour $1\leq k\leq 5$, $P(D=k)=\frac{2(6-k)}{36}$ :

| $k$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|---|
| $P(D=k)$ | $\frac{6}{36}$ | $\frac{10}{36}$ | $\frac{8}{36}$ | $\frac{6}{36}$ | $\frac{4}{36}$ | $\frac{2}{36}$ |

Vérification : $6+10+8+6+4+2=36$.

**2.** $P(D\geq 3)=\frac{6+4+2}{36}=\frac{12}{36}=\frac13$.

## Erreurs fréquentes
- Doubler aussi $P(D=0)$, ce qui donne une somme de $\frac{42}{36}$.
- Écrire « $D=\frac13$ » au lieu de « $P(D\geq 3)=\frac13$ ».
