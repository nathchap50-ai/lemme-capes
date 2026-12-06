---
id: regularite-limite-uniforme-qcm-2
notions: [regularite-limite-uniforme]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [integrale-limite-simple, uniforme-sur-segments-donc-sur-intervalle]
origine: lemme
relecture: a-relire
---

## Question
Dans quelle(s) situation(s) peut-on affirmer que $\displaystyle\int f_n \to \int f$ ?

## Choix
- [x] Les $f_n$ sont continues sur $[0,1]$ et convergent uniformément vers $f$ sur $[0,1]$ ; les intégrales sont prises sur $[0,1]$.
  > Juste : c'est le théorème d'intégration sur un segment, avec $\left|\int_0^1 (f_n - f)\right| \leq \|f_n - f\|_\infty$.
- [ ] Les $f_n$ sont continues sur $[0,1]$ et convergent simplement vers une fonction $f$ continue sur $[0,1]$.
  > Faux : $f_n(x) = n^2 x(1-x)^n$ tend simplement vers $0$, et $\int_0^1 f_n = \frac{n^2}{(n+1)(n+2)} \to 1$.
- [ ] Les $f_n$ sont continues sur $[0,1]$, convergent simplement vers $f$ sur $[0,1]$ et uniformément sur $[a,1]$ pour tout $a \in \,]0,1]$.
  > Faux : avec $f_n(x) = n^2 x(1-x)^n$ encore, pour $a \in \,]0,1]$ et $n$ assez grand ($\frac{1}{n+1} \leq a$), $f_n$ décroît sur $[a,1]$ et $\sup_{[a,1]} f_n = n^2 a(1-a)^n \to 0$. La masse se concentre près de $0$.
- [ ] Les $f_n$ sont continues et intégrables sur $[0,+\infty[$ et convergent uniformément vers $f$ sur $[0,+\infty[$.
  > Faux : $f_n(x) = \frac1n e^{-x/n}$ tend uniformément vers $0$, mais $\int_0^{+\infty} f_n = 1$ pour tout $n \geq 1$. Le théorème exige un segment.
