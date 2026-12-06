---
id: espaces-vectoriels-critique-1
type: critique
titre: "Une structure inhabituelle sur les réels strictement positifs"
notions: [espaces-vectoriels]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [scalaire-nul-vecteur-nul]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
On munit $\mathbb{R}_+^*$ de $x\oplus y=xy$ et de $\lambda\cdot x=x^{\lambda}$ pour $\lambda\in\mathbb{R}$. Un candidat vérifie une partie des axiomes. Trouve la ligne fausse et corrige-la.

## Raisonnement
1. Pour $x,y>0$, $x\oplus y=xy>0$ : la loi $\oplus$ est interne, commutative et associative.
2. Le réel $1$ est neutre, car $x\oplus 1=x$.
3. L'opposé de $x$ est $\frac1x$, car $x\oplus\frac1x=1$.
4. Pour $\lambda,\mu\in\mathbb{R}$, $(\lambda+\mu)\cdot x=x^{\lambda+\mu}=x^{\lambda}+x^{\mu}=\lambda\cdot x\oplus\mu\cdot x$.
5. Pour $\lambda\in\mathbb{R}$, $\lambda\cdot(x\oplus y)=(xy)^{\lambda}=x^{\lambda}y^{\lambda}=\lambda\cdot x\oplus\lambda\cdot y$.

## Indices
1. Dans chaque ligne, repère quelle « addition » est utilisée : la loi usuelle $+$ ou la loi $\oplus$.
2. Calcule $3^{1+1}$ et $3^1+3^1$.

## Étape clé
Ne pas mélanger l'addition des réels (qui sert dans $\lambda+\mu$, entre scalaires) et la loi $\oplus$ (entre vecteurs).

## Corrigé
**La ligne 4 est fausse** : l'égalité $x^{\lambda+\mu}=x^{\lambda}+x^{\mu}$ n'a pas lieu en général : $3^{1+1}=9$ alors que $3^1+3^1=6$. La conclusion est pourtant juste, avec la bonne loi :
$$
(\lambda+\mu)\cdot x=x^{\lambda+\mu}=x^{\lambda}x^{\mu}=x^{\lambda}\oplus x^{\mu}=(\lambda\cdot x)\oplus(\mu\cdot x).
$$
Les lignes 1, 2, 3 et 5 sont correctes. Pour terminer la vérification, il reste $\lambda\cdot(\mu\cdot x)=(x^{\mu})^{\lambda}=x^{\lambda\mu}=(\lambda\mu)\cdot x$ et $1\cdot x=x^1=x$.

La fonction $\ln$ est d'ailleurs un isomorphisme de $(\mathbb{R}_+^*,\oplus,\cdot)$ sur $\mathbb{R}$ : $\ln(x\oplus y)=\ln x+\ln y$ et $\ln(\lambda\cdot x)=\lambda\ln x$.

## Erreurs fréquentes
- Écrire « $x^{\lambda+\mu}=x^\lambda+x^\mu$ » par réflexe de distributivité.
- Chercher l'erreur à la ligne 2 en pensant que le neutre doit être $0$.
