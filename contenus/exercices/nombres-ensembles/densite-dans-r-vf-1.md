---
id: densite-dans-r-vf-1
type: vrai-faux
titre: "Deux fonctions continues qui coïncident sur Q"
notions: [densite-dans-r]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $f$ et $g$ sont deux fonctions continues de $\mathbb{R}$ dans $\mathbb{R}$ telles que $f(r) = g(r)$ pour tout $r \in \mathbb{Q}$, alors $f = g$.

## Indices
1. Considère $h = f - g$.
2. Tout réel est limite d'une suite de rationnels : laquelle, par exemple ?
3. Utilise la caractérisation séquentielle de la continuité.

## Étape clé
Approcher un réel $x$ quelconque par une suite de rationnels, puis passer à la limite grâce à la continuité de $h$.

## Corrigé
**Vrai.** Posons $h = f - g$, continue sur $\mathbb{R}$ et nulle sur $\mathbb{Q}$. Soit $x \in \mathbb{R}$ ; la suite $r_n = \frac{\lfloor 10^n x \rfloor}{10^n}$ est formée de rationnels et vérifie $|r_n - x| < 10^{-n}$, donc $r_n \to x$. Par continuité de $h$ en $x$, $h(x) = \lim h(r_n) = 0$. Donc $f(x) = g(x)$ pour tout réel $x$.

**L'hypothèse de continuité est indispensable** : $f = \mathbf{1}_{\mathbb{R} \setminus \mathbb{Q}}$ et $g = 0$ coïncident sur $\mathbb{Q}$ sans être égales.

## Erreurs fréquentes
- Écrire « $\mathbb{Q}$ est dense, donc $f = g$ » sans dire comment la continuité intervient.
- Oublier de construire explicitement (ou de citer) la suite de rationnels qui tend vers $x$.
