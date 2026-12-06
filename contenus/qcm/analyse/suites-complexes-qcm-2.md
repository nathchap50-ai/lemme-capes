---
id: suites-complexes-qcm-2
notions: [suites-complexes]
geste: rappeler
difficulte: 1
duree: 2
confusions: [module-converge-donc-suite-complexe-converge]
origine: lemme
relecture: a-relire
---

## Question
Soit $(z_n)$ une suite complexe et $\ell \in \mathbb{C}$. Quelles affirmations sont **toujours** vraies ?

## Choix
- [x] Si $z_n \to \ell$, alors $|z_n| \to |\ell|$.
  > Juste : $\big||z_n| - |\ell|\big| \leq |z_n - \ell|$.
- [ ] Si $|z_n| \to |\ell|$, alors $z_n \to \ell$.
  > Faux : $z_n = (-1)^n$ et $\ell = 1$.
- [x] Si $z_n \to \ell$, alors $\overline{z_n} \to \overline{\ell}$.
  > Juste : $|\overline{z_n} - \overline{\ell}| = |\overline{z_n - \ell}| = |z_n - \ell|$.
- [ ] Si $z_n \to \ell$ avec $z_n \neq 0$ et $\ell \neq 0$, l'argument principal de $z_n$ tend vers celui de $\ell$.
  > Faux : $z_n = -1 + \frac{(-1)^n i}{n}$ tend vers $-1$, mais son argument principal est proche de $\pi$ pour $n$ pair et de $-\pi$ pour $n$ impair.
