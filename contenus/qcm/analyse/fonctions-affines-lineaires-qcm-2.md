---
id: fonctions-affines-lineaires-qcm-2
notions: [fonctions-affines-lineaires]
utilise: [densite-dans-r, caracterisation-sequentielle]
geste: verifier-hypotheses
difficulte: 3
duree: 4
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soit $f : \mathbb{R} \to \mathbb{R}$ **additive** : $f(x + y) = f(x) + f(y)$ pour tous réels $x, y$. Quelle information supplémentaire permet, à elle seule, de conclure que $f$ est linéaire ?

## Choix
- [x] $f$ est continue sur $\mathbb{R}$.
  > Juste : on a $f(r) = r\,f(1)$ pour tout rationnel $r$. Pour $x$ réel, on prend une suite de rationnels $r_n \to x$ (densité de $\mathbb{Q}$) ; par continuité, $f(x) = \lim f(r_n) = \lim r_n f(1) = x\,f(1)$.
- [x] $f$ est croissante sur $\mathbb{R}$.
  > Juste : $a = f(1) \geq f(0) = 0$. Pour $x$ réel et des rationnels $r \leq x \leq s$, $ra = f(r) \leq f(x) \leq f(s) = sa$ ; en faisant tendre $r$ et $s$ vers $x$, on obtient $f(x) = ax$.
- [ ] $f(1) = 3$.
  > Faux : on obtient seulement $f(r) = 3r$ pour $r$ rationnel. Il existe des fonctions additives qui ne sont pas linéaires (nécessairement non continues ; leur construction utilise l'axiome du choix).
- [ ] $f(0) = 0$.
  > Faux : c'est vrai pour toute fonction additive ($x = y = 0$ donne $f(0) = 2f(0)$), donc cela n'apporte rien.
