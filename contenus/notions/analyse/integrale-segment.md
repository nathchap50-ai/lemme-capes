---
id: integrale-segment
titre: "Intégrale d'une fonction continue sur un segment"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[continuite]]"]
ouvre_sur: ["[[sommes-de-riemann]]", "[[theoreme-fondamental-analyse]]", "[[inegalites-integrales-valeur-moyenne]]", "[[comparaison-serie-integrale]]", "[[regularite-limite-uniforme]]", "[[longueur-arc]]"]
voir_aussi: ["[[continuite-uniforme]]", "[[bornes-atteintes]]", "[[integrales-generalisees]]"]
origine: lemme
relecture: a-relire
---

## Définition

**Quelle construction ?** Le programme parle d'« intégrale d'une fonction continue sur un segment » sans imposer de construction. Deux points de vue coexistent, et il faut savoir dire lequel on adopte.

- **Au lycée (terminale, spécialité)** : pour $f$ continue et **positive** sur $[a,b]$, $\int_a^b f(x)\,\mathrm{d}x$ est l'aire, en unités d'aire, du domaine compris entre la courbe, l'axe des abscisses et les droites $x=a$ et $x=b$. La notion d'aire est admise. On admet aussi que toute fonction continue sur un intervalle a des primitives, puis on étend la définition à une fonction continue de signe quelconque par $\int_a^b f = F(b)-F(a)$, où $F$ est une primitive de $f$. Les propriétés (linéarité, Chasles, positivité) se démontrent alors à partir des primitives.
- **En licence (construction retenue ici)** : on intègre d'abord les fonctions en escalier, puis on passe aux fonctions continues (et plus généralement continues par morceaux) par encadrement. Les propriétés sont démontrées pour les fonctions en escalier puis transmises à la limite ; l'existence des primitives devient un **théorème** ([[theoreme-fondamental-analyse]]). Les [[sommes-de-riemann]] en sont une conséquence ; on peut aussi les prendre comme point de départ (intégrale de Riemann), ce qui conduit au même nombre.

**Fonctions en escalier.** Soit $a<b$. Une subdivision de $[a,b]$ est une suite finie $\sigma=(x_0,\dots,x_n)$ avec $a=x_0<x_1<\dots<x_n=b$. Une fonction $\varphi : [a,b]\to\mathbb{R}$ est en escalier s'il existe une subdivision et des réels $c_1,\dots,c_n$ tels que $\varphi$ vaut $c_i$ sur $]x_{i-1},x_i[$ pour tout $i\in\llbracket 1,n\rrbracket$ (les valeurs aux points $x_i$ sont quelconques). On pose

$$
\int_{[a,b]}\varphi=\sum_{i=1}^{n}(x_i-x_{i-1})\,c_i ,
$$

nombre qui ne dépend pas de la subdivision adaptée choisie.

**Fonctions continues.** Soit $f$ continue sur $[a,b]$. On note $I^-(f)$ la borne supérieure des $\int\varphi$ pour $\varphi$ en escalier avec $\varphi\leq f$, et $I^+(f)$ la borne inférieure des $\int\psi$ pour $\psi$ en escalier avec $\psi\geq f$. On montre que $I^-(f)=I^+(f)$ ; cette valeur commune est $\int_a^b f(x)\,\mathrm{d}x$.

Conventions : $\int_a^a f=0$ et $\int_b^a f=-\int_a^b f$ pour $a<b$.

## Énoncé

Soit $f$ et $g$ continues sur un segment $[a,b]$, $a<b$, et $\lambda,\mu\in\mathbb{R}$.

1. **Linéarité** : $\int_a^b(\lambda f+\mu g)=\lambda\int_a^b f+\mu\int_a^b g$.
2. **Relation de Chasles** : pour $c\in[a,b]$, $\int_a^b f=\int_a^c f+\int_c^b f$ (valable pour $a,b,c$ quelconques dans un intervalle où $f$ est continue, grâce aux conventions).
3. **Positivité** : si $f\geq 0$ sur $[a,b]$, alors $\int_a^b f\geq 0$. **Croissance** : si $f\leq g$ sur $[a,b]$, alors $\int_a^b f\leq\int_a^b g$.
4. **Inégalité triangulaire** : $\left|\int_a^b f\right|\leq\int_a^b|f|$.
5. **Stricte positivité** : si $f$ est continue, **positive** sur $[a,b]$ et $\int_a^b f=0$, alors $f$ est nulle sur $[a,b]$.

## Hypothèses à vérifier

- **Segment** (fermé, borné) : $x\mapsto 1/x$ est continue sur $]0,1]$ mais n'est pas bornée ; aucune fonction en escalier ne la majore, la définition ne s'applique pas. C'est le cadre des [[integrales-generalisees]].
- **Régularité de $f$** : la construction s'étend aux fonctions continues par morceaux, mais pas à toute fonction bornée. L'indicatrice $\mathbf{1}_{\mathbb{Q}}$ sur $[0,1]$ : toute fonction en escalier $\varphi\leq\mathbf{1}_{\mathbb{Q}}$ vérifie $c_i\leq 0$ sur chaque intervalle ouvert (qui contient des irrationnels), donc $\int\varphi\leq 0$ ; toute $\psi\geq\mathbf{1}_{\mathbb{Q}}$ vérifie $c_i\geq 1$ (chaque intervalle contient des rationnels), donc $\int\psi\geq 1$. Ainsi $I^-\leq 0<1\leq I^+$.
- **$a\leq b$ pour la positivité et la croissance** : $\int_1^0 1\,\mathrm{d}x=-1<0$ alors que $1>0$.
- **Continuité pour la stricte positivité** : $f$ valant $1$ en $0$ et $0$ sur $]0,1]$ est positive, continue par morceaux, non nulle, et $\int_0^1 f=0$.
- **Positivité pour la stricte positivité** : $\int_0^{2\pi}\sin x\,\mathrm{d}x=0$ sans que $\sin$ soit nulle.

## Démonstration

**Existence ($I^-(f)=I^+(f)$).** Si $\varphi\leq f\leq\psi$ avec $\varphi,\psi$ en escalier, alors $\int\varphi\leq\int\psi$ (croissance pour les fonctions en escalier, sur une subdivision commune) ; donc $I^-(f)\leq I^+(f)$, et ces bornes existent car $f$ est bornée ([[bornes-atteintes]]).

Soit $\varepsilon>0$. Par le théorème de Heine, $f$ est uniformément continue sur le segment $[a,b]$ ([[continuite-uniforme]]) : il existe $\delta>0$ tel que $|x-y|\leq\delta\Rightarrow|f(x)-f(y)|\leq\varepsilon$. Prenons la subdivision régulière $x_i=a+i\frac{b-a}{n}$ avec $\frac{b-a}{n}\leq\delta$. Sur $[x_{i-1},x_i]$, $f$ atteint un minimum $m_i$ et un maximum $M_i$, et $M_i-m_i\leq\varepsilon$. La fonction $\varphi$ valant $m_i$ sur $[x_{i-1},x_i[$ (et $f(b)$ en $b$) et la fonction $\psi$ valant $M_i$ sur $[x_{i-1},x_i[$ (et $f(b)$ en $b$) sont en escalier et vérifient $\varphi\leq f\leq\psi$, donc

$$
0\leq I^+(f)-I^-(f)\leq\int\psi-\int\varphi=\sum_{i=1}^n\frac{b-a}{n}(M_i-m_i)\leq\varepsilon(b-a).
$$

Ceci valant pour tout $\varepsilon>0$, $I^-(f)=I^+(f)$.

**Propriétés 1 à 4.** Elles sont immédiates pour les fonctions en escalier (subdivision commune). On les transmet : par exemple, si $f\geq 0$, la fonction nulle est en escalier et minore $f$, donc $\int_a^b f=I^-(f)\geq 0$. Pour 4, on applique 3 à $|f|-f\geq 0$ et $|f|+f\geq 0$.

**Propriété 5.** Par contraposée : supposons $f\geq 0$ continue et $f(c)>0$ pour un $c\in[a,b]$. Par continuité en $c$, il existe un segment $[\alpha,\beta]\subset[a,b]$ contenant $c$, avec $\alpha<\beta$, sur lequel $f\geq f(c)/2$. Par Chasles et positivité,

$$
\int_a^b f\geq\int_\alpha^\beta f\geq(\beta-\alpha)\frac{f(c)}{2}>0 .
$$

## Exemples et contre-exemples

- $\int_0^1 x\,\mathrm{d}x=\frac12$ par encadrement : avec $x_k=k/n$, $\varphi=\frac{k-1}{n}$ et $\psi=\frac kn$ sur $[x_{k-1},x_k[$ donnent $\frac{n-1}{2n}\leq\int_0^1 x\,\mathrm{d}x\leq\frac{n+1}{2n}$ pour tout $n\geq 1$.
- $\int_0^1 x^2\,\mathrm{d}x=\frac13$ de la même façon, avec $\sum_{k=1}^n k^2=\frac{n(n+1)(2n+1)}{6}$ : on obtient $\frac{(n-1)(2n-1)}{6n^2}\leq\int_0^1x^2\,\mathrm{d}x\leq\frac{(n+1)(2n+1)}{6n^2}$, et les deux bornes tendent vers $\frac13$ (quadrature de la parabole).
- $\int_{-1}^1 x\,\mathrm{d}x=0$ : l'intégrale n'est pas l'aire géométrique quand $f$ change de signe ; l'aire du domaine vaut $\int_{-1}^1|x|\,\mathrm{d}x=1$.
- $\mathbf{1}_{\mathbb{Q}}$ sur $[0,1]$ n'est pas intégrable au sens précédent (voir plus haut).

## Erreurs classiques

- Intégrer une inégalité entre des bornes $a>b$ sans changer le sens.
- Écrire $\int_a^b fg=\int_a^b f\times\int_a^b g$ : faux pour $f=g=\mathrm{id}$ sur $[0,1]$ ($\frac13\neq\frac14$).
- Confondre la croissance de l'intégrale avec sa linéarité ; le rapport du jury bac+3 2026 (épreuve écrite 1, exercice 2) demande de citer la croissance au moins à la première utilisation.
- Manipuler une intégrale sans justifier son existence (continuité sur le segment) ; le rapport du jury 2025 (épreuve 1) le relève explicitement.
- Lire « $\int_a^b f=0$ » comme « $f=0$ » sans l'hypothèse de signe.

## À l'oral

- **Leçons bac+5** : 37 (intégrales, primitives), 38 (calculs d'intégrales), 17 (périmètres, aires, volumes), 36. Niveau : terminale spécialité. Dans le plan, la définition par l'aire pour $f$ continue positive vient en premier, suivie de la fonction $x\mapsto\int_a^x f$ et du lien avec les primitives ; il faut dire clairement ce qui est admis (la notion d'aire, l'existence de primitives).
- **Développement possible** : calcul de $\int_0^1 x^2\,\mathrm{d}x$ par encadrement entre deux sommes de rectangles (quadrature de la parabole, Archimède), ou démonstration du théorème fondamental pour $f$ continue, positive et croissante, comme au lycée.
- **Oral 1 bac+3** : en notion mise en jeu, annoncer la construction choisie, énoncer les propriétés avec leurs hypothèses, démontrer la stricte positivité et avoir prêts les contre-exemples ($\mathbf{1}_{\mathbb{Q}}$, $\sin$ sur $[0,2\pi]$, bornes inversées).

## Pour aller plus loin

La construction par fonctions en escalier s'étend sans changement aux fonctions continues par morceaux et aux fonctions réglées (limites uniformes de fonctions en escalier). L'intégrale de Lebesgue, hors programme, intègre $\mathbf{1}_{\mathbb{Q}}$ (intégrale nulle).
