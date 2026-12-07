---
id: bornes-atteintes
titre: "Fonction continue sur un segment : bornes atteintes"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[continuite]]", "[[suites-extraites]]"]
ouvre_sur: ["[[continuite-uniforme]]", "[[theoreme-de-rolle]]"]
voir_aussi: ["[[theoreme-valeurs-intermediaires]]", "[[extremum-local]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soient $a < b$ deux réels et $f : [a,b] \to \mathbb{R}$ une fonction **continue** sur le **segment** $[a,b]$. Alors $f$ est bornée et atteint ses bornes : il existe $c, d \in [a,b]$ tels que
$$
\forall x \in [a,b], \quad f(c) \leq f(x) \leq f(d).
$$
Autrement dit, $m = \min_{[a,b]} f$ et $M = \max_{[a,b]} f$ existent.

Avec le [[theoreme-valeurs-intermediaires]], on obtient : **l'image d'un segment par une fonction continue est un segment**, $f([a,b]) = [m, M]$.

## Hypothèses à vérifier

- **Intervalle fermé.** Sur $]0,1]$, $x \mapsto \frac1x$ est continue et non majorée. Sur $[0,1[$, $x \mapsto x$ est continue et bornée, mais $\sup = 1$ n'est pas atteint.
- **Intervalle borné.** Sur $[0,+\infty[$, $x \mapsto x$ n'est pas majorée ; sur $\mathbb{R}$, $x \mapsto \frac{x}{1+|x|}$ est bornée et n'atteint ni $-1$ ni $1$ (de même $\arctan$, avec $\pm\frac{\pi}{2}$, voir [[fonctions-trigonometriques-reciproques]]).
- **Continuité.** La fonction définie sur $[0,1]$ par $f(x) = \frac1x$ pour $x > 0$ et $f(0) = 0$ n'est pas majorée. La fonction définie par $g(x) = x$ sur $[0,1[$ et $g(1) = 0$ est bornée, de borne supérieure $1$, jamais atteinte.
- **Bornée ne suffit pas.** Être bornée et atteindre ses bornes sont deux conclusions distinctes : l'exemple de $x \mapsto \frac{x}{1+|x|}$ sur $\mathbb{R}$ le montre.

## Démonstration

L'outil est le théorème de Bolzano-Weierstrass : de toute suite bornée de réels on peut extraire une suite convergente ([[suites-extraites]]).

**$f$ est majorée.** Par l'absurde, si $f$ n'était pas majorée, pour tout $n \in \mathbb{N}$ il existerait $x_n \in [a,b]$ tel que $f(x_n) \geq n$. La suite $(x_n)$ est bornée ; on en extrait $(x_{\varphi(n)})$ qui converge vers un réel $\ell$. Comme $a \leq x_{\varphi(n)} \leq b$ pour tout $n$, le passage à la limite donne $\ell \in [a,b]$ : c'est ici que sert le fait que le segment est **fermé**. Par continuité de $f$ en $\ell$, $f(x_{\varphi(n)}) \to f(\ell)$ ; mais $f(x_{\varphi(n)}) \geq \varphi(n) \geq n$, donc $f(x_{\varphi(n)}) \to +\infty$. Contradiction.

**La borne supérieure est atteinte.** Soit $M = \sup_{[a,b]} f$, qui existe ([[borne-superieure]]). Pour tout $n \geq 1$, $M - \frac1n$ ne majore pas $f$ : il existe $y_n \in [a,b]$ tel que $M - \frac1n < f(y_n) \leq M$. On extrait de $(y_n)$ une suite $(y_{\psi(n)})$ convergeant vers $d \in [a,b]$. Par encadrement, $f(y_{\psi(n)}) \to M$ ; par continuité, $f(y_{\psi(n)}) \to f(d)$. Par unicité de la limite, $f(d) = M$.

Pour le minimum, on applique ce qui précède à $-f$.

## Exemples et contre-exemples

- **Minoration strictement positive.** Si $f$ est continue sur $[a,b]$ et $f(x) > 0$ pour tout $x$, il existe $m > 0$ tel que $f \geq m$ : on prend $m = \min f = f(c) > 0$. C'est faux sur $]0,1]$ avec $x \mapsto x$.
- **Fonction continue avec limites nulles à l'infini.** Si $f$ est continue sur $\mathbb{R}$, tend vers $0$ en $\pm\infty$ et prend une valeur $f(x_0) > 0$, alors $f$ admet un maximum sur $\mathbb{R}$ : on se ramène à un segment $[-A,A]$ hors duquel $f < f(x_0)$. Exemple : $x \mapsto e^{-x^2}$, mais aussi $x \mapsto \frac{x}{1+x^2}$, dont le maximum vaut $\frac12$, atteint en $1$.
- **Fonction périodique continue.** Elle est bornée et atteint ses bornes : on se ramène à un segment de longueur une période.
- **L'image n'est pas $[f(a),f(b)]$.** Pour $f(x) = x^2$ sur $[-1,2]$, $f([-1,2]) = [0,4]$, alors que $f(-1) = 1$ et $f(2) = 4$.
- **Contre-exemple sur un intervalle semi-ouvert, sans aucune borne atteinte.** $x \mapsto x \sin\frac{1}{1-x}$ sur $[0,1[$ est continue, à valeurs dans $]-1,1[$, et approche $1$ et $-1$ aussi près qu'on veut quand $x \to 1$.

## Erreurs classiques

- Énoncer le théorème sur un intervalle quelconque, ou seulement « fermé » (comme $[0,+\infty[$), ou seulement « borné ».
- Confondre **bornée** et **atteint ses bornes** ; écrire $\max$ là où seule la borne supérieure existe.
- Écrire $f([a,b]) = [f(a), f(b)]$ : ce n'est vrai que pour une fonction croissante.
- Dans la preuve, oublier de justifier que la limite de la suite extraite est dans $[a,b]$.
- Rechercher le maximum de $f$ continue sur $[a,b]$ en ne regardant que les points où $f'$ s'annule, en oubliant les extrémités $a$ et $b$ (et les points de non-dérivabilité).

## À l'oral

**Bac+5.** Le théorème ne figure pas en tant que tel au programme du lycée, mais il est partout en filigrane : chaque fois qu'un élève lit un minimum ou un maximum sur un tableau de variations d'une fonction définie sur un segment, il l'utilise. Il trouve sa place dans la leçon 31 (TVI), avec le corollaire « l'image d'un segment est un segment », dans la leçon 32 (nombre dérivé, fonction dérivée) comme outil de la preuve du [[theoreme-de-rolle]], et dans les leçons 25 ou 44 pour les problèmes d'optimisation. Un développement possible : la preuve par Bolzano-Weierstrass, puis le théorème de Rolle et l'égalité des [[accroissements-finis]].

**Bac+3 (oral 1).** Attendus : énoncé exact (segment, continuité), preuve par extraction, contre-exemples pour chaque hypothèse, distinction entre « borné » et « bornes atteintes ».

## Pour aller plus loin

En topologie : l'image d'un compact par une application continue est compacte, et les compacts de $\mathbb{R}$ sont les fermés bornés. Le théorème vaut pour une fonction continue sur un fermé borné de $\mathbb{R}^n$, ce qui sert pour les extremums de fonctions de plusieurs variables.
