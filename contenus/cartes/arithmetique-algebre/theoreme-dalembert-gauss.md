---
notions: [theoreme-dalembert-gauss]
origine: lemme
relecture: a-relire
---

## Énonce le théorème de d'Alembert-Gauss {#enonce}
Tout polynôme $P \in \mathbb{C}[X]$ **non constant** admet au moins une racine dans $\mathbb{C}$ : $\mathbb{C}$ est algébriquement clos.

## Forme « scindée » du théorème {#scinde}
Tout $P \in \mathbb{C}[X]$ de degré $n \geq 1$ s'écrit $a_n \prod_{i=1}^{n} (X - x_i)$ : il a exactement $n$ racines comptées avec multiplicité.

## Idée de la preuve analytique {#preuve}
$|P(z)| \to +\infty$ quand $|z| \to +\infty$, donc $|P|$ atteint un minimum sur $\mathbb{C}$ ; s'il était non nul, un développement local donnerait une valeur plus petite (lemme de d'Alembert).

## Le théorème vaut-il sur $\mathbb{R}$ ? {#reel}
Non : $X^2 + 1$ n'a pas de racine réelle. Mais un polynôme réel de degré impair a une racine réelle.

## Le théorème donne-t-il les racines ? {#existence}
Non, c'est un résultat d'existence ; en degré $\geq 5$, il n'y a pas en général de formule par radicaux.

## Une conséquence en algèbre linéaire {#valeur-propre}
Toute matrice $M \in \mathcal{M}_n(\mathbb{C})$ ($n \geq 1$) a une valeur propre : $\lambda \mapsto \det(\lambda I_n - M)$ est polynomiale de degré $n \geq 1$, donc s'annule en un $\lambda \in \mathbb{C}$.
