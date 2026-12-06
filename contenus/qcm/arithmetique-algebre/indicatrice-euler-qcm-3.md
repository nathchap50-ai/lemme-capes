---
id: indicatrice-euler-qcm-3
notions: [indicatrice-euler]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [phi-multiplicative-sans-hypothese, fermat-sans-hypothese]
origine: lemme
relecture: a-relire
---

## Question
Quelles affirmations sont vraies ?

## Choix
- [x] Pour tout $n \geq 3$, $\varphi(n)$ est pair.
  > Juste : $k \mapsto n - k$ apparie les entiers premiers avec $n$, sans point fixe car $k = n/2$ n'est pas premier avec $n$ quand $n \geq 3$.
- [ ] Pour tous $m, n \in \mathbb{N}^*$, $\varphi(mn) = \varphi(m)\varphi(n)$.
  > Faux : $\varphi(4) = 2$ et $\varphi(2)\varphi(2) = 1$. Il faut $\operatorname{pgcd}(m, n) = 1$.
- [x] Pour $p$ premier, $\varphi(p) = p - 1$.
  > Juste : $1, 2, \dots, p - 1$ sont premiers avec $p$, et $p$ ne l'est pas.
- [ ] Pour tout $a \in \mathbb{Z}$ et tout $n \geq 2$, $a^{\varphi(n)} \equiv 1 \pmod n$.
  > Faux : il faut $\operatorname{pgcd}(a, n) = 1$ ; $2^{\varphi(4)} = 4 \equiv 0 \pmod 4$.
