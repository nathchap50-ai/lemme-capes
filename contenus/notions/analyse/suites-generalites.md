---
id: suites-generalites
titre: "Suites numériques : définitions, monotonie, bornes"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[raisonnement-par-recurrence]]"]
ouvre_sur: ["[[suites-arithmetiques-geometriques]]", "[[limite-suite]]", "[[algorithmes-suites]]"]
voir_aussi: ["[[suites-recurrentes]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une **suite réelle** est une application $u : \mathbb{N} \to \mathbb{R}$ ; on note $u_n$ l'image de $n$ (le **terme d'indice $n$**) et $(u_n)_{n\in\mathbb{N}}$ la suite elle-même. Une suite peut n'être définie qu'à partir d'un rang $n_0$ : on écrit alors $(u_n)_{n\geq n_0}$.

Modes de génération :

- **explicite** : $u_n = f(n)$ pour une fonction $f$ définie sur $[0,+\infty[$ (ou sur $\mathbb{N}$) ;
- **par récurrence** : $u_0$ donné et $u_{n+1} = f(u_n)$ pour tout $n\in\mathbb{N}$, où $f : I \to \mathbb{R}$ ; la suite est bien définie dès que $u_0 \in I$ et $f(I) \subset I$ (voir [[suites-recurrentes]]).

Sens de variation : $(u_n)$ est **croissante** si pour tout $n\in\mathbb{N}$, $u_{n+1} \geq u_n$ ; **strictement croissante** si $u_{n+1} > u_n$ pour tout $n$ ; **décroissante**, **strictement décroissante** de même ; **monotone** si elle est croissante ou décroissante ; **constante** si $u_{n+1} = u_n$ pour tout $n$ ; **stationnaire** si elle est constante à partir d'un certain rang.

Bornes : $(u_n)$ est **majorée** s'il existe $M\in\mathbb{R}$ tel que pour tout $n\in\mathbb{N}$, $u_n \leq M$ ; **minorée** s'il existe $m\in\mathbb{R}$ tel que pour tout $n$, $u_n \geq m$ ; **bornée** si elle est majorée et minorée. Le réel $M$ est choisi **avant** $n$ : il ne dépend pas de $n$.

## Énoncé

Soit $(u_n)_{n\in\mathbb{N}}$ une suite réelle.

1. $(u_n)$ est croissante si et seulement si pour tous entiers $n \leq p$, $u_n \leq u_p$.
2. Si $u_n > 0$ pour tout $n$, alors $(u_n)$ est croissante si et seulement si $\dfrac{u_{n+1}}{u_n} \geq 1$ pour tout $n$.
3. Si $u_n = f(n)$ où $f$ est croissante sur $[0,+\infty[$, alors $(u_n)$ est croissante (même énoncé pour « décroissante »).
4. $(u_n)$ est bornée si et seulement s'il existe $M \geq 0$ tel que pour tout $n$, $|u_n| \leq M$.
5. Une suite croissante est minorée par son premier terme ; une suite décroissante est majorée par son premier terme.

## Hypothèses à vérifier

- **Méthode du quotient : termes strictement positifs.** Pour $u_n = -2^n$, on a $\dfrac{u_{n+1}}{u_n} = 2 \geq 1$, et pourtant $u_{n+1} - u_n = -2^n < 0$ : la suite est strictement décroissante.
- **Méthode de la fonction associée : un seul sens.** Si $f$ est croissante, $(f(n))$ l'est ; la réciproque est fausse. Avec $f(x) = \left(x - \tfrac12\right)^2$, la fonction $f$ n'est pas monotone sur $[0,+\infty[$, mais $u_0 = u_1 = \tfrac14$ et $u_n = f(n)$ est croissante (strictement à partir du rang $1$).
- **Suite récurrente : intervalle stable.** Avec $u_0 = 5$ et $u_{n+1} = \sqrt{u_n - 1}$, on obtient $u_1 = 2$, $u_2 = 1$, $u_3 = 0$, et $u_4 = \sqrt{-1}$ n'existe pas : la relation ne définit pas une suite.
- **Majorant indépendant de $n$.** L'inégalité « $u_n \leq n+1$ pour tout $n$ » ne dit pas que $(u_n)$ est majorée ($u_n = n$ la vérifie).

## Démonstration

**1.** Si $u_n \leq u_p$ pour tous $n \leq p$, on prend $p = n+1$. Réciproquement, supposons $(u_n)$ croissante et fixons $n$. Montrons par récurrence sur $p \geq n$ que $u_n \leq u_p$ : c'est vrai pour $p = n$, et si $u_n \leq u_p$, alors $u_n \leq u_p \leq u_{p+1}$. Voir [[raisonnement-par-recurrence]].

**2.** Pour tout $n$, $u_{n+1} - u_n = u_n\left(\dfrac{u_{n+1}}{u_n} - 1\right)$, et $u_n > 0$ : les deux nombres $u_{n+1}-u_n$ et $\dfrac{u_{n+1}}{u_n} - 1$ ont le même signe.

**3.** Pour tout $n$, $n \leq n+1$ et $f$ est croissante sur $[0,+\infty[$, donc $f(n) \leq f(n+1)$.

**4.** Si $m \leq u_n \leq M$ pour tout $n$, alors $|u_n| \leq \max(|m|, |M|)$. Réciproquement, $|u_n| \leq M$ s'écrit $-M \leq u_n \leq M$.

**5.** Conséquence directe de 1 avec $n = 0$.

## Exemples et contre-exemples

- $u_n = \dfrac{n}{n+1}$ : $u_{n+1} - u_n = \dfrac{(n+1)^2 - n(n+2)}{(n+1)(n+2)} = \dfrac{1}{(n+1)(n+2)} > 0$, donc $(u_n)$ est strictement croissante ; $0 \leq u_n < 1$, donc elle est bornée.
- $u_n = \dfrac{2^n}{n!}$ pour $n\geq 1$ : les termes sont strictement positifs et $\dfrac{u_{n+1}}{u_n} = \dfrac{2}{n+1} \leq 1$ pour $n \geq 1$, donc $(u_n)_{n\geq 1}$ est décroissante ($u_1 = u_2 = 2$, puis $u_3 = \tfrac43$) et strictement décroissante à partir du rang $2$.
- $u_n = (-1)^n$ : bornée, ni croissante ni décroissante. La négation de « croissante » est « il existe $n$ tel que $u_{n+1} < u_n$ », pas « décroissante ».
- $u_n = n\left(1 + (-1)^n\right)$ : non majorée (les termes d'indice pair valent $2n$), minorée par $0$, et ne tend pas vers $+\infty$ (les termes d'indice impair sont nuls).

## Erreurs classiques

- Confondre **signe** et **sens de variation** : « $u_n \geq 0$, donc $(u_n)$ est croissante ». La suite $\left(\frac{1}{n+1}\right)$ est positive et décroissante. Le rapport du jury bac+3 2026 le rappelle à propos des fonctions ; l'erreur est la même pour les suites.
- Comparer $\dfrac{u_{n+1}}{u_n}$ à $1$ sans avoir établi que les termes sont strictement positifs.
- Écrire un majorant qui dépend de $n$.
- Confondre la suite $(u_n)$ et son terme $u_n$ : « $u_n$ est croissante » n'a pas de sens, un nombre n'a pas de sens de variation (remarque récurrente des rapports de jury).
- Mal préciser le domaine de l'indice dans une relation de récurrence : pour une suite définie par $u_0$, $u_1$ et $u_n = u_{n-1} + u_{n-2}$, il faut écrire « pour tout $n \geq 2$ » (rapport du jury bac+5 2026, partie B de l'épreuve 2).
- Croire que $u_{n+1} = f(u_n)$ avec $f$ croissante rend $(u_n)$ croissante : $f$ croissante donne seulement une suite monotone, dont le sens dépend de la comparaison de $u_0$ et $u_1$ (voir [[suites-recurrentes]]).

## À l'oral

- **Bac+5.** Leçon 28 (suites numériques, limites), en première partie : définitions, modes de génération, sens de variation, avec un exemple de chaque méthode. Aussi en leçon 29 (suites $u_{n+1} = f(u_n)$, pour la question de l'intervalle stable), 40 (modèles d'évolution) et 41 (algorithmes : calcul des termes, recherche d'un seuil, voir [[algorithmes-suites]]). Niveau : première spécialité (modes de génération, sens de variation), terminale (suites majorées, minorées, bornées). Le jury attend qu'on sache dire pourquoi la méthode du quotient exige des termes strictement positifs, avec le contre-exemple $-2^n$.
- **Bac+3, notion mise en jeu.** « Monotonie d'une suite » : définition quantifiée, les trois méthodes avec leurs hypothèses, le contre-exemple de la réciproque pour la fonction associée, la négation de « croissante ».

## Pour aller plus loin

Une suite est un cas particulier de famille indexée par $\mathbb{N}$ ; la monotonie se définit dans tout ensemble ordonné. Même type de récurrence : si $\varphi : \mathbb{N} \to \mathbb{N}$ est strictement croissante, alors $\varphi(n) \geq n$ pour tout $n$, fait utilisé pour les [[suites-extraites]].
