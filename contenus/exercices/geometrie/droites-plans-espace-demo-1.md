---
id: droites-plans-espace-demo-1
type: demonstration
titre: "Le théorème du toit"
notions: [droites-plans-espace]
utilise: [formule-grassmann]
geste: rediger-preuve
difficulte: 3
duree: 20
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $\mathcal{P}_1$ et $\mathcal{P}_2$ deux plans sécants selon une droite $\Delta$, et $\mathcal{D}_1\subset\mathcal{P}_1$, $\mathcal{D}_2\subset\mathcal{P}_2$ deux droites parallèles. Démontre que $\Delta$ est parallèle à $\mathcal{D}_1$ (et donc à $\mathcal{D}_2$).

## Indices
1. Note $\vec u$ un vecteur directeur commun à $\mathcal{D}_1$ et $\mathcal{D}_2$, et $P_1$, $P_2$ les directions (plans vectoriels) de $\mathcal{P}_1$ et $\mathcal{P}_2$.
2. Montre que la direction de $\Delta$ est $P_1\cap P_2$.
3. Utilise la formule des dimensions pour $P_1\cap P_2$.

## Étape clé
$\vec u\in P_1\cap P_2$, et $P_1\cap P_2$ est une droite vectorielle.

## Corrigé
Soit $\vec u$ un vecteur directeur de $\mathcal{D}_1$ ; comme $\mathcal{D}_2\parallel\mathcal{D}_1$, il dirige aussi $\mathcal{D}_2$. Puisque $\mathcal{D}_1\subset\mathcal{P}_1$, $\vec u\in P_1$ ; de même $\vec u\in P_2$. Donc $\vec u\in P_1\cap P_2$.

**Direction de $\Delta$.** Soit $A\in\Delta$. Pour $M\in\Delta$, $\overrightarrow{AM}$ est dans $P_1$ (car $A,M\in\mathcal{P}_1$) et dans $P_2$ : la direction de $\Delta$ est contenue dans $P_1\cap P_2$.

**Dimension de $P_1\cap P_2$.** Les plans $\mathcal{P}_1$ et $\mathcal{P}_2$ sont sécants selon une droite, donc distincts et non parallèles : $P_1\neq P_2$. Alors $P_1+P_2$ contient strictement $P_1$, donc est de dimension $3$, et
$$
\dim(P_1\cap P_2)=\dim P_1+\dim P_2-\dim(P_1+P_2)=2+2-3=1.
$$

**Conclusion.** La direction de $\Delta$, droite vectorielle, est contenue dans la droite vectorielle $P_1\cap P_2$ : elles sont égales. Comme $\vec u$ est un vecteur non nul de $P_1\cap P_2$, il dirige $\Delta$. Donc $\Delta\parallel\mathcal{D}_1\parallel\mathcal{D}_2$.

## Erreurs fréquentes
- Affirmer que $\Delta$ est « la seule droite possible » sans argument de dimension.
- Oublier de justifier que $P_1\neq P_2$, ce qui exclut des plans parallèles.
