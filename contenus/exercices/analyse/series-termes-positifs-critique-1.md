---
id: series-termes-positifs-critique-1
type: critique
titre: "Une comparaison qui oublie le signe"
notions: [series-termes-positifs]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: [comparaison-sans-signe]
ligne_fautive: 5
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat étudie la nature de la série $\sum_{n\geq2}\ln\left(1-\dfrac1n\right)$. Repère la ligne fausse de son raisonnement, explique pourquoi elle est fausse et détermine la vraie nature de la série.

## Raisonnement
1. Pour $n\geq2$, $0<1-\frac1n<1$, donc $u_n=\ln\left(1-\frac1n\right)$ est bien défini.
2. Pour tout réel $x>-1$, $\ln(1+x)\leq x$, par concavité de $\ln$.
3. Avec $x=-\frac1n$, on obtient $u_n\leq-\frac1n\leq\frac{1}{n^2}$ pour tout $n\geq2$.
4. La série $\sum\frac1{n^2}$ converge (série de Riemann d'exposant $2>1$).
5. Par comparaison, la série $\sum u_n$ converge.

## Indices
1. Quel est le signe de $u_n$ ?
2. Le théorème de comparaison demande $0\leq u_n\leq v_n$. Est-ce le cas ici ?
3. Calcule directement la somme partielle $\sum_{k=2}^{n}\ln\left(1-\frac1k\right)$ en écrivant $1-\frac1k=\frac{k-1}{k}$.

## Étape clé
La ligne 5 applique un théorème sur les séries à termes positifs à une série dont tous les termes sont strictement négatifs.

## Corrigé
Les lignes 1 à 4 sont justes (à la ligne 3, $-\frac1n<0<\frac1{n^2}$).

**La ligne 5 est fausse.** Le théorème de comparaison suppose $0\leq u_n\leq v_n$. Or $u_n<0$ pour $n\geq2$ (logarithme d'un nombre de $]0,1[$). Une majoration par le terme d'une série convergente ne dit rien d'une série à termes négatifs : $-\frac1n\leq\frac1{n^2}$ alors que $\sum\left(-\frac1n\right)$ diverge.

**Réparation.** On étudie la série à termes positifs $\sum(-u_n)$. La ligne 3 donne $-u_n\geq\frac1n\geq0$. Comme $\sum\frac1n$ diverge, $\sum(-u_n)$ diverge par comparaison, donc $\sum u_n$ diverge aussi.

**Vérification directe.** Pour $n\geq2$,

$$
\sum_{k=2}^{n}\ln\left(1-\frac1k\right)=\sum_{k=2}^{n}\big(\ln(k-1)-\ln k\big)=\ln1-\ln n=-\ln n\xrightarrow[n\to+\infty]{}-\infty .
$$

La série diverge.

## Erreurs fréquentes
- Ne pas voir l'erreur parce que chaque inégalité écrite est juste : c'est l'hypothèse de signe du théorème qui manque.
- Corriger en disant « la série diverge car $u_n\to0$ » : la limite nulle du terme général ne permet aucune conclusion.
