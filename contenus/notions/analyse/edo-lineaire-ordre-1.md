---
id: edo-lineaire-ordre-1
titre: "Équations différentielles linéaires du premier ordre"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[primitives-usuelles]]", "[[fonction-exponentielle]]"]
ouvre_sur: ["[[edo-variables-separables]]", "[[edo-ordre-2-coefficients-constants]]", "[[systemes-differentiels-lineaires]]", "[[methode-euler]]"]
voir_aussi: ["[[theoreme-fondamental-analyse]]", "[[systemes-lineaires]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $I$ un **intervalle** de $\mathbb{R}$ et $a, b : I \to \mathbb{R}$ deux fonctions **continues**. On considère l'équation différentielle linéaire du premier ordre

$$
(E) \quad y' + a(x)\,y = b(x),
$$

et l'équation homogène associée $(H) : y' + a(x)\,y = 0$. Une **solution** de $(E)$ sur $I$ est une fonction $y$ dérivable sur $I$ telle que $y'(x) + a(x)y(x) = b(x)$ pour **tout** $x \in I$.

Une équation de la forme $\alpha(x)y' + \beta(x)y = \gamma(x)$ est dite **non résolue** ; on la ramène à $(E)$ en divisant par $\alpha(x)$, ce qui n'est possible que sur un intervalle où $\alpha$ **ne s'annule pas**.

## Énoncé

Soit $A$ une primitive de $a$ sur $I$ (elle existe car $a$ est continue).

1. **Équation homogène.** Les solutions de $(H)$ sur $I$ sont les fonctions $x \mapsto \lambda e^{-A(x)}$, $\lambda \in \mathbb{R}$. Elles forment une droite vectorielle.
2. **Structure.** Si $y_p$ est une solution de $(E)$ sur $I$, les solutions de $(E)$ sur $I$ sont les fonctions $y_p + y_H$, où $y_H$ décrit les solutions de $(H)$.
3. **Existence d'une solution particulière (variation de la constante).** $y_p(x) = C(x)e^{-A(x)}$ est solution dès que $C'(x) = b(x)e^{A(x)}$ ; une telle $C$ existe car $b\,e^{A}$ est continue.
4. **Problème de Cauchy.** Pour tout $x_0 \in I$ et tout $y_0 \in \mathbb{R}$, il existe une **unique** solution de $(E)$ sur $I$ telle que $y(x_0) = y_0$.

**Cas du lycée** ($a$ réel constant, $a \neq 0$) : les solutions de $y' = ay$ sont les $x \mapsto Ce^{ax}$, et celles de $y' = ay + b$ ($b$ constant) sont les $x \mapsto Ce^{ax} - \frac{b}{a}$, $C \in \mathbb{R}$.

## Hypothèses à vérifier

- **Travailler sur un intervalle.** Sur $\mathbb{R}^*$, les solutions de $y' + \frac{y}{x} = 0$ sont les fonctions égales à $\frac{\lambda}{x}$ sur $]0,+\infty[$ et à $\frac{\mu}{x}$ sur $]-\infty,0[$, avec $\lambda$ et $\mu$ **indépendants** : l'ensemble est un plan, pas une droite.
- **Le coefficient de $y'$ ne s'annule pas.** Pour $xy' - 2y = 0$ sur $\mathbb{R}$ : sur chaque demi-droite, $y = \lambda x^2$ ou $y = \mu x^2$ ; la fonction égale à $\lambda x^2$ pour $x \geq 0$ et à $\mu x^2$ pour $x < 0$ est dérivable en $0$ (dérivée nulle des deux côtés) et vérifie l'équation en $0$. Les solutions sur $\mathbb{R}$ forment un plan, et le problème de Cauchy en $x_0 = 0$ a une infinité de solutions si $y_0 = 0$, aucune sinon.
- **Continuité de $a$ et $b$.** Elle garantit l'existence des primitives $A$ et $C$.
- **Toutes les solutions, pas une.** Oublier $y_p$ ou $y_H$ ne donne qu'une partie de l'ensemble des solutions.

## Démonstration

**1.** La fonction $x \mapsto \lambda e^{-A(x)}$ est dérivable de dérivée $-a(x)\lambda e^{-A(x)}$ : c'est une solution. Réciproquement, soit $y$ une solution de $(H)$ et $z = y\,e^{A}$. Alors $z' = (y' + a y)e^{A} = 0$ sur l'**intervalle** $I$, donc $z$ est constante ([[sens-de-variation-derivee]]) : $y = \lambda e^{-A}$.

**2.** Par linéarité : $y$ est solution de $(E)$ si et seulement si $(y - y_p)' + a(y - y_p) = b - b = 0$, c'est-à-dire si $y - y_p$ est solution de $(H)$. C'est la même structure que pour un système linéaire $AX = B$ : solution particulière plus solutions du système homogène ([[systemes-lineaires]]).

**3.** Pour $y = Ce^{-A}$ avec $C$ dérivable, $y' + ay = C'e^{-A} - aCe^{-A} + aCe^{-A} = C'e^{-A}$. Donc $y$ est solution si et seulement si $C' = b\,e^{A}$ ; on prend pour $C$ une primitive de cette fonction continue ([[theoreme-fondamental-analyse]]).

**4.** Les solutions sont $y_p + \lambda e^{-A}$ ; la condition $y(x_0) = y_0$ équivaut à $\lambda = (y_0 - y_p(x_0))e^{A(x_0)}$, valeur unique car $e^{-A(x_0)} \neq 0$.

## Exemples et contre-exemples

- **Refroidissement (lycée).** $y' = -0{,}5\,y + 10$ : les solutions sont $t \mapsto Ce^{-0{,}5t} + 20$ ; avec $y(0) = 80$, $C = 60$ et la température tend vers $20$.
- **Coefficient variable.** $y' + 2xy = x$ sur $\mathbb{R}$ : $A(x) = x^2$, la fonction constante $\frac12$ est solution particulière, donc $y(x) = \frac12 + \lambda e^{-x^2}$.
- **Variation de la constante.** $y' - \frac{y}{x} = x\ln x$ sur $]0,+\infty[$ : $A(x) = -\ln x$, $y_H = \lambda x$ ; $C'(x) = \ln x$ donne $C(x) = x\ln x - x$ et $y(x) = x^2\ln x - x^2 + \lambda x$.
- **Raccord qui impose une constante commune.** $(1-x)y' + y = 0$ sur $\mathbb{R}$ : sur $]-\infty,1[$ et sur $]1,+\infty[$, les solutions sont des multiples de $x \mapsto x - 1$ ; la dérivabilité en $1$ impose la même constante. Les solutions sur $\mathbb{R}$ sont les $x \mapsto \lambda(x-1)$ ; elles valent toutes $0$ en $1$.
- **Raccord impossible.** $xy' + y = 1$ sur $\mathbb{R}$ : sur chaque demi-droite, $y(x) = 1 + \frac{\lambda}{x}$. Une solution sur $\mathbb{R}$ doit être bornée près de $0$, donc $\lambda = 0$ des deux côtés : seule la constante $1$ convient.

## Erreurs classiques

- **Résoudre sur $\mathbb{R}$ une équation dont le coefficient de $y'$ s'annule**, en divisant sans précaution. Le rapport du jury bac+3 2026 (assertion 7 de la première épreuve) rappelle qu'il faut résoudre sur chaque intervalle où la théorie s'applique, puis étudier le recollement.
- **Se tromper de signe** : pour $y' + ay = 0$ les solutions sont $\lambda e^{-A}$, pour $y' = ay$ ce sont $\lambda e^{A}$.
- **Diviser par $y$** (« $\frac{y'}{y} = -a$, donc $\ln\lvert y\rvert = -A + c$ ») sans justifier que $y$ ne s'annule pas. La preuve par $z = ye^{A}$ évite ce problème.
- **Écrire « la solution »** quand il y en a une infinité, ou oublier la constante.
- **Ajouter la constante deux fois** dans la variation de la constante, ou l'oublier en fin de calcul.

## À l'oral

- **Leçon 36 (primitives, équations différentielles)** : en terminale spécialité, on résout $y' = ay$ et $y' = ay + b$ ($a$, $b$ réels), et l'on rencontre des équations $y' = ay + f$ où une solution particulière est fournie (solution particulière plus solution de l'équation homogène). Le plan peut suivre la progression lycée, avec la preuve de l'énoncé 1 par $z = ye^{-ax}$ comme développement.
- **Leçon 33 (fonctions exponentielles)** : en première, l'exponentielle est introduite comme l'unique fonction dérivable sur $\mathbb{R}$ telle que $f' = f$ et $f(0) = 1$ ([[fonction-exponentielle]]).
- **Leçons 40 (modèles d'évolution) et 44 (applications à d'autres disciplines)** : refroidissement de Newton, décroissance radioactive, charge d'un condensateur. La [[methode-euler]] donne une approche numérique.
- **Oral 1 bac+3** : énoncé précis (intervalle, continuité), preuve de la structure, variation de la constante, et un exemple de recollement.

## Pour aller plus loin

L'énoncé s'étend aux fonctions à valeurs complexes et aux systèmes $X' = AX$ ([[systemes-differentiels-lineaires]]). Les équations non linéaires du premier ordre les plus simples sont à variables séparables ([[edo-variables-separables]]).
