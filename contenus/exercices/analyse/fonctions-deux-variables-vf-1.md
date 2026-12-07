---
id: fonctions-deux-variables-vf-1
type: vrai-faux
titre: "Une fonction qui tend vers +∞ à l'infini atteint-elle un minimum ?"
notions: [fonctions-deux-variables]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $f : \mathbb{R}^2 \to \mathbb{R}$ continue. On dit que $f$ tend vers $+\infty$ à l'infini si : pour tout réel $A$, il existe $R > 0$ tel que $\|u\| \geq R \Rightarrow f(u) \geq A$.

1. Assertion : « si $f$ tend vers $+\infty$ à l'infini, alors $f$ admet un minimum sur $\mathbb{R}^2$ ». Vrai ou faux ? Justifie.
2. Application : montre que $g(x,y) = x^4 + y^4 - 4xy$ admet un minimum sur $\mathbb{R}^2$.

## Indices
1. Le théorème des bornes atteintes demande une partie fermée et bornée : choisis un disque fermé adapté.
2. Prends $A = f(0,0)$ dans la définition.
3. Pour l'application, minore $x^4 + y^4$ et majore $\lvert 4xy\rvert$ à l'aide de $r = \|(x,y)\|$.

## Étape clé
Avec $A = f(0,0)$, hors du disque fermé $\overline{D}(0,R)$, $f$ est au-dessus de $f(0,0)$ ; sur ce disque, fermé, borné et non vide, $f$ atteint un minimum $m \leq f(0,0)$, qui est donc le minimum global.

## Corrigé
**1. Vrai.** Appliquons la définition avec $A = f(0,0)$ : il existe $R > 0$ tel que $f(u) \geq f(0,0)$ dès que $\|u\| \geq R$.

Le disque fermé $K = \{u \in \mathbb{R}^2 : \|u\| \leq R\}$ est fermé (si $u_n \in K$ et $u_n \to u$, alors $\|u\| = \lim \|u_n\| \leq R$), borné et non vide. $f$ est continue sur $K$ : elle y atteint son minimum $m = f(u_0)$ en un point $u_0 \in K$. Comme $(0,0) \in K$, $m \leq f(0,0)$.

Soit $u \in \mathbb{R}^2$. Si $u \in K$, $f(u) \geq m$. Sinon $\|u\| > R$, et $f(u) \geq f(0,0) \geq m$. Donc $f(u) \geq f(u_0)$ pour tout $u$ : $f$ admet un minimum sur $\mathbb{R}^2$, atteint en $u_0$.

**2.** Soit $r = \|(x,y)\|$. D'une part, $(x^2 + y^2)^2 = x^4 + y^4 + 2x^2y^2 \leq 2(x^4 + y^4)$, donc $x^4 + y^4 \geq \frac{r^4}{2}$. D'autre part, $\lvert 4xy\rvert \leq 2(x^2 + y^2) = 2r^2$. Ainsi
$$
g(x,y) \geq \frac{r^4}{2} - 2r^2 = \frac{r^2(r^2 - 4)}{2} ,
$$
qui tend vers $+\infty$ quand $r \to +\infty$ : pour tout $A$, il existe $R$ tel que $r \geq R \Rightarrow g(x,y) \geq A$. $g$ est polynomiale, donc continue : par la question 1, elle admet un minimum sur $\mathbb{R}^2$. (Sa valeur, $-2$, atteinte en $(1,1)$ et $(-1,-1)$, se trouve en étudiant les points critiques.)

## Erreurs fréquentes
- Appliquer le théorème des bornes atteintes sur $\mathbb{R}^2$, qui n'est pas borné.
- Trouver le minimum sur le disque sans vérifier qu'il est global : c'est le choix $A = f(0,0)$ qui le garantit.
- Vérifier seulement que $g$ tend vers $+\infty$ le long des axes : il faut une minoration en fonction de $r$ seul. Le long de la droite $y = x$, d'ailleurs, $g(x,x) = 2x^4 - 4x^2$ commence par décroître.
