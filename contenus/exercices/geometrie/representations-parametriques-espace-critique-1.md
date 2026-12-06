---
id: representations-parametriques-espace-critique-1
type: critique
titre: "Deux droites déclarées disjointes"
notions: [representations-parametriques-espace]
geste: verifier-hypotheses
difficulte: 2
duree: 12
profils: []
confusions: [meme-parametre-pour-deux-droites]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève étudie l'intersection de deux droites de l'espace. Trouve la ligne fautive, puis détermine correctement leur intersection.

## Raisonnement
1. $\mathcal{D}_1:x=1+t,\ y=2t,\ z=3-t$ et $\mathcal{D}_2:x=t,\ y=4-t,\ z=2t-2$, avec $t\in\mathbb{R}$.
2. Un point commun vérifie $1+t=t$, $2t=4-t$ et $3-t=2t-2$.
3. La première équation donne $1=0$ : le système n'a pas de solution.
4. Donc $\mathcal{D}_1$ et $\mathcal{D}_2$ n'ont aucun point commun.

## Indices
1. Un point commun aux deux droites a-t-il forcément le même paramètre sur chacune ?
2. Renomme le paramètre de $\mathcal{D}_2$.

## Étape clé
Utiliser deux paramètres indépendants $t$ et $s$.

## Corrigé
La ligne 1 est correcte : le nom du paramètre est muet dans chaque représentation. **La ligne 2 est fausse** : elle impose la même valeur du paramètre sur les deux droites, ce que rien ne justifie.

Avec $\mathcal{D}_2:x=s,\ y=4-s,\ z=2s-2$, un point commun vérifie
$$
1+t=s,\qquad 2t=4-s,\qquad 3-t=2s-2.
$$
Les deux premières donnent $2t=3-t$, soit $t=1$ et $s=2$. La troisième est vérifiée : $3-1=2=2\times 2-2$. Les droites sont sécantes au point $(2,2,2)$.

## Erreurs fréquentes
- Accuser la ligne 1 : écrire deux représentations avec la même lettre n'est pas faux en soi, c'est l'identification qui l'est.
- Oublier de vérifier la troisième équation, qui peut être incompatible (droites non coplanaires).
