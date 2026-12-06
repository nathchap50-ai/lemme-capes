---
id: groupe-racines-unite-vf-1
type: vrai-faux
titre: "Sous-groupes finis de C*"
notions: [groupe-racines-unite, ordre-element-lagrange]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $G$ est un sous-groupe fini de $(\mathbb{C}^*, \times)$ de cardinal $n$, alors $G = \mathbb{U}_n$.

## Indices
1. Par Lagrange, que vaut $z^n$ pour $z \in G$ ?
2. Compare les cardinaux de $G$ et de $\mathbb{U}_n$.

## Étape clé
$G \subset \mathbb{U}_n$ par Lagrange, puis égalité par les cardinaux.

## Corrigé
**Vrai.** Pour $z \in G$, l'ordre de $z$ divise $|G| = n$ (Lagrange), donc $z^n = 1$ : $G \subset \mathbb{U}_n$. Comme $|G| = n = |\mathbb{U}_n|$ et que ces ensembles sont finis, $G = \mathbb{U}_n$.

En particulier, tout sous-groupe fini de $\mathbb{C}^*$ est cyclique. L'hypothèse « fini » est indispensable : $\mathbb{R}_+^*$ est un sous-groupe infini de $\mathbb{C}^*$.
