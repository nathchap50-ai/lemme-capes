---
id: entiers-naturels-demo-2
type: demonstration
titre: "Existence de la division euclidienne"
notions: [entiers-naturels]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [partie-vide-oubliee]
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $a \in \mathbb{N}$ et $b \in \mathbb{N}^*$. Montre qu'il existe un unique couple $(q, r) \in \mathbb{N}^2$ tel que $a = bq + r$ et $0 \leq r < b$. Précise à quel endroit interviennent les propriétés de $\mathbb{N}$.

## Indices
1. Considère $Q = \{k \in \mathbb{N} \mid kb \leq a\}$. Est-elle non vide ? majorée ?
2. Prends $q = \max Q$ et $r = a - bq$. Pourquoi $r < b$ ?
3. Pour l'unicité, suppose deux écritures et majore $|r - r'|$.

## Étape clé
Justifier l'existence de $q$ : $Q$ est une partie non vide et majorée de $\mathbb{N}$, donc elle a un plus grand élément.

## Corrigé
**Existence.** Soit $Q = \{k \in \mathbb{N} \mid kb \leq a\}$. Elle contient $0$, donc elle est non vide. Elle est majorée par $a$ : si $k \in Q$, alors $k \leq kb \leq a$ car $b \geq 1$. Une partie non vide et majorée de $\mathbb{N}$ a un plus grand élément : soit $q = \max Q$, et $r = a - bq$.

- $r \geq 0$ car $q \in Q$.
- $q + 1 \notin Q$ (puisque $q + 1 > q = \max Q$), donc $(q + 1)b > a$, c'est-à-dire $r = a - bq < b$.

**Unicité.** Si $a = bq + r = bq' + r'$ avec $0 \leq r, r' < b$, alors $b(q - q') = r' - r$ et $|r' - r| < b$. Donc $b\,|q - q'| < b$, d'où $|q - q'| < 1$ : comme $q - q'$ est entier, $q = q'$, puis $r = r'$.

**Propriétés de $\mathbb{N}$ utilisées** : l'existence d'un plus grand élément pour une partie non vide majorée (conséquence du bon ordre), et le fait qu'un entier de valeur absolue strictement inférieure à $1$ est nul.

## Erreurs fréquentes
- Poser « $q$ = le quotient » sans justifier son existence : c'est ce que le jury relève.
- Oublier de vérifier que $Q$ est non vide et majorée.
- Négliger l'unicité.
