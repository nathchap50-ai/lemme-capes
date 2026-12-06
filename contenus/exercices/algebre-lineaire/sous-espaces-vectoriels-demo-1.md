---
id: sous-espaces-vectoriels-demo-1
type: demonstration
titre: "Réunion de deux sous-espaces"
notions: [sous-espaces-vectoriels]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [reunion-sous-espaces]
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $F$ et $G$ deux sous-espaces vectoriels d'un $\mathbb{K}$-espace vectoriel $E$. Montre que $F\cup G$ est un sous-espace vectoriel de $E$ si et seulement si $F\subset G$ ou $G\subset F$.

## Indices
1. Le sens réciproque est immédiat : que vaut $F\cup G$ dans chacun des deux cas ?
2. Pour le sens direct, raisonne par contraposée : suppose $F\not\subset G$ et $G\not\subset F$, et choisis deux vecteurs bien placés.
3. Prends $x\in F\setminus G$ et $y\in G\setminus F$. Où peut se trouver $x+y$ ?

## Étape clé
Montrer que $x+y$ n'est ni dans $F$ ni dans $G$ : si $x+y\in F$, alors $y=(x+y)-x\in F$, ce qui contredit le choix de $y$.

## Corrigé
**Sens réciproque.** Si $F\subset G$, alors $F\cup G=G$ ; si $G\subset F$, alors $F\cup G=F$. Dans les deux cas c'est un sous-espace.

**Sens direct, par contraposée.** Supposons $F\not\subset G$ et $G\not\subset F$. Il existe donc $x\in F$ avec $x\notin G$, et $y\in G$ avec $y\notin F$. Les vecteurs $x$ et $y$ sont dans $F\cup G$. Montrons que $x+y\notin F\cup G$.
- Si $x+y\in F$, alors $y=(x+y)-x\in F$ car $F$ est un sous-espace : contradiction.
- Si $x+y\in G$, alors $x=(x+y)-y\in G$ : contradiction.

Donc $x+y\notin F\cup G$, et $F\cup G$ n'est pas stable par addition : ce n'est pas un sous-espace. Par contraposée, si $F\cup G$ est un sous-espace, alors $F\subset G$ ou $G\subset F$.

## Erreurs fréquentes
- Choisir $x\in F$ et $y\in G$ quelconques : il faut $x\notin G$ et $y\notin F$ pour aboutir à une contradiction.
- Écrire la négation de « $F\subset G$ ou $G\subset F$ » comme « $F\not\subset G$ ou $G\not\subset F$ » : la négation d'un « ou » est un « et ».
