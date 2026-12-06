---
id: loi-uniforme-discrete-demo-1
type: demonstration
titre: "Espérance et variance de la loi uniforme sur 1..n"
notions: [loi-uniforme-discrete]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $n\in\mathbb{N}^*$ et $X\sim\mathcal{U}(\llbracket 1,n\rrbracket)$. Démontre que $E(X)=\frac{n+1}{2}$ et $V(X)=\frac{n^2-1}{12}$. Tu peux utiliser $\sum_{k=1}^nk^2=\frac{n(n+1)(2n+1)}{6}$.

## Indices
1. $E(X)=\frac1n\sum_{k=1}^nk$.
2. Calcule $E(X^2)$ par transfert, puis applique König-Huygens.
3. Mets $\frac{n+1}{12}$ en facteur.

## Étape clé
La factorisation finale : $\frac{(n+1)(2n+1)}{6}-\frac{(n+1)^2}{4}=\frac{n+1}{12}\big(2(2n+1)-3(n+1)\big)$.

## Corrigé
Pour tout $k\in\llbracket 1,n\rrbracket$, $P(X=k)=\frac1n$. Donc
$$
E(X)=\frac1n\sum_{k=1}^nk=\frac1n\cdot\frac{n(n+1)}{2}=\frac{n+1}{2}.
$$
Par le théorème de transfert, $E(X^2)=\frac1n\sum_{k=1}^nk^2=\frac{(n+1)(2n+1)}{6}$. Par König-Huygens,
$$
V(X)=\frac{(n+1)(2n+1)}{6}-\frac{(n+1)^2}{4}=\frac{n+1}{12}\big(2(2n+1)-3(n+1)\big)=\frac{(n+1)(n-1)}{12}=\frac{n^2-1}{12}.
$$
Contrôle : pour $n=1$, $X$ est constante et $V(X)=0$ ; pour $n=6$, on retrouve $\frac{35}{12}$.

## Erreurs fréquentes
- Écrire $E(X^2)=E(X)^2$.
- Se tromper dans la réduction au même dénominateur ; le contrôle $n=1$ détecte la plupart des erreurs.
