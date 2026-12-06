---
id: cardinal-ensemble-fini
titre: "Cardinal d'un ensemble fini"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[applications-injections-surjections]]"]
ouvre_sur: ["[[ensembles-denombrables]]", "[[listes-arrangements]]", "[[equiprobabilite]]"]
voir_aussi: ["[[raisonnement-par-recurrence]]", "[[ensembles-operations]]"]
origine: lemme
relecture: a-relire
---

## Définition

Un ensemble $E$ est **fini** s'il est vide ou s'il existe $n\in\mathbb{N}^*$ et une bijection de $\llbracket 1,n\rrbracket$ sur $E$. Cet entier $n$ est unique (lemme des tiroirs : il n'existe pas d'injection de $\llbracket 1,m\rrbracket$ dans $\llbracket 1,n\rrbracket$ si $m>n$) ; on l'appelle le **cardinal** de $E$, noté $\operatorname{card}(E)$, $|E|$ ou $\#E$. Par convention $\operatorname{card}(\varnothing)=0$.

## Énoncé

Soient $E$ et $F$ des ensembles finis.

1. **Parties.** Toute partie $A$ de $E$ est finie et $\operatorname{card}(A)\leq\operatorname{card}(E)$, avec égalité si et seulement si $A=E$.
2. **Réunion.** $\operatorname{card}(A\cup B)=\operatorname{card}(A)+\operatorname{card}(B)-\operatorname{card}(A\cap B)$ ; en particulier, si $A\cap B=\varnothing$, les cardinaux s'additionnent. Complémentaire : $\operatorname{card}(E\setminus A)=\operatorname{card}(E)-\operatorname{card}(A)$.
3. **Produit.** $\operatorname{card}(E\times F)=\operatorname{card}(E)\operatorname{card}(F)$.
4. **Applications.** Si $\operatorname{card}(E)=\operatorname{card}(F)$ et $f:E\to F$, alors $f$ injective $\iff$ $f$ surjective $\iff$ $f$ bijective (voir [[applications-injections-surjections]]).

Le principe des bergers : si $f:E\to F$ est surjective et que chaque élément de $F$ a exactement $p$ antécédents, alors $\operatorname{card}(E)=p\operatorname{card}(F)$.

## Exemples et contre-exemples

- Nombre d'entiers de $\llbracket 1,100\rrbracket$ divisibles par $2$ ou par $3$ : $50+33-16=67$.
- Le point 4 est faux pour des ensembles infinis : $n\mapsto n+1$ est injective de $\mathbb{N}$ dans $\mathbb{N}$ sans être surjective (voir [[ensembles-denombrables]]).

## Erreurs classiques

- Additionner les cardinaux de deux parties qui ne sont pas disjointes (oubli du terme $\operatorname{card}(A\cap B)$).
- Compter un intervalle d'entiers de travers : $\operatorname{card}\llbracket a,b\rrbracket=b-a+1$ pour $a\leq b$ entiers, pas $b-a$.
- Utiliser le point 4 sans avoir vérifié l'égalité des cardinaux.

## À l'oral

Leçon 01 (dénombrements) : ces règles sont le socle de tout dénombrement ; à l'oral 1 bac+3, le jury attend la formule de la réunion et l'argument par bijection.
