---
id: echantillonnage
titre: "Échantillonnage et fluctuation"
domaine: probabilites-statistiques
programmes: [lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[loi-binomiale]]"]
ouvre_sur: []
voir_aussi: ["[[loi-grands-nombres]]", "[[inegalite-bienayme-tchebychev]]", "[[simulation-aleatoire]]"]
origine: lemme
relecture: a-relire
---

## Définition

- Un **échantillon de taille $n$** d'une loi est une famille $(X_1,\dots,X_n)$ de variables aléatoires **indépendantes** suivant toutes cette loi. Dans la pratique, il modélise $n$ prélèvements avec remise (ou dans une population assez grande pour que l'absence de remise soit négligeable).
- Pour un caractère de proportion $p$ dans une population, la **fréquence observée** sur un échantillon de taille $n$ est $F_n=\frac{S_n}{n}$ où $S_n\sim\mathcal{B}(n,p)$. On a $E(F_n)=p$ et $V(F_n)=\frac{p(1-p)}{n}$.
- La **fluctuation d'échantillonnage** désigne la variation de $F_n$ d'un échantillon à l'autre.

## Énoncé

1. **Moyenne d'un échantillon.** Si $X_1,\dots,X_n$ est un échantillon d'une loi d'espérance $\mu$ et d'écart-type $\sigma$, alors $M_n=\frac1n\sum X_i$ vérifie $E(M_n)=\mu$ et $\sigma(M_n)=\frac{\sigma}{\sqrt n}$.
2. **Intervalle de fluctuation** (par Bienaymé-Tchebychev). Pour tout $\delta>0$, $P\big(|F_n-p|<\delta\big)\geq 1-\dfrac{p(1-p)}{n\delta^2}\geq 1-\dfrac{1}{4n\delta^2}$. Avec $\delta=\frac{\sqrt5}{\sqrt n}$, le minorant vaut $0{,}95$ : $F_n$ appartient à $\left]p-\frac{\sqrt5}{\sqrt n},\ p+\frac{\sqrt5}{\sqrt n}\right[$ avec probabilité au moins $0{,}95$, quel que soit $p$. Cette majoration est valable mais très prudente.
3. **Intervalle exact par la loi binomiale.** On détermine les plus petits entiers $a$ et $b$ tels que $P(S_n\leq a)>0{,}025$ et $P(S_n\leq b)\geq 0{,}975$ ; alors $P\big(\frac an\leq F_n\leq\frac bn\big)\geq 0{,}95$.

## Exemples et contre-exemples

- $p=0{,}5$, $n=100$ : par la loi binomiale, $P(40\leq S_{100}\leq 60)\approx 0{,}965$, donc $F_{100}$ est dans $[0{,}40;\,0{,}60]$ avec probabilité supérieure à $0{,}95$.
- La largeur de l'intervalle décroît comme $\frac{1}{\sqrt n}$ : pour la diviser par $2$, il faut multiplier $n$ par $4$.

## Erreurs classiques

- Dire que l'intervalle contient $p$ « avec probabilité $0{,}95$ » : c'est $F_n$ qui est aléatoire, pas $p$ (en fluctuation, $p$ est connu).
- Confondre intervalle de fluctuation (on connaît $p$, on étudie $F_n$) et intervalle de confiance (on observe $f$, on estime $p$).
- Appliquer le modèle binomial à des prélèvements sans remise dans une petite population.

## À l'oral

Leçon 05 (statistique) et leçon 03 ; leçon 44 (sondages, contrôle qualité). Au lycée, la fluctuation est observée par simulation en seconde ; en terminale (spécialité), l'échantillon est modélisé par une somme de variables indépendantes et l'inégalité de concentration fournit une taille d'échantillon suffisante.
