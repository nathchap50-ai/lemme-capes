---
id: noyau-image-critique-1
type: critique
titre: "Image d'une famille libre"
notions: [noyau-image]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [image-libre-sans-injectivite]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat veut montrer : « si $f\in\mathcal{L}(E,F)$ et $(x_1,\dots,x_n)$ est une famille libre de $E$, alors $\big(f(x_1),\dots,f(x_n)\big)$ est libre ». Trouve la ligne fausse, donne un contre-exemple et corrige l'énoncé.

## Raisonnement
1. Soient $\lambda_1,\dots,\lambda_n\in\mathbb{K}$ tels que $\sum_{k=1}^{n}\lambda_kf(x_k)=0_F$.
2. Par linéarité, $f\big(\sum_{k=1}^{n}\lambda_kx_k\big)=0_F$.
3. Donc $\sum_{k=1}^{n}\lambda_kx_k=0_E$.
4. Comme $(x_1,\dots,x_n)$ est libre, tous les $\lambda_k$ sont nuls.

## Indices
1. La ligne 2 dit que $\sum\lambda_kx_k$ appartient à un certain sous-espace : lequel ?
2. Que donne le raisonnement pour l'application nulle ?

## Étape clé
Passer de $f(u)=0$ à $u=0$ suppose $\operatorname{Ker} f=\{0_E\}$.

## Corrigé
**La ligne 3 est fausse** : la ligne 2 montre seulement que $\sum\lambda_kx_k\in\operatorname{Ker} f$. On ne peut conclure qu'il est nul que si $f$ est injective.

**Contre-exemple.** $f:\mathbb{R}^2\to\mathbb{R}^2$, $(x,y)\mapsto(x,0)$, et la famille libre $\big((1,0),(0,1)\big)$ : ses images $(1,0)$ et $(0,0)$ forment une famille liée.

**Énoncé correct.** Si $f$ est injective, l'image de toute famille libre est libre ; le raisonnement ci-dessus devient alors juste, la ligne 3 étant justifiée par $\operatorname{Ker} f=\{0_E\}$. Réciproquement, si l'image de toute famille libre est libre, $f$ est injective (prendre la famille $(x)$ avec $x\neq 0$).

## Erreurs fréquentes
- Placer l'erreur à la ligne 4, qui est correcte une fois la ligne 3 admise.
