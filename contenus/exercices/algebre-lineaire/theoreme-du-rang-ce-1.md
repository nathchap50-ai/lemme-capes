---
id: theoreme-du-rang-ce-1
type: contre-exemple
titre: "Les limites du théorème du rang"
notions: [theoreme-du-rang]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [injective-surjective-dimension-infinie, noyau-image-supplementaires]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne, en justifiant :
1. un endomorphisme $f$ de $\mathbb{R}^2$ tel que $\operatorname{Ker} f=\operatorname{Im} f$ ;
2. un endomorphisme de $E=\mathcal{C}^\infty(\mathbb{R},\mathbb{R})$ injectif et non surjectif ;
3. un endomorphisme de $E$ surjectif et non injectif.

## Indices
1. Pour la question 1, il faut $\dim\operatorname{Ker} f=\dim\operatorname{Im} f=1$ : envoie le second vecteur de base sur le premier.
2. Pour les questions 2 et 3, pense à la dérivation et à la prise de primitive.

## Étape clé
Pour la question 2, montrer précisément qu'une fonction n'est pas atteinte (ici, les constantes non nulles).

## Corrigé
**1.** $f(x,y)=(y,0)$. On a $f(x,y)=0\iff y=0$, donc $\operatorname{Ker} f=\operatorname{Vect}\big((1,0)\big)$, et $\operatorname{Im} f=\{(y,0),\ y\in\mathbb{R}\}=\operatorname{Vect}\big((1,0)\big)$. Le théorème du rang est respecté ($1+1=2$), mais $\mathbb{R}^2\neq\operatorname{Ker} f\oplus\operatorname{Im} f$.

**2.** $I:f\mapsto F$, où $F(x)=\int_0^x f(t)\,\mathrm{d}t$. Pour $f\in E$, $F$ est dérivable de dérivée $f$, donc $F\in E$ ; $I$ est linéaire par linéarité de l'intégrale. Si $I(f)=0$, en dérivant on obtient $f=0$ : $I$ est injective. Toute fonction $I(f)$ s'annule en $0$, donc la fonction constante $1$ n'est pas atteinte : $I$ n'est pas surjective.

**3.** $D:f\mapsto f'$. Elle est surjective, puisque $D\big(I(g)\big)=g$ pour toute $g\in E$, et $D(1)=0$ : elle n'est pas injective.

Les questions 2 et 3 montrent que « injective $\iff$ surjective » est propre à la dimension finie.

## Erreurs fréquentes
- Pour la question 1, proposer l'application nulle : son noyau est $\mathbb{R}^2$ et son image $\{0\}$.
