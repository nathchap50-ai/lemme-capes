---
id: derivabilite-qcm-3
notions: [derivabilite]
geste: appliquer
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f : x \mapsto \dfrac{1}{x}$ sur $]0,+\infty[$ et $a > 0$. Que vaut le taux d'accroissement $\dfrac{f(a+h) - f(a)}{h}$ pour $h \neq 0$ et $a + h > 0$ ?

## Choix
- [ ] $\dfrac{1}{h}\left(\dfrac{1}{a+h} - a\right)$
  > Faux : $f(a) = \frac1a$, pas $a$. Erreur de lecture entre $f(a)$ et $a$.
- [x] $-\dfrac{1}{a(a+h)}$
  > Juste : $\frac{1}{a+h} - \frac1a = \frac{a - (a+h)}{a(a+h)} = \frac{-h}{a(a+h)}$ ; en divisant par $h$, on obtient $-\frac{1}{a(a+h)}$, qui tend vers $-\frac{1}{a^2}$ quand $h \to 0$.
- [ ] $-\dfrac{1}{a^2}$
  > Faux : c'est la limite du taux quand $h \to 0$, c'est-à-dire $f'(a)$, pas le taux lui-même.
- [ ] $\dfrac{1}{a(a+h)}$
  > Faux : erreur de signe dans $\frac{1}{a+h} - \frac{1}{a}$, dont le numérateur est $a - (a+h) = -h$.
