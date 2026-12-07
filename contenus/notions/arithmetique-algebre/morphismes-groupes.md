---
id: morphismes-groupes
titre: "Morphismes de groupes"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[groupes-sous-groupes]]"]
ouvre_sur: ["[[ordre-element-lagrange]]"]
voir_aussi: ["[[groupe-symetrique]]", "[[determinant]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $(G, *)$ et $(G', \cdot)$ deux groupes de neutres $e$ et $e'$. Une application $f : G \to G'$ est un **morphisme de groupes** si
$$
f(x * y) = f(x) \cdot f(y) \quad \text{pour tous } x, y \in G.
$$
Un morphisme bijectif est un **isomorphisme** ; sa réciproque est alors un morphisme. Un morphisme de $G$ dans $G$ est un endomorphisme, un isomorphisme de $G$ sur $G$ un automorphisme.

## Énoncé

Soit $f : G \to G'$ un morphisme de groupes.

1. $f(e) = e'$ et $f(x^{-1}) = f(x)^{-1}$ pour tout $x \in G$.
2. L'image d'un sous-groupe de $G$ est un sous-groupe de $G'$ ; l'image réciproque d'un sous-groupe de $G'$ est un sous-groupe de $G$.
3. Le **noyau** $\operatorname{Ker} f = \{x \in G,\ f(x) = e'\}$ est un sous-groupe de $G$, et l'**image** $\operatorname{Im} f = f(G)$ un sous-groupe de $G'$.
4. $f$ est injectif si et seulement si $\operatorname{Ker} f = \{e\}$, car $f(x) = f(y) \iff x * y^{-1} \in \operatorname{Ker} f$.

## Exemples et contre-exemples

- $\exp : (\mathbb{R}, +) \to (\mathbb{R}_+^*, \times)$ est un isomorphisme, de réciproque $\ln$.
- $z \mapsto |z|$ de $(\mathbb{C}^*, \times)$ dans $(\mathbb{R}_+^*, \times)$ est un morphisme surjectif de noyau $\mathbb{U}$.
- Plus loin : $\det : (GL_n(\mathbb{K}), \times) \to (\mathbb{K}^*, \times)$ est un morphisme surjectif, de noyau $SL_n(\mathbb{K})$ ([[determinant]]).
- $\theta \mapsto e^{i\theta}$ de $(\mathbb{R}, +)$ dans $(\mathbb{U}, \times)$ est un morphisme surjectif de noyau $2\pi\mathbb{Z}$.
- La signature $\varepsilon : S_n \to \{-1, 1\}$ est un morphisme (voir [[groupe-symetrique]]).
- $x \mapsto x + 1$ de $(\mathbb{Z}, +)$ dans lui-même n'est pas un morphisme : l'image de $0$ n'est pas $0$.

## Erreurs classiques

- Appliquer le critère du noyau à une application qui n'est pas un morphisme : $x \mapsto x^2$ sur $\mathbb{R}$ ne s'annule qu'en $0$ sans être injective.
- Oublier de préciser les lois : $x \mapsto 2x$ est un morphisme de $(\mathbb{R}, +)$ mais pas de $(\mathbb{R}^*, \times)$ dans lui-même.
- Croire qu'il suffit de vérifier $f(e) = e'$ pour avoir un morphisme.

## À l'oral

Bac+3 et bac+5 : notion de la partie « Groupes ». À l'oral, exp et ln, le déterminant et l'argument d'un complexe (leçon 09) fournissent des exemples parlants. Ouvre sur [[ordre-element-lagrange]] et prépare les [[groupes-cycliques]].
