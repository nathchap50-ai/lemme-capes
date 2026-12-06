---
id: series-alternees-qcm-3
notions: [series-alternees]
geste: verifier-hypotheses
difficulte: 2
duree: 3
profils: [capes-ext-bac3-2027]
confusions: [equivalents-signe-non-constant]
origine: lemme
relecture: a-relire
---

## Question
Pour $n\geq2$, on pose $u_n=\dfrac{(-1)^n}{\sqrt n+(-1)^n}$. On a $u_n\sim\dfrac{(-1)^n}{\sqrt n}$. Quelle est la nature de $\sum u_n$ ?

## Choix
- [ ] Convergente, car $u_n\sim\frac{(-1)^n}{\sqrt n}$ et $\sum\frac{(-1)^n}{\sqrt n}$ converge.
  > Faux : la comparaison par équivalents exige un signe constant ; elle ne s'applique pas ici.
- [ ] Convergente, par le critère des séries alternées.
  > Faux : $|u_n|=\frac{1}{\sqrt n+(-1)^n}$ n'est pas décroissante ($|u_{2m+1}|>|u_{2m}|$ pour tout $m\geq1$).
- [x] Divergente.
  > Juste : $u_n=\frac{(-1)^n}{\sqrt n}-\frac{1}{n+(-1)^n\sqrt n}$ ; la première série converge, la seconde est à termes positifs équivalents à $\frac1n$ et diverge.
- [ ] Divergente, car son terme général ne tend pas vers $0$.
  > Faux : $|u_n|\leq\frac{1}{\sqrt n-1}\to0$. La divergence n'est pas grossière.
