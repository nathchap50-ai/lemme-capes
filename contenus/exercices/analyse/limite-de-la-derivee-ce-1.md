---
id: limite-de-la-derivee-ce-1
type: contre-exemple
titre: "Dérivable sans être de classe C1"
notions: [limite-de-la-derivee]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [derivable-donc-c1]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne une fonction $f$ dérivable sur $\mathbb{R}$ dont la dérivée n'a pas de limite en $0$. Vérifie toutes les propriétés. Pourquoi cet exemple n'est-il pas en contradiction avec le théorème de la limite de la dérivée ?

## Indices
1. Il faut une fonction très aplatie en $0$, mais qui oscille de plus en plus vite.
2. Essaie $x^2\sin\frac1x$, prolongée par $0$ en $0$.
3. Pour la dérivabilité en $0$, utilise le taux d'accroissement, pas la formule de $f'$.

## Étape clé
Montrer que $\cos\frac1x$ n'a pas de limite en $0$ à l'aide de deux suites tendant vers $0$ sur lesquelles elle prend des valeurs différentes.

## Corrigé
Soit $f(x) = x^2\sin\frac1x$ pour $x \neq 0$ et $f(0) = 0$.

- *Dérivabilité sur $\mathbb{R}^*$.* Produit et composée de fonctions dérivables : $f'(x) = 2x\sin\frac1x - \cos\frac1x$.
- *Dérivabilité en $0$.* $\left|\frac{f(x) - f(0)}{x}\right| = \left|x\sin\frac1x\right| \leq |x| \to 0$, donc $f'(0) = 0$.
- *Pas de limite de $f'$ en $0$.* Le terme $2x\sin\frac1x$ tend vers $0$ (il est majoré en valeur absolue par $2|x|$). Si $f'$ avait une limite $L$ en $0$, alors $\cos\frac1x = 2x\sin\frac1x - f'(x)$ tendrait vers $-L$. Or avec $x_k = \frac{1}{2k\pi} \to 0$, $\cos\frac{1}{x_k} = 1$, et avec $y_k = \frac{1}{(2k+1)\pi} \to 0$, $\cos\frac{1}{y_k} = -1$ : contradiction.

**Pas de contradiction.** Le théorème de la limite de la dérivée dit : si $f$ est continue en $0$ et si $f'$ a une limite en $0$, alors $f$ est dérivable en $0$. C'est une condition suffisante. Ici, l'hypothèse « $f'$ a une limite » n'est pas satisfaite et la conclusion est pourtant vraie. L'exemple montre que la réciproque est fausse, et qu'une fonction dérivable n'est pas toujours de classe $\mathcal{C}^1$.

## Erreurs fréquentes
- Calculer $f'(0)$ en « remplaçant $x$ par $0$ » dans la formule de $f'$, qui n'a pas de sens en $0$.
- Proposer $x \mapsto x\sin\frac1x$ : elle est continue en $0$ mais pas dérivable en $0$ (le taux d'accroissement $\sin\frac1x$ n'a pas de limite).
