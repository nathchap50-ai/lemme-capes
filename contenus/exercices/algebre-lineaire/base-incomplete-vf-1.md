---
id: base-incomplete-vf-1
type: vrai-faux
titre: "Compléter avec la base canonique"
notions: [base-incomplete]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: vrai
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux : si $(u,v)$ est une famille libre de $\mathbb{R}^3$, alors l'un au moins des vecteurs $e_1=(1,0,0)$, $e_2=(0,1,0)$, $e_3=(0,0,1)$ complète $(u,v)$ en une base de $\mathbb{R}^3$.

## Indices
1. Sous quelle condition $(u,v,e_i)$ est-elle une base ?
2. Que se passerait-il si $e_1$, $e_2$ et $e_3$ étaient tous les trois dans $\operatorname{Vect}(u,v)$ ?

## Étape clé
Raisonner par l'absurde : un plan qui contiendrait les trois vecteurs de la base canonique contiendrait $\mathbb{R}^3$.

## Corrigé
**Vrai.** Notons $P=\operatorname{Vect}(u,v)$, de dimension $2$. Pour $i\in\{1,2,3\}$, si $e_i\notin P$, la famille $(u,v,e_i)$ est libre (on ajoute à une famille libre un vecteur hors du sous-espace qu'elle engendre) et a $3$ éléments : c'est une base de $\mathbb{R}^3$.

Si au contraire $e_1,e_2,e_3\in P$, alors $\mathbb{R}^3=\operatorname{Vect}(e_1,e_2,e_3)\subset P$, d'où $3\leq\dim P=2$ : absurde. Donc au moins un $e_i$ n'est pas dans $P$ et convient.

C'est un cas particulier du théorème de la base incomplète, avec la base canonique comme famille génératrice.

## Erreurs fréquentes
- Croire que $e_3$ convient toujours : si $u=(1,0,1)$ et $v=(0,0,1)$, alors $e_3\in P$ ; c'est $e_2$ qui convient.
