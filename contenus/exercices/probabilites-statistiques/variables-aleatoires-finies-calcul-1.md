---
id: variables-aleatoires-finies-calcul-1
type: calcul
titre: "Écart et maximum de deux dés"
notions: [variables-aleatoires-finies]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [variable-evenement-nombre]
reponse: 'P(D\geq 3)=\frac13\text{ ; }P(M=k)=\frac{2k-1}{36}\text{ ; }E(M)=\frac{161}{36}'
origine: lemme
relecture: a-relire
---

## Énoncé
On lance deux dés équilibrés et on note $D$ la valeur absolue de la différence des deux résultats.

1. Donne la loi de $D$ et vérifie que la somme des probabilités vaut $1$.
2. Calcule $P(D\geq 3)$.
3. Soit $M$ le plus grand des deux résultats. Calcule $P(M\leq k)$ pour $k\in\llbracket 1,6\rrbracket$, puis déduis-en la loi de $M$ et $E(M)$.

## Indices
1. Travaille sur $\Omega=\llbracket 1,6\rrbracket^2$, muni de l'équiprobabilité.
2. $D(\Omega)=\llbracket 0,5\rrbracket$. Pour $k\geq 1$, les couples avec $|a-b|=k$ sont ceux avec $a-b=k$ et ceux avec $b-a=k$.
3. Le nombre de couples avec $a-b=k$ (pour $0\leq k\leq 5$) est $6-k$.
4. Pour la question 3, $(M\leq k)$ est l'événement « les deux dés donnent au plus $k$ » : c'est un carré de couples.

## Étape clé
Compter les couples de chaque valeur sans oublier le facteur $2$ pour $k\geq 1$ (et pas pour $k=0$).

## Corrigé
**1.** Sur $\Omega=\llbracket 1,6\rrbracket^2$ ($36$ couples équiprobables), pour $k\in\llbracket 0,5\rrbracket$ il y a $6-k$ couples $(a,b)$ tels que $a-b=k$ (choisir $b\in\llbracket 1,6-k\rrbracket$). Donc $P(D=0)=\frac{6}{36}$ et, pour $1\leq k\leq 5$, $P(D=k)=\frac{2(6-k)}{36}$ :

| $k$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |
|---|---|---|---|---|---|---|
| $P(D=k)$ | $\frac{6}{36}$ | $\frac{10}{36}$ | $\frac{8}{36}$ | $\frac{6}{36}$ | $\frac{4}{36}$ | $\frac{2}{36}$ |

Vérification : $6+10+8+6+4+2=36$.

**2.** $P(D\geq 3)=\frac{6+4+2}{36}=\frac{12}{36}=\frac13$.

**3.** $(M\leq k)=\llbracket 1,k\rrbracket^2$ contient $k^2$ couples, donc $F_M(k)=P(M\leq k)=\frac{k^2}{36}$. Comme $M$ est à valeurs entières, $P(M=k)=F_M(k)-F_M(k-1)=\frac{k^2-(k-1)^2}{36}=\frac{2k-1}{36}$ pour $k\in\llbracket 1,6\rrbracket$ (somme : $\frac{1+3+\dots+11}{36}=1$). Enfin
$$
E(M)=\sum_{k=1}^{6}k\,\frac{2k-1}{36}=\frac{2\times 91-21}{36}=\frac{161}{36}\approx 4{,}47.
$$
Passer par la fonction de répartition évite de dénombrer directement les couples de maximum $k$ (on en compte $2k-1$ : $k-1$ de chaque côté et le couple $(k,k)$).

## Erreurs fréquentes
- Doubler aussi $P(D=0)$, ce qui donne une somme de $\frac{42}{36}$.
- Écrire « $D=\frac13$ » au lieu de « $P(D\geq 3)=\frac13$ ».
