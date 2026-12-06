---
id: droites-plans-espace
titre: "Droites et plans de l'espace"
domaine: geometrie
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[vecteurs-plan]]"]
ouvre_sur: ["[[representations-parametriques-espace]]", "[[produit-scalaire-espace]]"]
voir_aussi: ["[[alignement-intersection]]", "[[solides-espace]]"]
origine: lemme
relecture: a-relire
---

## Définition

Dans l'espace (affine réel de dimension $3$) :

- une **droite** est déterminée par un point $A$ et un vecteur directeur $\vec u\neq\vec 0$ : $\mathcal{D}=\{M \mid \overrightarrow{AM}\text{ colinéaire à }\vec u\}$ ;
- un **plan** est déterminé par un point $A$ et deux vecteurs $\vec u,\vec v$ **non colinéaires** : $\mathcal{P}=\{M \mid \exists (s,t)\in\mathbb{R}^2,\ \overrightarrow{AM}=s\vec u+t\vec v\}$ ; sa direction est $\mathrm{Vect}(\vec u,\vec v)$.

Trois vecteurs sont **coplanaires** si l'un est combinaison linéaire des deux autres ; trois vecteurs non coplanaires forment une base de l'espace vectoriel.

## Énoncé

1. **Positions relatives de deux droites** : coplanaires (sécantes en un point, ou parallèles, éventuellement confondues) ou **non coplanaires**.
2. **Droite et plan** : la droite $(A,\vec u)$ est parallèle au plan de direction $\mathrm{Vect}(\vec v,\vec w)$ si et seulement si $\vec u$, $\vec v$, $\vec w$ sont coplanaires ; elle est alors incluse dans le plan ou disjointe de lui. Sinon, elle le coupe en un unique point.
3. **Deux plans** : parallèles (même direction : confondus ou disjoints) ou sécants selon une droite.
4. **Critères usuels.**
   - Si un plan $\mathcal{P}$ contient deux droites sécantes respectivement parallèles à deux droites d'un plan $\mathcal{Q}$, alors $\mathcal{P}$ et $\mathcal{Q}$ sont parallèles.
   - Si deux plans parallèles sont coupés par un troisième plan, les deux droites d'intersection sont parallèles.
   - **Théorème du toit** : si $\mathcal{D}_1\subset\mathcal{P}_1$ et $\mathcal{D}_2\subset\mathcal{P}_2$ sont deux droites parallèles et si $\mathcal{P}_1$ et $\mathcal{P}_2$ sont sécants selon une droite $\Delta$, alors $\Delta$ est parallèle à $\mathcal{D}_1$ et $\mathcal{D}_2$.

En terminale (spécialité), ces notions sont reprises avec les vecteurs de l'espace, les bases et les repères ; les représentations paramétriques et équations cartésiennes sont traitées dans [[representations-parametriques-espace]].

## Exemples et contre-exemples

- Dans un cube $ABCDEFGH$ (face $ABCD$ en bas, $E$ au-dessus de $A$), les droites $(AB)$ et $(CG)$ sont non coplanaires : elles ne sont ni sécantes ni parallèles.
- Dans ce cube, les plans $(ABF)$ et $(DCG)$ sont parallèles (faces opposées) ; le plan $(ACG)$ les coupe selon $(AE)$ et $(CG)$, qui sont bien parallèles.
- Une droite parallèle à une droite d'un plan est parallèle au plan, mais deux droites parallèles à un même plan ne sont pas forcément parallèles entre elles : $(EF)$ et $(FG)$ sont toutes deux parallèles au plan $(ABC)$.

## Erreurs classiques

- Croire que deux droites non parallèles de l'espace sont sécantes.
- Penser que deux droites orthogonales à une même droite sont parallèles (vrai dans le plan, faux dans l'espace).
- Décrire un plan avec deux vecteurs colinéaires.

## À l'oral

Leçon 13 (droites et plans de l'espace) et leçon 23 (intersection).
