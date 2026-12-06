---
id: suites-extraites-qcm-3
notions: [suites-extraites]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [pairs-impairs-sans-meme-limite]
origine: lemme
relecture: a-relire
---

## Question
Soit $(u_n)$ une suite réelle. Quelles affirmations sont **toujours** vraies ?

## Choix
- [ ] Si $(u_{2n})$ et $(u_{2n+1})$ convergent, alors $(u_n)$ converge.
  > Faux : il faut que les deux limites soient égales. Contre-exemple : $u_n = (-1)^n$.
- [x] Si $(u_n)$ est bornée, elle admet une suite extraite convergente.
  > Juste : c'est le théorème de Bolzano-Weierstrass.
- [ ] Si $(u_n)$ admet une suite extraite convergente, elle est bornée.
  > Faux : $u_n = n$ pour $n$ pair et $u_n = 0$ pour $n$ impair n'est pas bornée, mais $(u_{2n+1})$ converge vers $0$.
- [ ] Si $(u_{2n})$ et $(u_{3n})$ convergent vers la même limite, alors $(u_n)$ converge.
  > Faux : les rangs de la forme $6k+1$ ou $6k+5$ ne sont atteints par aucune des deux suites extraites. Avec $u_n = 0$ si $n$ est pair ou multiple de $3$, et $u_n = 1$ sinon, les deux suites extraites sont nulles mais $u_{6k+1} = 1$.
- [x] Si $u_n \to +\infty$, alors $u_{n^2} \to +\infty$.
  > Juste : $n \mapsto n^2$ est une extractrice et toute suite extraite garde la limite, y compris infinie.
