---
id: propriete-archimede-partie-entiere
titre: "Propriété d'Archimède et partie entière"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[corps-des-reels]]"]
ouvre_sur: ["[[densite-dans-r]]", "[[nombres-decimaux-approximations]]"]
voir_aussi: ["[[borne-superieure]]", "[[algorithmes-arithmetiques]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

1. **Propriété d'Archimède.** Pour tous réels $x$ et $y$ avec $x > 0$, il existe $n \in \mathbb{N}$ tel que $nx > y$.
2. **Partie entière.** Pour tout réel $x$, il existe un unique entier relatif $n$ tel que $n \leq x < n + 1$. On le note $\lfloor x \rfloor$ (ou $E(x)$) : c'est la **partie entière** de $x$.

Caractérisations utiles : $\lfloor x \rfloor \leq x < \lfloor x \rfloor + 1$, et $x - 1 < \lfloor x \rfloor \leq x$. Pour $k \in \mathbb{Z}$, $\lfloor x + k \rfloor = \lfloor x \rfloor + k$.

**Preuve de 1.** Par l'absurde, si $nx \leq y$ pour tout $n \in \mathbb{N}$, la partie $\{nx \mid n \in \mathbb{N}\}$ est non vide et majorée ; soit $M$ sa borne supérieure (voir [[borne-superieure]]). Alors $M - x < M$ n'est pas un majorant : il existe $n$ avec $nx > M - x$, d'où $(n+1)x > M$, contradiction.

**Preuve de 2.** Unicité : deux entiers $n < n'$ vérifiant la propriété donneraient $n' \leq x < n + 1 \leq n'$. Existence pour $x \geq 0$ : par Archimède, $\{k \in \mathbb{N} \mid k > x\}$ est non vide ; son plus petit élément $m$ vérifie $m \geq 1$ et $m - 1 \leq x < m$. Pour $x < 0$ : si $x \in \mathbb{Z}$, $n = x$ convient ; sinon $n = -\lfloor -x \rfloor - 1$ convient.

Au lycée, la partie entière apparaît surtout en algorithmique (fonction `floor`, quotient de la division euclidienne) ; la propriété d'Archimède est utilisée implicitement (une suite arithmétique de raison $r>0$ tend vers $+\infty$).

## Exemples et contre-exemples

- $\lfloor 3{,}7 \rfloor = 3$ et $\lfloor -3{,}7 \rfloor = -4$.
- $\lfloor x + y \rfloor \neq \lfloor x \rfloor + \lfloor y \rfloor$ en général : $x = y = 0{,}5$ donne $1 \neq 0$.
- Pour $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$, le quotient de la division euclidienne de $a$ par $b$ est $\lfloor a/b \rfloor$.

## Erreurs classiques

- Écrire $\lfloor -3{,}7 \rfloor = -3$ : la partie entière n'est pas la troncature pour les négatifs.
- Supposer $\lfloor x \rfloor$ additive ou $\lfloor kx \rfloor = k \lfloor x \rfloor$.
- Utiliser l'existence de la partie entière pour démontrer la propriété d'Archimède : c'est l'inverse.

## À l'oral

Bac+5 : leçon 28 (suites numériques, limites), pour justifier qu'une suite de limite infinie dépasse tout réel, et leçon 08 (congruences) via le quotient euclidien. Ouvre sur [[densite-dans-r]] et [[nombres-decimaux-approximations]].
