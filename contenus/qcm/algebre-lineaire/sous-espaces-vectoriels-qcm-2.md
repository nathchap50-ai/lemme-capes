---
id: sous-espaces-vectoriels-qcm-2
notions: [sous-espaces-vectoriels]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [sev-sans-vecteur-nul]
origine: lemme
relecture: a-relire
---

## Question
Lesquelles de ces parties de $\mathcal{F}(\mathbb{R},\mathbb{R})$ sont des sous-espaces vectoriels ?

## Choix
- [x] Les fonctions $f$ telles que $f(0)=0$.
  > Juste : la fonction nulle y est, et $(\lambda f+g)(0)=\lambda f(0)+g(0)=0$.
- [ ] Les fonctions $f$ telles que $f(1)=1$.
  > Faux : la fonction nulle n'y est pas.
- [x] Les fonctions bornées.
  > Juste : si $|f|\leq M$ et $|g|\leq M'$, alors $|\lambda f+g|\leq|\lambda|M+M'$.
- [ ] Les fonctions monotones.
  > Faux : $x\mapsto x^3$ (croissante) et $x\mapsto -x$ (décroissante) sont monotones, mais leur somme $x\mapsto x^3-x$ ne l'est pas : elle s'annule en $-1$, $0$ et $1$ sans être constante.
- [ ] Les fonctions positives.
  > Faux : la multiplication par $-1$ fait sortir de l'ensemble.
