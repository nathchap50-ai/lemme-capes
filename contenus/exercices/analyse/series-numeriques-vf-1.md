---
id: series-numeriques-vf-1
type: vrai-faux
titre: "Termes consécutifs regroupés deux à deux"
notions: [series-numeriques]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: [terme-general-vers-zero-donc-converge]
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $(u_n)_{n\in\mathbb{N}}$ une suite réelle. Vrai ou faux : si la série $\sum(u_n+u_{n+1})$ converge, alors la série $\sum u_n$ converge.

Justifie ta réponse, puis cherche une hypothèse supplémentaire simple qui rend l'implication vraie.

## Indices
1. Cherche une suite pour laquelle $u_n+u_{n+1}$ est nul pour tout $n$.
2. $u_n=(-1)^n$ convient-elle ? Quelle est la nature de $\sum(-1)^n$ ?
3. Pour la seconde question, exprime $\sum_{n=0}^{N}(u_n+u_{n+1})$ à l'aide de $S_N=\sum_{k=0}^{N}u_k$ et de $u_{N+1}$.

## Étape clé
Penser que la convergence de $\sum(u_n+u_{n+1})$ entraîne $u_n\to0$ : elle entraîne seulement $u_n+u_{n+1}\to0$.

## Corrigé
**L'affirmation est fausse.** Prenons $u_n=(-1)^n$. Pour tout $n$, $u_n+u_{n+1}=(-1)^n-(-1)^n=0$, donc $\sum(u_n+u_{n+1})$ converge (de somme nulle). Mais $|u_n|=1$ ne tend pas vers $0$ : la série $\sum u_n$ diverge grossièrement.

**Hypothèse supplémentaire : $u_n\to0$.** Pour $N\in\mathbb{N}$, notons $T_N=\sum_{n=0}^{N}(u_n+u_{n+1})$. Alors

$$
T_N=\sum_{n=0}^{N}u_n+\sum_{n=1}^{N+1}u_n=S_N+(S_{N+1}-u_0)=2S_N+u_{N+1}-u_0 .
$$

Donc $S_N=\frac12\left(T_N-u_{N+1}+u_0\right)$. Si $(T_N)$ converge vers $T$ et si $u_n\to0$, alors $(S_N)$ converge vers $\frac{T+u_0}{2}$ : la série $\sum u_n$ converge.

**Réciproque.** Si $\sum u_n$ converge, de somme $S$, alors $\sum u_{n+1}$ converge, de somme $S-u_0$, et par linéarité $\sum(u_n+u_{n+1})$ converge, de somme $2S-u_0$.

## Erreurs fréquentes
- Répondre « vrai » en séparant $\sum(u_n+u_{n+1})$ en $\sum u_n+\sum u_{n+1}$ : la linéarité ne s'applique que si les deux séries convergent, ce qui est justement la question.
- Donner un contre-exemple sans vérifier que $\sum(u_n+u_{n+1})$ converge.
