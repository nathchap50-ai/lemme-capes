---
id: suites-extraites-ce-1
type: contre-exemple
titre: "Toutes les suites (u_{kn}) convergent, pas (u_n)"
notions: [suites-extraites]
geste: verifier-hypotheses
difficulte: 3
duree: 15
profils: []
confusions: [une-extraite-converge-donc-la-suite]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne une suite réelle $(u_n)_{n\in\mathbb{N}}$ telle que, pour tout entier $k \geq 2$, la suite $(u_{kn})_{n\in\mathbb{N}}$ converge, mais telle que $(u_n)$ diverge. Vérifie toutes les propriétés.

## Indices
1. Une suite à valeurs dans $\{0, 1\}$ suffit.
2. Pour $k \geq 2$ et $n \geq 2$, l'entier $kn$ a une propriété arithmétique commune.
3. Pense aux nombres premiers.

## Étape clé
Voir que $kn$ n'est jamais premier dès que $k \geq 2$ et $n \geq 2$, alors qu'il existe une infinité de nombres premiers.

## Corrigé
Posons $u_n = 1$ si $n$ est un nombre premier et $u_n = 0$ sinon.

**Les suites $(u_{kn})$ convergent.** Soit $k \geq 2$. Pour $n \geq 2$, l'entier $kn$ admet le diviseur $k$ avec $1 < k < kn$, donc $kn$ n'est pas premier et $u_{kn} = 0$. La suite $(u_{kn})_n$ est donc nulle à partir du rang $2$ : elle converge vers $0$.

**La suite $(u_n)$ diverge.** Il existe une infinité de nombres premiers ; notons $p_0 < p_1 < p_2 < \dots$ leur liste croissante. L'application $j \mapsto p_j$ est une extractrice et $u_{p_j} = 1$ pour tout $j$, donc $(u_{p_j})$ converge vers $1$. Or $(u_{2n})$ converge vers $0$. Deux suites extraites ayant des limites différentes, $(u_n)$ n'a pas de limite.

Remarque : ici, aucune famille finie de suites $(u_{kn})$ ne recouvre tous les rangs, ce qui explique que la proposition sur les rangs pairs et impairs ne s'applique pas.

## Erreurs fréquentes
- Proposer $u_n = (-1)^n$ : la suite $(u_{2n})$ converge mais pas $(u_{3n}) = ((-1)^n)$.
- Oublier de justifier la divergence de $(u_n)$, qui demande l'infinité des nombres premiers.
- Oublier les premiers termes : pour $n = 1$, $u_k$ vaut $1$ si $k$ est premier, ce qui n'empêche pas la convergence puisqu'on raisonne à partir d'un rang.
