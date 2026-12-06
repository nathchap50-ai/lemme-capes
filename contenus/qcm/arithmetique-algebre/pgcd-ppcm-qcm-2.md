---
id: pgcd-ppcm-qcm-2
notions: [pgcd-ppcm]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [premiers-entre-eux-donc-premiers]
origine: lemme
relecture: a-relire
---

## Question
Soit $a, b \in \mathbb{N}^*$ et $d = \operatorname{pgcd}(a, b)$. Quelles affirmations sont toujours vraies ?

## Choix
- [x] $d$ divise $a + b$.
  > Juste : $d$ divise $a$ et $b$, donc toute combinaison entière de $a$ et $b$.
- [x] $\operatorname{pgcd}(a/d, b/d) = 1$.
  > Juste : par homogénéité, $d = \operatorname{pgcd}(d \cdot a/d,\ d \cdot b/d) = d \operatorname{pgcd}(a/d, b/d)$, et $d \neq 0$.
- [x] $\operatorname{pgcd}(a^2, b^2) = d^2$.
  > Juste : avec les valuations, $\min(2v_p(a), 2v_p(b)) = 2\min(v_p(a), v_p(b))$ pour tout premier $p$.
- [ ] Si $\operatorname{pgcd}(a, b) = 1$ et $\operatorname{pgcd}(a, c) = 1$, alors $\operatorname{pgcd}(b, c) = 1$.
  > Faux : $a = 2$, $b = 3$, $c = 9$ donnent $\operatorname{pgcd}(3, 9) = 3$.
