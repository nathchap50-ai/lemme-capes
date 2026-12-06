---
id: regle-de-dalembert-vf-1
type: vrai-faux
titre: "Un rapport toujours inférieur à 1"
notions: [regle-de-dalembert]
geste: verifier-hypotheses
difficulte: 1
duree: 6
profils: []
confusions: [rapport-inferieur-a-un-donc-converge]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(u_n)_{n\geq1}$ une suite de réels strictement positifs. Vrai ou faux : si $\dfrac{u_{n+1}}{u_n}<1$ pour tout $n\geq1$, alors la série $\sum u_n$ converge.

## Indices
1. Que signifie l'hypothèse pour la suite $(u_n)$ ?
2. Une suite décroissante positive donne-t-elle toujours une série convergente ?
3. Calcule le rapport pour $u_n=\frac1n$.

## Étape clé
Distinguer « le rapport est inférieur à $1$ » de « le rapport est majoré par une constante $q<1$ ».

## Corrigé
**L'affirmation est fausse.** Pour $u_n=\frac1n$, on a $u_n>0$ et $\frac{u_{n+1}}{u_n}=\frac{n}{n+1}<1$ pour tout $n\geq1$. Pourtant la série harmonique $\sum\frac1n$ diverge.

L'hypothèse dit seulement que $(u_n)$ est strictement décroissante. Pour conclure, il faut une constante $q\in\,]0,1[$ et un rang $N$ tels que $\frac{u_{n+1}}{u_n}\leq q$ pour $n\geq N$ ; on a alors $u_n\leq u_Nq^{n-N}$ et la série converge par comparaison avec une série géométrique. Ici $\frac{n}{n+1}\to1$ : aucune telle constante n'existe.

## Erreurs fréquentes
- Répondre « vrai » en citant la règle de d'Alembert sans regarder la limite du rapport.
- Chercher un contre-exemple parmi les suites géométriques : pour elles le rapport est constant et l'affirmation est vraie.
