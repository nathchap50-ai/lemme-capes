---
id: suites-recurrentes-calcul-1
type: calcul
titre: "La suite des racines emboîtées"
notions: [suites-recurrentes]
geste: appliquer
difficulte: 1
duree: 15
profils: []
confusions: [passage-limite-sans-convergence]
reponse: '2'
origine: lemme
relecture: a-relire
---

## Énoncé
On pose $u_0 = 0$ et $u_{n+1} = \sqrt{2 + u_n}$ pour tout $n \in \mathbb{N}$. Montre que $(u_n)$ converge et détermine sa limite.

## Indices
1. Vérifie que l'intervalle $[0, 2]$ est stable par $f : x \mapsto \sqrt{2 + x}$.
2. $f$ est croissante : compare $u_1$ et $u_0$.
3. Passe à la limite seulement une fois la convergence acquise, puis résous $\ell = \sqrt{2 + \ell}$.

## Étape clé
Établir la convergence (croissante et majorée) **avant** d'écrire l'équation du point fixe, et éliminer la racine parasite $-1$.

## Corrigé
Soit $f : x \mapsto \sqrt{2 + x}$, définie, continue et croissante sur $[-2, +\infty[$.

**Stabilité.** Si $x \in [0, 2]$, alors $2 + x \in [2, 4]$ et $f(x) \in [\sqrt{2}, 2] \subset [0, 2]$. Comme $u_0 = 0 \in [0, 2]$, une récurrence montre que $u_n \in [0, 2]$ pour tout $n$ : la suite est bien définie et majorée par $2$.

**Monotonie.** $u_1 = \sqrt{2} \geq u_0 = 0$. Si $u_{n+1} \geq u_n$ pour un entier $n$, alors par croissance de $f$, $u_{n+2} = f(u_{n+1}) \geq f(u_n) = u_{n+1}$. Donc $(u_n)$ est croissante.

**Convergence.** Croissante et majorée par $2$, la suite converge vers un réel $\ell$ ; comme $u_n \in [0, 2]$, on a $\ell \in [0, 2]$.

**Limite.** $f$ est continue en $\ell$, donc $f(u_n) \to f(\ell)$, et $u_{n+1} \to \ell$ : ainsi $\ell = \sqrt{2 + \ell}$. Cela entraîne $\ell^2 = 2 + \ell$, soit $(\ell - 2)(\ell + 1) = 0$. Comme $\ell \geq 0$, $\ell = 2$.

**Contrôle numérique.** $u_1 \approx 1{,}414$, $u_2 \approx 1{,}848$, $u_3 \approx 1{,}962$, $u_4 \approx 1{,}990$.

## Erreurs fréquentes
- Écrire $\ell = \sqrt{2 + \ell}$ dès la première ligne.
- Garder $\ell = -1$ : elle ne vérifie d'ailleurs pas $\ell = \sqrt{2 + \ell}$, puisque $\sqrt{1} = 1 \neq -1$ ; la mise au carré a introduit une solution parasite.
- Oublier de justifier que $u_n$ reste dans le domaine de définition de $f$.
