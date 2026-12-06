---
id: fonction-exponentielle-qcm-3
notions: [fonction-exponentielle]
geste: rappeler
difficulte: 2
duree: 3
confusions: [proprietes-exp-non-demontrees]
origine: lemme
relecture: a-relire
---

## Question
Dans un problème, on définit $\exp$ comme l'unique fonction dérivable sur $\mathbb{R}$ telle que $\exp' = \exp$ et $\exp(0) = 1$, sans autre propriété connue. Parmi ces justifications de « $\exp(x) > 0$ pour tout $x$ », lesquelles sont recevables ?

## Choix
- [ ] « $\exp(x) = e^x$ et une puissance d'un nombre positif est positive. »
  > Non recevable : la notation $e^x$ pour $x$ réel quelconque est précisément définie par $\exp(x)$ ; l'argument tourne en rond.
- [x] « $\exp(x)\exp(-x) = 1$ (dérivée nulle), donc $\exp$ ne s'annule pas ; continue sur $\mathbb{R}$ et valant $1$ en $0$, elle est strictement positive par le théorème des valeurs intermédiaires. »
  > Recevable : chaque étape est démontrée à partir de la seule définition.
- [ ] « $\exp$ est croissante car $\exp' = \exp$, donc $\exp(x) \geq \exp(0)$. »
  > Non recevable : la croissance suppose déjà $\exp' \geq 0$, donc $\exp \geq 0$ ; de plus elle ne donnerait rien pour $x < 0$.
- [x] « $\exp$ ne s'annule pas (via $\exp(x)\exp(-x) = 1$), et $\exp(x) = \exp\left(\frac x2\right)^2$ par la relation fonctionnelle démontrée auparavant. »
  > Recevable si la relation fonctionnelle a été établie (par unicité) : un carré non nul est strictement positif.
