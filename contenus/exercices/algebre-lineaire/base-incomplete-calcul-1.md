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
On note $\mathcal{P}_3$ l'espace des fonctions polynomiales réelles de degré au plus $3$, de base $(1,x,x^2,x^3)$ (on écrit $x^k$ pour la fonction $x\mapsto x^k$). Complète la famille $(1+x,\ x+x^2)$ en une base de $\mathcal{P}_3$ à l'aide de vecteurs de la base $(1,x,x^2,x^3)$. Justifie que la famille obtenue est une base.

## Indices
1. Combien de vecteurs faut-il ajouter ?
2. Ajoute les vecteurs un par un en vérifiant à chaque fois qu'ils ne sont pas combinaison des précédents.
3. Pense au critère des degrés : en choisissant bien, tu peux obtenir des fonctions de degrés $0$, $1$, $2$, $3$.

## Étape clé
Choisir les vecteurs ajoutés pour que la famille finale se prête à un argument simple (ici, des degrés échelonnés).

## Corrigé
La famille $(1+x,x+x^2)$ est libre (degrés distincts $1$ et $2$) ; $\dim\mathcal{P}_3=4$, il faut ajouter $2$ vecteurs.

Ajoutons $1$ et $x^3$. La famille $(1,\ 1+x,\ x+x^2,\ x^3)$ est formée de fonctions polynomiales non nulles de degrés $0$, $1$, $2$, $3$, deux à deux distincts : elle est libre. Elle compte $4=\dim\mathcal{P}_3$ éléments, c'est donc une base.

**Une complétion qui échoue.** Ajouter $x$ et $x^2$ ne convient pas : $x^2=(x+x^2)-x$, la famille $(1+x,x+x^2,x,x^2)$ est liée.

**Autre complétion valable.** $(1+x,x+x^2,x,x^3)$ : degrés $1,2,1,3$ ; on vérifie directement que $a(1+x)+b(x+x^2)+cx+dx^3=0$ donne $a=0$ (coefficient constant), $b=0$ (coefficient de $x^2$), $d=0$, puis $c=0$.

## Erreurs fréquentes
- Ajouter deux vecteurs au hasard sans vérifier la liberté.
- Ajouter trois vecteurs ou plus : une famille de $5$ vecteurs de $\mathcal{P}_3$ est liée.
