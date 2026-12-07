---
id: ordre-element-lagrange
titre: "Ordre d'un élément et théorème de Lagrange"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[morphismes-groupes]]", "[[divisibilite-division-euclidienne]]"]
ouvre_sur: ["[[groupes-cycliques]]"]
voir_aussi: ["[[petit-theoreme-fermat]]", "[[indicatrice-euler]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $G$ un groupe noté multiplicativement, de neutre $e$, et $x \in G$. On dit que $x$ est **d'ordre fini** s'il existe $k \in \mathbb{N}^*$ tel que $x^k = e$ ; l'**ordre** de $x$ est alors le plus petit tel entier $k$, noté $\omega(x)$ ou $o(x)$. Sinon $x$ est d'ordre infini.

L'**ordre d'un groupe fini** $G$ est son cardinal $|G|$.

## Énoncé

1. **Caractérisation.** Soit $x$ d'ordre $d$. Pour $k \in \mathbb{Z}$, $x^k = e \iff d \mid k$. Ainsi $x^k = x^\ell \iff k \equiv \ell \pmod d$.
  (Preuve : on écrit $k = qd + r$ avec $0 \leq r < d$ ; alors $x^k = (x^d)^q x^r = x^r$, et $x^r = e$ avec $r < d$ impose $r = 0$ par minimalité de $d$.)
2. Le sous-groupe engendré $\langle x \rangle = \{x^k,\ k \in \mathbb{Z}\}$ a pour cardinal l'ordre de $x$ : $\langle x \rangle = \{e, x, \dots, x^{d-1}\}$.
3. **Théorème de Lagrange.** Si $G$ est fini et $H$ est un sous-groupe de $G$, alors $|H|$ divise $|G|$. (Les classes $xH$, $x \in G$, partitionnent $G$ et ont toutes $|H|$ éléments.)
4. **Corollaire.** Dans un groupe fini $G$, l'ordre de tout élément divise $|G|$, donc $x^{|G|} = e$ pour tout $x \in G$.

## Exemples et contre-exemples

- Dans $S_3$ (cardinal $6$, voir [[groupe-symetrique]]), les transpositions sont d'ordre $2$, les $3$-cycles d'ordre $3$ : aucun élément d'ordre $6$, donc $S_3$ n'est pas cyclique.
- Dans $(\mathbb{C}^*, \times)$, avec $\omega = e^{2i\pi/12}$, l'élément $\omega^8 = e^{4i\pi/3}$ est d'ordre $12/\operatorname{pgcd}(8, 12) = 3$.
- La réciproque de Lagrange est fausse : le groupe alterné $A_4$ (voir [[groupe-symetrique]]), de cardinal $12$, n'a pas de sous-groupe de cardinal $6$.
- Dans $(\mathbb{C}^*, \times)$, $2$ est d'ordre infini et $i$ est d'ordre $4$.

## Erreurs classiques

- Déduire de $x^k = e$ que l'ordre de $x$ est $k$ : on obtient seulement que l'ordre divise $k$.
- Croire que pour tout diviseur $d$ de $|G|$ il existe un élément (ou un sous-groupe) d'ordre $d$.
- Appliquer Lagrange à un groupe infini.

## À l'oral

Bac+3 et bac+5 : le corollaire 4 appliqué au groupe $(\mathbb{Z}/p\mathbb{Z})^\times$ redonne le [[petit-theoreme-fermat]], et, appliqué à $(\mathbb{Z}/n\mathbb{Z})^\times$, le théorème d'Euler (voir [[indicatrice-euler]]) : bon fil conducteur pour la leçon 08. Ouvre sur [[groupes-cycliques]].
