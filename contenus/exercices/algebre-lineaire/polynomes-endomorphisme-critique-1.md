---
id: polynomes-endomorphisme-critique-1
type: critique
titre: "Une preuve trop rapide de Cayley-Hamilton"
notions: [polynomes-endomorphisme]
geste: verifier-hypotheses
difficulte: 3
duree: 15
profils: [capes-ext-bac3-2027]
confusions: [cayley-hamilton-substitution]
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat propose la preuve suivante du théorème de Cayley-Hamilton. Trouve la ligne fausse et explique pourquoi.

## Raisonnement
1. Soit $A\in\mathcal{M}_n(\mathbb{K})$ ; par définition, $\chi_A(X)=\det(XI_n-A)$.
2. En remplaçant $X$ par $A$, on obtient $\chi_A(A)=\det(AI_n-A)$.
3. Or $AI_n-A=A-A=0$.
4. Donc $\det(AI_n-A)=\det 0=0$.
5. Ainsi $\chi_A(A)=0$.

## Indices
1. Quelle est la nature de $\chi_A(A)$ : un scalaire ou une matrice ? Et celle de $\det(AI_n-A)$ ?
2. Teste le même « raisonnement » avec la trace à la place du déterminant.

## Étape clé
$\chi_A(A)$ est une matrice de taille $n$, alors que $\det(\dots)$ est un scalaire : la ligne 2 identifie deux objets de natures différentes.

## Corrigé
**La ligne 2 est fausse.** $\chi_A(A)$ s'obtient en calculant d'abord le polynôme $\chi_A=\sum c_kX^k$, puis en posant $\sum c_kA^k$ : c'est une matrice. Remplacer $X$ par $A$ à l'intérieur du déterminant revient à échanger « évaluer en $A$ » et « calculer le déterminant », ce qui n'a aucune justification ; le résultat $\det 0=0$ est d'ailleurs un scalaire.

**Le même argument avec la trace donne un résultat faux.** Soit $Q(X)=\operatorname{tr}(XI_n-A)=nX-\operatorname{tr}A$. La « substitution » donnerait $Q(A)=\operatorname{tr}(A-A)=0$. Or, pour $n=2$ et $A=\operatorname{diag}(1,0)$, $Q(A)=2A-I_2=\operatorname{diag}(1,-1)\neq 0$.

Cayley-Hamilton est vrai, mais sa preuve demande un autre argument (il est admis au programme).

## Erreurs fréquentes
- Désigner la ligne 4 : $\det 0=0$ est juste ; l'erreur est avant.
