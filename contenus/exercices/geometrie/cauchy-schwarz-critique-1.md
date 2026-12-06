---
id: cauchy-schwarz-critique-1
type: critique
titre: "Une preuve de Cauchy-Schwarz trop rapide"
notions: [cauchy-schwarz]
geste: rediger-preuve
difficulte: 2
duree: 10
profils: []
confusions: [cauchy-schwarz-vecteur-nul-oublie]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat démontre l'inégalité de Cauchy-Schwarz $|\langle x,y\rangle|\leq\|x\|\,\|y\|$ pour deux vecteurs quelconques $x,y$ d'un espace préhilbertien réel. Trouve la ligne fautive, puis complète la preuve.

## Raisonnement
1. Pour $t\in\mathbb{R}$, $P(t)=\|tx+y\|^2=t^2\|x\|^2+2t\langle x,y\rangle+\|y\|^2\geq 0$.
2. $P$ est un trinôme du second degré positif sur $\mathbb{R}$, donc son discriminant est négatif ou nul.
3. Donc $4\langle x,y\rangle^2-4\|x\|^2\|y\|^2\leq 0$, d'où l'inégalité.

## Indices
1. Que devient $P$ si $x=0$ ?
2. Le cas $x=0$ pose-t-il une difficulté pour l'inégalité elle-même ?

## Étape clé
$P$ n'est de degré $2$ que si $\|x\|^2\neq 0$, c'est-à-dire $x\neq 0$.

## Corrigé
La ligne 1 est juste, par bilinéarité et symétrie. **La ligne 2 est fausse** lorsque $x=0$ : $P$ est alors constant, égal à $\|y\|^2$, et l'argument du discriminant ne s'applique pas tel quel.

Preuve complète : si $x=0$, les deux membres sont nuls et l'inégalité est vraie. Si $x\neq 0$, $\|x\|^2>0$ (caractère défini), $P$ est un trinôme du second degré positif sur $\mathbb{R}$, donc de discriminant $4\langle x,y\rangle^2-4\|x\|^2\|y\|^2\leq 0$, ce qui donne l'inégalité. Le cas d'égalité correspond à un discriminant nul, donc à une racine $t_0$ avec $\|t_0x+y\|=0$, soit $y=-t_0x$.

## Erreurs fréquentes
- Accuser la ligne 3 : le calcul du discriminant est juste.
- Diviser par $\|x\|^2$ sans avoir écarté $x=0$.
