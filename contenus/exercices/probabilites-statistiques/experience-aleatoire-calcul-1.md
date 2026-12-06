---
id: experience-aleatoire-calcul-1
type: calcul
titre: "Le plus grand des deux dés vaut 4"
notions: [experience-aleatoire, equiprobabilite]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: '\frac{7}{36}'
origine: lemme
relecture: a-relire
---

## Énoncé
On lance deux dés équilibrés, l'un rouge, l'autre vert. Soit $M$ le plus grand des deux résultats.

1. Décris l'univers et écris l'événement $(M\leq 4)$ comme un produit cartésien.
2. En déduis $P(M=4)$.

## Indices
1. L'univers est $\Omega=\llbracket 1,6\rrbracket^2$, de $36$ couples équiprobables.
2. $M\leq 4$ signifie que les deux dés donnent au plus $4$.
3. $(M=4)=(M\leq 4)\setminus(M\leq 3)$, avec $(M\leq 3)\subset(M\leq 4)$.

## Étape clé
Écrire $(M=4)$ comme une différence d'événements emboîtés, plutôt que d'énumérer les couples.

## Corrigé
**1.** $\Omega=\llbracket 1,6\rrbracket^2$, où le couple $(r,v)$ donne les résultats des dés rouge et vert ; les dés étant équilibrés et distincts, les $36$ couples sont équiprobables. On a $M\leq 4$ si et seulement si $r\leq 4$ et $v\leq 4$, donc $(M\leq 4)=\llbracket 1,4\rrbracket^2$, de cardinal $16$.

**2.** De même $(M\leq 3)=\llbracket 1,3\rrbracket^2$, de cardinal $9$, et $(M\leq 3)\subset(M\leq 4)$. Donc
$$
P(M=4)=P(M\leq 4)-P(M\leq 3)=\frac{16-9}{36}=\frac{7}{36}.
$$
Vérification par énumération : $(4,1),(4,2),(4,3),(4,4),(1,4),(2,4),(3,4)$, soit $7$ couples.

## Erreurs fréquentes
- Compter $8$ couples en écrivant deux fois $(4,4)$.
- Prendre l'univers des paires non ordonnées et le supposer équiprobable.
