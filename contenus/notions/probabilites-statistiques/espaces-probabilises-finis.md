---
id: espaces-probabilises-finis
titre: "Espaces probabilisés finis"
domaine: probabilites-statistiques
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[experience-aleatoire]]"]
ouvre_sur: ["[[equiprobabilite]]", "[[espaces-probabilises-generaux]]", "[[probabilites-conditionnelles]]", "[[variables-aleatoires-finies]]"]
voir_aussi: ["[[cardinal-ensemble-fini]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $\Omega$ un ensemble fini non vide. Une **probabilité** sur $\Omega$ est une application $P:\mathcal{P}(\Omega)\to[0,1]$ telle que :

- $P(\Omega)=1$ ;
- pour tous $A,B\subset\Omega$ **incompatibles** ($A\cap B=\varnothing$), $P(A\cup B)=P(A)+P(B)$.

Le couple $(\Omega,P)$ est un **espace probabilisé fini**.

## Énoncé

1. **Détermination par les issues.** Si $\Omega=\{\omega_1,\dots,\omega_n\}$ et $p_1,\dots,p_n$ sont des réels positifs de somme $1$, il existe une unique probabilité $P$ sur $\Omega$ telle que $P(\{\omega_i\})=p_i$ pour tout $i$ ; elle vérifie $P(A)=\sum_{\omega_i\in A}p_i$.
2. **Propriétés.** Pour tous événements $A,B$ :
   - $P(\varnothing)=0$ et $P(\overline{A})=1-P(A)$ ;
   - si $A\subset B$, alors $P(A)\leq P(B)$ et $P(B\setminus A)=P(B)-P(A)$ ;
   - $P(A\cup B)=P(A)+P(B)-P(A\cap B)$ ;
   - si $A_1,\dots,A_n$ sont deux à deux incompatibles, $P(A_1\cup\dots\cup A_n)=\sum_{i=1}^n P(A_i)$.

## Exemples et contre-exemples

- Dé truqué où la face $k$ a une probabilité proportionnelle à $k$ : $p_k=\frac{k}{21}$ pour $k\in\llbracket 1,6\rrbracket$ (car $1+\dots+6=21$). Alors $P(\text{pair})=\frac{2+4+6}{21}=\frac{4}{7}$.
- $p_k=\frac{k}{20}$ ne définit pas une probabilité : la somme vaut $\frac{21}{20}\neq 1$.
- $P(A\cup B)\leq P(A)+P(B)$ toujours, mais l'égalité exige $P(A\cap B)=0$.

## Erreurs classiques

- Additionner les probabilités d'événements non incompatibles.
- Supposer l'équiprobabilité sans justification (voir [[equiprobabilite]]).
- Oublier de vérifier que les $p_i$ sont positifs **et** de somme $1$ quand on définit une loi.

## À l'oral

Leçon 02 (expérience aléatoire, probabilité, probabilité conditionnelle) : bien distinguer le modèle (l'espace probabilisé) de la situation réelle, et faire le lien avec la fréquence observée lors de simulations (voir [[simulation-aleatoire]] et [[loi-grands-nombres]]).
