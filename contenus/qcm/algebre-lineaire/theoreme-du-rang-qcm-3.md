---
id: theoreme-du-rang-qcm-3
notions: [theoreme-du-rang]
geste: rappeler
difficulte: 2
duree: 2
confusions: [injective-surjective-dimension-infinie, noyau-image-supplementaires]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ un endomorphisme d'un espace $E$. Quelles affirmations sont vraies ?

## Choix
- [x] Si $E$ est de dimension finie et $f$ injective, alors $f$ est bijective.
  > Juste : $\operatorname{rg} f=\dim E$, donc $\operatorname{Im} f=E$.
- [ ] Si $f$ est injective, alors $f$ est bijective, quelle que soit la dimension de $E$.
  > Faux : sur $\mathcal{C}^\infty(\mathbb{R},\mathbb{R})$, $f\mapsto\big(x\mapsto\int_0^x f\big)$ est injective (on retrouve $f$ en dérivant) mais pas surjective (la fonction constante $1$ n'est pas atteinte, car toute image est nulle en $0$).
- [ ] Si $E$ est de dimension finie, $E=\operatorname{Ker} f\oplus\operatorname{Im} f$.
  > Faux : pour $f(x,y)=(y,0)$ sur $\mathbb{R}^2$, noyau et image sont égaux.
- [x] Si $E$ est de dimension finie, $\dim\operatorname{Ker} f+\dim\operatorname{Im} f=\dim E$.
  > Juste : c'est le théorème du rang.
