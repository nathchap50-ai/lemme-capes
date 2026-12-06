---
id: nombres-premiers
titre: "Nombres premiers"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5, lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[divisibilite-division-euclidienne]]"]
ouvre_sur: ["[[decomposition-facteurs-premiers]]"]
voir_aussi: ["[[petit-theoreme-fermat]]", "[[lemme-de-gauss]]"]
origine: lemme
relecture: a-relire
---

## Définition

Un entier naturel $p$ est **premier** s'il admet exactement deux diviseurs positifs : $1$ et $p$. Ainsi $1$ n'est pas premier ($1$ seul diviseur positif), $2$ est le seul premier pair. On note $\mathcal{P}$ l'ensemble des nombres premiers.

## Énoncé

1. **Existence d'un diviseur premier.** Tout entier $n \geq 2$ admet au moins un diviseur premier : son plus petit diviseur $d \geq 2$ est premier.
2. **Test par les petits diviseurs.** Si $n \geq 2$ n'est divisible par aucun nombre premier $p$ tel que $p^2 \leq n$, alors $n$ est premier. En effet, si $n = ab$ avec $2 \leq a \leq b$, alors $a^2 \leq n$ et un diviseur premier de $a$ convient.
3. **Infinité (Euclide).** $\mathcal{P}$ est infini : si $p_1, \dots, p_k$ sont des premiers, tout diviseur premier de $N = p_1 p_2 \cdots p_k + 1$ est distinct des $p_i$, car $p_i \mid N$ entraînerait $p_i \mid 1$.
4. **Lemme d'Euclide.** Si $p$ est premier et $p \mid ab$ (avec $a, b \in \mathbb{Z}$), alors $p \mid a$ ou $p \mid b$. C'est un cas particulier du [[lemme-de-gauss]] : si $p \nmid a$, alors $p$ et $a$ sont premiers entre eux, car les seuls diviseurs positifs de $p$ sont $1$ et $p$.

## Exemples et contre-exemples

- $221$ : on teste $2, 3, 5, 7, 11, 13$ (car $17^2 = 289 > 221$) ; $221 = 13 \times 17$, il n'est pas premier.
- $N = 2 \times 3 \times 5 \times 7 \times 11 \times 13 + 1 = 30\,031 = 59 \times 509$ n'est pas premier : la preuve d'Euclide ne dit pas que $N$ est premier, seulement que ses facteurs premiers sont nouveaux.
- Le crible d'Ératosthène donne les premiers inférieurs à $100$ : il y en a $25$.

## Erreurs classiques

- Dire que $1$ est premier, ou oublier que la définition porte sur les diviseurs **positifs**.
- Affirmer que $p_1 \cdots p_k + 1$ est toujours premier (contre-exemple ci-dessus).
- Arrêter le test de primalité à $\sqrt{n}$ en oubliant le cas d'égalité : pour $49$, il faut tester $7$.
- Utiliser le lemme d'Euclide avec un diviseur non premier ($6 \mid 4 \times 9$ sans diviser ni $4$ ni $9$).

## À l'oral

Bac+5 : cœur de la leçon 06 (multiples, diviseurs, nombres premiers) ; la preuve d'Euclide sert aussi en leçon 42 (souvent présentée par l'absurde, elle est en fait constructive) et 43 (approche historique). Au collège (cycle 4), on reconnaît un nombre premier et on décompose de petits entiers ; la terminale (mathématiques expertes) démontre l'infinité de $\mathcal{P}$. Ouvre sur [[decomposition-facteurs-premiers]].
