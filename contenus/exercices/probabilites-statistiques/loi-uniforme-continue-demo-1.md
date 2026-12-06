---
id: loi-uniforme-continue-demo-1
type: demonstration
titre: "Espérance et variance de la loi uniforme sur [a, b]"
notions: [loi-uniforme-continue]
geste: rediger-preuve
difficulte: 1
duree: 15
profils: []
confusions: [uniforme-discrete-formule-continue]
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $a<b$ et $X\sim\mathcal{U}([a,b])$. Démontre que $E(X)=\frac{a+b}{2}$ et $V(X)=\frac{(b-a)^2}{12}$.

## Indices
1. La densité est nulle hors de $[a,b]$ : les intégrales convergent.
2. $b^2-a^2=(b-a)(b+a)$ et $b^3-a^3=(b-a)(a^2+ab+b^2)$.
3. Réduis $\frac{a^2+ab+b^2}{3}-\frac{(a+b)^2}{4}$ au dénominateur $12$.

## Étape clé
Les factorisations par $b-a$, qui simplifient le facteur $\frac{1}{b-a}$ de la densité.

## Corrigé
La densité $f=\frac{1}{b-a}\mathbf{1}_{[a,b]}$ est nulle hors d'un segment, donc $X$ admet des moments de tout ordre. On a
$$
E(X)=\frac{1}{b-a}\int_a^bt\,\mathrm{d}t=\frac{b^2-a^2}{2(b-a)}=\frac{a+b}{2},\qquad E(X^2)=\frac{1}{b-a}\int_a^bt^2\,\mathrm{d}t=\frac{b^3-a^3}{3(b-a)}=\frac{a^2+ab+b^2}{3}.
$$
Par König-Huygens,
$$
V(X)=\frac{4(a^2+ab+b^2)-3(a+b)^2}{12}=\frac{a^2-2ab+b^2}{12}=\frac{(b-a)^2}{12}.
$$
Variante : $X=a+(b-a)U$ avec $U\sim\mathcal{U}([0,1])$, $E(U)=\frac12$, $V(U)=\frac13-\frac14=\frac{1}{12}$, d'où $V(X)=(b-a)^2V(U)$.

## Erreurs fréquentes
- Oublier le facteur $\frac{1}{b-a}$ de la densité.
