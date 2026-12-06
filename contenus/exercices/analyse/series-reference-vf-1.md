---
id: series-reference-vf-1
type: vrai-faux
titre: "Un exposant toujours plus grand que 1"
notions: [series-reference]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [riemann-exposant-variable]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $(\alpha_n)_{n\geq1}$ est une suite de réels vérifiant $\alpha_n>1$ pour tout $n\geq1$, alors la série $\sum_{n\geq1}\dfrac{1}{n^{\alpha_n}}$ converge.

## Indices
1. Le critère de Riemann porte sur un exposant fixe. Essaie un exposant qui tend vers $1$.
2. Teste $\alpha_n=1+\frac1n$.
3. Calcule la limite de $n^{1/n}$ en passant à l'écriture exponentielle.

## Étape clé
Comprendre que « $\alpha_n>1$ pour tout $n$ » ne fournit aucune constante $\alpha>1$ telle que $\alpha_n\geq\alpha$ pour tout $n$.

## Corrigé
**L'affirmation est fausse.** Prenons $\alpha_n=1+\frac1n>1$. Pour $n\geq1$,

$$
\frac{1}{n^{\alpha_n}}=\frac{1}{n\cdot n^{1/n}}\qquad\text{et}\qquad n^{1/n}=\exp\left(\frac{\ln n}{n}\right)\xrightarrow[n\to+\infty]{}e^0=1,
$$

par croissances comparées. Donc $\frac{1}{n^{\alpha_n}}\sim\frac1n$. Les deux suites sont à termes strictement positifs et $\sum\frac1n$ diverge : par comparaison par équivalents de séries à termes positifs, $\sum\frac{1}{n^{\alpha_n}}$ diverge.

**Ce qui est vrai.** S'il existe un réel $\alpha>1$ tel que $\alpha_n\geq\alpha$ pour tout $n\geq1$, alors $0<\frac{1}{n^{\alpha_n}}\leq\frac1{n^\alpha}$ (car $n\geq1$), et la série converge par comparaison avec une série de Riemann convergente.

## Erreurs fréquentes
- Répondre « vrai » en invoquant le critère de Riemann terme à terme.
- Écrire $n^{1/n}\to+\infty$ ou $n^{1/n}\to0$ sans calcul : il faut passer par $\exp\left(\frac{\ln n}{n}\right)$.
- Oublier de préciser que les termes sont positifs avant d'utiliser les équivalents.
