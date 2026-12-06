---
id: theoreme-de-rolle-qcm-2
notions: [theoreme-de-rolle]
geste: rappeler
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f : [a,b] \to \mathbb{R}$ ($a < b$) continue sur $[a,b]$, dérivable sur $]a,b[$, avec $f(a) = f(b)$. Quelle conclusion le théorème de Rolle donne-t-il ?

## Choix
- [ ] Il existe un unique $c \in \,]a,b[$ tel que $f'(c) = 0$.
  > Faux : $\sin$ sur $[0, 4\pi]$ a une dérivée nulle en quatre points de $]0, 4\pi[$. Rolle ne dit rien de l'unicité.
- [x] Il existe $c \in \,]a,b[$ tel que $f'(c) = 0$.
  > Juste : c'est l'énoncé. Le point est strictement entre $a$ et $b$.
- [ ] Il existe $c \in [a,b]$ tel que $f'(c) = 0$.
  > Faux comme énoncé du théorème : $f$ n'est pas supposée dérivable en $a$ et $b$, et la conclusion porte sur $]a,b[$, ce qui est plus fort.
- [ ] $f$ admet un extremum local en tout point où $f'$ s'annule.
  > Faux : $f(x) = x^3(x^2-1)$ vérifie les hypothèses sur $[-1,1]$ ; $f'(x) = x^2(5x^2-3)$ s'annule en $0$, mais $f(x)$ a le signe de $-x^3$ près de $0$ : pas d'extremum en $0$. Rolle ne fournit qu'un point où la dérivée s'annule.
