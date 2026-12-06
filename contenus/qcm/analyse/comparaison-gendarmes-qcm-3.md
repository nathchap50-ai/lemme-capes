---
id: comparaison-gendarmes-qcm-3
notions: [comparaison-gendarmes]
geste: appliquer
difficulte: 1
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Quelles justifications de $\lim\limits_{n\to+\infty} (n + \sin n) = +\infty$ sont correctes ?

## Choix
- [x] Pour tout $n$, $n + \sin n \geq n - 1$ et $n - 1 \to +\infty$ ; on conclut par comparaison.
  > Minoration par une suite qui tend vers $+\infty$ : c'est le théorème de comparaison.
- [x] $n \to +\infty$ et $(\sin n)$ est minorée par $-1$, donc la somme tend vers $+\infty$.
  > C'est la règle « $+\infty$ plus une suite minorée », qui se démontre précisément par la même minoration.
- [ ] $(\sin n)$ n'a pas de limite, donc $(n + \sin n)$ non plus.
  > Une somme peut avoir une limite sans que chaque terme en ait une ; ici la somme tend vers $+\infty$.
- [ ] $n - 1 \leq n + \sin n \leq n + 1$, et le théorème des gendarmes donne la convergence de $(n + \sin n)$.
  > Le théorème des gendarmes concerne deux suites de même limite **finie** ; ici les bornes tendent vers $+\infty$ et $(n + \sin n)$ ne converge pas. Seule la minoration est utile.
