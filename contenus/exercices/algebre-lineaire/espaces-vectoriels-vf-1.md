---
id: espaces-vectoriels-vf-1
type: vrai-faux
titre: "Simplifier par un scalaire"
notions: [espaces-vectoriels]
geste: verifier-hypotheses
difficulte: 1
duree: 5
profils: []
confusions: [scalaire-nul-vecteur-nul]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : dans un $\mathbb{K}$-espace vectoriel $E$, si $\lambda\in\mathbb{K}$ et $x,y\in E$ vérifient $\lambda x=\lambda y$, alors $x=y$.

## Indices
1. Réécris l'égalité sous la forme d'un produit nul.
2. Que se passe-t-il pour $\lambda=0$ ?

## Étape clé
Passer de $\lambda x=\lambda y$ à $\lambda(x-y)=0_E$, puis utiliser l'équivalence $\lambda u=0_E\iff(\lambda=0$ ou $u=0_E)$.

## Corrigé
**Faux.** Pour $\lambda=0$, on a $0\cdot x=0_E=0\cdot y$ pour tous $x,y$, même distincts : par exemple dans $\mathbb{R}^2$, $0\cdot(1,0)=0\cdot(0,1)$.

Ce qui est vrai : $\lambda x=\lambda y$ s'écrit $\lambda(x-y)=0_E$, donc $\lambda=0$ ou $x=y$. Si $\lambda\neq 0$, on peut simplifier : $x=\lambda^{-1}(\lambda x)=\lambda^{-1}(\lambda y)=y$.

## Erreurs fréquentes
- Simplifier par $\lambda$ sans avoir vérifié $\lambda\neq 0$, comme on le ferait (à tort) avec un réel quelconque.
