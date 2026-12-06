---
id: loi-exponentielle-demo-1
type: demonstration
titre: "Espérance de la loi exponentielle"
notions: [loi-exponentielle, variables-a-densite]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [exponentielle-parametre-moyenne]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $\lambda>0$ et $X\sim\mathcal{E}(\lambda)$.

1. Pour $A>0$, calcule $\int_0^At\lambda e^{-\lambda t}\,\mathrm{d}t$ par intégration par parties.
2. En déduis que $X$ admet une espérance et que $E(X)=\frac1\lambda$.
3. On admet de même que $E(X^2)=\frac{2}{\lambda^2}$. En déduis $V(X)$.

## Indices
1. Pose $u(t)=t$, $v'(t)=\lambda e^{-\lambda t}$, $v(t)=-e^{-\lambda t}$ ; ces fonctions sont de classe $\mathcal{C}^1$ sur $[0,A]$.
2. $Ae^{-\lambda A}\to 0$ quand $A\to+\infty$ (croissances comparées).
3. La densité est nulle sur $]-\infty,0[$ et $t\lambda e^{-\lambda t}\geq 0$ sur $[0,+\infty[$ : convergence et convergence absolue coïncident.

## Étape clé
Passer de l'intégrale sur $[0,A]$ à l'intégrale impropre, en justifiant la limite par croissances comparées.

## Corrigé
**1.** Avec $u(t)=t$ et $v(t)=-e^{-\lambda t}$, de classe $\mathcal{C}^1$ sur $[0,A]$ :
$$
\int_0^At\lambda e^{-\lambda t}\,\mathrm{d}t=\Big[-te^{-\lambda t}\Big]_0^A+\int_0^Ae^{-\lambda t}\,\mathrm{d}t=-Ae^{-\lambda A}+\frac{1-e^{-\lambda A}}{\lambda}.
$$

**2.** Quand $A\to+\infty$, $Ae^{-\lambda A}\to 0$ et $e^{-\lambda A}\to 0$, donc l'intégrale tend vers $\frac1\lambda$. La densité est nulle sur $]-\infty,0[$ et la fonction $t\mapsto t\lambda e^{-\lambda t}$ est positive sur $[0,+\infty[$ : l'intégrale $\int_{-\infty}^{+\infty}|t|f(t)\,\mathrm{d}t$ converge. Donc $X$ admet une espérance et $E(X)=\frac1\lambda$.

**3.** $V(X)=E(X^2)-E(X)^2=\frac{2}{\lambda^2}-\frac{1}{\lambda^2}=\frac{1}{\lambda^2}$.

## Erreurs fréquentes
- Intégrer directement de $0$ à $+\infty$ sans passer par $[0,A]$, ce qui revient à faire une intégration par parties sur un intervalle non borné sans justification.
- Écrire $E(X)=\lambda$.
