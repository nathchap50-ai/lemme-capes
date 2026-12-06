---
id: independance-evenements-calcul-1
type: calcul
titre: "Fiabilité d'un montage"
notions: [independance-evenements]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: '\frac{423}{500}'
origine: lemme
relecture: a-relire
---

## Énoncé
Un appareil comporte trois composants $C_1$, $C_2$, $C_3$, qui fonctionnent respectivement avec probabilités $0{,}9$, $0{,}8$ et $0{,}7$, de façon mutuellement indépendante. L'appareil fonctionne si $C_1$ fonctionne et si au moins l'un des composants $C_2$, $C_3$ fonctionne. Calcule la probabilité que l'appareil fonctionne.

## Indices
1. Note $F_i$ l'événement « $C_i$ fonctionne ». L'événement cherché est $F_1\cap(F_2\cup F_3)$.
2. Pour $F_2\cup F_3$, passe au contraire : $\overline{F_2}\cap\overline{F_3}$.
3. Pourquoi $F_1$ et $F_2\cup F_3$ sont-ils indépendants ?

## Étape clé
Justifier l'indépendance de $F_1$ et de $F_2\cup F_3$, qui découle de l'indépendance **mutuelle** des trois événements.

## Corrigé
L'appareil fonctionne sur l'événement $E=F_1\cap(F_2\cup F_3)$. Les événements $F_1,\overline{F_2},\overline{F_3}$ sont mutuellement indépendants (on peut remplacer des événements mutuellement indépendants par leurs contraires), donc
$$
P(F_1\cap\overline{F_2}\cap\overline{F_3})=0{,}9\times 0{,}2\times 0{,}3=0{,}054 .
$$
Or $F_1$ est la réunion disjointe de $E=F_1\cap(F_2\cup F_3)$ et de $F_1\cap\overline{F_2}\cap\overline{F_3}$. D'où
$$
P(E)=P(F_1)-P(F_1\cap\overline{F_2}\cap\overline{F_3})=0{,}9-0{,}054=0{,}846=\frac{423}{500}.
$$
On retrouve $0{,}9\times(1-0{,}2\times 0{,}3)=0{,}9\times 0{,}94$.

## Erreurs fréquentes
- Écrire $P(F_2\cup F_3)=0{,}8+0{,}7=1{,}5$ : $F_2$ et $F_3$ ne sont pas incompatibles.
- Utiliser seulement l'indépendance deux à deux, qui ne suffit pas pour factoriser une intersection de trois événements.
