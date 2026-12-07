---
id: series-alternees-critique-1
type: critique
titre: "ln 2 = 0 ? Séparer une série semi-convergente"
notions: [series-alternees]
utilise: [comparaison-serie-integrale]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: []
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat « calcule » la somme $S = \displaystyle\sum_{n=1}^{+\infty} \frac{(-1)^{n+1}}{n}$. Repère la première ligne fausse, explique pourquoi, puis calcule $S$ correctement à partir des sommes partielles.

## Raisonnement
1. La série converge par le critère spécial des séries alternées : $\left(\frac1n\right)$ décroît vers $0$.
2. En séparant les termes d'indice impair et d'indice pair, $S = \displaystyle\sum_{k=1}^{+\infty} \frac{1}{2k-1} - \sum_{k=1}^{+\infty} \frac{1}{2k}$.
3. Or $\displaystyle\sum_{k=1}^{+\infty} \frac{1}{2k-1} = \sum_{n=1}^{+\infty} \frac1n - \sum_{k=1}^{+\infty} \frac{1}{2k}$.
4. Donc $S = \displaystyle\sum_{n=1}^{+\infty} \frac1n - 2\sum_{k=1}^{+\infty} \frac{1}{2k} = \sum_{n=1}^{+\infty} \frac1n - \sum_{k=1}^{+\infty} \frac1k = 0$.

## Indices
1. Les séries $\sum \frac{1}{2k-1}$ et $\sum \frac{1}{2k}$ convergent-elles ?
2. Le critère spécial donne un encadrement de $S$ par deux sommes partielles consécutives : la conclusion est-elle plausible ?
3. Écris $S_{2N}$ à l'aide des sommes harmoniques $H_m = \sum_{n=1}^{m} \frac1n$, et utilise $H_m - \ln m \to \gamma$.

## Étape clé
La linéarité ne s'applique qu'à des séries convergentes ; on ne manipule donc que des sommes **finies** : $S_{2N} = H_{2N} - H_N$, qui tend vers $\ln 2$.

## Corrigé
**La ligne 2 est la première fausse.** La ligne 1 est juste. La ligne 2 écrit $S$ comme différence de deux séries, $\sum \frac{1}{2k-1}$ et $\sum \frac{1}{2k}$, qui **divergent** toutes deux (termes positifs équivalents à $\frac{1}{2k}$). La règle $\sum (u_n - v_n) = \sum u_n - \sum v_n$ suppose les deux séries convergentes : ici elle produit une forme $\infty - \infty$, et les lignes 3 et 4 calculent avec des sommes infinies comme si c'étaient des nombres.

La conclusion est d'ailleurs impossible : le critère spécial donne $S_2 \leq S \leq S_1$, soit $\frac12 \leq S \leq 1$.

**Calcul correct.** Notons $S_m = \sum_{n=1}^{m} \frac{(-1)^{n+1}}{n}$ et $H_m = \sum_{n=1}^{m} \frac1n$. Sur des sommes finies, la séparation est légitime :
$$
S_{2N} = \sum_{n=1}^{2N} \frac1n - 2\sum_{k=1}^{N} \frac{1}{2k} = H_{2N} - H_N .
$$
Comme $H_m - \ln m \to \gamma$ (comparaison série-intégrale),
$$
S_{2N} = (H_{2N} - \ln(2N)) - (H_N - \ln N) + \ln 2 \xrightarrow[N\to+\infty]{} \gamma - \gamma + \ln 2 = \ln 2 .
$$
Et $S_{2N+1} = S_{2N} + \frac{1}{2N+1} \to \ln 2$. Les deux suites extraites $(S_{2N})$ et $(S_{2N+1})$ ont la même limite, donc $S = \ln 2$.

## Erreurs fréquentes
- Accuser seulement la ligne 4 : l'erreur est commise dès la ligne 2.
- Croire que « regrouper » ou « séparer » des termes est toujours permis : regrouper des termes consécutifs d'une série convergente est permis, séparer une série en deux séries divergentes ne l'est pas.
- Conclure $S = \ln 2$ à partir de $S_{2N} \to \ln 2$ seulement, sans traiter les sommes partielles d'indice impair (ou sans invoquer la convergence de la ligne 1).
