---
id: derivabilite-qcm-2
notions: [derivabilite]
geste: rappeler
difficulte: 2
duree: 2
confusions: [continue-donc-derivable, derivee-sans-limite-donc-non-derivable]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ une fonction définie sur un intervalle ouvert $I$ et $a \in I$. Quelles implications sont vraies ?

## Choix
- [x] Si $f$ est dérivable en $a$, alors $f$ est continue en $a$.
  > Juste : $f(x) - f(a) = \frac{f(x)-f(a)}{x-a}(x-a) \to f'(a) \times 0 = 0$.
- [ ] Si $f$ est continue en $a$, alors $f$ est dérivable en $a$.
  > Faux : $x \mapsto |x|$ est continue en $0$ et n'y est pas dérivable.
- [ ] Si $f$ est dérivable sur $I$, alors $f'$ est continue sur $I$.
  > Faux : $x \mapsto x^2 \sin\frac1x$ (prolongée par $0$) est dérivable sur $\mathbb{R}$, et sa dérivée n'a pas de limite en $0$.
- [ ] Si $f$ est dérivable sur $I \setminus \{a\}$ et si $f'(x)$ n'a pas de limite quand $x \to a$, alors $f$ n'est pas dérivable en $a$.
  > Faux : même contre-exemple, $x^2 \sin\frac1x$ en $0$. Le théorème de la limite de la dérivée ne fonctionne que dans un sens : si $f'(x)$ a une limite finie $\ell$ (et $f$ est continue en $a$), alors $f'(a) = \ell$.
