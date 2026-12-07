---
id: suites-recurrentes-lineaires-ordre-2
titre: "Suites récurrentes linéaires d'ordre 2"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[suites-arithmetiques-geometriques]]", "[[second-degre-complexe]]"]
ouvre_sur: []
voir_aussi: ["[[edo-ordre-2-coefficients-constants]]", "[[puissances-matrices]]", "[[suites-arithmetico-geometriques]]", "[[espaces-vectoriels]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$, et $a, b \in \mathbb{K}$ avec $b \neq 0$. On note $E_{a,b}$ l'ensemble des suites $(u_n)_{n\in\mathbb{N}}$ à valeurs dans $\mathbb{K}$ telles que
$$
\forall n \in \mathbb{N},\quad u_{n+2} = a\,u_{n+1} + b\,u_n .
$$
L'**équation caractéristique** associée est $r^2 = a r + b$, c'est-à-dire $r^2 - a r - b = 0$. Son discriminant est $\Delta = a^2 + 4b$.

## Énoncé

1. $E_{a,b}$ est un $\mathbb{K}$-espace vectoriel de dimension $2$ : une suite de $E_{a,b}$ est entièrement déterminée par $(u_0, u_1)$, qui peut être choisi librement.
2. **Cas $\mathbb{K} = \mathbb{C}$.**
   - Si l'équation a deux racines distinctes $r_1, r_2$ : $u \in E_{a,b}$ si et seulement s'il existe $\lambda, \mu \in \mathbb{C}$ tels que $u_n = \lambda r_1^n + \mu r_2^n$ pour tout $n$.
   - Si elle a une racine double $r$ : $u_n = (\lambda + \mu n) r^n$, avec $\lambda, \mu \in \mathbb{C}$.
3. **Cas $\mathbb{K} = \mathbb{R}$** ($a, b$ réels, suites réelles).
   - $\Delta > 0$, racines réelles $r_1 \neq r_2$ : $u_n = \lambda r_1^n + \mu r_2^n$, avec $\lambda, \mu \in \mathbb{R}$.
   - $\Delta = 0$, racine double $r = \frac{a}{2}$ : $u_n = (\lambda + \mu n) r^n$, avec $\lambda, \mu \in \mathbb{R}$.
   - $\Delta < 0$, racines $\rho e^{\pm i\theta}$ avec $\rho > 0$ et $\theta \in\, ]0, \pi[$ : $u_n = \rho^n\big(\lambda \cos(n\theta) + \mu \sin(n\theta)\big)$, avec $\lambda, \mu \in \mathbb{R}$.

Les constantes $\lambda, \mu$ se déterminent avec $u_0$ et $u_1$.

## Hypothèses à vérifier

- **$b \neq 0$.** Il garantit que $0$ n'est pas racine et que la relation est vraiment d'ordre $2$. Si $b = 0$, $u_{n+2} = a u_{n+1}$ : la suite est géométrique à partir du rang $1$, et $u_0$ est arbitraire.
- **Le facteur $n$ en cas de racine double.** Pour $u_{n+2} = 2u_{n+1} - u_n$, la racine double est $1$. Les suites $\lambda \cdot 1^n$ sont les constantes ; or $u_n = n$ est solution ($n + 2 = 2(n+1) - n$) et n'est pas constante. Sans le terme $\mu n r^n$, on n'obtient qu'une droite de solutions, pas tout le plan $E_{a,b}$.
- **Coefficients réels dans le cas $\Delta < 0$.** Écrire $u_n = \lambda r_1^n + \mu r_2^n$ avec $\lambda, \mu$ **réels** est faux en général : la suite obtenue n'est réelle que si $\mu = \overline{\lambda}$. Il faut soit des coefficients complexes conjugués, soit la forme en cosinus et sinus.

## Démonstration

**Point 1.** Une combinaison linéaire de suites de $E_{a,b}$ vérifie encore la relation : $E_{a,b}$ est un sous-espace vectoriel de l'espace des suites ([[espaces-vectoriels]]). L'application $\Phi : u \mapsto (u_0, u_1)$, de $E_{a,b}$ dans $\mathbb{K}^2$, est linéaire. Elle est injective (si $u_0 = u_1 = 0$, une récurrence double donne $u_n = 0$ pour tout $n$) et surjective (tout couple $(u_0, u_1)$ définit, par la relation, une suite de $E_{a,b}$). C'est un isomorphisme, donc $\dim E_{a,b} = 2$.

**Suites géométriques.** Pour $r \neq 0$, $(r^n) \in E_{a,b}$ si et seulement si $r^{n+2} = a r^{n+1} + b r^n$ pour tout $n$, c'est-à-dire, après division par $r^n$, $r^2 = ar + b$.

**Deux racines distinctes.** $(r_1^n)$ et $(r_2^n)$ sont dans $E_{a,b}$. Elles forment une famille libre : si $\lambda r_1^n + \mu r_2^n = 0$ pour tout $n$, les rangs $0$ et $1$ donnent $\lambda + \mu = 0$ et $\lambda r_1 + \mu r_2 = 0$, d'où $\mu(r_2 - r_1) = 0$, donc $\mu = 0$ puis $\lambda = 0$. Deux vecteurs libres dans un espace de dimension $2$ forment une base.

**Racine double $r$.** On a $r = \frac{a}{2}$ (somme des racines égale à $a$), et $r \neq 0$ car $r^2 = -b \neq 0$. Vérifions que $(n r^n) \in E_{a,b}$ :
$$
(n+2) r^{n+2} - a(n+1) r^{n+1} - b\,n r^n = r^n\big[n(r^2 - ar - b) + r(2r - a)\big] = 0 .
$$
La famille $\big((r^n), (n r^n)\big)$ est libre : les rangs $0$ et $1$ donnent $\lambda = 0$ puis $\mu r = 0$, donc $\mu = 0$.

**Cas réel, $\Delta < 0$.** Les racines $r_1 = \rho e^{i\theta}$ et $r_2 = \overline{r_1}$ sont complexes conjuguées non réelles, donc $\sin\theta \neq 0$. Comme $a$ et $b$ sont réels, les parties réelle et imaginaire de la suite $(r_1^n)$, soit $(\rho^n \cos(n\theta))$ et $(\rho^n \sin(n\theta))$, vérifient la relation. Elles sont libres : le rang $0$ donne $\lambda = 0$ et le rang $1$ donne $\mu \rho \sin\theta = 0$, donc $\mu = 0$. L'espace réel $E_{a,b}$ étant de dimension $2$, elles en forment une base. Les cas réels $\Delta \geq 0$ se traitent comme en complexe.

## Exemples et contre-exemples

- **Fibonacci.** $F_0 = 0$, $F_1 = 1$, $F_{n+2} = F_{n+1} + F_n$. Équation $r^2 = r + 1$, racines $\varphi = \frac{1 + \sqrt{5}}{2}$ et $\varphi' = \frac{1 - \sqrt{5}}{2}$. Les conditions $\lambda + \mu = 0$ et $\lambda\varphi + \mu\varphi' = 1$ donnent $\lambda = -\mu = \frac{1}{\sqrt{5}}$ : $F_n = \frac{\varphi^n - \varphi'^n}{\sqrt{5}}$ (formule de Binet). Comme $|\varphi'| < 1$, on en déduit $F_n - \frac{\varphi^n}{\sqrt{5}} \to 0$ ($F_n$ est l'entier le plus proche de $\frac{\varphi^n}{\sqrt5}$) et $\frac{F_{n+1}}{F_n} \to \varphi$.
- **Racine double.** $u_0 = 1$, $u_1 = 4$, $u_{n+2} = 4u_{n+1} - 4u_n$ : $r = 2$ double, $u_n = (\lambda + \mu n)2^n$ avec $\lambda = 1$ et $2(1 + \mu) = 4$, donc $u_n = (n+1)2^n$. Contrôle : $u_2 = 16 - 4 = 12 = 3 \cdot 4$.
- **Racines complexes.** $u_0 = 0$, $u_1 = 1$, $u_{n+2} = u_{n+1} - u_n$ : $r^2 - r + 1 = 0$, racines $e^{\pm i\pi/3}$, $\rho = 1$. Alors $u_n = \lambda\cos\frac{n\pi}{3} + \mu\sin\frac{n\pi}{3}$ avec $\lambda = 0$ et $\mu \frac{\sqrt{3}}{2} = 1$ : $u_n = \frac{2}{\sqrt{3}}\sin\frac{n\pi}{3}$. Les termes valent $0, 1, 1, 0, -1, -1, 0, \dots$ : la suite est $6$-périodique.
- **Lien matriciel.** En posant $X_n = \begin{pmatrix} u_n \\ u_{n+1} \end{pmatrix}$, on a $X_{n+1} = A X_n$ avec $A = \begin{pmatrix} 0 & 1 \\ b & a \end{pmatrix}$, dont le polynôme caractéristique est $X^2 - aX - b$ ([[puissances-matrices]]).

## Erreurs classiques

- Oublier le facteur $n$ quand la racine est double.
- Se tromper de signe dans l'équation caractéristique : pour $u_{n+2} = a u_{n+1} + b u_n$, c'est $r^2 - ar - b = 0$, pas $r^2 + ar + b = 0$.
- Dans le cas $\Delta < 0$, oublier le facteur $\rho^n$, ou prendre $\lambda, \mu$ réels devant $r_1^n$ et $r_2^n$.
- Déterminer $\lambda, \mu$ avec de mauvais rangs (suite indexée à partir de $1$, ou utilisation de $u_1, u_2$ dans la formule écrite pour $u_0, u_1$).
- Affirmer que la forme générale « se vérifie » en substituant, sans justifier qu'on obtient **toutes** les solutions : c'est l'argument de dimension qui le garantit.

## À l'oral

La résolution générale n'est pas au programme du lycée. Le sujet bac+5 2026 (écrit 2, partie 2, B) interroge d'ailleurs sur ce qu'on peut exiger d'élèves de première face à une suite récurrente : on peut faire calculer des termes (tableur, Python), conjecturer, vérifier qu'une formule donnée convient, mais pas exiger la méthode de l'équation caractéristique.

- **Leçon 28** (suites numériques) et **leçon 41** (problèmes et algorithmes) : Fibonacci, calcul des termes par un programme, conjecture de $\frac{F_{n+1}}{F_n} \to \varphi$.
- **Leçon 26** (modélisation par graphes, matrices) : $X_{n+1} = AX_n$, puissances de $A$ (spécialité ou mathématiques expertes).
- **Leçon 43** (approche historique) : Fibonacci et ses lapins, Binet, le nombre d'or.
- **Développement possible** : la structure d'espace vectoriel de dimension $2$ et la base de solutions, en parallèle avec les équations différentielles $y'' + py' + qy = 0$ ([[edo-ordre-2-coefficients-constants]]).

À l'oral 1 bac+3, attendre : la dimension $2$ (isomorphisme $u \mapsto (u_0, u_1)$), la vérification pour la racine double, et la forme réelle quand $\Delta < 0$.

## Pour aller plus loin

- Plus généralement, les suites vérifiant une relation linéaire d'ordre $p$ à coefficients constants forment un espace de dimension $p$, décrit par les racines du polynôme caractéristique et leurs multiplicités.
- Avec un second membre ($u_{n+2} = a u_{n+1} + b u_n + c$), on ajoute une solution particulière, comme pour les suites arithmético-géométriques ([[suites-arithmetico-geometriques]]).
