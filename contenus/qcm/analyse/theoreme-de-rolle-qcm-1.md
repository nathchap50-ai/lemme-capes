---
id: theoreme-de-rolle-qcm-1
notions: [theoreme-de-rolle]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [rolle-sans-continuite-aux-bornes]
origine: lemme
relecture: a-relire
---

## Question
À quelles fonctions le théorème de Rolle s'applique-t-il sur l'intervalle indiqué ?

## Choix
- [x] $x \mapsto \sqrt{1 - x^2}$ sur $[-1, 1]$
  > Juste : continue sur $[-1,1]$, dérivable sur $]-1,1[$ (pas aux bornes, ce qui n'est pas demandé), et nulle en $-1$ et $1$. La dérivée s'annule en $0$.
- [ ] $x \mapsto |x|$ sur $[-1, 1]$
  > Faux : elle n'est pas dérivable en $0 \in \,]-1,1[$, et sa dérivée vaut $\pm 1$ ailleurs.
- [ ] $x \mapsto x - \lfloor x \rfloor$ sur $[0, 1]$
  > Faux : elle vaut $0$ en $0$ et en $1$ et elle est dérivable sur $]0,1[$, mais elle n'est pas continue en $1$ (elle tend vers $1$ à gauche). Sa dérivée vaut $1$ sur $]0,1[$.
- [x] $\sin$ sur $[0, \pi]$
  > Juste : continue et dérivable, $\sin 0 = \sin \pi = 0$ ; $\cos$ s'annule en $\frac{\pi}{2}$.
- [ ] $\tan$ sur $[0, \pi]$
  > Faux : $\tan$ n'est pas définie en $\frac{\pi}{2}$. D'ailleurs $\tan' = 1 + \tan^2 \geq 1$ ne s'annule jamais.
