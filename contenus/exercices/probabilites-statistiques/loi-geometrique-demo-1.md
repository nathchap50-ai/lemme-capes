---
id: loi-geometrique-demo-1
type: demonstration
titre: "Absence de mémoire et espérance de la loi géométrique"
notions: [loi-geometrique]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [absence-de-memoire-mal-comprise]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $X\sim\mathcal{G}(p)$ avec $p\in\,]0,1[$.

1. Montre que $P(X>n)=(1-p)^n$ pour tout $n\in\mathbb{N}$.
2. En déduis que pour tous $m,n\in\mathbb{N}$, $P_{(X>n)}(X>n+m)=P(X>m)$.
3. Montre que $X$ admet une espérance et que $E(X)=\frac1p$.

## Indices
1. Somme d'une série géométrique, ou interprétation : les $n$ premiers essais échouent.
2. $(X>n+m)\subset(X>n)$.
3. Utilise $E(X)=\sum_{n\geq 0}P(X>n)$ pour une variable à valeurs dans $\mathbb{N}^*$, ou dérive $\sum x^k$.

## Étape clé
Remarquer que $(X>n+m)\cap(X>n)=(X>n+m)$, ce qui simplifie la probabilité conditionnelle.

## Corrigé
**1.** $P(X>n)=\sum_{k=n+1}^{+\infty}(1-p)^{k-1}p=p(1-p)^n\sum_{j=0}^{+\infty}(1-p)^j=p(1-p)^n\cdot\frac{1}{p}=(1-p)^n$, la série convergeant car $0<1-p<1$.

**2.** $P(X>n)=(1-p)^n>0$, donc la probabilité conditionnelle est définie. Comme $(X>n+m)\subset(X>n)$,
$$
P_{(X>n)}(X>n+m)=\frac{P(X>n+m)}{P(X>n)}=\frac{(1-p)^{n+m}}{(1-p)^n}=(1-p)^m=P(X>m).
$$

**3.** Pour une variable à valeurs dans $\mathbb{N}^*$, $E(X)=\sum_{n=0}^{+\infty}P(X>n)$ dans $[0,+\infty]$ (série à termes positifs). Ici $\sum_{n\geq 0}(1-p)^n=\frac1p<+\infty$ : $X$ admet une espérance et $E(X)=\frac1p$.

Autre méthode : pour $x\in\,]-1,1[$, $\sum_{k\geq 1}kx^{k-1}=\frac{1}{(1-x)^2}$ (dérivation terme à terme d'une série entière) ; avec $x=1-p$, $E(X)=p\cdot\frac{1}{p^2}=\frac1p$, la série étant à termes positifs.

## Erreurs fréquentes
- Écrire $P\big((X>n+m)\cap(X>n)\big)=P(X>n+m)P(X>n)$ en invoquant une indépendance qui n'existe pas.
- Interpréter l'absence de mémoire comme une augmentation de la probabilité de succès après des échecs.
