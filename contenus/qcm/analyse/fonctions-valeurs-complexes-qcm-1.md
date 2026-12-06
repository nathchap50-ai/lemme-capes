---
id: fonctions-valeurs-complexes-qcm-1
notions: [fonctions-valeurs-complexes]
geste: rappeler
difficulte: 2
duree: 2
confusions: [rolle-valeurs-complexes]
origine: lemme
relecture: a-relire
---

## Question
Soit $a < b$ et $f : [a,b] \to \mathbb{C}$ continue sur $[a,b]$ et dérivable sur $]a,b[$. Quels résultats restent valables ?

## Choix
- [ ] Si $f(a) = f(b)$, il existe $c \in \,]a,b[$ tel que $f'(c) = 0$.
  > Faux : $t \mapsto e^{it}$ sur $[0, 2\pi]$ a une dérivée de module $1$.
- [x] Si $|f'| \leq k$ sur $]a,b[$, alors $|f(b) - f(a)| \leq k(b-a)$.
  > Juste : l'inégalité des accroissements finis subsiste (on se ramène à une fonction réelle par une rotation).
- [ ] Il existe $c \in \,]a,b[$ tel que $f(b) - f(a) = f'(c)(b-a)$.
  > Faux : avec $e^{it}$ sur $[0,2\pi]$, le membre de gauche est nul et le membre de droite ne l'est jamais.
- [x] Si $f' = 0$ sur $]a,b[$, alors $f$ est constante sur $[a,b]$.
  > Juste : les parties réelle et imaginaire ont une dérivée nulle, donc sont constantes.
