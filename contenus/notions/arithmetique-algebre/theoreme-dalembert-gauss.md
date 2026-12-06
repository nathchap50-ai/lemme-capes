---
id: theoreme-dalembert-gauss
titre: "Théorème de d'Alembert-Gauss"
domaine: arithmetique-algebre
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[racines-multiplicite]]"]
ouvre_sur: ["[[factorisation-r-c]]", "[[trigonalisation]]"]
voir_aussi: ["[[relations-coefficients-racines]]", "[[bornes-atteintes]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

**Théorème de d'Alembert-Gauss.** Tout polynôme $P \in \mathbb{C}[X]$ non constant admet au moins une racine dans $\mathbb{C}$. On dit que $\mathbb{C}$ est **algébriquement clos**.

**Formes équivalentes.**

- Tout $P \in \mathbb{C}[X]$ de degré $n \geq 1$ est **scindé** : $P = a_n \prod_{i=1}^{n} (X - x_i)$, avec $x_1, \dots, x_n \in \mathbb{C}$ (récurrence sur $n$ en factorisant par $X - x_1$).
- Les polynômes irréductibles de $\mathbb{C}[X]$ sont ceux de degré $1$.
- Tout $P \in \mathbb{C}[X]$ de degré $n \geq 1$ a exactement $n$ racines comptées avec multiplicité.

## Idée de preuve (analytique)

$|P(z)| \to +\infty$ quand $|z| \to +\infty$, donc $z \mapsto |P(z)|$ atteint un minimum sur $\mathbb{C}$ (continuité et compacité d'un disque fermé, voir [[bornes-atteintes]]). Si ce minimum, atteint en $z_0$, était non nul, un développement de $P$ au voisinage de $z_0$ fournirait un point où $|P|$ est plus petit (lemme de d'Alembert) : contradiction. En licence, ce théorème est souvent admis ; il faut au moins savoir l'énoncer précisément.

## Exemples et contre-exemples

- $X^4 + 1 = (X - e^{i\pi/4})(X - e^{3i\pi/4})(X - e^{5i\pi/4})(X - e^{7i\pi/4})$.
- Faux sur $\mathbb{R}$ : $X^2 + 1$ n'a pas de racine réelle. Mais tout polynôme réel de degré **impair** a une racine réelle (par le [[theoreme-valeurs-intermediaires]]).
- Le théorème est un résultat d'existence : pour un degré $\geq 5$, il n'existe pas en général de formule par radicaux.

## Erreurs classiques

- Énoncer « tout polynôme a une racine » sans « non constant » ou sans préciser $\mathbb{C}$.
- Croire que le théorème donne les racines ou une méthode pour les calculer.
- Confondre « $n$ racines comptées avec multiplicité » et « $n$ racines distinctes ».

## À l'oral

Bac+3 et bac+5 : clé de la [[factorisation-r-c]] et de la [[trigonalisation]] des matrices complexes. Pour la leçon 43 (approche historique), l'histoire des démonstrations, de d'Alembert (1746) à Gauss (1799), et la question des équations résolubles par radicaux fournissent un bon fil.
