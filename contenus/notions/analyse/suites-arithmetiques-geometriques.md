---
id: suites-arithmetiques-geometriques
titre: "Suites arithmétiques et géométriques"
domaine: analyse
programmes: [licence, specifique-bac5, lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[suites-generalites]]"]
ouvre_sur: ["[[suites-arithmetico-geometriques]]", "[[suites-recurrentes-lineaires-ordre-2]]"]
voir_aussi: ["[[pourcentages-taux-evolution]]", "[[series-numeriques]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une suite réelle $(u_n)_{n\in\mathbb{N}}$ est **arithmétique** s'il existe un réel $r$, la **raison**, tel que pour tout $n\in\mathbb{N}$, $u_{n+1} = u_n + r$.

Elle est **géométrique** s'il existe un réel $q$, la **raison**, tel que pour tout $n\in\mathbb{N}$, $u_{n+1} = q\,u_n$.

## Énoncé

**Terme général.** Pour tous entiers $n \geq p$ :

- si $(u_n)$ est arithmétique de raison $r$, $u_n = u_p + (n-p)\,r$, en particulier $u_n = u_0 + n r$ ;
- si $(u_n)$ est géométrique de raison $q$, $u_n = q^{\,n-p}\,u_p$, en particulier $u_n = u_0\, q^n$.

**Sommes.** Pour tout $n\in\mathbb{N}$ :
$$
\sum_{k=0}^{n} k = \frac{n(n+1)}{2}, \qquad \sum_{k=0}^{n} q^k = \begin{cases} \dfrac{1 - q^{n+1}}{1 - q} & \text{si } q \neq 1,\\[2mm] n+1 & \text{si } q = 1.\end{cases}
$$
Plus généralement, la somme de termes consécutifs d'une suite arithmétique vaut $\text{(nombre de termes)} \times \dfrac{\text{premier terme} + \text{dernier terme}}{2}$, et pour $q \neq 1$, $\displaystyle\sum_{k=p}^{n} q^k = q^p\,\frac{1 - q^{\,n-p+1}}{1-q}$ (il y a $n-p+1$ termes).

**Sens de variation.** Une suite arithmétique est croissante si $r \geq 0$, décroissante si $r \leq 0$. Une suite géométrique de premier terme $u_0 > 0$ est croissante si $q \geq 1$, décroissante si $0 \leq q \leq 1$ ; si $u_0 < 0$, c'est l'inverse ; si $q < 0$ et $u_0 \neq 0$, les termes changent de signe à chaque rang et la suite n'est pas monotone.

**Limite de $(q^n)$.** Si $q > 1$, $q^n \to +\infty$ ; si $q = 1$, $q^n = 1$ ; si $-1 < q < 1$, $q^n \to 0$ ; si $q \leq -1$, la suite $(q^n)$ n'a pas de limite, ni finie ni infinie.

## Hypothèses à vérifier

- **$q \neq 1$ dans la formule de somme.** Pour $q = 1$, le quotient n'a pas de sens et la somme vaut $n+1$. Le rapport du jury bac+3 2026 relève l'oubli de cette condition.
- **Le bon nombre de termes.** $\sum_{k=0}^{n} q^k$ compte $n+1$ termes, d'où l'exposant $n+1$. Écrire $\frac{1-q^n}{1-q}$ donne la somme jusqu'à $k = n-1$.
- **Sens de variation : le signe du premier terme compte.** $u_n = -2^n$ est géométrique de raison $2 > 1$ et strictement décroissante.
- **Reconnaître une suite géométrique par un quotient : termes non nuls.** La suite $1, 0, 0, \dots$ est géométrique de raison $0$, mais le quotient $\frac{u_{n+1}}{u_n}$ n'est pas défini à partir du rang $1$.
- **Limite de $q^n$ : le cas $q \leq -1$.** Pour $q = -4$, les termes $q^{2n} = 16^n$ tendent vers $+\infty$ et les termes $q^{2n+1} = -4\cdot 16^n$ vers $-\infty$ : pas de limite.

## Démonstration

**Terme général.** Récurrence sur $n \geq p$ : $u_{n+1} = u_n + r = u_p + (n+1-p)r$, et de même $u_{n+1} = q\,u_n = q^{\,n+1-p}u_p$.

**Somme des entiers.** En écrivant la somme dans les deux sens, $2\sum_{k=0}^{n} k = \sum_{k=0}^{n} \big(k + (n-k)\big) = n(n+1)$.

**Somme géométrique.** Si $S = \sum_{k=0}^{n} q^k$, alors $qS = \sum_{k=1}^{n+1} q^k$, d'où $S - qS = 1 - q^{n+1}$ par télescopage, puis $S = \frac{1-q^{n+1}}{1-q}$ si $q \neq 1$.

**Inégalité de Bernoulli.** Pour $a \geq 0$ et $n\in\mathbb{N}$, $(1+a)^n \geq 1 + na$. Par récurrence : si $(1+a)^n \geq 1+na$, on multiplie par $1+a > 0$ : $(1+a)^{n+1} \geq (1+na)(1+a) = 1 + (n+1)a + na^2 \geq 1 + (n+1)a$.

**Limite de $(q^n)$.**

- $q > 1$ : on écrit $q = 1+a$ avec $a > 0$. Alors $q^n \geq 1 + na$ et $1 + na \to +\infty$, donc $q^n \to +\infty$ par comparaison ([[comparaison-gendarmes]]).
- $0 < |q| < 1$ : $\frac{1}{|q|} > 1$, donc $\left(\frac{1}{|q|}\right)^n \to +\infty$ et $|q^n| = \frac{1}{(1/|q|)^n} \to 0$ ([[operations-limites-suites]]) ; le cas $q = 0$ est immédiat.
- $q \leq -1$ : pour tout $n$, $|q^{n+1} - q^n| = |q|^n\,|q - 1| \geq 2$. Si $(q^n)$ avait une limite finie $\ell$, on aurait $q^{n+1} - q^n \to \ell - \ell = 0$, contradiction. Elle ne tend pas non plus vers $\pm\infty$, puisque $q^{2n} \geq 1$ et $q^{2n+1} \leq -1$ pour tout $n$ (voir [[limite-suite]]).

## Exemples et contre-exemples

- Un capital de $1000$ € placé à intérêts composés au taux annuel de $3\,\%$ vaut $u_n = 1000 \times 1{,}03^n$ euros après $n$ années : suite géométrique de raison $1{,}03$ (lien avec [[pourcentages-taux-evolution]]).
- $1 + 2 + \dots + 100 = \frac{100 \times 101}{2} = 5050$ ; $\sum_{k=0}^{9} 2^k = 2^{10} - 1 = 1023$.
- $\sum_{k=1}^{n} \left(\frac12\right)^k = \frac12 \cdot \frac{1 - (1/2)^n}{1 - 1/2} = 1 - \left(\frac12\right)^n$, qui tend vers $1$.
- La suite définie par $u_0 = u_1 = 1$ et $u_{n} = u_{n-1} + u_{n-2}$ pour $n \geq 2$ n'est ni arithmétique ($u_1 - u_0 = 0$, $u_2 - u_1 = 1$) ni géométrique ($\frac{u_1}{u_0} = 1$, $\frac{u_2}{u_1} = 2$). Le jury 2026 (bac+5) regrette que cette justification manque souvent.

## Erreurs classiques

- Exposant faux dans la somme géométrique (oubli du terme d'indice $0$ ou mauvais décompte des termes), oubli de $q \neq 1$ : relevés par le rapport du jury bac+3 2026.
- « Raison $q > 1$, donc la suite est croissante et tend vers $+\infty$ » sans regarder le signe de $u_0$.
- Affirmer qu'une suite géométrique a toujours une limite : faux pour $q \leq -1$ (question posée dans le sujet bac+5 2026, épreuve 2).
- Montrer qu'une suite est géométrique en calculant $\frac{u_1}{u_0}$ et $\frac{u_2}{u_1}$ : deux quotients égaux ne prouvent rien, il faut établir la relation pour tout $n$.

## À l'oral

- **Bac+5.** Leçon 28 (suites numériques, limites) : les suites de référence et la limite de $(q^n)$, avec la démonstration par l'inégalité de Bernoulli comme développement possible. Leçon 24 (pourcentages et taux d'évolution) : une évolution répétée au même taux donne une suite géométrique. Leçon 40 (modèles d'évolution) : croissance linéaire contre croissance exponentielle. Niveau : première spécialité (définitions, sommes, variations) et terminale (limite de $q^n$). Une démonstration attendue au niveau élève : la somme $1 + q + \dots + q^n$.
- **Bac+3, notion mise en jeu.** Suites géométriques : terme général, somme avec la condition $q \neq 1$, discussion complète de la limite de $(q^n)$ selon $q$, y compris $q \leq -1$.

## Pour aller plus loin

Une suite vérifiant $u_{n+1} = a u_n + b$ se ramène à une suite géométrique ([[suites-arithmetico-geometriques]]) ; une récurrence $u_{n+2} = a u_{n+1} + b u_n$ se ramène à des suites géométriques par l'équation caractéristique ([[suites-recurrentes-lineaires-ordre-2]]). La somme géométrique est la porte d'entrée des [[series-numeriques]].
