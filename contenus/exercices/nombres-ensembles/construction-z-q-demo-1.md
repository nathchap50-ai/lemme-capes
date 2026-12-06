---
id: construction-z-q-demo-1
type: demonstration
titre: "Construction de Z : relation et addition"
notions: [construction-z-q]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [representant-non-verifie]
origine: lemme
relecture: a-relire
---

## Énoncé
Sur $\mathbb{N} \times \mathbb{N}$, on pose $(a, b) \sim (c, d) \iff a + d = b + c$.

1. Montre que $\sim$ est une relation d'équivalence.
2. Montre que l'addition $\overline{(a, b)} + \overline{(c, d)} = \overline{(a + c,\ b + d)}$ est bien définie, c'est-à-dire ne dépend pas des représentants.
3. Montre que tout élément de $\mathbb{Z} = (\mathbb{N} \times \mathbb{N})/\sim$ a un opposé.

## Indices
1. Pour la transitivité, additionne les deux égalités et simplifie : dans $\mathbb{N}$, $x + z = y + z$ implique $x = y$.
2. Pour 2, prends $(a, b) \sim (a', b')$ et $(c, d) \sim (c', d')$, et compare $(a + c, b + d)$ et $(a' + c', b' + d')$.
3. Pour 3, l'opposé de $\overline{(a, b)}$ s'obtient en échangeant les composantes ; le neutre est $\overline{(0, 0)}$.

## Étape clé
La simplification dans $\mathbb{N}$ (régularité de l'addition), qui remplace la soustraction, absente de $\mathbb{N}$.

## Corrigé
**1. Réflexivité** : $a + b = b + a$. **Symétrie** : $a + d = b + c$ équivaut à $c + b = d + a$. **Transitivité** : si $a + d = b + c$ et $c + f = d + e$, en additionnant, $a + d + c + f = b + c + d + e$, puis en simplifiant par $c + d$ (régularité de l'addition dans $\mathbb{N}$), $a + f = b + e$, c'est-à-dire $(a, b) \sim (e, f)$.

**2.** Supposons $a + b' = b + a'$ et $c + d' = d + c'$. En additionnant :
$$
(a + c) + (b' + d') = (b + d) + (a' + c'),
$$
ce qui signifie $(a + c,\ b + d) \sim (a' + c',\ b' + d')$. La classe de la somme ne dépend donc pas des représentants.

**3.** Le neutre est $\overline{(0, 0)}$ : $\overline{(a, b)} + \overline{(0, 0)} = \overline{(a, b)}$. Et $\overline{(a, b)} + \overline{(b, a)} = \overline{(a + b,\ a + b)} = \overline{(0, 0)}$, puisque $(a + b) + 0 = (a + b) + 0$. Donc $\overline{(b, a)}$ est l'opposé de $\overline{(a, b)}$.

## Erreurs fréquentes
- Écrire $a - b = c - d$ dans $\mathbb{N}$ : la soustraction n'y est pas toujours définie, c'est tout l'objet de la construction.
- Oublier la question 2, ou la traiter avec un seul couple changé de représentant sans le dire.
