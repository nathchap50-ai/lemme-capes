---
id: ordre-element-lagrange-qcm-2
notions: [ordre-element-lagrange]
geste: rappeler
difficulte: 1
duree: 2
confusions: [reciproque-lagrange]
origine: lemme
relecture: a-relire
---

## Question
Soit $G$ un groupe de cardinal $15$. Quels sont les ordres possibles de ses éléments ?

## Choix
- [x] Uniquement des diviseurs de $15$ : $1$, $3$, $5$ ou $15$.
  > Juste : par Lagrange, l'ordre de $x$ est le cardinal de $\langle x \rangle$, qui divise $|G|$.
- [ ] N'importe quel entier entre $1$ et $15$.
  > Faux : un élément d'ordre $2$ engendrerait un sous-groupe de cardinal $2$, qui ne divise pas $15$.
- [ ] Exactement $1$, $3$, $5$ et $15$, chacun étant atteint.
  > Faux : Lagrange ne garantit pas l'existence ; il borne seulement les possibilités.
- [ ] Uniquement $15$, sauf pour le neutre.
  > Faux en général : dans le groupe $\{z \in \mathbb{C},\ z^{15} = 1\}$, l'élément $e^{2i\pi/3}$ est d'ordre $3$.
