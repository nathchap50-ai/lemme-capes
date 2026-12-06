---
id: familles-generatrices-calcul-1
type: calcul
titre: "Équation d'un plan engendré"
notions: [familles-generatrices]
geste: appliquer
difficulte: 1
duree: 10
profils: []
confusions: []
reponse: 'a-b-c=0'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $F=\operatorname{Vect}\big((1,2,-1),(2,1,1)\big)\subset\mathbb{R}^3$. Donne une condition nécessaire et suffisante sur $(a,b,c)\in\mathbb{R}^3$ pour que $(a,b,c)\in F$.

## Indices
1. $(a,b,c)\in F$ si et seulement s'il existe $\alpha,\beta$ réels avec $\alpha(1,2,-1)+\beta(2,1,1)=(a,b,c)$.
2. Écris le système en $(\alpha,\beta)$ : trois équations, deux inconnues.
3. Résous avec deux des équations, puis reporte dans la troisième : c'est elle qui donne la condition.

## Étape clé
Le système a plus d'équations que d'inconnues : la condition d'appartenance est la **condition de compatibilité** qui reste après élimination de $\alpha$ et $\beta$.

## Corrigé
$(a,b,c)\in F$ si et seulement s'il existe $\alpha,\beta\in\mathbb{R}$ tels que
$$
\begin{cases}\alpha+2\beta=a\\2\alpha+\beta=b\\-\alpha+\beta=c.\end{cases}
$$
En ajoutant la première et la troisième équation : $3\beta=a+c$, donc $\beta=\frac{a+c}{3}$. La troisième donne alors $\alpha=\beta-c=\frac{a-2c}{3}$. Ces valeurs vérifient la première et la troisième équation ; la deuxième devient
$$
2\alpha+\beta=\frac{2a-4c+a+c}{3}=a-c=b.
$$
Donc $(a,b,c)\in F\iff a-b-c=0$.

**Vérification.** $(1,2,-1)$ : $1-2+1=0$ ; $(2,1,1)$ : $2-1-1=0$. Comme $(1,2,-1)$ et $(2,1,1)$ ne sont pas colinéaires, $F$ est un plan, et c'est bien le plan d'équation $x-y-z=0$.

## Erreurs fréquentes
- Résoudre seulement deux équations et oublier de reporter dans la troisième : on trouve alors que « tout vecteur est dans $F$ ».
- Donner une équation sans la vérifier sur les vecteurs générateurs.
