---
id: cauchy-schwarz-demo-1
type: demonstration
titre: "L'inégalité triangulaire et son cas d'égalité"
notions: [cauchy-schwarz]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [cauchy-schwarz-egalite-mal-enoncee]
origine: lemme
relecture: a-relire
---

## Énoncé
Dans un espace préhilbertien réel, démontre que $\|x+y\|\leq\|x\|+\|y\|$, avec égalité si et seulement si $x=0$ ou s'il existe $\lambda\geq 0$ tel que $y=\lambda x$.

## Indices
1. Compare les carrés des deux membres.
2. Utilise $\langle x,y\rangle\leq|\langle x,y\rangle|\leq\|x\|\,\|y\|$.

## Étape clé
$\|x+y\|^2=\|x\|^2+2\langle x,y\rangle+\|y\|^2\leq(\|x\|+\|y\|)^2$.

## Corrigé
Par bilinéarité et Cauchy-Schwarz,
$$
\|x+y\|^2=\|x\|^2+2\langle x,y\rangle+\|y\|^2\leq\|x\|^2+2\|x\|\,\|y\|+\|y\|^2=(\|x\|+\|y\|)^2.
$$
Les deux membres étant positifs, $\|x+y\|\leq\|x\|+\|y\|$.

**Égalité.** Elle a lieu si et seulement si $\langle x,y\rangle=\|x\|\,\|y\|$. Si $x=0$, c'est vrai. Si $x\neq 0$ : cette égalité entraîne $|\langle x,y\rangle|=\|x\|\,\|y\|$, donc $y=\lambda x$ (cas d'égalité de Cauchy-Schwarz), puis $\lambda\|x\|^2=|\lambda|\,\|x\|^2$, donc $\lambda\geq 0$. Réciproquement, si $y=\lambda x$ avec $\lambda\geq 0$, $\langle x,y\rangle=\lambda\|x\|^2=\|x\|\,\|y\|$.

Ainsi $x=(1,0)$ et $y=(-1,0)$, colinéaires de sens contraires, donnent $\|x+y\|=0<2$.

## Erreurs fréquentes
- Énoncer le cas d'égalité « $x$ et $y$ colinéaires », qui est celui de Cauchy-Schwarz.
- Prendre la racine carrée d'une inégalité sans dire que les deux membres sont positifs.
