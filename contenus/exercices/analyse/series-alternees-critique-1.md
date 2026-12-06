---
id: series-alternees-critique-1
type: critique
titre: "Une décroissance déduite d'un équivalent"
notions: [series-alternees]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: [capes-ext-bac3-2027]
confusions: [alternee-sans-decroissance]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat étudie la série $\sum_{n\geq2}\dfrac{(-1)^n}{\sqrt n+(-1)^n}$. Repère la ligne fausse, explique pourquoi, puis détermine la vraie nature de la série.

## Raisonnement
1. Pour $n\geq2$, $\sqrt n+(-1)^n\geq\sqrt2-1>0$, donc $u_n=(-1)^na_n$ avec $a_n=\frac{1}{\sqrt n+(-1)^n}>0$.
2. Comme $\sqrt n+(-1)^n\to+\infty$, on a $a_n\to0$.
3. De plus $a_n\sim\frac{1}{\sqrt n}$.
4. La suite $\left(\frac1{\sqrt n}\right)$ est décroissante, donc $(a_n)$ est décroissante à partir d'un certain rang.
5. D'après le critère spécial des séries alternées, $\sum u_n$ converge.

## Indices
1. Compare $a_{2m}$ et $a_{2m+1}$ pour $m\geq1$.
2. Un équivalent renseigne-t-il sur la monotonie ?
3. Calcule $u_n-\frac{(-1)^n}{\sqrt n}$ en réduisant au même dénominateur.

## Étape clé
Un équivalent décrit le comportement de $a_n$ à un facteur $1+o(1)$ près ; ce facteur peut osciller et détruire la monotonie.

## Corrigé
Les lignes 1 à 3 sont justes : pour la ligne 3, $\frac{a_n}{1/\sqrt n}=\frac{\sqrt n}{\sqrt n+(-1)^n}=\frac{1}{1+(-1)^n/\sqrt n}\to1$.

**La ligne 4 est fausse.** Être équivalent à une suite décroissante n'entraîne pas la décroissance. Ici, pour $m\geq1$,

$$
a_{2m}=\frac{1}{\sqrt{2m}+1}\qquad\text{et}\qquad a_{2m+1}=\frac{1}{\sqrt{2m+1}-1},
$$

et $\sqrt{2m+1}-1<\sqrt{2m}+1$ (car $\sqrt{2m+1}-\sqrt{2m}\leq1<2$), donc $a_{2m+1}>a_{2m}$ : la suite $(a_n)$ n'est décroissante à partir d'aucun rang. La ligne 5 n'est donc pas justifiée.

**Vraie nature.** Pour $n\geq2$,

$$
u_n-\frac{(-1)^n}{\sqrt n}=(-1)^n\,\frac{\sqrt n-\sqrt n-(-1)^n}{\sqrt n\left(\sqrt n+(-1)^n\right)}=-\frac{1}{n+(-1)^n\sqrt n}.
$$

Posons $w_n=\frac{1}{n+(-1)^n\sqrt n}$. Pour $n\geq2$, $n+(-1)^n\sqrt n\geq n-\sqrt n>0$, donc $w_n>0$, et $w_n\sim\frac1n$. La série $\sum w_n$ est à termes positifs et diverge par comparaison avec la série harmonique. La série $\sum\frac{(-1)^n}{\sqrt n}$ converge par le critère spécial ($\frac1{\sqrt n}$ décroît vers $0$). Donc $\sum u_n=\sum\left(\frac{(-1)^n}{\sqrt n}-w_n\right)$ diverge, comme somme d'une série convergente et d'une série divergente.

## Erreurs fréquentes
- Accepter la ligne 4 car « asymptotiquement, $a_n$ se comporte comme $\frac{1}{\sqrt n}$ ».
- Corriger en utilisant $u_n\sim\frac{(-1)^n}{\sqrt n}$ pour conclure à la convergence : les équivalents ne s'appliquent pas à des termes de signe variable.
