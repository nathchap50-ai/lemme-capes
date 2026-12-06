---
id: primitives-usuelles-annale-1
type: annale-question
titre: "Intégrale de sin² sur n demi-périodes"
notions: [primitives-usuelles]
geste: appliquer
difficulte: 1
duree: 15
profils: []
confusions: [primitive-sans-derivee-interieure]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques (bac+3), session 2026, première épreuve écrite, exercice 1, assertion 2 (réécrite et prolongée)"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19731/download
page: 3
---

## Énoncé
1. Vrai ou faux : pour tout $n\in\mathbb{N}$, $\displaystyle\int_0^{n\pi}\sin^2x\,\mathrm{d}x=\frac{n\pi}2$. Justifie.
2. Pour $x>0$, on pose $m(x)=\dfrac1x\displaystyle\int_0^x\sin^2t\,\mathrm{d}t$ (valeur moyenne de $\sin^2$ sur $[0,x]$). Détermine $\lim\limits_{x\to+\infty}m(x)$.

## Indices
1. Linéarise : exprime $\sin^2x$ à l'aide de $\cos2x$.
2. Une primitive de $x\mapsto\cos2x$ est $x\mapsto\frac{\sin2x}2$.
3. Pour la question 2, calcule $\int_0^x\sin^2t\,\mathrm{d}t$ pour $x$ quelconque, puis majore le terme en sinus.

## Étape clé
Linéariser $\sin^2$ avant d'intégrer, plutôt que d'appliquer une règle sur les puissances qui demanderait le facteur $\cos x$.

## Corrigé
**1. Vrai.** Pour tout réel $x$, $\cos2x=1-2\sin^2x$, donc $\sin^2x=\frac{1-\cos2x}2$. La fonction $x\mapsto\frac x2-\frac{\sin2x}4$ est une primitive de $\sin^2$ sur $\mathbb{R}$ (sa dérivée est $\frac12-\frac{\cos2x}2$). Comme $\sin^2$ est continue,

$$
\int_0^{n\pi}\sin^2x\,\mathrm{d}x=\left[\frac x2-\frac{\sin2x}4\right]_0^{n\pi}=\frac{n\pi}2-\frac{\sin(2n\pi)}4=\frac{n\pi}2 ,
$$

puisque $\sin(2n\pi)=0$.

**2.** De même, pour $x>0$, $\int_0^x\sin^2t\,\mathrm{d}t=\frac x2-\frac{\sin2x}4$, donc

$$
m(x)=\frac12-\frac{\sin2x}{4x}.
$$

Comme $\left|\frac{\sin2x}{4x}\right|\leq\frac1{4x}\to0$, on obtient $\lim\limits_{x\to+\infty}m(x)=\frac12$ : la valeur moyenne de $\sin^2$ sur de grands intervalles est $\frac12$.

## Erreurs fréquentes
- Proposer $\frac{\sin^3x}3$ comme primitive de $\sin^2x$ (erreur relevée par le jury sur ce sujet).
- Se tromper de signe dans la linéarisation : $\cos^2x=\frac{1+\cos2x}2$ et $\sin^2x=\frac{1-\cos2x}2$.
- Répondre « vrai » en vérifiant seulement $n=0$ et $n=1$ : il faut un calcul valable pour tout $n$.
