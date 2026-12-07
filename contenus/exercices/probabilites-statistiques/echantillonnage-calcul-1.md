---
id: echantillonnage-calcul-1
type: calcul
titre: "Taille d'échantillon, avec ou sans information sur la proportion"
notions: [echantillonnage]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: []
reponse: '12500\text{ ; }4500'
origine: lemme
relecture: a-relire
---

## Énoncé
Pour un caractère de proportion $p$ dans une population, on admet que la fréquence $F_n$ observée sur un échantillon de taille $n$ vérifie
$$
P\left(|F_n-p|<\frac{\sqrt5}{\sqrt n}\right)\geq 0{,}95\quad\text{pour tout }p.
$$
1. Quelle taille minimale $n$ faut-il pour que cet intervalle ait une demi-largeur au plus égale à $0{,}02$ ?
2. On sait désormais que $p\leq 0{,}1$, et l'on admet plus précisément que, pour tout $\delta>0$, $P\big(|F_n-p|<\delta\big)\geq 1-\frac{p(1-p)}{n\delta^2}$. Quelle taille d'échantillon suffit pour garantir $P\big(|F_n-p|<0{,}02\big)\geq 0{,}95$ pour tout $p\in[0;\,0{,}1]$ ?

## Indices
1. Résous $\frac{\sqrt5}{\sqrt n}\leq 0{,}02$.
2. Élève au carré : les deux membres sont positifs.
3. Pour la question 2, majore $p(1-p)$ sur $[0;\,0{,}1]$ : la fonction $p\mapsto p(1-p)$ est croissante sur $\left[0;\,\frac12\right]$.

## Étape clé
L'élévation au carré, licite car les deux membres sont positifs, qui donne $n\geq\frac{5}{0{,}0004}$.

## Corrigé
**1.** Les deux membres étant positifs,
$$
\frac{\sqrt5}{\sqrt n}\leq 0{,}02\iff\frac{5}{n}\leq 0{,}0004\iff n\geq\frac{5}{0{,}0004}=12\,500.
$$
Il faut un échantillon d'au moins $12\,500$ individus. Cette taille garantit le résultat pour tout $p$ ; elle est très prudente, car l'inégalité de Bienaymé-Tchebychev est grossière.

**2.** La fonction $p\mapsto p(1-p)$ est croissante sur $\left[0;\,\frac12\right]$, donc $p(1-p)\leq 0{,}1\times 0{,}9=0{,}09$ pour $p\in[0;\,0{,}1]$. Il suffit donc que
$$
\frac{0{,}09}{n\times 0{,}02^2}\leq 0{,}05\iff n\geq\frac{0{,}09}{0{,}05\times 0{,}0004}=4\,500.
$$
Un échantillon de $4\,500$ individus suffit : savoir que $p$ est petit divise la taille nécessaire par près de $3$. Cette taille est suffisante, pas forcément minimale, puisqu'elle repose encore sur une inégalité.

## Erreurs fréquentes
- Oublier d'élever $\sqrt5$ au carré et trouver $n\geq 5590$ environ.
