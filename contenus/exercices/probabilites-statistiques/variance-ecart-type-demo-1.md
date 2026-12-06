---
id: variance-ecart-type-demo-1
type: demonstration
titre: "König-Huygens et transformation affine"
notions: [variance-ecart-type]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [variance-lineaire]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $X$ une variable aléatoire sur un espace probabilisé fini, $m=E(X)$, et $a,b$ deux réels.

1. Démontre que $V(X)=E(X^2)-m^2$.
2. Démontre que $V(aX+b)=a^2V(X)$.
3. En déduis que, si $V(X)>0$, la variable $Z=\frac{X-m}{\sigma(X)}$ est centrée et réduite.

## Indices
1. Développe $(X-m)^2=X^2-2mX+m^2$ et utilise la linéarité de l'espérance ; $m$ est une constante.
2. $E(aX+b)=am+b$, donc $aX+b-E(aX+b)=a(X-m)$.

## Étape clé
Remarquer que $m=E(X)$ est un **nombre**, que la linéarité permet de sortir de l'espérance.

## Corrigé
**1.** Par définition et linéarité de l'espérance ($m$ étant une constante, $E(m^2)=m^2$) :
$$
V(X)=E\big((X-m)^2\big)=E(X^2)-2mE(X)+m^2=E(X^2)-2m^2+m^2=E(X^2)-m^2.
$$

**2.** $E(aX+b)=am+b$, donc $aX+b-E(aX+b)=a(X-m)$ et
$$
V(aX+b)=E\big(a^2(X-m)^2\big)=a^2E\big((X-m)^2\big)=a^2V(X).
$$

**3.** $Z=\frac{1}{\sigma(X)}X-\frac{m}{\sigma(X)}$ est de la forme $aX+b$ avec $a=\frac{1}{\sigma(X)}$. Donc $E(Z)=\frac{m}{\sigma(X)}-\frac{m}{\sigma(X)}=0$ et $V(Z)=\frac{V(X)}{\sigma(X)^2}=1$.

## Erreurs fréquentes
- Écrire $E(2mX)=2mX$ : l'espérance d'une variable est un nombre.
- Oublier le carré du coefficient $a$, ou garder la constante $b$.
