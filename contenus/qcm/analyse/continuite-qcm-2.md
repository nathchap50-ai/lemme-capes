---
id: continuite-qcm-2
notions: [continuite]
geste: appliquer
difficulte: 2
duree: 3
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ définie sur $\mathbb{R}$ par $f(x) = \frac{e^{2x} - 1}{x}$ si $x \neq 0$ et $f(0) = a$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue sur $\mathbb{R}$ ?

## Choix
- [ ] $a = 0$
  > Faux : on a remplacé $x$ par $0$ au numérateur seulement ; c'est une forme $\frac{0}{0}$.
- [ ] $a = 1$
  > Faux : c'est la limite de $\frac{e^x - 1}{x}$, pas de $\frac{e^{2x} - 1}{x}$.
- [x] $a = 2$
  > Juste : $\frac{e^{2x} - 1}{x} = 2 \cdot \frac{e^{2x} - 1}{2x}$, et $\frac{e^{u} - 1}{u} \to 1$ quand $u \to 0$, donc la limite en $0$ vaut $2$. Sur $\mathbb{R}^*$, $f$ est continue comme quotient de fonctions continues.
- [ ] Aucune valeur : $f$ n'est pas définie en $0$.
  > Faux : l'expression n'est pas définie en $0$, mais $f$ l'est (on pose $f(0) = a$) ; c'est précisément un prolongement par continuité.
