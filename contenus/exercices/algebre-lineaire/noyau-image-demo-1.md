---
id: noyau-image-demo-1
type: demonstration
titre: "Noyau de f et noyau de f²"
notions: [noyau-image]
geste: rediger-preuve
difficulte: 3
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ un endomorphisme d'un $\mathbb{K}$-espace vectoriel $E$ (de dimension quelconque).
1. Montre que $\operatorname{Ker} f\subset\operatorname{Ker} f^2$ et $\operatorname{Im} f^2\subset\operatorname{Im} f$.
2. Montre que $\operatorname{Ker} f=\operatorname{Ker} f^2$ si et seulement si $\operatorname{Ker} f\cap\operatorname{Im} f=\{0_E\}$.

## Indices
1. Pour le sens direct de la question 2, prends $y\in\operatorname{Ker} f\cap\operatorname{Im} f$ et écris $y=f(x)$.
2. Où se trouve alors $x$ ?
3. Pour le sens réciproque, prends $x\in\operatorname{Ker} f^2$ et regarde le vecteur $f(x)$.

## Étape clé
Pour $x\in\operatorname{Ker} f^2$, le vecteur $f(x)$ est à la fois dans $\operatorname{Im} f$ (par définition) et dans $\operatorname{Ker} f$ (car $f(f(x))=0$).

## Corrigé
**1.** Si $f(x)=0$, alors $f^2(x)=f(0)=0$. Si $y=f^2(x)$, alors $y=f\big(f(x)\big)\in\operatorname{Im} f$.

**2. Sens direct.** Supposons $\operatorname{Ker} f=\operatorname{Ker} f^2$ et soit $y\in\operatorname{Ker} f\cap\operatorname{Im} f$. On écrit $y=f(x)$. Alors $f^2(x)=f(y)=0$, donc $x\in\operatorname{Ker} f^2=\operatorname{Ker} f$, d'où $y=f(x)=0$.

**Sens réciproque.** Supposons $\operatorname{Ker} f\cap\operatorname{Im} f=\{0_E\}$. On a déjà $\operatorname{Ker} f\subset\operatorname{Ker} f^2$. Soit $x\in\operatorname{Ker} f^2$. Le vecteur $f(x)$ est dans $\operatorname{Im} f$, et dans $\operatorname{Ker} f$ puisque $f(f(x))=0$. Donc $f(x)=0$ : $x\in\operatorname{Ker} f$. Ainsi $\operatorname{Ker} f^2\subset\operatorname{Ker} f$, d'où l'égalité.

**Exemple.** Pour $f(x,y)=(y,0)$ sur $\mathbb{R}^2$ : $f^2=0$, $\operatorname{Ker} f^2=\mathbb{R}^2\neq\operatorname{Ker} f$, et en effet $\operatorname{Ker} f\cap\operatorname{Im} f=\operatorname{Vect}\big((1,0)\big)$.

## Erreurs fréquentes
- Utiliser le théorème du rang : l'énoncé ne suppose pas $E$ de dimension finie, et l'argument direct est plus court.
