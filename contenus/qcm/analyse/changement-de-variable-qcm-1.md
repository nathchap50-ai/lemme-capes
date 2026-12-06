---
id: changement-de-variable-qcm-1
notions: [changement-de-variable]
geste: appliquer
difficulte: 1
duree: 2
confusions: [changement-variable-mal-pose]
origine: lemme
relecture: a-relire
---

## Question
On pose $x=\sin t$ dans $\displaystyle\int_0^1\sqrt{1-x^2}\,\mathrm{d}x$. Quelle écriture est correcte ?

## Choix
- [ ] $\displaystyle\int_0^1\cos t\,\mathrm{d}t$
  > Faux : les bornes n'ont pas été changées, et le facteur $\mathrm{d}x=\cos t\,\mathrm{d}t$ manque.
- [ ] $\displaystyle\int_0^{\pi/2}\cos t\,\mathrm{d}t$
  > Faux : il manque le facteur $\varphi'(t)=\cos t$ ; cette intégrale vaut $1$, pas $\frac\pi4$.
- [x] $\displaystyle\int_0^{\pi/2}\cos^2t\,\mathrm{d}t$
  > Juste : $\sin$ est $C^1$ sur $\left[0,\frac\pi2\right]$, $\sin0=0$, $\sin\frac\pi2=1$, $\sqrt{1-\sin^2t}=\cos t$ car $\cos t\geq0$ sur cet intervalle, et $\mathrm{d}x=\cos t\,\mathrm{d}t$.
- [ ] $\displaystyle\int_0^{1}\cos^2t\,\mathrm{d}t$
  > Faux : l'intégrande est bon mais les bornes sont restées celles de $x$.
