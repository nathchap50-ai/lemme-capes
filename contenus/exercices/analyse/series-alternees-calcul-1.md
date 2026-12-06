---
id: series-alternees-calcul-1
type: calcul
titre: "Valeur approchée de 1/e"
notions: [series-alternees]
geste: appliquer
difficulte: 2
duree: 15
profils: [capes-ext-bac3-2027]
confusions: []
reponse: '\frac{53}{144}'
origine: lemme
relecture: a-relire
---

## Énoncé
On admet que $e^{-1}=\sum_{n=0}^{+\infty}\dfrac{(-1)^n}{n!}$. On note $S_n=\sum_{k=0}^{n}\dfrac{(-1)^k}{k!}$.

1. Montre que $|e^{-1}-S_n|\leq\dfrac{1}{(n+1)!}$ pour tout $n\in\mathbb{N}$.
2. Détermine le plus petit entier $n$ pour lequel cette majoration garantit $|e^{-1}-S_n|\leq10^{-3}$, et donne $S_n$ sous forme de fraction irréductible.
3. $S_n$ est-elle une valeur approchée par excès ou par défaut de $e^{-1}$ ?

## Indices
1. Vérifie que $a_k=\frac1{k!}$ décroît vers $0$.
2. Cherche le plus petit $m$ tel que $m!\geq1000$.
3. Pour le calcul de $S_n$, mets tout au dénominateur $720$.
4. Le reste a le signe de son premier terme.

## Étape clé
Appliquer la majoration du reste avec le bon indice : le premier terme négligé est $\frac{(-1)^{n+1}}{(n+1)!}$.

## Corrigé
1. La suite $a_k=\frac1{k!}$ est positive, décroissante ($a_{k+1}=\frac{a_k}{k+1}\leq a_k$) et tend vers $0$. Le critère spécial des séries alternées donne $|e^{-1}-S_n|\leq a_{n+1}=\frac{1}{(n+1)!}$.

2. On veut $(n+1)!\geq1000$. Or $6!=720<1000$ et $7!=5040\geq1000$, donc le plus petit $n$ est $n=6$ (avec $n=5$, la majoration vaut $\frac1{720}>10^{-3}$). Alors

$$
S_6=1-1+\frac12-\frac16+\frac1{24}-\frac1{120}+\frac1{720}=\frac{360-120+30-6+1}{720}=\frac{265}{720}=\frac{53}{144}.
$$

Ainsi $\left|e^{-1}-\frac{53}{144}\right|\leq\frac{1}{5040}<10^{-3}$, et $\frac{53}{144}\approx0{,}36806$.

3. Le reste $e^{-1}-S_6$ a le signe de son premier terme $\frac{(-1)^7}{7!}<0$ : $e^{-1}\leq S_6$, donc $\frac{53}{144}$ est une valeur approchée **par excès**. (Contrôle : $e^{-1}\approx0{,}36788$.)

## Erreurs fréquentes
- Majorer par $\frac1{n!}$ au lieu de $\frac{1}{(n+1)!}$ : c'est vrai mais moins fin, et conduit à $n=7$.
- Se tromper dans la réduction au même dénominateur : $\frac12=\frac{360}{720}$, $\frac16=\frac{120}{720}$, $\frac1{24}=\frac{30}{720}$, $\frac1{120}=\frac6{720}$.
- Oublier de justifier la décroissance de $\left(\frac1{k!}\right)$.
