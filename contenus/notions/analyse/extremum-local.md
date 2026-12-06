---
id: extremum-local
titre: "Extremum local et point critique"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[derivabilite]]"]
ouvre_sur: ["[[theoreme-de-rolle]]", "[[points-critiques-deux-variables]]"]
voir_aussi: ["[[sens-de-variation-derivee]]", "[[bornes-atteintes]]"]
origine: lemme
relecture: a-relire
---

# Extremum local et point critique

## Définition

Soit $I$ un intervalle de $\mathbb{R}$, $f : I \to \mathbb{R}$ et $a \in I$.

- $f$ admet un **maximum local** en $a$ s'il existe $\eta > 0$ tel que, pour tout $x \in I \cap \,]a-\eta, a+\eta[$, $f(x) \leq f(a)$. Il est **strict** si l'inégalité est stricte pour $x \neq a$.
- **Minimum local** : même définition avec $f(x) \geq f(a)$. Un **extremum local** est un maximum ou un minimum local.
- $f$ admet un **maximum global** (ou absolu) en $a$ si $f(x) \leq f(a)$ pour tout $x \in I$. Un extremum global est local ; la réciproque est fausse.
- Un point $a$ **intérieur** à $I$ (c'est-à-dire qui n'en est pas une extrémité) où $f$ est dérivable avec $f'(a) = 0$ est appelé **point critique** de $f$.

## Énoncé

**Condition nécessaire d'ordre 1.** Soit $f : I \to \mathbb{R}$ et $a$ un point **intérieur** à $I$. Si $f$ est **dérivable en $a$** et admet un extremum local en $a$, alors $f'(a) = 0$.

**Condition suffisante par changement de signe.** Soit $f$ dérivable sur un intervalle ouvert $]a-\eta, a+\eta[$ contenu dans $I$. Si $f' \leq 0$ sur $]a-\eta, a]$ et $f' \geq 0$ sur $[a, a+\eta[$, alors $f$ admet un minimum local en $a$ (inégalités inversées : maximum local).

**Condition suffisante d'ordre 2.** Soit $f$ dérivable sur un intervalle ouvert $I$ et $a \in I$ tel que $f'$ soit dérivable en $a$. Si $f'(a) = 0$ et $f''(a) > 0$, alors $f$ admet un minimum local strict en $a$ (si $f''(a) < 0$ : maximum local strict). Si $f''(a) = 0$, on ne peut pas conclure.

## Hypothèses à vérifier

- **$a$ intérieur à $I$.** Sur $[0,1]$, $x \mapsto x$ atteint son maximum en $1$, et pourtant sa dérivée en $1$ vaut $1$. En une extrémité, on obtient seulement une inégalité : si $f$ est dérivable en $b = \max I$ et admet un maximum local en $b$, alors $f'(b) \geq 0$.
- **$f$ dérivable en $a$.** $x \mapsto |x|$ admet un minimum (global, strict) en $0$ mais n'y est pas dérivable : la condition « $f'(a)=0$ » n'a pas de sens.
- **La condition est seulement nécessaire.** $f : x \mapsto x^3$ vérifie $f'(0) = 0$, mais $f(x) < 0 = f(0) < f(y)$ pour $x < 0 < y$ : aucun extremum en $0$.
- **Ordre 2 : $f''(a) \neq 0$ est indispensable.** $x \mapsto x^4$, $x \mapsto -x^4$ et $x \mapsto x^3$ ont toutes une dérivée et une dérivée seconde nulles en $0$ ; la première a un minimum, la deuxième un maximum, la troisième aucun extremum.

## Démonstration

**Condition nécessaire.** Supposons que $f$ admette un maximum local en $a$ (pour un minimum, appliquer le résultat à $-f$). Comme $a$ est intérieur à $I$, on peut choisir $\eta > 0$ tel que $]a-\eta, a+\eta[ \subset I$ et $f(x) \leq f(a)$ sur cet intervalle.

- Pour $x \in \,]a, a+\eta[$ : $\dfrac{f(x)-f(a)}{x-a} \leq 0$ (numérateur négatif ou nul, dénominateur positif). Par passage à la limite dans une inégalité large quand $x \to a^+$, $f'(a) \leq 0$.
- Pour $x \in \,]a-\eta, a[$ : le dénominateur est négatif, donc le quotient est $\geq 0$, et $f'(a) \geq 0$.

D'où $f'(a) = 0$. On voit exactement où sert l'hypothèse « intérieur » : il faut pouvoir approcher $a$ des deux côtés.

**Changement de signe.** D'après le lien entre signe de la dérivée et variations ([[sens-de-variation-derivee]], qui repose sur les [[accroissements-finis]]), $f$ est décroissante sur $]a-\eta, a]$ et croissante sur $[a, a+\eta[$ ; donc $f(x) \geq f(a)$ sur $]a-\eta, a+\eta[$.

**Ordre 2.** Puisque $f'(a) = 0$, $\dfrac{f'(x)}{x-a} = \dfrac{f'(x)-f'(a)}{x-a} \to f''(a) > 0$ quand $x \to a$. Il existe donc $\eta > 0$ tel que $f'(x)$ ait le signe de $x - a$ pour $0 < |x-a| < \eta$. Ainsi $f$ est strictement décroissante sur $]a-\eta, a]$ et strictement croissante sur $[a, a+\eta[$ (une dérivée strictement positive sauf en un point donne une stricte monotonie), d'où le minimum local strict.

## Exemples et contre-exemples

- **Recherche d'extremums globaux sur un segment.** $f(x) = x^3 - 3x$ sur $[-2, 3]$. $f$ est continue sur un segment, donc atteint ses bornes ([[bornes-atteintes]]). Candidats : les points critiques $\pm 1$ et les extrémités. $f(-2) = -2$, $f(-1) = 2$, $f(1) = -2$, $f(3) = 18$. Maximum global $18$ en $3$ (où $f'(3) = 24 \neq 0$), minimum global $-2$ atteint en $-2$ et en $1$.
- **Fonction constante.** Tout point est à la fois un maximum et un minimum local (non strict). Elle est croissante : la croissance n'interdit donc pas l'extremum.
- **Condition suffisante non nécessaire.** $f(x) = x^2\left(2 + \sin\frac{1}{x}\right)$ pour $x \neq 0$, $f(0) = 0$. Comme $2 + \sin\frac1x \geq 1$, $f(x) \geq x^2 > 0$ pour $x \neq 0$ : minimum strict en $0$. Pourtant $f'(x) = 2x\left(2 + \sin\frac1x\right) - \cos\frac1x$ pour $x \neq 0$ prend des valeurs des deux signes sur tout intervalle $]0, \varepsilon[$ (en $x = \frac{1}{2k\pi}$, $f'(x) = 4x - 1 < 0$ ; en $x = \frac{1}{(2k+1)\pi}$, $f'(x) = 4x + 1 > 0$). Le minimum n'est pas détecté par un changement de signe de $f'$.

## Erreurs classiques

- **« $f'(a) = 0$, donc extremum. »** C'est l'assertion 1 de l'exercice 1 de la première épreuve bac+3 2026, à réfuter avec $x \mapsto x^3$. Le rapport du jury note que des candidats ont proposé une fonction constante : elle ne réfute rien si « extremum » est pris au sens large, et reste un mauvais choix pédagogique.
- **Chercher les extremums globaux uniquement parmi les points critiques.** Sur un segment, il faut comparer les valeurs aux points critiques, aux extrémités et aux points où $f$ n'est pas dérivable.
- **« $f$ est croissante, donc n'a pas d'extremum. »** Une fonction constante est croissante et atteint un extremum en tout point ; et toute fonction croissante sur $[a,b]$ a un minimum en $a$. Seule la stricte monotonie sur un intervalle ouvert exclut les extremums.
- **Confondre local et global** : $x \mapsto x^3 - 3x$ a un maximum local en $-1$ qui n'est pas global sur $\mathbb{R}$.

## À l'oral

- **Leçon 32 (nombre dérivé, fonction dérivée)** : la condition nécessaire est une application directe de la définition du nombre dérivé, à placer après le lien signe de la dérivée et variations. En première spécialité, on étudie les extremums à partir du tableau de variations ; l'énoncé précis (point intérieur, dérivabilité) relève du professeur. Un développement possible : la condition nécessaire, puis sa réciproque fausse ($x^3$), puis la preuve du théorème de Rolle qui en découle.
- **Leçon 25 (modélisation par équations ou inéquations)** et problèmes d'optimisation (aire maximale d'un rectangle inscrit, boîte de volume maximal) : bien insister sur l'examen des bornes.
- **Oral 1 bac+3** : comme notion mise en jeu, attends-toi à devoir donner la définition d'un extremum local, la preuve en deux demi-limites, et les deux contre-exemples ($x^3$ pour la réciproque, $x \mapsto x$ sur $[0,1]$ pour le point intérieur).

## Pour aller plus loin

Pour une fonction de deux variables, un extremum local en un point intérieur d'un ouvert annule le gradient ; la nature du point critique s'étudie avec la hessienne ([[points-critiques-deux-variables]]).
