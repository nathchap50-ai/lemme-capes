---
id: dl-usuels-vf-1
type: vrai-faux
titre: "Un DL n'est pas une série"
notions: [dl-usuels]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
On sait que, pour tout $n \geq 1$, $\ln(1+x) = \sum_{k=1}^{n} (-1)^{k-1}\frac{x^k}{k} + o(x^n)$ quand $x \to 0$. On considère l'assertion :

« Par conséquent, pour $x = 2$, la somme $\sum_{k=1}^{n} (-1)^{k-1}\frac{2^k}{k}$ tend vers $\ln 3$ quand $n \to +\infty$. »

Vraie ou fausse ?

## Indices
1. Dans le DL, qu'est-ce qui tend vers quoi : $x$ ou $n$ ?
2. Regarde le terme général $\frac{2^k}{k}$.
3. Une série dont le terme général ne tend pas vers $0$ peut-elle converger ?

## Étape clé
Le DL est une information quand $x \to 0$, **à $n$ fixé**. La question porte sur $n \to +\infty$ à $x$ fixé : c'est une question de convergence de série, que le DL ne tranche pas.

## Corrigé
**L'assertion est fausse.** Le terme général $u_k = (-1)^{k-1}\frac{2^k}{k}$ vérifie $|u_k| = \frac{2^k}{k} \to +\infty$ par croissances comparées. Il ne tend pas vers $0$, donc la série $\sum u_k$ diverge grossièrement : ses sommes partielles n'ont pas de limite (elles ne tendent pas vers $\ln 3$, ni vers aucun réel).

Le DL de $\ln(1+x)$ ne dit rien pour $x = 2$ : il affirme seulement que, $n$ étant fixé, l'écart $\ln(1+x) - \sum_{k=1}^{n} (-1)^{k-1}\frac{x^k}{k}$ est négligeable devant $x^n$ quand $x \to 0$.

**Ce qui est vrai.** Pour $x \in \,]-1, 1]$, la série converge et sa somme vaut $\ln(1+x)$ ; on le démontre par une formule de reste explicite (reste intégral), pas par le DL. Par exemple, $\sum_{k \geq 1} \frac{(-1)^{k-1}}{k} = \ln 2$.

## Erreurs fréquentes
- Confondre développement limité et développement en série entière : le rapport du jury bac+3 2026 relève précisément cette confusion.
- Répondre « faux car $\ln 3 \neq$ la somme » sans montrer que la série diverge.
