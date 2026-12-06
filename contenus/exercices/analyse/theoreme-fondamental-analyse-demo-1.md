---
id: theoreme-fondamental-analyse-demo-1
type: demonstration
titre: "Démontrer le théorème fondamental de l'analyse"
notions: [theoreme-fondamental-analyse]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f$ continue sur un intervalle $I$, $a\in I$, et $F(x)=\int_a^xf(t)\,\mathrm{d}t$ pour $x\in I$.

1. Soit $x_0\in I$ et $h\neq0$ avec $x_0+h\in I$. Montre que $\dfrac{F(x_0+h)-F(x_0)}{h}-f(x_0)=\dfrac1h\displaystyle\int_{x_0}^{x_0+h}\big(f(t)-f(x_0)\big)\,\mathrm{d}t$.
2. En déduire que $F$ est dérivable en $x_0$ et que $F'(x_0)=f(x_0)$.
3. Montre que si $G$ est une autre primitive de $f$ sur $I$, alors $\int_a^bf(t)\,\mathrm{d}t=G(b)-G(a)$ pour tous $a,b\in I$.

## Indices
1. Utilise la relation de Chasles, puis écris $f(x_0)=\frac1h\int_{x_0}^{x_0+h}f(x_0)\,\mathrm{d}t$.
2. Écris la définition de la continuité de $f$ en $x_0$ avec $\varepsilon$ et $\delta$.
3. Attention au cas $h<0$ : majore $\left|\int_{x_0}^{x_0+h}g\right|$ par $|h|\max|g|$.
4. Pour 3, regarde la dérivée de $G-F$ sur l'intervalle $I$.

## Étape clé
La majoration $\left|\int_{x_0}^{x_0+h}\big(f(t)-f(x_0)\big)\,\mathrm{d}t\right|\leq|h|\,\varepsilon$, valable pour $h$ de signe quelconque.

## Corrigé
**1.** Par Chasles, $F(x_0+h)-F(x_0)=\int_{x_0}^{x_0+h}f(t)\,\mathrm{d}t$. Par ailleurs $\int_{x_0}^{x_0+h}f(x_0)\,\mathrm{d}t=hf(x_0)$ (intégrale d'une constante). Par linéarité, en divisant par $h\neq0$ :

$$
\frac{F(x_0+h)-F(x_0)}{h}-f(x_0)=\frac1h\int_{x_0}^{x_0+h}\big(f(t)-f(x_0)\big)\,\mathrm{d}t .
$$

**2.** Soit $\varepsilon>0$. La fonction $f$ est continue en $x_0$ : il existe $\delta>0$ tel que pour tout $t\in I$, $|t-x_0|\leq\delta\Rightarrow|f(t)-f(x_0)|\leq\varepsilon$. Soit $h$ avec $0<|h|\leq\delta$ et $x_0+h\in I$. Tout $t$ compris entre $x_0$ et $x_0+h$ appartient à $I$ (c'est un intervalle) et vérifie $|t-x_0|\leq|h|\leq\delta$. Notons $\alpha=\min(x_0,x_0+h)$ et $\beta=\max(x_0,x_0+h)$ ; par l'inégalité triangulaire et la croissance de l'intégrale sur $[\alpha,\beta]$,

$$
\left|\int_{x_0}^{x_0+h}\big(f(t)-f(x_0)\big)\,\mathrm{d}t\right|\leq\int_\alpha^\beta|f(t)-f(x_0)|\,\mathrm{d}t\leq(\beta-\alpha)\varepsilon=|h|\,\varepsilon .
$$

Donc $\left|\frac{F(x_0+h)-F(x_0)}{h}-f(x_0)\right|\leq\varepsilon$ pour $0<|h|\leq\delta$ : le taux d'accroissement tend vers $f(x_0)$, et $F'(x_0)=f(x_0)$.

**3.** $G-F$ est dérivable sur $I$ de dérivée $f-f=0$. Comme $I$ est un intervalle, l'inégalité des accroissements finis montre que $G-F$ est constante : $G=F+c$. Alors $G(b)-G(a)=F(b)-F(a)=\int_a^bf-\int_a^af=\int_a^bf$.

## Erreurs fréquentes
- Écrire directement « $\frac1h\int_{x_0}^{x_0+h}f\to f(x_0)$ par continuité » sans quantifier.
- Oublier le cas $h<0$, où $\int_{x_0}^{x_0+h}$ a ses bornes dans l'ordre décroissant.
- Dans la question 3, oublier que la conclusion « dérivée nulle donc constante » demande un intervalle.
