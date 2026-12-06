---
id: formule-du-binome-demo-1
type: demonstration
titre: "Preuve de la formule du binôme par récurrence"
notions: [formule-du-binome]
geste: rediger-preuve
difficulte: 3
duree: 25
profils: []
confusions: [binome-newton-sans-commutation]
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $a$ et $b$ deux éléments d'un anneau tels que $ab=ba$. Démontre par récurrence sur $n\in\mathbb{N}$ que
$$
(a+b)^n=\sum_{k=0}^{n}\binom nk a^kb^{n-k}.
$$
Indique précisément où sert l'hypothèse $ab=ba$.

## Indices
1. Initialisation : pour $n=0$, les deux membres valent $1$ (avec la convention $x^0=1$).
2. Hérédité : écris $(a+b)^{n+1}=(a+b)(a+b)^n$ et distribue.
3. Dans la somme $\sum_k\binom nk a^{k+1}b^{n-k}$, pose $j=k+1$.
4. Regroupe les deux sommes pour $1\leq j\leq n$ et applique la relation de Pascal ; traite à part $j=0$ et $j=n+1$.

## Étape clé
La réindexation $j=k+1$ suivie du regroupement : c'est là que la relation de Pascal intervient et que les termes extrêmes doivent être isolés.

## Corrigé
Pour $n\in\mathbb{N}$, notons $\mathcal{H}_n$ : « $(a+b)^n=\sum_{k=0}^{n}\binom nk a^kb^{n-k}$ ».

**Initialisation.** $(a+b)^0=1$ et $\sum_{k=0}^{0}\binom0k a^kb^{0-k}=\binom00a^0b^0=1$. Donc $\mathcal{H}_0$ est vraie.

**Hérédité.** Supposons $\mathcal{H}_n$ vraie pour un $n\in\mathbb{N}$. Alors
$$
(a+b)^{n+1}=(a+b)\sum_{k=0}^{n}\binom nk a^kb^{n-k}=\sum_{k=0}^{n}\binom nk a^{k+1}b^{n-k}+\sum_{k=0}^{n}\binom nk\, b\,a^kb^{n-k}.
$$
Comme $ab=ba$, $b$ commute avec $a^k$, donc $b\,a^kb^{n-k}=a^kb^{n-k+1}$ : **c'est ici que sert l'hypothèse.** Dans la première somme, on pose $j=k+1$ :
$$
(a+b)^{n+1}=\sum_{j=1}^{n+1}\binom n{j-1}a^jb^{n+1-j}+\sum_{j=0}^{n}\binom nj a^jb^{n+1-j}.
$$
On isole le terme $j=n+1$ de la première somme ($a^{n+1}$) et le terme $j=0$ de la seconde ($b^{n+1}$) :
$$
(a+b)^{n+1}=a^{n+1}+\sum_{j=1}^{n}\left[\binom n{j-1}+\binom nj\right]a^jb^{n+1-j}+b^{n+1}.
$$
Pour $1\leq j\leq n$, la relation de Pascal donne $\binom n{j-1}+\binom nj=\binom{n+1}j$, et $a^{n+1}=\binom{n+1}{n+1}a^{n+1}b^0$, $b^{n+1}=\binom{n+1}0a^0b^{n+1}$. Donc
$$
(a+b)^{n+1}=\sum_{j=0}^{n+1}\binom{n+1}j a^jb^{n+1-j},
$$
c'est-à-dire $\mathcal{H}_{n+1}$.

**Conclusion.** Par récurrence, $\mathcal{H}_n$ est vraie pour tout $n\in\mathbb{N}$.

## Erreurs fréquentes
- Écrire $b\,a^kb^{n-k}=a^kb^{n-k+1}$ sans signaler l'usage de $ab=ba$.
- Appliquer Pascal pour $j=0$ ou $j=n+1$ sans convention sur $\binom{n}{-1}$ et $\binom{n}{n+1}$.
- Distribuer à droite dans un terme et à gauche dans l'autre sans le dire : dans un anneau non commutatif, l'ordre des facteurs compte.
