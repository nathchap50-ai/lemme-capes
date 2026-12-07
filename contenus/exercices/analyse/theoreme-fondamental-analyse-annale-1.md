---
id: theoreme-fondamental-analyse-annale-1
type: annale-question
titre: "Parité et convexité d'une primitive"
notions: [theoreme-fondamental-analyse]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: [la-primitive-unique]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques (bac+5), session 2026, première épreuve écrite, vrai-faux, questions 11 et 12 (réécrites)"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19853/download
page: 5
---

## Énoncé
Pour chaque assertion, dis si elle est vraie ou fausse et justifie.

1. Soit $f$ continue et paire sur $\mathbb{R}$. Toutes les primitives de $f$ sur $\mathbb{R}$ sont impaires.
2. Soit $F$ une primitive sur $\mathbb{R}$ de $x\mapsto\mathrm{e}^{x^2}$. La fonction $F$ est convexe sur $\mathbb{R}$.

## Indices
1. Pour 1, une primitive impaire s'annule nécessairement en $0$. Que dire de $F+1$ ?
2. Pour 2, $F$ est deux fois dérivable : calcule $F''$.
3. Une fonction deux fois dérivable sur un intervalle est convexe si et seulement si sa dérivée seconde y est positive.

## Étape clé
Pour 1 : utiliser qu'une primitive n'est définie qu'à une constante près. Pour 2 : ne pas confondre la positivité de $F'$ (croissance) et celle de $F''$ (convexité).

## Corrigé
**1. Faux.** Prenons $f=1$, continue et paire sur $\mathbb{R}$. La fonction $G:x\mapsto x+1$ est une primitive de $f$ sur $\mathbb{R}$. Une fonction impaire $g$ définie sur $\mathbb{R}$ vérifie $g(0)=-g(0)$, donc $g(0)=0$ ; or $G(0)=1$, donc $G$ n'est pas impaire.

Ce qui est vrai : la primitive $F_0:x\mapsto\int_0^xf(t)\,\mathrm{d}t$, qui existe car $f$ est continue (théorème fondamental), est impaire. En effet, $H:x\mapsto F_0(-x)+F_0(x)$ est dérivable sur $\mathbb{R}$ avec

$$
H'(x)=-f(-x)+f(x)=0
$$

par parité de $f$ ; sur l'intervalle $\mathbb{R}$, $H$ est constante, égale à $H(0)=0$. Donc $F_0(-x)=-F_0(x)$.

Les primitives de $f$ sont les $F_0+c$, $c\in\mathbb{R}$, et $F_0+c$ est impaire si et seulement si $c=0$.

**2. Faux.** $F$ est dérivable avec $F'(x)=\mathrm{e}^{x^2}$ ; $F'$ est dérivable, donc $F$ est deux fois dérivable et $F''(x)=2x\,\mathrm{e}^{x^2}$. Pour $x<0$, $F''(x)<0$ : $F'$ est strictement décroissante sur $]-\infty,0]$, donc $F$ n'est pas convexe sur cet intervalle, ni a fortiori sur $\mathbb{R}$. Concrètement, $F$ est strictement concave sur $]-\infty,0]$ et convexe sur $[0,+\infty[$ ; le point d'abscisse $0$ est un point d'inflexion.

## Erreurs fréquentes
- Répondre « vrai » à la première assertion en ne regardant que la primitive nulle en $0$.
- Pour la seconde, conclure à la convexité parce que $F'=\mathrm{e}^{x^2}>0$ : cela donne la croissance de $F$, pas sa convexité.
- Chercher une expression explicite de $F$ : il n'y en a pas avec les fonctions usuelles, et on n'en a pas besoin.
