---
id: suites-recurrentes-qcm-1
notions: [suites-recurrentes]
geste: verifier-hypotheses
difficulte: 1
duree: 2
confusions: [f-monotone-donc-suite-monotone]
origine: lemme
relecture: a-relire
---

## Question
Soit $f : \mathbb{R} \to \mathbb{R}$ strictement décroissante, $u_0 \in \mathbb{R}$ et $u_{n+1} = f(u_n)$. Quelles affirmations sont toujours vraies ?

## Choix
- [ ] $(u_n)$ est strictement décroissante.
  > Faux : avec $f(x) = -x$ et $u_0 = 1$, $u_n = (-1)^n$ n'est pas monotone.
- [x] $(u_{2n})$ est monotone.
  > Juste : $f \circ f$ est croissante et $u_{2n+2} = (f \circ f)(u_{2n})$.
- [ ] $(u_n)$ n'est jamais convergente.
  > Faux : avec $f(x) = -\frac{x}{2}$, $u_n = \left(-\frac{1}{2}\right)^n u_0 \to 0$.
- [ ] $(u_{2n})$ et $(u_{2n+1})$ sont toutes deux croissantes.
  > Faux : elles sont monotones de **sens contraires** (si l'une croît, l'autre décroît, puisque $f$ renverse l'ordre).
