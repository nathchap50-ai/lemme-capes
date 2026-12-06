---
id: similitudes
titre: "Similitudes du plan"
domaine: geometrie
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[isometries-affines-plan]]", "[[complexes-geometrie]]"]
ouvre_sur: []
voir_aussi: ["[[transformations-du-plan]]", "[[applications-affines]]", "[[theoreme-thales]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $\mathcal{P}$ un plan affine euclidien orienté et $k>0$. Une **similitude de rapport $k$** est une application $f:\mathcal{P}\to\mathcal{P}$ telle que $f(M)f(N)=k\,MN$ pour tous $M,N$. Les similitudes de rapport $1$ sont les isométries. Une similitude est **directe** si elle conserve les angles orientés, **indirecte** si elle les change en leurs opposés.

## Énoncé

1. **Structure.** Toute similitude de rapport $k$ est la composée d'une homothétie de rapport $k$ et d'une isométrie ; elle est affine et bijective, et sa partie linéaire est $k$ fois une isométrie vectorielle. Les similitudes forment un groupe, les similitudes directes un sous-groupe distingué d'indice $2$.
2. **Écriture complexe** (repère orthonormé direct) : les similitudes directes sont les applications $z\mapsto az+b$, les similitudes indirectes les $z\mapsto a\bar z+b$, avec $a\in\mathbb{C}^*$, $b\in\mathbb{C}$ ; le rapport est $|a|$ (voir [[complexes-geometrie]]).
3. **Similitude directe** $z\mapsto az+b$ : si $a=1$, c'est une translation ; si $a\neq1$, elle a un unique point fixe $\Omega$ d'affixe $\omega=\frac{b}{1-a}$, et elle est la composée commutative de la rotation de centre $\Omega$ et d'angle $\arg a$ et de l'homothétie de centre $\Omega$ et de rapport $|a|$ : $z-\omega\mapsto a(z-\omega)$.
4. **Similitude indirecte** de rapport $k\neq1$ : elle a un unique point fixe $\Omega$ et s'écrit $h(\Omega,k)\circ s_{\mathcal{D}}$ avec $\mathcal{D}$ une droite passant par $\Omega$ (composée commutative). Pour $k=1$, c'est une réflexion ou une symétrie glissée (voir [[isometries-affines-plan]]).
5. **Détermination.** Si $A\neq B$ et $A'\neq B'$, il existe une unique similitude directe et une unique similitude indirecte envoyant $A$ sur $A'$ et $B$ sur $B'$.
6. **Propriétés conservées** : alignement, parallélisme, orthogonalité, milieux, angles géométriques, rapports de longueurs ; les aires sont multipliées par $k^2$.

## Exemples et contre-exemples

- $f(z)=(1+i)z+1$ : rapport $\sqrt2$, angle $\frac\pi4$, centre $\omega=\frac{1}{1-(1+i)}=\frac{1}{-i}=i$ ; on vérifie $f(i)=(1+i)i+1=i$.
- L'homothétie de rapport $-2$ est une similitude directe de rapport $2$ et d'angle $\pi$, pas de rapport $-2$ (le rapport d'une similitude est positif).
- $z\mapsto\bar z+1$ est une similitude indirecte de rapport $1$ sans point fixe : l'hypothèse $k\neq1$ est nécessaire dans le point 4.

## Erreurs classiques

- Donner un rapport négatif à une similitude.
- Calculer le centre d'une similitude indirecte en résolvant $\omega=a\omega+b$ au lieu de $\omega=a\bar\omega+b$.
- Oublier qu'une translation est une similitude directe sans centre.

## À l'oral

Programme spécifique bac+5 (groupe des similitudes) ; à rattacher aux leçons 10 (complexes et géométrie) et 20 (proportionnalité et géométrie).
