---
id: noyau-image-qcm-3
notions: [noyau-image]
geste: rappeler
difficulte: 2
duree: 2
confusions: [noyau-image-supplementaires]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ un endomorphisme d'un espace $E$. Quelles affirmations sont vraies pour tout $f$ ?

## Choix
- [ ] $\operatorname{Ker} f\cap\operatorname{Im} f=\{0_E\}$.
  > Faux : pour $f(x,y)=(y,0)$ sur $\mathbb{R}^2$, $\operatorname{Ker} f=\operatorname{Im} f=\operatorname{Vect}\big((1,0)\big)$.
- [x] $f\circ f=0\iff\operatorname{Im} f\subset\operatorname{Ker} f$.
  > Juste : $f(f(x))=0$ pour tout $x$ signifie que tout élément de l'image est dans le noyau.
- [x] $\operatorname{Ker} f\subset\operatorname{Ker}(f\circ f)$.
  > Juste : si $f(x)=0$, alors $f(f(x))=f(0)=0$.
- [ ] $\operatorname{Im} f\subset\operatorname{Im}(f\circ f)$.
  > Faux : c'est l'inclusion inverse qui est vraie ; pour $f(x,y)=(y,0)$, $\operatorname{Im}(f\circ f)=\{0\}$.
