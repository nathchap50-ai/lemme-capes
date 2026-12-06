---
id: derivabilite-critique-1
type: critique
titre: "Une dérivée sans limite"
notions: [derivabilite]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [derivee-sans-limite-donc-non-derivable]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ définie sur $\mathbb{R}$ par $f(x) = x^2 \sin\frac1x$ pour $x \neq 0$ et $f(0) = 0$. On demande si $f$ est dérivable en $0$. Voici la réponse d'un candidat ; trouve la ligne fausse et corrige.

## Raisonnement
1. Sur $\mathbb{R}^*$, $f$ est dérivable comme produit et composée de fonctions dérivables, et $f'(x) = 2x \sin\frac1x - \cos\frac1x$.
2. Quand $x \to 0$, $2x \sin\frac1x \to 0$, mais $\cos\frac1x$ n'a pas de limite ; donc $f'(x)$ n'a pas de limite en $0$.
3. Par conséquent, $f$ n'est pas dérivable en $0$.

## Indices
1. Les lignes 1 et 2 sont-elles exactes ? Vérifie le calcul de dérivée et l'argument de limite.
2. Que dit exactement le théorème de la limite de la dérivée ? Dans quel sens fonctionne-t-il ?
3. Reviens à la définition : calcule le taux d'accroissement de $f$ en $0$.

## Étape clé
Comprendre que l'absence de limite de $f'(x)$ en $0$ ne dit rien sur l'existence de $f'(0)$ : seule la définition par le taux d'accroissement tranche.

## Corrigé
Les lignes 1 et 2 sont justes : la dérivée sur $\mathbb{R}^*$ est correcte ($\left(\sin\frac1x\right)' = -\frac{1}{x^2}\cos\frac1x$), et avec $x_n = \frac{1}{2n\pi}$, $y_n = \frac{1}{(2n+1)\pi}$, on a $f'(x_n) = -1$ et $f'(y_n) = 1$, donc pas de limite.

La ligne **3** est fausse. Le théorème de la limite de la dérivée dit : si $f$ est continue en $0$, dérivable au voisinage de $0$ sauf en $0$, et si $f'(x)$ a une limite **finie** $\ell$ en $0$, alors $f$ est dérivable en $0$ et $f'(0) = \ell$. Il ne dit rien quand $f'(x)$ n'a pas de limite.

Correction : pour $x \neq 0$,
$$
\left|\frac{f(x) - f(0)}{x - 0}\right| = \left|x \sin\frac1x\right| \leq |x| \xrightarrow[x \to 0]{} 0.
$$
Donc $f$ est dérivable en $0$ et $f'(0) = 0$. Ce que montrent les lignes 1 et 2, c'est que $f'$ n'est pas continue en $0$ : $f$ est dérivable sur $\mathbb{R}$ sans être de classe $\mathcal{C}^1$.

## Erreurs fréquentes
- Désigner la ligne 2 : elle est correcte.
- Corriger en calculant $f'(0)$ par la formule $2x\sin\frac1x - \cos\frac1x$ : elle n'est pas définie en $0$.
- Conclure ensuite que $f'$ est continue parce que $f$ est dérivable.
