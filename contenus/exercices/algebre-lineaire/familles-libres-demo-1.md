---
id: familles-libres-demo-1
type: demonstration
titre: "Exponentielles de taux distincts"
notions: [familles-libres]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $n\geq 1$ et $a_1<a_2<\dots<a_n$ des réels. Pour $k\in\llbracket 1,n\rrbracket$, on note $f_k:x\mapsto e^{a_kx}$. Montre que $(f_1,\dots,f_n)$ est une famille libre de $\mathcal{F}(\mathbb{R},\mathbb{R})$.

## Indices
1. Raisonne par récurrence sur $n$.
2. Pars de $\sum_{k=1}^{n}\lambda_ke^{a_kx}=0$ pour tout $x$ et divise par $e^{a_nx}$.
3. Fais tendre $x$ vers $+\infty$ : que deviennent les termes $e^{(a_k-a_n)x}$ pour $k<n$ ?

## Étape clé
Isoler le terme dominant : après division par $e^{a_nx}$, les termes $\lambda_ke^{(a_k-a_n)x}$, $k<n$, tendent vers $0$ car $a_k-a_n<0$.

## Corrigé
On montre par récurrence sur $n\geq 1$ la propriété : « pour tous réels $a_1<\dots<a_n$, la famille $(f_1,\dots,f_n)$ est libre ».

**Initialisation.** Pour $n=1$, si $\lambda_1e^{a_1x}=0$ pour tout $x$, l'évaluation en $0$ donne $\lambda_1=0$.

**Hérédité.** Supposons la propriété vraie au rang $n-1$ ($n\geq 2$). Soient $a_1<\dots<a_n$ et $\lambda_1,\dots,\lambda_n$ réels tels que $\sum_{k=1}^{n}\lambda_ke^{a_kx}=0$ pour tout $x\in\mathbb{R}$. En divisant par $e^{a_nx}>0$ :
$$
\lambda_n+\sum_{k=1}^{n-1}\lambda_ke^{(a_k-a_n)x}=0\quad\text{pour tout }x\in\mathbb{R}.
$$
Pour $k<n$, $a_k-a_n<0$, donc $e^{(a_k-a_n)x}\to 0$ quand $x\to+\infty$. En passant à la limite, $\lambda_n=0$. Il reste $\sum_{k=1}^{n-1}\lambda_kf_k=0$, et l'hypothèse de récurrence (appliquée à $a_1<\dots<a_{n-1}$) donne $\lambda_1=\dots=\lambda_{n-1}=0$.

La famille est donc libre pour tout $n\geq 1$.

## Erreurs fréquentes
- Évaluer en un seul point : on obtient une seule équation pour $n$ inconnues.
- Diviser par $e^{a_1x}$ et faire tendre $x$ vers $+\infty$ : les autres termes explosent au lieu de disparaître. Avec $e^{a_1x}$, il faut faire tendre $x$ vers $-\infty$.
