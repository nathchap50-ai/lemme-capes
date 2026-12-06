---
id: continuite-qcm-1
notions: [continuite]
geste: rappeler
difficulte: 1
duree: 2
confusions: [continue-donc-derivable]
origine: lemme
relecture: a-relire
---

## Question
Soit $f : \mathbb{R} \to \mathbb{R}$ et $a \in \mathbb{R}$. Quelles implications sont toujours vraies ?

## Choix
- [x] $f$ dérivable en $a$ $\Rightarrow$ $f$ continue en $a$.
  > Juste : $f(x) - f(a) = (x - a)\frac{f(x) - f(a)}{x - a} \to 0 \cdot f'(a) = 0$.
- [ ] $f$ continue en $a$ $\Rightarrow$ $f$ dérivable en $a$.
  > Faux : $x \mapsto |x|$ est continue en $0$, mais son taux d'accroissement vaut $1$ à droite et $-1$ à gauche.
- [ ] $f$ continue en $a$ $\Rightarrow$ $f$ continue sur un intervalle ouvert contenant $a$.
  > Faux : $x \mapsto x\,\mathbf{1}_{\mathbb{Q}}(x)$ n'est continue qu'en $0$.
- [x] $f$ continue en $a$ et $f(a) \neq 0$ $\Rightarrow$ $f$ ne s'annule pas sur un intervalle $[a - \delta, a + \delta]$, $\delta > 0$.
  > Juste : avec $\varepsilon = \frac{|f(a)|}{2}$, on obtient $|f(x)| \geq \frac{|f(a)|}{2} > 0$ près de $a$.
