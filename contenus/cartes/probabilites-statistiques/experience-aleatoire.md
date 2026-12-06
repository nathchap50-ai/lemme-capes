---
notions: [experience-aleatoire]
origine: lemme
relecture: a-relire
---

## Univers, issue, événement : définitions {#vocabulaire}
L'univers $\Omega$ est l'ensemble des issues possibles de l'expérience ; une issue est un élément $\omega\in\Omega$ ; un événement est une partie de $\Omega$ (dans le cas fini, toute partie). L'événement $A$ est réalisé si l'issue obtenue appartient à $A$.

## Traduire « $A$ et $B$ », « $A$ ou $B$ », « non $A$ », « $A$ implique $B$ » {#traduction}
$A\cap B$, $A\cup B$ (« ou » non exclusif), $\overline{A}=\Omega\setminus A$, $A\subset B$.

## Traduire « ni $A$ ni $B$ » et « pas à la fois $A$ et $B$ » {#morgan}
« Ni $A$ ni $B$ » : $\overline{A}\cap\overline{B}=\overline{A\cup B}$. « Pas à la fois $A$ et $B$ » : $\overline{A\cap B}=\overline{A}\cup\overline{B}$ (lois de De Morgan).

## Incompatibles et contraires : quelle différence ? {#incompatibles-contraires}
Incompatibles : $A\cap B=\varnothing$. Contraires : $B=\overline{A}$, c'est-à-dire incompatibles **et** $A\cup B=\Omega$. Avec un dé, « obtenir $1$ » et « obtenir $2$ » sont incompatibles sans être contraires.

## Définition d'un système complet d'événements {#systeme-complet}
Une famille finie $(A_1,\dots,A_n)$ d'événements deux à deux incompatibles dont la réunion est $\Omega$. Exemple : $(A,\overline{A})$, ou les événements $(X=x)$ pour $x\in X(\Omega)$.

## L'univers d'une expérience est-il unique ? {#choix-univers}
Non, c'est un choix de modèle. Pour la somme de deux dés, $\llbracket 1,6\rrbracket^2$ (36 issues équiprobables) et $\llbracket 2,12\rrbracket$ (11 issues non équiprobables) conviennent tous deux ; le premier facilite les calculs.
