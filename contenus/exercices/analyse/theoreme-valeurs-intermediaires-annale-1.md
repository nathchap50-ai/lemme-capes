---
id: theoreme-valeurs-intermediaires-annale-1
type: annale-question
titre: "Polynôme de degré impair"
notions: [theoreme-valeurs-intermediaires]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [polynome-impair-tend-vers-plus-infini]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+3, première épreuve écrite, exercice 1 (vrai/faux), assertion 4"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19731/download
page: 2
---

## Énoncé
Pour un polynôme $P \in \mathbb{R}[X]$, on note encore $P$ la fonction polynomiale $x \mapsto P(x)$ définie sur $\mathbb{R}$.

L'assertion suivante est-elle vraie ou fausse ? Justifie.

« Si $P \in \mathbb{R}[X]$ est de degré impair, alors il existe $x \in \mathbb{R}$ tel que $P(x) = 0$. »

## Indices
1. Écris $P = \sum_{k=0}^{n} a_k X^k$ avec $n$ impair et $a_n \neq 0$, et compare $P(x)$ à $a_n x^n$ quand $|x|$ est grand.
2. Factorise : $P(x) = a_n x^n \big(1 + \varepsilon(x)\big)$ pour $x \neq 0$, avec $\varepsilon(x) \to 0$ en $\pm\infty$.
3. Ne suppose pas $a_n > 0$ : montre que $P(A)$ et $P(-A)$ sont de signes opposés pour $A$ assez grand, quel que soit le signe de $a_n$.

## Étape clé
Obtenir deux réels où $P$ prend des valeurs de signes opposés, sans supposer que le coefficient dominant est positif.

## Corrigé
**Vrai.** Soit $P = \sum_{k=0}^{n} a_k X^k$ avec $n$ impair et $a_n \neq 0$. Pour $x \neq 0$,
$$
P(x) = a_n x^n \big(1 + \varepsilon(x)\big), \qquad \varepsilon(x) = \sum_{k=0}^{n-1} \frac{a_k}{a_n} x^{k-n}.
$$
Chaque terme de $\varepsilon(x)$ contient une puissance strictement négative de $x$, donc $\varepsilon(x) \to 0$ quand $x \to +\infty$ et quand $x \to -\infty$. Il existe donc $A > 0$ tel que $|\varepsilon(x)| \leq \frac12$ pour $|x| \geq A$ ; pour de tels $x$, $1 + \varepsilon(x) > 0$ et $P(x)$ a le signe de $a_n x^n$.

Comme $n$ est impair, $(-A)^n = -A^n$ : $P(A)$ a le signe de $a_n$ et $P(-A)$ celui de $-a_n$. Ainsi $P(-A)$ et $P(A)$ sont non nuls et de signes opposés.

La fonction $P$ est polynomiale, donc continue sur l'intervalle $[-A,A]$, et $0$ est compris entre $P(-A)$ et $P(A)$. D'après le théorème des valeurs intermédiaires, il existe $x \in [-A,A]$ tel que $P(x) = 0$.

## Erreurs fréquentes
- Écrire « $P$ tend vers $+\infty$ en $+\infty$ et vers $-\infty$ en $-\infty$ » : c'est faux si $a_n < 0$. Le rapport du jury de la session 2026 (voie bac+3) relève cette erreur.
- Vérifier l'assertion sur un exemple ($x^3$) : un exemple ne démontre pas une assertion universelle.
- Appliquer le théorème « entre $-\infty$ et $+\infty$ » sans exhiber de segment : la version avec limites doit être justifiée, ou il faut se ramener à un segment comme ci-dessus.
- Oublier de mentionner la continuité de $P$.
