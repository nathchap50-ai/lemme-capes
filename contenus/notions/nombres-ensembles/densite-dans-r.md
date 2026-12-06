---
id: densite-dans-r
titre: "Densité de Q et des irrationnels dans R"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[propriete-archimede-partie-entiere]]"]
ouvre_sur: []
voir_aussi: ["[[nombres-irrationnels]]", "[[nombres-decimaux-approximations]]", "[[caracterisation-sequentielle]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une partie $D$ de $\mathbb{R}$ est **dense** dans $\mathbb{R}$ si elle rencontre tout intervalle ouvert non vide : pour tous réels $a < b$, $]a,b[ \cap D \neq \varnothing$.

Formulation équivalente : tout réel est limite d'une suite d'éléments de $D$ (voir [[caracterisation-sequentielle]]).

## Énoncé

1. $\mathbb{Q}$ est dense dans $\mathbb{R}$.
2. $\mathbb{R} \setminus \mathbb{Q}$ est dense dans $\mathbb{R}$.
3. L'ensemble $\mathbb{D}$ des nombres décimaux est dense dans $\mathbb{R}$ ; plus précisément, pour tout réel $x$, la suite $\left(\frac{\lfloor 10^n x \rfloor}{10^n}\right)_{n \in \mathbb{N}}$ de décimaux converge vers $x$ (voir [[nombres-decimaux-approximations]]).

**Preuve de 1.** Soient $a < b$. Par la [[propriete-archimede-partie-entiere|propriété d'Archimède]], il existe $q \in \mathbb{N}^*$ tel que $q(b - a) > 1$. Posons $p = \lfloor qa \rfloor + 1$. Alors $qa < p \leq qa + 1 < qb$, donc $a < \frac{p}{q} < b$.

**Preuve de 2.** On applique 1 à $]a - \sqrt{2},\ b - \sqrt{2}[$ : il contient un rationnel $r$, et $r + \sqrt{2} \in ]a,b[$ est irrationnel (sinon $\sqrt{2} = (r + \sqrt{2}) - r$ serait rationnel).

## Exemples et contre-exemples

- Conséquence : tout intervalle ouvert non vide contient une infinité de rationnels et une infinité d'irrationnels.
- $\mathbb{Z}$ n'est pas dense : $]0,1[ \cap \mathbb{Z} = \varnothing$.
- Une fonction continue sur $\mathbb{R}$ nulle sur $\mathbb{Q}$ est nulle sur $\mathbb{R}$ (par densité et caractérisation séquentielle de la continuité). L'hypothèse de continuité est indispensable : l'indicatrice de $\mathbb{R} \setminus \mathbb{Q}$ est nulle sur $\mathbb{Q}$ sans être nulle.

## Erreurs classiques

- Croire que « dense » signifie « contient tous les réels » ou « est infini » ($\mathbb{Z}$ est infini et non dense).
- Écrire « $\frac{a+b}{2}$ est rationnel » pour des réels $a, b$ quelconques : la moyenne de deux réels n'est pas un rationnel en général.
- Dans la preuve de 2, utiliser « rationnel + irrationnel est irrationnel » sans le justifier.

## À l'oral

Bac+3 : notion mise en jeu possible, avec démonstration attendue. Bac+5 : utile dans la leçon 28 pour l'approximation d'un réel par des suites de rationnels ou de décimaux.
