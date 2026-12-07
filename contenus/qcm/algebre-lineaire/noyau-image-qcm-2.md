---
id: noyau-image-qcm-2
notions: [noyau-image]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [injective-surjective-dimension-infinie]
origine: lemme
relecture: a-relire
---

## Question
Soit $D:\mathcal{C}^\infty(\mathbb{R},\mathbb{R})\to\mathcal{C}^\infty(\mathbb{R},\mathbb{R})$, $f\mapsto f'$. On note $\mathcal{P}_n$ l'espace des fonctions polynomiales réelles de degré au plus $n$. Quelles affirmations sont vraies ?

## Choix
- [x] $\operatorname{Ker} D$ est l'ensemble des fonctions constantes.
  > Juste : une fonction dérivable sur l'intervalle $\mathbb{R}$ de dérivée nulle est constante.
- [ ] $D$ est injective.
  > Faux : son noyau est la droite des constantes, non réduite à $\{0\}$.
- [x] $D$ est surjective.
  > Juste : toute $g\in\mathcal{C}^\infty(\mathbb{R},\mathbb{R})$ est la dérivée de $x\mapsto\int_0^x g(t)\,\mathrm{d}t$, qui est encore de classe $\mathcal{C}^\infty$.
- [ ] La restriction de $D$ à $\mathcal{P}_n$ ($n\geq 1$) est surjective sur $\mathcal{P}_n$.
  > Faux : $x\mapsto x^n$ n'est pas la dérivée d'une fonction polynomiale de degré au plus $n$ ; l'image est $\mathcal{P}_{n-1}$.
