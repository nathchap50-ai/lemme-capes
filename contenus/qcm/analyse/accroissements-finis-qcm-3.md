---
id: accroissements-finis-qcm-3
notions: [accroissements-finis]
geste: rappeler
difficulte: 2
duree: 2
confusions: [point-c-maitrise]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ dérivable sur $\mathbb{R}$. Pour chaque $x > 0$, l'égalité des accroissements finis sur $[0,x]$ fournit un point $c_x$. Que peux-tu affirmer ?

## Choix
- [x] $0 < c_x < x$.
  > Juste : c'est tout ce que donne le théorème sur la position de $c_x$.
- [x] $c_x \to 0$ quand $x \to 0^+$.
  > Juste : par encadrement, puisque $0 < c_x < x$.
- [ ] $c_x \to +\infty$ quand $x \to +\infty$.
  > Faux en général : pour $f = \sin$ et $x = 2k\pi$, $\sin(2k\pi) - \sin 0 = 0$, donc $\cos(c_x) = 0$ ; le point $c_x = \frac{\pi}{2}$ convient pour tout $k$. On ne contrôle pas $c_x$.
- [ ] $c_x$ est unique et ne dépend pas de $x$.
  > Faux : pour $f(t) = t^2$, $c_x = \frac{x}{2}$ dépend de $x$ ; pour $f = \sin$ sur $[0, 4\pi]$, plusieurs points conviennent.
