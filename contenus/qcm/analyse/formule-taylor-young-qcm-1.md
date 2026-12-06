---
id: formule-taylor-young-qcm-1
notions: [formule-taylor-young]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [dl-donc-derivable]
origine: lemme
relecture: a-relire
---

## Question
Soit $f : \mathbb{R} \to \mathbb{R}$ et $n \geq 2$. Quelles hypothèses garantissent que $f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(0)}{k!}x^k + o(x^n)$ quand $x \to 0$ ?

## Choix
- [x] $f$ est de classe $\mathcal{C}^n$ sur $\mathbb{R}$.
  > Juste : alors $f$ est $n$ fois dérivable en $0$, ce qui suffit pour Taylor-Young.
- [x] $f$ est $n$ fois dérivable en $0$.
  > Juste : c'est l'hypothèse minimale de la formule de Taylor-Young ; la continuité de $f^{(n)}$ n'est pas requise.
- [ ] $f$ admet un développement limité d'ordre $n$ en $0$.
  > Faux : les dérivées $f^{(k)}(0)$ peuvent ne pas exister. $x^3\sin\frac1x$ a un DL d'ordre $2$ en $0$ mais pas de dérivée seconde en $0$.
- [ ] $f$ est de classe $\mathcal{C}^{n-1}$ sur $\mathbb{R}$.
  > Faux : $f^{(n)}(0)$ peut ne pas exister. Avec $n = 2$, $f(x) = x|x|$ est de classe $\mathcal{C}^1$ mais $f'(x) = 2|x|$ n'est pas dérivable en $0$.
