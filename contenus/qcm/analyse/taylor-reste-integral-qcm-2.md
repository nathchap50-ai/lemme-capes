---
id: taylor-reste-integral-qcm-2
notions: [taylor-reste-integral]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [taylor-young-global]
origine: lemme
relecture: a-relire
---

## Question
On veut démontrer que $\ln(1+x) \geq x - \dfrac{x^2}{2}$ pour tout $x \in [0, 1]$. Quels arguments sont valables ?

## Choix
- [ ] $\ln(1+x) = x - \frac{x^2}{2} + o(x^2)$ quand $x \to 0$, donc l'inégalité est vraie sur $[0,1]$.
  > Faux : Taylor-Young ne donne qu'une information à la limite en $0$, et le signe de $o(x^2)$ n'est même pas connu.
- [x] Par la formule de Taylor avec reste intégral à l'ordre $2$ en $0$, le reste vaut $\int_0^x \frac{(x-t)^2}{2}\cdot\frac{2}{(1+t)^3}\,\mathrm{d}t \geq 0$ pour $x \geq 0$.
  > Juste : $t \mapsto \ln(1+t)$ est de classe $\mathcal{C}^3$ sur $]-1, +\infty[$, sa dérivée troisième $\frac{2}{(1+t)^3}$ est positive, et l'on intègre une fonction positive avec $0 \leq x$.
- [x] La fonction $\varphi(x) = \ln(1+x) - x + \frac{x^2}{2}$ vérifie $\varphi(0) = 0$ et $\varphi'(x) = \frac{x^2}{1+x} \geq 0$ sur $[0, 1]$.
  > Juste : $\varphi$ est croissante sur $[0,1]$ et nulle en $0$, donc positive. C'est l'étude de fonction, l'autre méthode acceptée.
- [ ] Il suffit de vérifier l'inégalité en $x = 0$ et en $x = 1$.
  > Faux : vérifier aux bornes ne dit rien entre les deux ; le rapport du jury bac+3 2026 relève précisément cette erreur.
