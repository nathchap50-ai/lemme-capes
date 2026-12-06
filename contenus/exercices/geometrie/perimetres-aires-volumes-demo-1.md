---
id: perimetres-aires-volumes-demo-1
type: demonstration
titre: "Le carré, rectangle d'aire maximale à périmètre donné"
notions: [perimetres-aires-volumes]
geste: rediger-preuve
difficulte: 1
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $P>0$. Démontre que, parmi tous les rectangles de périmètre $P$, le carré est le seul d'aire maximale, et calcule cette aire maximale.

## Indices
1. Note $x$ et $y$ les dimensions : que vaut $x+y$ ?
2. Écris $xy$ à l'aide de $x+y$ et de $x-y$.

## Étape clé
$xy=\left(\frac{x+y}{2}\right)^2-\left(\frac{x-y}{2}\right)^2$.

## Corrigé
Soit un rectangle de dimensions $x>0$ et $y>0$ et de périmètre $P$ : $2(x+y)=P$, donc $x+y=\frac P2$. Son aire vaut
$$
xy=\left(\frac{x+y}{2}\right)^2-\left(\frac{x-y}{2}\right)^2=\frac{P^2}{16}-\left(\frac{x-y}{2}\right)^2\leq\frac{P^2}{16},
$$
avec égalité si et seulement si $x=y$, c'est-à-dire si le rectangle est un carré (de côté $\frac P4$). L'aire maximale vaut $\frac{P^2}{16}$, atteinte par ce seul carré.

## Erreurs fréquentes
- Vérifier sur quelques exemples numériques au lieu de démontrer.
- Montrer que le carré a une grande aire sans prouver qu'aucun autre rectangle ne fait aussi bien (unicité du cas d'égalité).
