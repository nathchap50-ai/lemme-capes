---
id: theoreme-bijection-qcm-2
notions: [theoreme-bijection]
geste: rappeler
difficulte: 2
duree: 2
confusions: [reciproque-et-inverse, monotone-sans-continuite-bijection]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ une fonction continue et strictement croissante sur un intervalle $I$, et $J = f(I)$. Quelles affirmations sont vraies ?

## Choix
- [x] $f^{-1}$ est continue et strictement croissante sur $J$.
  > Juste : c'est la troisième conclusion du théorème de la bijection.
- [ ] Pour tout $y \in J$, $f^{-1}(y) = \dfrac{1}{f(y)}$.
  > Faux : $f^{-1}$ désigne la réciproque, pas l'inverse. D'ailleurs $f(y)$ n'a pas de sens si $y \notin I$.
- [ ] Si de plus $f$ est dérivable sur $I$, alors $f^{-1}$ est dérivable sur $J$.
  > Faux : $x \mapsto x^3$ est dérivable sur $\mathbb{R}$, mais $y \mapsto \sqrt[3]{y}$ n'est pas dérivable en $0$, car $f'(0) = 0$.
- [ ] L'hypothèse de continuité peut être omise : la stricte croissance suffit pour que $f$ soit une bijection de $[a,b]$ sur $[f(a),f(b)]$.
  > Faux : $f(x) = x$ sur $[0,1]$, $f(x) = x + 1$ sur $]1,2]$ est strictement croissante et n'atteint pas $\frac32 \in [f(0), f(2)] = [0,3]$.
