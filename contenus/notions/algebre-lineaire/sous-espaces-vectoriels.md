---
id: sous-espaces-vectoriels
titre: "Sous-espaces vectoriels"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[espaces-vectoriels]]"]
ouvre_sur: ["[[familles-generatrices]]", "[[noyau-image]]"]
voir_aussi: ["[[somme-directe]]", "[[droites-plans-espace]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $E$ un $\mathbb{K}$-espace vectoriel. Une partie $F$ de $E$ est un **sous-espace vectoriel** de $E$ si
- $0_E\in F$ (ou seulement $F\neq\varnothing$) ;
- pour tous $x,y\in F$ et $\lambda\in\mathbb{K}$, $\lambda x+y\in F$.

Alors $F$, muni des lois induites, est lui-même un $\mathbb{K}$-espace vectoriel. C'est la méthode standard pour montrer qu'un ensemble est un [[espaces-vectoriels|espace vectoriel]].

## Énoncé

- Toute intersection (finie ou non) de sous-espaces vectoriels de $E$ est un sous-espace vectoriel de $E$.
- La réunion de deux sous-espaces $F$ et $G$ est un sous-espace si et seulement si $F\subset G$ ou $G\subset F$.
- Pour une partie $A$ de $E$, le sous-espace engendré $\operatorname{Vect}(A)$ est le plus petit sous-espace contenant $A$ : c'est l'ensemble des combinaisons linéaires (finies) d'éléments de $A$, et $\operatorname{Vect}(\varnothing)=\{0_E\}$.
- Pour deux sous-espaces $F$ et $G$, la **somme** $F+G=\{x+y,\ x\in F,\ y\in G\}$ est un sous-espace : c'est $\operatorname{Vect}(F\cup G)$, le plus petit sous-espace contenant $F$ et $G$ (étudiée à l'étape « Applications linéaires », [[somme-directe]]).
- Plus loin, le noyau et l'image d'une application linéaire fourniront d'autres sous-espaces ([[noyau-image]]).

## Exemples et contre-exemples

- L'ensemble des solutions d'un système linéaire **homogène** à $p$ inconnues est un sous-espace de $\mathbb{K}^p$ ; les fonctions polynomiales de degré au plus $n$ forment un sous-espace de $\mathcal{F}(\mathbb{R},\mathbb{R})$ ; les suites convergentes forment un sous-espace de $\mathbb{R}^{\mathbb{N}}$.
- $\{(x,y)\in\mathbb{R}^2,\ x+y=1\}$ n'est pas un sous-espace : il ne contient pas $(0,0)$.
- $\{(x,y)\in\mathbb{R}^2,\ xy=0\}$ (réunion des deux axes) contient $0$ et est stable par multiplication par un scalaire, mais pas par addition : $(1,0)+(0,1)=(1,1)$.
- L'ensemble des fonctions polynomiales de degré **exactement** $n\geq 1$ n'est pas un sous-espace : il ne contient pas $0$, et $x^n+(1-x^n)=1$ est de degré $0$.

## Erreurs classiques

- Oublier de vérifier que $F$ est non vide (ou contient $0_E$).
- Ne vérifier que la stabilité par addition, ou que par multiplication par un scalaire.
- Croire que la réunion de deux sous-espaces est un sous-espace : c'est leur **somme** $F+G$ qui est le plus petit sous-espace contenant les deux ([[somme-directe]]).

## À l'oral

Droites et plans vectoriels de $\mathbb{R}^3$ (leçon 13) en sont les exemples géométriques ; à l'oral bac+3, le jury attend la caractérisation et un contre-exemple de chaque condition.
