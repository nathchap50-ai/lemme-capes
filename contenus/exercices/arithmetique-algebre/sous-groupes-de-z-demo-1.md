---
id: sous-groupes-de-z-demo-1
type: demonstration
titre: "Les sous-groupes de Z"
notions: [sous-groupes-de-z]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [plus-petit-element-sous-groupe]
origine: lemme
relecture: a-relire
---

## Énoncé
Montre que tout sous-groupe $H$ de $(\mathbb{Z}, +)$ est de la forme $n\mathbb{Z}$ avec $n \in \mathbb{N}$, sans utiliser le théorème de Bézout.

## Indices
1. Traite d'abord le cas $H = \{0\}$.
2. Sinon, montre que $H \cap \mathbb{N}^*$ est non vide et prends son plus petit élément $n$.
3. Pour $a \in H$, fais la division euclidienne de $a$ par $n$ et montre que le reste est dans $H$.

## Étape clé
Le reste $r = a - nq$ est dans $H$ (stabilité par somme et opposé) et vérifie $0 \leq r < n$ : la minimalité de $n$ force $r = 0$.

## Corrigé
Si $H = \{0\}$, alors $H = 0\mathbb{Z}$.

Sinon, $H$ contient un $a \neq 0$, et aussi $-a$ ; l'un des deux est strictement positif, donc $H \cap \mathbb{N}^*$ est une partie non vide de $\mathbb{N}$. Elle admet un plus petit élément $n \geq 1$.

**$n\mathbb{Z} \subset H$.** $n \in H$ et $H$ est stable par somme et par opposé, donc $kn \in H$ pour tout $k \in \mathbb{Z}$ (récurrence pour $k \geq 0$, puis opposés).

**$H \subset n\mathbb{Z}$.** Soit $a \in H$ et $a = nq + r$ la division euclidienne, $0 \leq r < n$. Alors $r = a - nq \in H$ car $a \in H$ et $nq \in H$. Si $r$ était non nul, ce serait un élément de $H \cap \mathbb{N}^*$ strictement plus petit que $n$ : impossible. Donc $r = 0$ et $a \in n\mathbb{Z}$.

Ainsi $H = n\mathbb{Z}$. La preuve n'utilise que la division euclidienne, ce qui permet ensuite d'en déduire Bézout.

## Erreurs fréquentes
- Prendre « le plus petit élément de $H$ » : un sous-groupe non nul de $\mathbb{Z}$ n'est pas minoré.
- Oublier le cas $H = \{0\}$.
