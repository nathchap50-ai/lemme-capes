---
id: diagonalisation
titre: "Diagonalisation"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[polynome-caracteristique]]", "[[somme-directe]]"]
ouvre_sur: ["[[systemes-differentiels-lineaires]]", "[[trigonalisation]]", "[[matrices-symetriques-reelles]]", "[[puissances-matrices]]"]
voir_aussi: ["[[matrices-equivalentes-semblables]]", "[[changement-de-base]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension finie $n\geq 1$. Un endomorphisme $f$ de $E$ est **diagonalisable** s'il existe une base de $E$ formée de vecteurs propres de $f$, c'est-à-dire une base dans laquelle la matrice de $f$ est diagonale.

Une matrice $A\in\mathcal{M}_n(\mathbb{K})$ est **diagonalisable** (sur $\mathbb{K}$) s'il existe $P\in GL_n(\mathbb{K})$ et $D\in\mathcal{M}_n(\mathbb{K})$ diagonale telles que $A=PDP^{-1}$. Les colonnes de $P$ sont alors des vecteurs propres de $A$, et le $j$-ième coefficient diagonal de $D$ est la valeur propre associée à la $j$-ième colonne de $P$.

## Énoncé

**Critères (conditions nécessaires et suffisantes).** Pour $f\in\mathcal{L}(E)$, avec $\dim E=n$, les propriétés suivantes sont équivalentes :
1. $f$ est diagonalisable ;
2. $E=\bigoplus_{\lambda\in\operatorname{Sp}(f)}E_\lambda(f)$ ;
3. $\sum_{\lambda\in\operatorname{Sp}(f)}\dim E_\lambda(f)=n$ ;
4. $\chi_f$ est **scindé** sur $\mathbb{K}$ et, pour toute valeur propre $\lambda$, $\dim E_\lambda(f)$ est égale à la multiplicité $m(\lambda)$ de $\lambda$ comme racine de $\chi_f$.

**Condition suffisante, non nécessaire.** Si $\chi_f$ est scindé sur $\mathbb{K}$ à racines simples, c'est-à-dire si $f$ a $n$ valeurs propres deux à deux distinctes, alors $f$ est diagonalisable, et chaque sous-espace propre est une droite. La réciproque est fausse : $I_n$ est diagonale avec une seule valeur propre.

L'équivalence de 2 et 3 repose sur le fait que la somme des sous-espaces propres est toujours directe ([[elements-propres]]) ; celle de 3 et 4 sur l'encadrement $1\leq\dim E_\lambda\leq m(\lambda)$ ([[polynome-caracteristique]]).

## Exemples et contre-exemples

- $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ : $\chi_A=X^2-4X+3=(X-1)(X-3)$, deux valeurs propres distinctes, donc $A$ est diagonalisable. On trouve $A\begin{pmatrix}1\\-1\end{pmatrix}=\begin{pmatrix}1\\-1\end{pmatrix}$ et $A\begin{pmatrix}1\\1\end{pmatrix}=3\begin{pmatrix}1\\1\end{pmatrix}$, d'où $A=PDP^{-1}$ avec $P=\begin{pmatrix}1&1\\-1&1\end{pmatrix}$ et $D=\operatorname{diag}(1,3)$.
- $T=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ n'est pas diagonalisable : $\chi_T=(X-1)^2$ est scindé, mais $\dim E_1=1<2=m(1)$. Plus généralement, une matrice nilpotente non nulle n'est jamais diagonalisable.
- $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ n'est pas diagonalisable sur $\mathbb{R}$ ($\chi_R=X^2+1$ n'est pas scindé sur $\mathbb{R}$) mais l'est sur $\mathbb{C}$ (deux valeurs propres distinctes $i$ et $-i$).

## Erreurs classiques

- Croire que « $n$ valeurs propres distinctes » est nécessaire : c'est seulement suffisant.
- Croire que « $\chi_f$ scindé » suffit : il faut aussi l'égalité des dimensions et des multiplicités (contre-exemple $T$).
- Oublier le corps : « diagonalisable » sans préciser $\mathbb{R}$ ou $\mathbb{C}$ est ambigu pour une matrice réelle.
- Confondre diagonalisable et inversible : $T$ est inversible et non diagonalisable, $\operatorname{diag}(0,1)$ est diagonalisable et non inversible.
- Ranger les vecteurs propres dans $P$ dans un ordre différent de celui des valeurs propres dans $D$.

## À l'oral

Notion mise en jeu à l'oral bac+3 ; en bac+5, elle sert au niveau du professeur pour les [[puissances-matrices|puissances de matrices]] et les suites (leçons 26, 29 et 40).
