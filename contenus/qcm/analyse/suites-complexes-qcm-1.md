---
id: suites-complexes-qcm-1
notions: [suites-complexes]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [module-converge-donc-suite-complexe-converge]
origine: lemme
relecture: a-relire
---

## Question
Soit $q \in \mathbb{C}$. Pour quelles valeurs de $q$ la suite $(q^n)_{n\in\mathbb{N}}$ converge-t-elle ?

## Choix
- [ ] Pour $|q| \leq 1$.
  > Faux : pour $q = -1$ ou $q = i$, la suite est bornée mais diverge. Une limite $\ell$ vérifierait $\ell = q\ell$, donc $\ell = 0$, alors que $|q^n| = 1$.
- [x] Pour $|q| < 1$ ou $q = 1$.
  > Juste : si $|q| < 1$, $|q^n| = |q|^n \to 0$ ; si $q = 1$, la suite est constante ; dans tous les autres cas elle diverge.
- [ ] Pour $|q| < 1$ seulement.
  > Faux : on oublie $q = 1$, qui donne la suite constante égale à $1$.
- [ ] Pour $q$ réel de $]-1, 1]$ seulement.
  > Faux : $q = \frac{i}{2}$ convient aussi, puisque $\left|\frac{i}{2}\right|^n = \frac{1}{2^n} \to 0$.
