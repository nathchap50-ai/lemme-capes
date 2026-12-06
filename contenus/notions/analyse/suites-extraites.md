---
id: suites-extraites
titre: "Suites extraites et théorème de Bolzano-Weierstrass"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[limite-suite]]", "[[suites-adjacentes]]"]
ouvre_sur: ["[[bornes-atteintes]]"]
voir_aussi: ["[[suites-complexes]]", "[[borne-superieure]]", "[[suites-recurrentes]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $(u_n)_{n\in\mathbb{N}}$ une suite réelle ou complexe. On appelle **extractrice** toute application $\varphi : \mathbb{N} \to \mathbb{N}$ **strictement croissante**. La suite $(u_{\varphi(n)})_{n\in\mathbb{N}}$ est appelée **suite extraite** (ou sous-suite) de $(u_n)$.

Exemples d'extractrices : $n \mapsto 2n$, $n \mapsto 2n+1$, $n \mapsto n^2$, $n \mapsto 2^n$.

**Lemme.** Si $\varphi$ est une extractrice, alors $\varphi(n) \geq n$ pour tout $n \in \mathbb{N}$.

Un scalaire $\ell$ est une **valeur d'adhérence** de $(u_n)$ s'il existe une suite extraite de $(u_n)$ qui converge vers $\ell$.

## Énoncé

1. Si $(u_n)$ a pour limite $\ell$ (avec $\ell$ réel ou $\pm\infty$ pour une suite réelle), alors **toute** suite extraite de $(u_n)$ a pour limite $\ell$.
2. Si $(u_{2n})$ et $(u_{2n+1})$ ont **la même** limite $\ell$, alors $(u_n)$ a pour limite $\ell$.
3. **Théorème de Bolzano-Weierstrass.** Toute suite réelle bornée admet une suite extraite convergente.

Conséquence pratique de 1 : pour montrer qu'une suite n'a pas de limite, il suffit d'exhiber deux suites extraites qui ont des limites différentes, ou une suite extraite sans limite.

## Hypothèses à vérifier

- **$\varphi$ strictement croissante.** Avec $\varphi$ constante égale à $0$, la « suite » $(u_{\varphi(n)})$ est constante égale à $u_0$ : pour $u_n = \frac{1}{n+1}$, elle vaut $1$ alors que $u_n \to 0$. Le point 1 tomberait.
- **Même limite dans le point 2.** Pour $u_n = (-1)^n$, $(u_{2n})$ tend vers $1$ et $(u_{2n+1})$ vers $-1$ : $(u_n)$ n'a pas de limite.
- **Les indices extraits doivent recouvrir tous les rangs à partir d'un certain rang.** Soit $u_n = 0$ si $n$ est pair ou multiple de $3$, et $u_n = 1$ sinon. Alors $(u_{2n})$ et $(u_{3n})$ sont constantes égales à $0$, mais $u_{6k+1} = 1$ pour tout $k$ : $(u_n)$ diverge.
- **Bornée, dans Bolzano-Weierstrass.** Pour $u_n = n$, toute suite extraite vérifie $u_{\varphi(n)} = \varphi(n) \geq n$, donc tend vers $+\infty$ : aucune ne converge.
- **Le cadre $\mathbb{R}$.** Dans $\mathbb{Q}$, la suite des approximations décimales par défaut de $\sqrt{2}$ est bornée, mais aucune de ses suites extraites ne converge dans $\mathbb{Q}$ (elles tendent toutes vers $\sqrt{2} \notin \mathbb{Q}$). Le théorème repose sur la propriété de la borne supérieure ([[borne-superieure]]).

## Démonstration

**Lemme.** Récurrence : $\varphi(0) \geq 0$ car $\varphi(0) \in \mathbb{N}$ ; si $\varphi(n) \geq n$, alors $\varphi(n+1) > \varphi(n) \geq n$, et comme $\varphi(n+1)$ est un entier, $\varphi(n+1) \geq n+1$.

**Point 1** (cas $\ell$ réel ; les cas infinis se traitent de même). Soit $\varepsilon > 0$. Il existe $N$ tel que, pour tout $n \geq N$, $|u_n - \ell| \leq \varepsilon$. Pour $n \geq N$, le lemme donne $\varphi(n) \geq n \geq N$, donc $|u_{\varphi(n)} - \ell| \leq \varepsilon$.

**Point 2.** Soit $\varepsilon > 0$. Il existe $N_1$ tel que $|u_{2p} - \ell| \leq \varepsilon$ pour $p \geq N_1$, et $N_2$ tel que $|u_{2p+1} - \ell| \leq \varepsilon$ pour $p \geq N_2$. Posons $N = \max(2N_1, 2N_2 + 1)$ et soit $n \geq N$. Si $n = 2p$, alors $2p \geq 2N_1$, donc $p \geq N_1$ ; si $n = 2p+1$, alors $2p+1 \geq 2N_2+1$, donc $p \geq N_2$. Dans les deux cas $|u_n - \ell| \leq \varepsilon$.

**Point 3** (par dichotomie). Soit $[a_0, b_0]$ un segment contenant tous les $u_n$. On construit par récurrence des segments $[a_k, b_k]$ tels que :

- $[a_{k+1}, b_{k+1}]$ est l'une des deux moitiés de $[a_k, b_k]$, donc $b_k - a_k = \frac{b_0 - a_0}{2^k}$ ;
- l'ensemble $\{n \in \mathbb{N} : u_n \in [a_k, b_k]\}$ est infini.

C'est possible : si $[a_k, b_k]$ contient $u_n$ pour une infinité d'indices $n$, l'une au moins de ses deux moitiés aussi. La suite $(a_k)$ est croissante, $(b_k)$ décroissante et $b_k - a_k \to 0$ : elles sont adjacentes ([[suites-adjacentes]]) et convergent vers une même limite $\ell$.

On construit ensuite $\varphi$ : $\varphi(0) = 0$, puis, $\varphi(k)$ étant choisi, on prend pour $\varphi(k+1)$ un indice $n > \varphi(k)$ tel que $u_n \in [a_{k+1}, b_{k+1}]$ (il en existe, puisqu'il y en a une infinité). Alors $\varphi$ est strictement croissante et $a_k \leq u_{\varphi(k)} \leq b_k$ pour tout $k$ ; par encadrement ([[comparaison-gendarmes]]), $u_{\varphi(k)} \to \ell$.

## Exemples et contre-exemples

- $u_n = (-1)^n + \frac{1}{n}$ pour $n \geq 1$ : $u_{2p} = 1 + \frac{1}{2p} \to 1$ et $u_{2p+1} = -1 + \frac{1}{2p+1} \to -1$. Les limites diffèrent : $(u_n)$ n'a pas de limite.
- $u_n = \frac{(-1)^n}{n}$ pour $n \geq 1$ : la suite est alternée et pourtant $|u_n| = \frac{1}{n} \to 0$, donc $u_n \to 0$.
- $u_n = \cos\left(\frac{n\pi}{3}\right)$ : $u_{6p} = 1$ et $u_{6p+3} = \cos(\pi + 2p\pi) = -1$, donc $(u_n)$ diverge.
- $u_n = n$ si $n$ est pair, $u_n = 0$ si $n$ est impair : la suite n'est pas bornée et pourtant $(u_{2n+1})$ converge. La réciproque de Bolzano-Weierstrass est fausse.
- $u_n = \sin n$ : la suite est bornée, donc admet une suite extraite convergente. Le théorème ne dit ni laquelle, ni vers quoi : c'est un résultat d'existence.

## Erreurs classiques

- Penser qu'une suite alternée ne peut pas avoir de limite finie. Le rapport du jury 2025 le relève sur la question 10 du vrai-faux de l'épreuve disciplinaire.
- Conclure que $(u_n)$ converge parce qu'**une** suite extraite converge.
- Conclure de la convergence de $(u_{2n})$ et $(u_{2n+1})$ sans vérifier que les deux limites sont égales.
- Prendre une « extractrice » qui n'est pas à valeurs entières ($n \mapsto n/2$) ou pas strictement croissante.
- Affirmer sans preuve que $\varphi(n) \geq n$, alors que c'est le seul point non trivial de la démonstration du point 1.
- Croire que Bolzano-Weierstrass fournit la convergence de la suite elle-même.

## À l'oral

Les suites extraites ne sont pas au programme du lycée, mais l'idée y est présente : en terminale, on prouve que $((-1)^n)$ n'a pas de limite en séparant termes pairs et impairs.

- **Leçon 28** (suites numériques, limites) : la proposition 1 éclaire l'unicité de la limite et les preuves de divergence ; c'est du recul à avoir pour l'échange avec le jury.
- **Leçon 29** (suites $u_{n+1} = f(u_n)$) : quand $f$ est décroissante, $(u_{2n})$ et $(u_{2n+1})$ sont monotones et récurrentes pour $f \circ f$ ; la proposition 2 permet de conclure ([[suites-recurrentes]]).
- **Développement possible** : Bolzano-Weierstrass par dichotomie, puis le théorème des bornes atteintes ([[bornes-atteintes]]) qui en découle, en recul pour une leçon sur la continuité.

À l'oral 1 bac+3, la notion se présente ainsi : définition d'une extractrice, lemme $\varphi(n) \geq n$, propositions 1 et 2 avec preuves, Bolzano-Weierstrass avec la dichotomie, puis les contre-exemples ci-dessus. Le jury demande souvent pourquoi la bornitude est indispensable.

## Pour aller plus loin

- Autre preuve de Bolzano-Weierstrass : toute suite réelle admet une suite extraite monotone (lemme des « pics »), puis on applique le théorème de la limite monotone ([[limite-monotone-suites]]).
- Le théorème s'étend aux suites complexes bornées en extrayant deux fois ([[suites-complexes]]).
- Une suite bornée converge si et seulement si elle a une seule valeur d'adhérence.
