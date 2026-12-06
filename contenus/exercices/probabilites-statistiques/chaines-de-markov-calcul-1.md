---
id: chaines-de-markov-calcul-1
type: calcul
titre: "Une chaîne à deux états à long terme"
notions: [chaines-de-markov]
geste: appliquer
difficulte: 2
duree: 15
profils: []
confusions: [markov-convention-matrice]
reponse: '\frac{3}{5}'
origine: lemme
relecture: a-relire
---

## Énoncé
Un abonné est chaque mois satisfait (état $1$) ou insatisfait (état $2$). Un abonné satisfait devient insatisfait le mois suivant avec probabilité $0{,}2$ ; un insatisfait redevient satisfait avec probabilité $0{,}3$. On note $p_n$ la probabilité qu'il soit satisfait le mois $n$.

1. Écris la matrice de transition $P$ et montre que $p_{n+1}=0{,}5\,p_n+0{,}3$.
2. Détermine la limite de $p_n$.

## Indices
1. $p_{n+1}=0{,}8\,p_n+0{,}3\,(1-p_n)$ par les probabilités totales.
2. Suite arithmético-géométrique : cherche le point fixe $\ell$, puis étudie $p_n-\ell$.

## Étape clé
Appliquer la formule des probabilités totales avec le système complet (satisfait, insatisfait) au mois $n$.

## Corrigé
**1.** $P=\begin{pmatrix}0{,}8&0{,}2\\0{,}3&0{,}7\end{pmatrix}$ (lignes de somme $1$). Avec le système complet formé des événements « satisfait le mois $n$ » et « insatisfait le mois $n$ » (si l'un est de probabilité nulle, le terme correspondant est nul),
$$
p_{n+1}=0{,}8\,p_n+0{,}3\,(1-p_n)=0{,}5\,p_n+0{,}3.
$$

**2.** Le point fixe vérifie $\ell=0{,}5\ell+0{,}3$, soit $\ell=0{,}6$. Alors $p_{n+1}-0{,}6=0{,}5\,(p_n-0{,}6)$, donc $p_n-0{,}6=0{,}5^n(p_0-0{,}6)$, qui tend vers $0$ car $|0{,}5|<1$. Ainsi $p_n\to\frac35$, quelle que soit la situation initiale.

On retrouve la loi invariante de la chaîne à deux états, $\left(\frac{b}{a+b},\frac{a}{a+b}\right)=\left(\frac{0{,}3}{0{,}5},\frac{0{,}2}{0{,}5}\right)=\left(\frac35,\frac25\right)$.

## Erreurs fréquentes
- Écrire $p_{n+1}=0{,}8\,p_n+0{,}2\,(1-p_n)$ en lisant la matrice par colonnes.
