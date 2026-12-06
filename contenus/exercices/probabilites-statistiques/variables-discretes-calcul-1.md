---
id: variables-discretes-calcul-1
type: calcul
titre: "Espérance par les probabilités de queue"
notions: [variables-discretes]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [esperance-sans-convergence]
reponse: '\frac{\pi^2}{6}'
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $X$ une variable aléatoire à valeurs dans $\mathbb{N}^*$ telle que $P(X\geq k)=\dfrac{1}{k^2}$ pour tout $k\in\mathbb{N}^*$.

1. Détermine $P(X=k)$ pour $k\geq 1$ et vérifie que l'on a bien une loi.
2. Montre que $X$ admet une espérance et calcule-la. On admet que $\sum_{k=1}^{+\infty}\frac{1}{k^2}=\frac{\pi^2}{6}$.
3. $X$ admet-elle une variance ?

## Indices
1. $P(X=k)=P(X\geq k)-P(X\geq k+1)$.
2. Utilise $E(X)=\sum_{k\geq 1}P(X\geq k)$ pour une variable à valeurs dans $\mathbb{N}$, ou calcule $\sum kP(X=k)$ en équivalent.
3. Cherche un équivalent de $k^2P(X=k)$.

## Étape clé
Justifier l'existence de l'espérance avant de calculer : ici, la série à termes positifs $\sum kP(X=k)$ converge.

## Corrigé
**1.** Pour $k\geq 1$, $(X\geq k)$ est la réunion disjointe de $(X=k)$ et $(X\geq k+1)$, donc
$$
P(X=k)=\frac{1}{k^2}-\frac{1}{(k+1)^2}=\frac{2k+1}{k^2(k+1)^2}\geq 0.
$$
La somme est télescopique : $\sum_{k=1}^{n}P(X=k)=1-\frac{1}{(n+1)^2}\to 1$. C'est une loi sur $\mathbb{N}^*$, cohérente avec $P(X\geq 1)=1$.

**2.** Les termes $kP(X=k)=\frac{2k+1}{k(k+1)^2}$ sont positifs et équivalents à $\frac{2}{k^2}$, terme général d'une série convergente : $X$ admet une espérance. Pour une variable à valeurs dans $\mathbb{N}$, $E(X)=\sum_{k\geq 1}P(X\geq k)$, donc
$$
E(X)=\sum_{k=1}^{+\infty}\frac{1}{k^2}=\frac{\pi^2}{6}\approx 1{,}64.
$$

**3.** $k^2P(X=k)=\frac{2k+1}{(k+1)^2}\sim\frac2k$, terme général d'une série divergente à termes positifs : $E(X^2)=+\infty$, $X$ n'a pas de variance.

## Erreurs fréquentes
- Prendre $P(X=k)=\frac{1}{k^2}$, qui ne définit pas une loi ($\frac{\pi^2}{6}\neq 1$).
- Calculer $E(X)$ sans justifier la convergence de la série.
