---
id: caracterisation-sequentielle
titre: "Caractérisation séquentielle des limites"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[limite-fonction]]"]
ouvre_sur: []
voir_aussi: ["[[continuite]]", "[[suites-recurrentes]]", "[[densite-dans-r]]", "[[negation-contraposee]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $f : D \to \mathbb{R}$, $a$ un élément de $\overline{\mathbb{R}} = \mathbb{R} \cup \{-\infty, +\infty\}$ adhérent à $D$ (pour $a = +\infty$ : $D$ non majoré), et $\ell \in \overline{\mathbb{R}}$. Les deux propriétés suivantes sont équivalentes :

1. $f(x) \to \ell$ quand $x \to a$ ;
2. pour **toute** suite $(x_n)$ d'éléments de $D$ qui tend vers $a$, la suite $(f(x_n))$ tend vers $\ell$.

**Cas de la continuité.** Pour $a \in D$ : $f$ est continue en $a$ si et seulement si, pour toute suite $(x_n)$ d'éléments de $D$ qui converge vers $a$, $f(x_n) \to f(a)$.

**Usage principal.** Pour montrer que $f$ n'a **pas** de limite en $a$, il suffit d'exhiber deux suites $(x_n)$ et $(y_n)$ d'éléments de $D$, tendant vers $a$, telles que $(f(x_n))$ et $(f(y_n))$ aient des limites différentes, ou une seule suite pour laquelle $(f(x_n))$ n'a pas de limite.

La définition de la limite utilisée est celle de [[limite-fonction]] (non épointée). Avec la limite épointée, on se restreint aux suites $(x_n)$ à valeurs dans $D \setminus \{a\}$.

## Hypothèses à vérifier

- **« Pour toute suite » et non « pour une suite ».** Pour $f(x) = \sin\frac{1}{x}$ et $x_n = \frac{1}{n\pi}$ ($n \geq 1$), $f(x_n) = 0 \to 0$, et pourtant $f$ n'a pas de limite en $0$ (voir les exemples).
- **Une famille particulière de suites ne suffit pas.** Soit $f = \mathbf{1}_{\mathbb{Q}}$ (qui vaut $1$ sur $\mathbb{Q}$ et $0$ ailleurs). Pour toute suite de **rationnels** $(x_n)$ tendant vers $0$, $f(x_n) = 1 = f(0)$ ; mais $f$ n'est pas continue en $0$, puisque $f\left(\frac{\sqrt{2}}{n}\right) = 0$.
- **Les $x_n$ doivent être dans $D$** : sinon $f(x_n)$ n'a pas de sens.
- **$a$ adhérent à $D$** : il garantit qu'il existe des suites de $D$ tendant vers $a$ ; sans cela la propriété 2 serait vide.

## Démonstration

**(1) ⇒ (2)** (cas $a$, $\ell$ réels). Soit $(x_n)$ une suite de $D$ tendant vers $a$, et $\varepsilon > 0$. Il existe $\delta > 0$ tel que pour $x \in D$, $|x - a| \leq \delta \Rightarrow |f(x) - \ell| \leq \varepsilon$. Comme $x_n \to a$, il existe $N$ tel que $|x_n - a| \leq \delta$ pour $n \geq N$. Alors $|f(x_n) - \ell| \leq \varepsilon$ pour $n \geq N$.

**(2) ⇒ (1)**, par contraposée ([[negation-contraposee]]). Supposons que $f$ ne tende pas vers $\ell$ en $a$ :
$$
\exists \varepsilon > 0,\ \forall \delta > 0,\ \exists x \in D,\quad |x - a| \leq \delta \ \text{et}\ |f(x) - \ell| > \varepsilon .
$$
Pour chaque $n \in \mathbb{N}$, appliquons ceci avec $\delta = \frac{1}{n+1}$ : on obtient $x_n \in D$ tel que $|x_n - a| \leq \frac{1}{n+1}$ et $|f(x_n) - \ell| > \varepsilon$. La suite $(x_n)$ tend vers $a$, mais $(f(x_n))$ ne tend pas vers $\ell$ : la propriété 2 est fausse.

Pour $a = +\infty$, on remplace $|x - a| \leq \delta$ par $x \geq A$ et on prend $A = n$ ; pour $\ell = \pm\infty$, on adapte la négation de la même façon.

## Exemples et contre-exemples

- **$\sin\frac{1}{x}$ en $0$.** Avec $x_n = \frac{1}{2n\pi}$ et $y_n = \frac{1}{2n\pi + \frac{\pi}{2}}$ ($n \geq 1$), les deux suites tendent vers $0$, $f(x_n) = 0$ et $f(y_n) = 1$. Pas de limite en $0$.
- **$\cos$ en $+\infty$.** $x_n = 2n\pi$ et $y_n = 2n\pi + \pi$ tendent vers $+\infty$, avec $\cos x_n = 1$ et $\cos y_n = -1$. Pas de limite en $+\infty$.
- **L'indicatrice de $\mathbb{Q}$ n'est continue nulle part.** Pour tout réel $a$, il existe une suite de rationnels et une suite d'irrationnels qui tendent vers $a$ (densité, [[densite-dans-r]]) ; les images valent $1$ et $0$.
- **$g(x) = x\,\mathbf{1}_{\mathbb{Q}}(x)$ n'est continue qu'en $0$.** En $0$ : $|g(x)| \leq |x|$. En $a \neq 0$ : une suite de rationnels tendant vers $a$ donne $g(x_n) = x_n \to a$, une suite d'irrationnels donne $0$, et $a \neq 0$.
- **Sens direct, en pratique.** $n \sin\frac{1}{n} = \frac{\sin(1/n)}{1/n} \to 1$, car $\frac{1}{n} \to 0$ et $\frac{\sin x}{x} \to 1$ en $0$. C'est aussi le sens direct qui justifie $f(u_n) \to f(\ell)$ pour les suites récurrentes ([[suites-recurrentes]]).

## Erreurs classiques

- Croire qu'**une** suite $(x_n) \to a$ avec $f(x_n) \to \ell$ prouve que $f$ tend vers $\ell$ en $a$.
- Choisir des suites qui ne tendent pas vers $a$, ou qui sortent de $D$ (par exemple $x_n = 0$ pour $\sin\frac{1}{x}$).
- Invoquer « $f(u_n) \to f(\ell)$ » sans que $f$ soit continue en $\ell$.
- Écrire la négation de la limite avec les quantificateurs dans le mauvais ordre dans la preuve de (2) ⇒ (1).
- Annoncer « par caractérisation séquentielle » sans dire quelles suites on prend ni ce qu'on en déduit.

## À l'oral

La caractérisation complète n'est pas au programme du lycée. Le sens direct pour la continuité, « l'image d'une suite convergente par une fonction continue converge », figure au programme de terminale spécialité, en lien avec les suites $u_{n+1} = f(u_n)$.

- **Leçon 29** (suites $u_{n+1} = f(u_n)$) : c'est le sens direct qui permet de passer à la limite dans $u_{n+1} = f(u_n)$.
- **Leçon 30** (limites de fonctions) : en recul, pour prouver qu'une fonction n'a pas de limite ($\cos$ en $+\infty$, $\sin\frac{1}{x}$ en $0$) ; au lycée on se contente souvent d'un argument graphique, et le jury peut demander une preuve.
- **Leçon 28** : le pont entre limites de suites et limites de fonctions, par exemple pour $n \sin\frac{1}{n}$.

À l'oral 1 bac+3, la notion se présente avec l'énoncé, les deux sens de la preuve (la contraposée est le point délicat) et l'exemple de $\sin\frac{1}{x}$.

## Pour aller plus loin

- La preuve de (2) ⇒ (1) choisit une infinité de points $x_n$ : elle utilise une forme faible de l'axiome du choix (choix dénombrable), en général sans le dire.
- La caractérisation séquentielle de la continuité est la clé de la preuve du théorème des bornes atteintes par Bolzano-Weierstrass ([[bornes-atteintes]]).
