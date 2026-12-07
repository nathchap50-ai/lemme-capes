---
id: fonctions-generalites-demo-1
type: demonstration
titre: "Périodique et convergente en l'infini"
notions: [limite-fonction, fonctions-generalites]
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
3. Écris la définition de « $f(t) \to \ell$ quand $t \to +\infty$ » avec un $\varepsilon$ et un seuil $A$, puis choisis $n$ tel que $x + nT \geq A$.

## Étape clé
Montrer $|f(x) - \ell| \leq \varepsilon$ pour tout $\varepsilon > 0$, en allant chercher un point $x + nT$ au-delà du seuil $A$.

## Corrigé
Fixons $x \in \mathbb{R}$. Par récurrence sur $n$, la périodicité donne $f(x + nT) = f(x)$ pour tout $n \in \mathbb{N}$ : en effet $f(x + (n+1)T) = f\big((x + nT) + T\big) = f(x + nT)$.

Soit $\varepsilon > 0$. Par définition de la limite en $+\infty$, il existe $A \in \mathbb{R}$ tel que $|f(t) - \ell| \leq \varepsilon$ pour tout $t \geq A$. Comme $T > 0$, la propriété d'Archimède fournit un entier $n$ tel que $x + nT \geq A$. Alors
$$
|f(x) - \ell| = |f(x + nT) - \ell| \leq \varepsilon .
$$
Le réel positif $|f(x) - \ell|$ est inférieur à tout $\varepsilon > 0$ : il est nul, et $f(x) = \ell$. Ceci vaut pour tout $x$ : $f$ est constante égale à $\ell$.

*Variante.* La suite $(f(x + nT))_n$ est constante égale à $f(x)$, et $x + nT \to +\infty$ ; la composée d'une fonction de limite $\ell$ en $+\infty$ avec une suite qui tend vers $+\infty$ tend vers $\ell$ ([[limite-fonction]]), donc $f(x) = \ell$ par unicité de la limite.

## Erreurs fréquentes
- Écrire « $f(x) = f(x + nT) \to \ell$ » sans justifier pourquoi $f(x + nT)$ tend vers $\ell$.
- Choisir $n$ avant $\varepsilon$ : le rang dépend du seuil $A$, donc de $\varepsilon$.
- Utiliser la continuité de $f$, qui n'est pas une hypothèse.
- Oublier que l'argument vaut pour chaque $x$ fixé, puis conclure pour tout $x$.
