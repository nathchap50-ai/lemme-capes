---
id: series-numeriques-qcm-2
notions: [series-numeriques]
geste: rappeler
difficulte: 1
duree: 2
confusions: [serie-divergente-donc-somme-infinie]
origine: lemme
relecture: a-relire
---

## Question
On considère la série $\sum_{n\geq0}(-1)^n$. Coche les affirmations exactes.

## Choix
- [x] Elle diverge grossièrement.
  > Juste : $|(-1)^n|=1$, donc le terme général ne tend pas vers $0$.
- [ ] Ses sommes partielles tendent vers $+\infty$.
  > Faux : elles valent $1,0,1,0,\dots$ Une série divergente n'a pas forcément des sommes partielles qui tendent vers l'infini ; c'est le cas seulement pour une série à termes positifs.
- [x] La suite de ses sommes partielles est bornée.
  > Juste : $S_n\in\{0,1\}$ pour tout $n$. Bornée ne veut pas dire convergente.
- [ ] Sa somme vaut $0$, car $(1-1)+(1-1)+\dots=0$.
  > Faux : la série diverge, sa somme n'existe pas. On ne peut regrouper les termes qu'une fois la convergence établie ; le même regroupement mal placé donnerait $1$.
