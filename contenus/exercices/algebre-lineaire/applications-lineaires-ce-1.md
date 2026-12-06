---
id: applications-lineaires-ce-1
type: contre-exemple
titre: "Homogène sans être linéaire"
notions: [applications-lineaires]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Trouve une application $f:\mathbb{R}^2\to\mathbb{R}$ telle que $f(\lambda u)=\lambda f(u)$ pour tous $\lambda\in\mathbb{R}$ et $u\in\mathbb{R}^2$, mais qui n'est pas linéaire.

## Indices
1. Il faut que $f$ ne soit pas additive : $f(u+v)\neq f(u)+f(v)$ pour certains $u,v$.
2. La racine cubique réelle vérifie $\sqrt[3]{\lambda^3t}=\lambda\sqrt[3]{t}$ pour tout réel $\lambda$, y compris négatif.
3. Essaie $f(x,y)=\sqrt[3]{x^3+y^3}$.

## Étape clé
Vérifier l'homogénéité pour **tous** les réels $\lambda$, négatifs compris : c'est là que l'imparité de la racine cubique sert.

## Corrigé
Soit $f(x,y)=\sqrt[3]{x^3+y^3}$, où $\sqrt[3]{\cdot}$ est la racine cubique réelle, bijection impaire de $\mathbb{R}$ sur $\mathbb{R}$ qui vérifie $\sqrt[3]{ab}=\sqrt[3]{a}\sqrt[3]{b}$.

**Homogénéité.** Pour $\lambda\in\mathbb{R}$ :
$$
f(\lambda x,\lambda y)=\sqrt[3]{\lambda^3(x^3+y^3)}=\sqrt[3]{\lambda^3}\,\sqrt[3]{x^3+y^3}=\lambda f(x,y).
$$
**Non-additivité.** $f(1,0)=1$, $f(0,1)=1$, mais $f(1,1)=\sqrt[3]{2}\neq 2$.

Donc $f$ n'est pas linéaire. La condition d'additivité est indispensable dans la définition.

(Autre exemple : $f(x,y)=\frac{x^2}{y}$ si $y\neq 0$ et $f(x,0)=0$.)

## Erreurs fréquentes
- Proposer $f(x,y)=\sqrt{x^2+y^2}$ : elle vérifie $f(\lambda u)=|\lambda|f(u)$, pas $\lambda f(u)$.
