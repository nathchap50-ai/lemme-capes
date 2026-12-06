---
id: sous-espaces-vectoriels-critique-1
type: critique
titre: "Des suites arithmético-géométriques"
notions: [sous-espaces-vectoriels]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: [sev-sans-vecteur-nul]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $F$ l'ensemble des suites réelles $u$ telles que $u_{n+1}=2u_n+1$ pour tout $n\in\mathbb{N}$. Un candidat affirme que $F$ est un sous-espace vectoriel de $\mathbb{R}^{\mathbb{N}}$. Trouve la ligne fausse et conclus.

## Raisonnement
1. Soient $u,v\in F$ et $\lambda\in\mathbb{R}$ ; on pose $w=\lambda u+v$.
2. Pour tout $n$, $w_{n+1}=\lambda u_{n+1}+v_{n+1}$.
3. Donc $w_{n+1}=\lambda(2u_n+1)+(2v_n+1)$.
4. Donc $w_{n+1}=2(\lambda u_n+v_n)+1=2w_n+1$, et $w\in F$.
5. Comme $F$ contient la suite constante égale à $-1$, $F$ est non vide : c'est un sous-espace de $\mathbb{R}^{\mathbb{N}}$.

## Indices
1. Développe soigneusement la ligne 3 : quel est le terme constant ?
2. La suite nulle est-elle dans $F$ ?

## Étape clé
Le terme constant de la ligne 3 vaut $\lambda+1$, et non $1$.

## Corrigé
**La ligne 4 est fausse.** En développant la ligne 3 :
$$
w_{n+1}=2(\lambda u_n+v_n)+\lambda+1=2w_n+(\lambda+1),
$$
qui n'est égal à $2w_n+1$ que si $\lambda=0$.

**Conclusion.** $F$ n'est pas un sous-espace : la suite nulle n'y est pas, car $0\neq 2\cdot 0+1$. On pouvait le voir d'emblée. La ligne 5 montre d'ailleurs le défaut de la méthode : « non vide » ne suffit que si l'on a vraiment prouvé la stabilité par combinaison linéaire.

**Ce qui est vrai.** L'ensemble des suites telles que $u_{n+1}=2u_n$ est un sous-espace (la droite engendrée par $(2^n)_{n}$), et $F$ est l'ensemble des $u$ telles que $u+1$ (la suite $(u_n+1)_n$) appartienne à ce sous-espace : $F$ est la droite affine des suites $u_n=2^n(u_0+1)-1$.

## Erreurs fréquentes
- Se contenter de « $F$ est non vide » : tester d'abord si la suite nulle est dans $F$ règle la question en une ligne.
- Développer trop vite $\lambda(2u_n+1)$ en $2\lambda u_n+1$.
