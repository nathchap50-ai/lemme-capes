---
id: suites-arithmetiques-geometriques-calcul-1
type: calcul
titre: "Deux sommes qui ne commencent pas à 0"
notions: [suites-arithmetiques-geometriques]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: [somme-geometrique-mal-appliquee]
reponse: 'S = 2501 \text{ et } T = 6120'
origine: lemme
relecture: a-relire
---

## Énoncé
Calcule
$$
S = \sum_{k=10}^{50} (2k+1) \qquad\text{et}\qquad T = \sum_{k=3}^{10} 3 \times 2^k.
$$

## Indices
1. Commence par compter les termes de chaque somme.
2. $S$ est une somme de termes consécutifs d'une suite arithmétique : premier et dernier terme suffisent.
3. Pour $T$, mets $3 \times 2^3$ en facteur pour te ramener à une somme qui commence à $2^0$.

## Étape clé
Le nombre de termes d'une somme $\sum_{k=p}^{n}$ est $n - p + 1$, pas $n - p$.

## Corrigé
**Somme $S$.** La suite $(2k+1)$ est arithmétique de raison $2$. La somme compte $50 - 10 + 1 = 41$ termes, le premier vaut $21$ et le dernier $101$. Donc
$$
S = 41 \times \frac{21 + 101}{2} = 41 \times 61 = 2501.
$$

**Somme $T$.** Elle compte $10 - 3 + 1 = 8$ termes, de raison $2 \neq 1$ :
$$
T = 3 \times 2^3 \sum_{j=0}^{7} 2^j = 24 \times \frac{2^8 - 1}{2 - 1} = 24 \times 255 = 6120.
$$
Contrôle : $\sum_{k=3}^{10} 2^k = \sum_{k=0}^{10} 2^k - \sum_{k=0}^{2} 2^k = (2^{11} - 1) - 7 = 2040$, et $3 \times 2040 = 6120$.

## Erreurs fréquentes
- Compter $40$ termes dans $S$ ou $7$ dans $T$.
- Appliquer $\frac{1 - q^{n+1}}{1 - q}$ avec $n = 10$ sans retirer les termes d'indice $0$, $1$, $2$.
