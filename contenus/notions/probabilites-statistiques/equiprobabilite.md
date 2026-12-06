---
id: equiprobabilite
titre: "Équiprobabilité et dénombrement"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5, lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[espaces-probabilises-finis]]", "[[cardinal-ensemble-fini]]"]
ouvre_sur: []
voir_aussi: ["[[combinaisons]]", "[[listes-arrangements]]", "[[loi-uniforme-discrete]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $\Omega$ un ensemble fini non vide. La **probabilité uniforme** (ou équiprobabilité) sur $\Omega$ est l'unique probabilité qui donne la même valeur à chaque issue : $P(\{\omega\})=\frac{1}{\operatorname{card}(\Omega)}$ pour tout $\omega\in\Omega$.

## Énoncé

Sous l'hypothèse d'équiprobabilité, pour tout événement $A\subset\Omega$,
$$
P(A)=\frac{\operatorname{card}(A)}{\operatorname{card}(\Omega)}
$$
(« nombre de cas favorables sur nombre de cas possibles »). Le calcul d'une probabilité se ramène alors à deux dénombrements, faits **dans le même univers** (voir [[cardinal-ensemble-fini]]).

L'équiprobabilité est un choix de modèle : elle se justifie par une symétrie de la situation (pièce équilibrée, tirage « au hasard » dans une urne de boules indiscernables au toucher), jamais par le calcul.

## Exemples et contre-exemples

- Main de 5 cartes tirée au hasard dans un jeu de 32 : $P(\text{4 as})=\frac{\binom{4}{4}\binom{28}{1}}{\binom{32}{5}}=\frac{28}{201\,376}=\frac{1}{7192}$.
- Somme de deux dés équilibrés : sur $\Omega=\llbracket 1,6\rrbracket^2$ (36 couples équiprobables), $P(S=7)=\frac{6}{36}=\frac16$ et $P(S=2)=\frac{1}{36}$. Sur l'univers $\llbracket 2,12\rrbracket$, les issues ne sont **pas** équiprobables : écrire $P(S=7)=\frac{1}{11}$ est faux.
- Problème du chevalier de Méré : avec 4 lancers d'un dé, $P(\text{au moins un }6)=1-\left(\frac56\right)^4\approx 0{,}518$ ; avec 24 lancers de deux dés, $P(\text{au moins un double }6)=1-\left(\frac{35}{36}\right)^{24}\approx 0{,}491$.

## Erreurs classiques

- Supposer l'équiprobabilité sur un univers où elle est fausse (somme de deux dés, nombre de « pile » en $n$ lancers).
- Dénombrer les cas favorables avec l'ordre et les cas possibles sans l'ordre (ou l'inverse) : les deux comptes doivent porter sur le même $\Omega$.
- Traiter deux objets « identiques » comme indiscernables dans le modèle : pour le calcul des probabilités, on les numérote.

## À l'oral

Leçon 01 (dénombrements) et leçon 02. Au collège, la probabilité est introduite en cycle 4 sur des situations d'équiprobabilité, en lien avec les fréquences ; le cadre « cas favorables sur cas possibles » doit toujours être accompagné de la justification de l'équiprobabilité.
