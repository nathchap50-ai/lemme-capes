---
id: theoreme-du-rang-demo-1
type: demonstration
titre: "Rang d'un endomorphisme de carré nul"
notions: [theoreme-du-rang, noyau-image]
geste: rediger-preuve
difficulte: 2
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $E$ de dimension finie $n$ et $f\in\mathcal{L}(E)$ tel que $f\circ f=0$. Montre que $\operatorname{rg} f\leq\frac{n}{2}$. Donne un exemple où l'égalité a lieu pour $n=4$.

## Indices
1. Traduis $f\circ f=0$ par une inclusion entre $\operatorname{Im} f$ et $\operatorname{Ker} f$.
2. Compare les dimensions, puis utilise le théorème du rang.

## Étape clé
$\operatorname{Im} f\subset\operatorname{Ker} f$ donne $\operatorname{rg} f\leq\dim\operatorname{Ker} f=n-\operatorname{rg} f$.

## Corrigé
Pour tout $x\in E$, $f\big(f(x)\big)=0$, donc $f(x)\in\operatorname{Ker} f$ : $\operatorname{Im} f\subset\operatorname{Ker} f$. D'où $\operatorname{rg} f\leq\dim\operatorname{Ker} f$. Le théorème du rang donne $\dim\operatorname{Ker} f=n-\operatorname{rg} f$, donc $\operatorname{rg} f\leq n-\operatorname{rg} f$, soit $2\operatorname{rg} f\leq n$.

**Cas d'égalité pour $n=4$.** Soit $(e_1,e_2,e_3,e_4)$ la base canonique de $\mathbb{R}^4$ et $f$ défini par $f(e_1)=f(e_2)=0$, $f(e_3)=e_1$, $f(e_4)=e_2$. Alors $f^2(e_3)=f(e_1)=0$, $f^2(e_4)=0$, et $f^2(e_1)=f^2(e_2)=0$ : $f^2=0$. Et $\operatorname{Im} f=\operatorname{Vect}(e_1,e_2)$ : $\operatorname{rg} f=2=\frac42$. Ici $\operatorname{Ker} f=\operatorname{Im} f$.

## Erreurs fréquentes
- Écrire $\operatorname{Ker} f\subset\operatorname{Im} f$ : c'est l'inclusion inverse.
