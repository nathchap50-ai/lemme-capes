---
id: base-incomplete-calcul-1
type: calcul
titre: "Compléter une famille de polynômes"
notions: [base-incomplete]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: [completer-sans-verifier]
origine: lemme
relecture: a-relire
---

## Énoncé
Complète la famille $(1+X,\ X+X^2)$ en une base de $\mathbb{R}_3[X]$ à l'aide de vecteurs de la base canonique $(1,X,X^2,X^3)$. Justifie que la famille obtenue est une base.

## Indices
1. Combien de vecteurs faut-il ajouter ?
2. Ajoute les vecteurs un par un en vérifiant à chaque fois qu'ils ne sont pas combinaison des précédents.
3. Pense au critère des degrés : en choisissant bien, tu peux obtenir des polynômes de degrés $0$, $1$, $2$, $3$.

## Étape clé
Choisir les vecteurs ajoutés pour que la famille finale se prête à un argument simple (ici, des degrés échelonnés).

## Corrigé
La famille $(1+X,X+X^2)$ est libre (degrés distincts $1$ et $2$) ; $\dim\mathbb{R}_3[X]=4$, il faut ajouter $2$ vecteurs.

Ajoutons $1$ et $X^3$. La famille $(1,\ 1+X,\ X+X^2,\ X^3)$ est formée de polynômes non nuls de degrés $0$, $1$, $2$, $3$, deux à deux distincts : elle est libre. Elle compte $4=\dim\mathbb{R}_3[X]$ éléments, c'est donc une base.

**Une complétion qui échoue.** Ajouter $X$ et $X^2$ ne convient pas : $X^2=(X+X^2)-X$, la famille $(1+X,X+X^2,X,X^2)$ est liée.

**Autre complétion valable.** $(1+X,X+X^2,X,X^3)$ : degrés $1,2,1,3$ ; on vérifie directement que $a(1+X)+b(X+X^2)+cX+dX^3=0$ donne $a=0$ (coefficient constant), $b=0$ (coefficient de $X^2$), $d=0$, puis $c=0$.

## Erreurs fréquentes
- Ajouter deux vecteurs au hasard sans vérifier la liberté.
- Ajouter trois vecteurs ou plus : une famille de $5$ vecteurs de $\mathbb{R}_3[X]$ est liée.
