---
id: ensembles-operations-demo-1
type: demonstration
titre: "Distributivité et loi de De Morgan par double inclusion"
notions: [ensembles-operations]
geste: rediger-preuve
difficulte: 1
duree: 15
profils: []
confusions: [egalite-une-seule-inclusion]
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $A$, $B$, $C$ trois parties d'un ensemble $E$. Démontre par double inclusion :

1. $A \cap (B \cup C) = (A \cap B) \cup (A \cap C)$ ;
2. $E \setminus (A \cup B) = (E \setminus A) \cap (E \setminus B)$.

## Indices
1. Pour une inclusion $X \subset Y$, commence par « Soit $x \in X$ » et termine par « donc $x \in Y$ ».
2. Pour la première égalité, distingue selon que $x \in B$ ou $x \in C$.
3. La seconde traduit la négation de « $x \in A$ ou $x \in B$ ».

## Étape clé
Rédiger chacune des deux inclusions séparément, avec un élément quelconque.

## Corrigé
**1.** *Inclusion $\subset$.* Soit $x \in A \cap (B \cup C)$ : $x \in A$, et $x \in B$ ou $x \in C$. Si $x \in B$, alors $x \in A \cap B$ ; si $x \in C$, alors $x \in A \cap C$. Dans les deux cas, $x \in (A \cap B) \cup (A \cap C)$.

*Inclusion $\supset$.* Soit $x \in (A \cap B) \cup (A \cap C)$. Si $x \in A \cap B$, alors $x \in A$ et $x \in B \subset B \cup C$ ; si $x \in A \cap C$, alors $x \in A$ et $x \in C \subset B \cup C$. Dans les deux cas, $x \in A \cap (B \cup C)$.

**2.** Pour $x \in E$ :
$$
x \in E \setminus (A \cup B) \iff \text{non}(x \in A \text{ ou } x \in B) \iff (x \notin A \text{ et } x \notin B) \iff x \in (E \setminus A) \cap (E \setminus B).
$$
La deuxième équivalence est la loi de De Morgan pour les connecteurs. Cette chaîne d'équivalences donne les deux inclusions à la fois.

## Erreurs fréquentes
- Ne démontrer qu'une inclusion.
- Remplacer la preuve par un diagramme de Venn : il illustre, il ne démontre pas.
- Nier « $x \in A$ ou $x \in B$ » en « $x \notin A$ ou $x \notin B$ ».
