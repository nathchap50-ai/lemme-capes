---
id: theoreme-bezout
titre: "Théorème de Bézout"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[algorithme-euclide]]"]
ouvre_sur: ["[[lemme-de-gauss]]", "[[sous-groupes-de-z]]", "[[anneaux-z-nz]]", "[[arithmetique-polynomes]]"]
voir_aussi: ["[[pgcd-ppcm]]", "[[equations-diophantiennes]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

1. **Identité de Bézout.** Soit $a, b \in \mathbb{Z}$. Il existe $u, v \in \mathbb{Z}$ tels que $au + bv = \operatorname{pgcd}(a, b)$.
2. **Théorème de Bézout.** Soit $a, b \in \mathbb{Z}$. Alors $a$ et $b$ sont premiers entre eux si et seulement s'il existe $u, v \in \mathbb{Z}$ tels que $au + bv = 1$.

Le sens direct du point 2 est le point 1 avec $\operatorname{pgcd}(a, b) = 1$. Réciproquement, si $au + bv = 1$, tout diviseur commun positif de $a$ et $b$ divise $1$.

**Deux preuves de l'identité.**

- Constructive : l'algorithme d'Euclide étendu (voir [[algorithme-euclide]]).
- Structurelle : $a\mathbb{Z} + b\mathbb{Z}$ est un sous-groupe de $\mathbb{Z}$, donc de la forme $d\mathbb{Z}$ avec $d \in \mathbb{N}$ (voir [[sous-groupes-de-z]]) ; on vérifie que $d = \operatorname{pgcd}(a, b)$. Pour ne pas tourner en rond, la description des sous-groupes de $\mathbb{Z}$ se démontre par division euclidienne, sans Bézout.

## Exemples et contre-exemples

- $4 \times 252 - 5 \times 198 = 18 = \operatorname{pgcd}(252, 198)$.
- Le couple $(u, v)$ n'est pas unique : $3 \times 2 - 1 \times 5 = 1$ et $(-2) \times 2 + 1 \times 5 = 1$.
- $au + bv = d$ avec $d > 0$ n'entraîne pas $d = \operatorname{pgcd}(a, b)$ : $2 \times 2 + 1 \times 2 = 6$, mais $\operatorname{pgcd}(2, 2) = 2$. On peut seulement conclure que $\operatorname{pgcd}(a, b)$ divise $d$. L'équivalence n'existe que pour $d = 1$.

## Erreurs classiques

- Utiliser la « réciproque » de l'identité pour un $d \neq 1$ (contre-exemple ci-dessus).
- Croire que les coefficients $u$ et $v$ sont uniques ou positifs.
- Confondre le théorème de Bézout et le [[lemme-de-gauss]], qui en est une conséquence.

## À l'oral

Bac+5 : leçon 07 (PGCD), avec l'algorithme d'Euclide étendu en lien avec la leçon 41. Au lycée, l'énoncé est au programme de terminale (option mathématiques expertes). Le même théorème vaut dans $\mathbb{K}[X]$ (voir [[arithmetique-polynomes]]) et donne les inversibles de $\mathbb{Z}/n\mathbb{Z}$ (voir [[anneaux-z-nz]]).
