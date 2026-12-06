---
id: fonctions-generalites-demo-1
type: demonstration
titre: "Périodique et convergente en l'infini"
notions: [fonctions-generalites]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $T > 0$ et $f : \mathbb{R} \to \mathbb{R}$ une fonction $T$-périodique qui admet une limite finie $\ell$ en $+\infty$. Montre que $f$ est constante.

## Indices
1. Fixe $x \in \mathbb{R}$ et regarde la suite $(f(x + nT))_{n\in\mathbb{N}}$.
2. Cette suite est constante, et $x + nT \to +\infty$.
3. Utilise la composition d'une limite de fonction par une suite.

## Étape clé
Passer de la limite de $f$ en $+\infty$ à la limite de la suite $(f(x + nT))$.

## Corrigé
Fixons $x \in \mathbb{R}$. Par récurrence sur $n$, la périodicité donne $f(x + nT) = f(x)$ pour tout $n \in \mathbb{N}$ : en effet $f(x + (n+1)T) = f\big((x + nT) + T\big) = f(x + nT)$.

D'autre part, $T > 0$, donc $x + nT \to +\infty$ quand $n \to +\infty$. Comme $f(t) \to \ell$ quand $t \to +\infty$, on en déduit $f(x + nT) \to \ell$ (composition d'une suite tendant vers $+\infty$ et d'une fonction ayant une limite en $+\infty$).

La suite $(f(x + nT))_n$ est constante égale à $f(x)$ et converge vers $\ell$, donc $f(x) = \ell$ par unicité de la limite. Ceci vaut pour tout $x$ : $f$ est constante égale à $\ell$.

## Erreurs fréquentes
- Écrire « $f(x) = f(x + nT) \to \ell$ » sans justifier pourquoi $f(x + nT)$ tend vers $\ell$.
- Utiliser la continuité de $f$, qui n'est pas une hypothèse.
- Oublier que l'argument vaut pour chaque $x$ fixé, puis conclure pour tout $x$.
