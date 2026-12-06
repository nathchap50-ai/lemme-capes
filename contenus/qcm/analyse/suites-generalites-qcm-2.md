---
id: suites-generalites-qcm-2
notions: [suites-generalites]
geste: rappeler
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelle est la négation de « la suite $(u_n)_{n\in\mathbb{N}}$ est majorée » ?

## Choix
- [x] $\forall M\in\mathbb{R},\ \exists n\in\mathbb{N},\ u_n > M$.
  > On nie « $\exists M,\ \forall n,\ u_n \leq M$ » : les quantificateurs s'échangent et l'inégalité devient stricte dans l'autre sens.
- [ ] $\exists M\in\mathbb{R},\ \forall n\in\mathbb{N},\ u_n > M$.
  > Cette phrase dit que $(u_n)$ est minorée (strictement) par $M$ ; une suite peut être à la fois majorée et minorée.
- [ ] $\forall n\in\mathbb{N},\ \exists M\in\mathbb{R},\ u_n > M$.
  > Toujours vraie (prendre $M = u_n - 1$) : elle ne dit rien de la suite.
- [ ] $(u_n)$ tend vers $+\infty$.
  > Plus fort que « non majorée » : $u_n = n\left(1 + (-1)^n\right)$ n'est pas majorée mais vaut $0$ pour tout $n$ impair, donc ne tend pas vers $+\infty$.
