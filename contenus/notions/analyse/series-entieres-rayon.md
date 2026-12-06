---
id: series-entieres-rayon
titre: "Séries entières : rayon de convergence"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[series-absolument-convergentes]]", "[[regle-de-dalembert]]"]
ouvre_sur: ["[[series-entieres-regularite]]"]
voir_aussi: ["[[suites-arithmetiques-geometriques]]", "[[series-de-fonctions]]"]
origine: lemme
relecture: a-relire
---

# Séries entières : rayon de convergence

## Définition

Une **série entière** est une série de fonctions de la forme $\sum a_n z^n$, où $(a_n)_{n \in \mathbb{N}}$ est une suite de nombres complexes et $z$ une variable complexe (ou réelle, notée alors $x$).

**Lemme d'Abel.** Soit $z_0 \in \mathbb{C}$ tel que la suite $(a_n z_0^n)$ soit bornée. Alors, pour tout $z \in \mathbb{C}$ tel que $|z| < |z_0|$, la série $\sum a_n z^n$ converge absolument.

**Rayon de convergence.** C'est l'élément de $[0, +\infty]$
$$
R = \sup\left\{ r \geq 0 \;:\; (a_n r^n)_{n \in \mathbb{N}} \text{ est bornée} \right\}.
$$
Le rayon est **un nombre** (réel positif ou $+\infty$), pas un ensemble. Le disque ouvert $\{z : |z| < R\}$ (en réel : l'intervalle $]-R, R[$) est le disque (l'intervalle) ouvert de convergence.

## Énoncé

1. **Caractérisation.** Si $|z| < R$, $\sum a_n z^n$ converge absolument. Si $|z| > R$, la suite $(a_n z^n)$ n'est pas bornée, et la série diverge grossièrement. Si $|z| = R$, on ne peut rien dire en général.
2. **Règle de d'Alembert pour les séries entières.** Si $a_n \neq 0$ à partir d'un certain rang et si $\left|\frac{a_{n+1}}{a_n}\right| \to \ell \in [0, +\infty]$, alors $R = \frac{1}{\ell}$ (avec $\frac10 = +\infty$ et $\frac{1}{+\infty} = 0$).
3. **Comparaison.** Si $|a_n| \leq |b_n|$ à partir d'un certain rang, alors $R_a \geq R_b$. Si $a_n \sim b_n$, ou plus généralement si $a_n = O(b_n)$ et $b_n = O(a_n)$, alors $R_a = R_b$.
4. **Dérivée formelle.** Les séries $\sum a_n z^n$, $\sum n a_n z^{n-1}$ et $\sum \frac{a_n}{n+1} z^{n+1}$ ont le même rayon.
5. **Opérations.** Le rayon de $\sum (a_n + b_n) z^n$ est au moins $\min(R_a, R_b)$, avec égalité si $R_a \neq R_b$. Le produit de Cauchy $\sum c_n z^n$, avec $c_n = \sum_{k=0}^{n} a_k b_{n-k}$, a un rayon au moins égal à $\min(R_a, R_b)$.

## Hypothèses à vérifier

- **D'Alembert demande des coefficients non nuls.** Pour $\sum \frac{x^{2n}}{4^n}$, les coefficients d'indice impair sont nuls : le quotient $\frac{a_{n+1}}{a_n}$ n'a pas de sens. On applique la règle de d'Alembert à la **série numérique** $\sum u_n$ avec $u_n = \frac{|x|^{2n}}{4^n}$ : $\frac{u_{n+1}}{u_n} = \frac{x^2}{4}$. Convergence si $|x| < 2$, divergence si $|x| > 2$ : $R = 2$ (et non $4$).
- **D'Alembert demande que le quotient ait une limite.** Soit $a_n = 2^n$ pour $n$ pair et $a_n = 1$ pour $n$ impair. Le quotient $\frac{a_{n+1}}{a_n}$ vaut $2^{-n}$ ($n$ pair) ou $2^{n+1}$ ($n$ impair) : pas de limite. Pourtant $(a_n r^n)$ est bornée si et seulement si $(2r)^{2k}$ et $r^{2k+1}$ le sont, soit $r \leq \frac12$ : $R = \frac12$.
- **Sur le cercle $|z| = R$, tout peut arriver.** Les trois séries $\sum x^n$, $\sum \frac{x^n}{n}$, $\sum \frac{x^n}{n^2}$ ont pour rayon $1$. La première diverge en $1$ et en $-1$ ; la deuxième diverge en $1$ (série harmonique) et converge en $-1$ (série alternée) ; la troisième converge en $1$ et en $-1$.

## Démonstration

**Lemme d'Abel.** Soit $M$ tel que $|a_n z_0^n| \leq M$ pour tout $n$ (alors $z_0 \neq 0$ dès qu'il existe $z$ avec $|z| < |z_0|$). Pour $|z| < |z_0|$, posons $q = \frac{|z|}{|z_0|} \in [0,1[$ :
$$
|a_n z^n| = |a_n z_0^n|\,q^n \leq M q^n,
$$
terme général d'une série géométrique convergente : convergence absolue par comparaison ([[series-absolument-convergentes]]).

**Caractérisation.** Si $|z| < R$, par définition du sup il existe $r$ avec $|z| < r \leq R$ et $(a_n r^n)$ bornée ; le lemme d'Abel (avec $z_0 = r$) conclut. Si $|z| > R$, $(a_n |z|^n)$ n'est pas bornée par définition de $R$, donc $a_n z^n$ ne tend pas vers $0$.

**D'Alembert.** On applique la [[regle-de-dalembert]] à la série à termes positifs $\sum |a_n|\,|z|^n$ pour $z \neq 0$ : le quotient tend vers $\ell |z|$. Si $\ell|z| < 1$, convergence absolue, donc $|z| \leq R$ ; si $\ell |z| > 1$, la suite $(|a_n z^n|)$ est croissante à partir d'un certain rang et ne tend pas vers $0$, donc $|z| \geq R$. D'où $R = \frac1\ell$.

**Dérivée formelle.** Pour $n \geq 1$, $|a_n z^n| \leq |n a_n z^n|$, donc le rayon de $\sum n a_n z^n$ est au plus $R$. Inversement, si $|z| < R$, on choisit $r$ avec $|z| < r < R$ : $|n a_n z^n| = |a_n| r^n \cdot n\left(\frac{|z|}{r}\right)^n$, produit d'une suite bornée et d'une suite qui tend vers $0$ (croissances comparées). Enfin $\sum n a_n z^{n-1}$ et $\sum n a_n z^n$ ont le même rayon (on multiplie par $z$).

## Exemples et contre-exemples

- $\sum \frac{z^n}{n!}$ : $\frac{1/(n+1)!}{1/n!} = \frac{1}{n+1} \to 0$, donc $R = +\infty$. $\sum n!\,z^n$ : quotient $n + 1 \to +\infty$, $R = 0$ (la série ne converge qu'en $0$). $\sum z^n$ : $R = 1$.
- $\sum \frac{n^2 + 1}{3^n} x^n$ : quotient $\frac{(n+1)^2 + 1}{3(n^2 + 1)} \to \frac13$, donc $R = 3$.
- $\sum \sin(n)\,x^n$ : $|\sin n| \leq 1$ donne $R \geq 1$ (comparaison avec $\sum x^n$). La suite $(\sin n)$ ne tend pas vers $0$ (sinon $\sin(n+1) = \sin n \cos 1 + \cos n \sin 1$ forcerait $\cos n \to 0$, contredisant $\cos^2 n + \sin^2 n = 1$), donc la série diverge en $x = 1$ et $R \leq 1$. Ainsi $R = 1$, alors que d'Alembert est inutilisable.
- **Une conséquence utile.** Si $\sum a_n$ converge sans converger absolument, le rayon de $\sum a_n x^n$ vaut exactement $1$ : la convergence en $1$ donne $R \geq 1$, et si l'on avait $R > 1$, la série convergerait absolument en $1$.

## Erreurs classiques

- **Donner un intervalle comme rayon.** Le rapport du jury bac+3 2026 (exercice 2, question 1) rappelle qu'un rayon est un réel positif ou $+\infty$, et non un ensemble ; il signale aussi de nombreuses copies annonçant un rayon égal à $1$ pour la série exponentielle.
- **Appliquer d'Alembert aux coefficients d'une série lacunaire** ($\sum \frac{x^{2n}}{4^n}$ donne $4$ au lieu de $2$).
- **Inverser la formule** : écrire $R = \ell$ au lieu de $R = \frac1\ell$.
- **Conclure sur le bord** : « la série converge sur $[-R, R]$ ». Il faut étudier séparément $x = R$ et $x = -R$.
- **Confondre le rayon et la convergence uniforme** : la convergence est normale sur tout disque fermé $|z| \leq r$ avec $r < R$, pas nécessairement sur le disque ouvert (voir [[series-entieres-regularite]]).

## À l'oral

La notion n'est pas au programme du lycée. Elle sert à prendre du recul sur :

- **Leçon 28 (suites numériques)** : la série géométrique $\sum q^n$ est le modèle de toute série entière (lemme d'Abel par comparaison géométrique).
- **Leçon 33 (fonctions exponentielles)** : la série $\sum \frac{x^n}{n!}$, de rayon infini, définit l'exponentielle sur $\mathbb{R}$ et sur $\mathbb{C}$.
- **Leçon 03 (variables aléatoires discrètes)** : la fonction génératrice $G_X(t) = \sum P(X = n)\,t^n$ d'une variable à valeurs dans $\mathbb{N}$ est une série entière de rayon au moins $1$, puisque $\sum P(X = n)$ converge.

**Oral 1 bac+3.** Définir le rayon (par le lemme d'Abel), démontrer le lemme, calculer un rayon par d'Alembert et un autre sans (série lacunaire, $\sin(n)$), donner les trois exemples de comportement au bord.

## Pour aller plus loin

La formule de Cauchy-Hadamard donne le rayon dans tous les cas : $\frac1R = \limsup_{n \to +\infty} |a_n|^{1/n}$.
