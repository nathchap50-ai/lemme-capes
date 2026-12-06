---
id: variables-independantes-calcul-1
type: calcul
titre: "Moment d'ordre 2 d'une somme"
notions: [variables-independantes]
geste: appliquer
difficulte: 2
duree: 12
profils: []
confusions: []
reponse: '\frac{43}{6}'
origine: lemme
relecture: a-relire
---

## Énoncé
$X$ suit la loi uniforme sur $\{1,2,3\}$, $Y$ suit la loi $\mathcal{B}\left(\frac12\right)$, et $X$ et $Y$ sont indépendantes. Calcule $E\big((X+Y)^2\big)$.

## Indices
1. $E\big((X+Y)^2\big)=V(X+Y)+E(X+Y)^2$.
2. $E(X)=2$, $V(X)=\frac{3^2-1}{12}=\frac23$ ; $E(Y)=\frac12$, $V(Y)=\frac14$.
3. Autre méthode : développe $(X+Y)^2$ et utilise $E(XY)=E(X)E(Y)$.

## Étape clé
Utiliser l'indépendance au bon endroit : $V(X+Y)=V(X)+V(Y)$, ou $E(XY)=E(X)E(Y)$.

## Corrigé
Par linéarité, $E(X+Y)=2+\frac12=\frac52$. Par indépendance, $V(X+Y)=V(X)+V(Y)=\frac23+\frac14=\frac{11}{12}$. Par König-Huygens,
$$
E\big((X+Y)^2\big)=V(X+Y)+E(X+Y)^2=\frac{11}{12}+\frac{25}{4}=\frac{11+75}{12}=\frac{86}{12}=\frac{43}{6}.
$$
Vérification : $E(X^2)=\frac{1+4+9}{3}=\frac{14}{3}$, $E(Y^2)=E(Y)=\frac12$, $E(XY)=E(X)E(Y)=1$, donc $E\big((X+Y)^2\big)=\frac{14}{3}+2+\frac12=\frac{28+12+3}{6}=\frac{43}{6}$.

## Erreurs fréquentes
- Écrire $E\big((X+Y)^2\big)=E(X+Y)^2=\frac{25}{4}$.
- Oublier le terme $2E(XY)$ dans le développement.
