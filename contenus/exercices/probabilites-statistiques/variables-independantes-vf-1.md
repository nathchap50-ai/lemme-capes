---
id: variables-independantes-vf-1
type: vrai-faux
titre: "Trois variables de Bernoulli deux à deux indépendantes"
notions: [variables-independantes, loi-binomiale]
geste: verifier-hypotheses
difficulte: 3
duree: 12
profils: []
confusions: [deux-a-deux-donc-mutuellement, binomiale-sans-justification]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $X_1$, $X_2$, $X_3$ sont trois variables de loi $\mathcal{B}\left(\frac12\right)$, **deux à deux** indépendantes, alors $X_1+X_2+X_3$ suit la loi $\mathcal{B}\left(3,\frac12\right)$.

## Indices
1. La loi binomiale est la loi d'une somme de variables de Bernoulli **mutuellement** indépendantes.
2. Prends $X_1$, $X_2$ indépendantes de loi $\mathcal{B}\left(\frac12\right)$ et $X_3=1$ si $X_1=X_2$, $X_3=0$ sinon.
3. La somme peut-elle valoir $0$ ?

## Étape clé
Réutiliser l'exemple classique des trois événements deux à deux indépendants, traduit en indicatrices.

## Corrigé
**Faux.** Soient $X_1$, $X_2$ indépendantes de loi $\mathcal{B}\left(\frac12\right)$ (deux lancers de pièce, $1$ pour pile) et $X_3=\mathbf{1}_{(X_1=X_2)}$. Les quatre couples $(X_1,X_2)$ sont équiprobables et $P(X_3=1)=P(\{(0,0),(1,1)\})=\frac12$.

*Indépendance deux à deux.* Pour $a,b\in\{0,1\}$, l'événement $(X_1=a)\cap(X_3=b)$ correspond à un seul couple $(X_1,X_2)$ (la valeur de $X_2$ est imposée par $a$ et $b$), donc il a probabilité $\frac14=P(X_1=a)P(X_3=b)$. Même argument pour $X_2$ et $X_3$ ; et $X_1$, $X_2$ sont indépendantes par hypothèse.

*Loi de la somme.* Les valeurs possibles de $(X_1,X_2,X_3)$ sont $(0,0,1)$, $(0,1,0)$, $(1,0,0)$, $(1,1,1)$, chacune de probabilité $\frac14$. La somme vaut $1$ avec probabilité $\frac34$ et $3$ avec probabilité $\frac14$ ; elle ne vaut jamais $0$, alors qu'une variable de loi $\mathcal{B}\left(3,\frac12\right)$ vaut $0$ avec probabilité $\frac18$.

Remarque : l'espérance ($\frac32$) et même la variance ($\frac34$, car l'indépendance deux à deux suffit) coïncident avec celles de $\mathcal{B}\left(3,\frac12\right)$ ; c'est la loi qui diffère.

## Erreurs fréquentes
- Conclure « vrai » parce que l'espérance et la variance sont celles de la loi binomiale.
