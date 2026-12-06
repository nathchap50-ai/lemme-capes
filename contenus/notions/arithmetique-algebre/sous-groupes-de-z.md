---
id: sous-groupes-de-z
titre: "Sous-groupes de Z"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[groupes-sous-groupes]]", "[[theoreme-bezout]]"]
ouvre_sur: ["[[groupes-cycliques]]"]
voir_aussi: ["[[pgcd-ppcm]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Les sous-groupes de $(\mathbb{Z}, +)$ sont exactement les ensembles $n\mathbb{Z} = \{nk,\ k \in \mathbb{Z}\}$ avec $n \in \mathbb{N}$, et l'entier $n$ est alors unique.

**Preuve.** $n\mathbb{Z}$ est un sous-groupe. Soit $H$ un sous-groupe de $\mathbb{Z}$. Si $H = \{0\}$, alors $H = 0\mathbb{Z}$. Sinon, $H$ contient un élément non nul et son opposé, donc $H \cap \mathbb{N}^*$ est non vide ; soit $n$ son plus petit élément. On a $n\mathbb{Z} \subset H$. Pour $a \in H$, la division euclidienne $a = nq + r$, $0 \leq r < n$, donne $r = a - nq \in H$, donc $r = 0$ par minimalité de $n$. Ainsi $H = n\mathbb{Z}$.

Cette preuve n'utilise que la division euclidienne : elle permet ensuite de démontrer le [[theoreme-bezout]] sans cercle vicieux.

## Conséquences

Pour $a, b \in \mathbb{Z}$ :

- $a\mathbb{Z} \subset b\mathbb{Z} \iff b \mid a$ ;
- $a\mathbb{Z} + b\mathbb{Z} = d\mathbb{Z}$ avec $d = \operatorname{pgcd}(a, b)$ : c'est l'identité de Bézout ;
- $a\mathbb{Z} \cap b\mathbb{Z} = m\mathbb{Z}$ avec $m = \operatorname{ppcm}(a, b)$.

Les sous-groupes de $\mathbb{Z}$ sont aussi ses idéaux : $\mathbb{Z}$ est un anneau principal.

## Exemples et contre-exemples

- $6\mathbb{Z} + 10\mathbb{Z} = 2\mathbb{Z}$ et $6\mathbb{Z} \cap 10\mathbb{Z} = 30\mathbb{Z}$.
- $\mathbb{N}$ n'est pas un sous-groupe de $\mathbb{Z}$ (non stable par opposé).
- Dans $(\mathbb{R}, +)$, les sous-groupes ne sont pas tous de la forme $a\mathbb{Z}$ : $\mathbb{Z} + \sqrt{2}\mathbb{Z}$ est dense dans $\mathbb{R}$.

## Erreurs classiques

- Prendre le plus petit élément de $H$ au lieu du plus petit élément **strictement positif** ($H$ n'a pas de minimum s'il est non nul).
- Oublier le cas $H = \{0\}$.
- Démontrer Bézout par les sous-groupes après avoir démontré les sous-groupes par Bézout.

## À l'oral

Bac+3 et bac+5 : notion explicitement au programme (« Sous-groupes de $\mathbb{Z}$ ») ; elle donne une présentation structurelle du PGCD dans la leçon 07. Elle prépare la description des sous-groupes d'un groupe cyclique (voir [[groupes-cycliques]]).
