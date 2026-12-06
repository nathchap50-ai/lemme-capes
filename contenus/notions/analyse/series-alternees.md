---
id: series-alternees
titre: "Séries alternées"
domaine: analyse
programmes: [licence]
profils: [capes-ext-bac3-2027]
prerequis: ["[[series-numeriques]]", "[[suites-adjacentes]]"]
ouvre_sur: []
voir_aussi: ["[[series-absolument-convergentes]]", "[[suites-extraites]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une série réelle $\sum u_n$ est **alternée** si $u_n=(-1)^na_n$ pour tout $n$ (ou $u_n=(-1)^{n+1}a_n$), avec $a_n\geq0$ : ses termes changent de signe à chaque rang.

## Énoncé

**Critère spécial des séries alternées.** Soit $(a_n)_{n\in\mathbb{N}}$ une suite réelle **décroissante** et de **limite nulle** (elle est alors positive). Alors :

1. la série $\sum(-1)^na_n$ converge ;
2. sa somme $S$ est comprise entre deux sommes partielles consécutives : pour tout $n$, $S_{2n+1}\leq S\leq S_{2n}$, où $S_n=\sum_{k=0}^{n}(-1)^ka_k$ ;
3. le reste $R_n=S-S_n=\sum_{k=n+1}^{+\infty}(-1)^ka_k$ a le signe de son premier terme $(-1)^{n+1}a_{n+1}$ et vérifie $|R_n|\leq a_{n+1}$.

Le point 3 fournit une **majoration explicite de l'erreur** commise en remplaçant $S$ par $S_n$.

## Hypothèses à vérifier

- **Décroissance.** Pour $n\geq2$, posons $a_n=\frac1{\sqrt n}+\frac{(-1)^n}{n}$. On a $a_n>0$ (car $\frac1{\sqrt n}>\frac1n$) et $a_n\to0$, mais $(a_n)$ n'est pas décroissante ($a_3\approx0{,}244<a_4=0{,}75$). Et $(-1)^na_n=\frac{(-1)^n}{\sqrt n}+\frac1n$ : la série $\sum(-1)^na_n$ est la somme d'une série convergente (critère appliqué à $\frac1{\sqrt n}$) et d'une série divergente, donc diverge.
- **Limite nulle.** Si $a_n\to\ell>0$, le terme général ne tend pas vers $0$ : divergence grossière. Exemple : $a_n=1+\frac1{n+1}$, décroissante.
- **À partir d'un certain rang.** Si $(a_n)$ n'est décroissante qu'à partir du rang $N$, la série converge encore, mais la majoration $|R_n|\leq a_{n+1}$ n'est garantie que pour $n\geq N$.

## Démonstration

Notons $S_n=\sum_{k=0}^{n}(-1)^ka_k$. Pour $n\in\mathbb{N}$ :

- $S_{2n+2}-S_{2n}=-a_{2n+1}+a_{2n+2}\leq0$ : $(S_{2n})$ est décroissante ;
- $S_{2n+3}-S_{2n+1}=a_{2n+2}-a_{2n+3}\geq0$ : $(S_{2n+1})$ est croissante ;
- $S_{2n}-S_{2n+1}=a_{2n+1}\to0$.

Les suites $(S_{2n})$ et $(S_{2n+1})$ sont donc [[suites-adjacentes|adjacentes]] : elles convergent vers une même limite $S$, avec $S_{2n+1}\leq S\leq S_{2n}$ pour tout $n$. Comme les suites extraites d'indices pairs et impairs ont la même limite, $(S_n)$ converge vers $S$ ([[suites-extraites]]) : c'est le point 1 et le point 2.

Pour le point 3 : si $n=2m$, $0\leq S_{2m}-S\leq S_{2m}-S_{2m+1}=a_{2m+1}$, donc $R_{2m}=S-S_{2m}\in[-a_{2m+1},0]$. Si $n=2m+1$, $0\leq S-S_{2m+1}\leq S_{2m+2}-S_{2m+1}=a_{2m+2}$, donc $R_{2m+1}\in[0,a_{2m+2}]$. Dans les deux cas, $R_n$ a le signe de $(-1)^{n+1}$ et $|R_n|\leq a_{n+1}$.

## Exemples et contre-exemples

- $\sum_{n\geq1}\frac{(-1)^{n+1}}{n}$ converge et vaut $\ln2$. En intégrant sur $[0,1]$ l'identité $\frac{1}{1+t}=\sum_{k=0}^{n-1}(-t)^k+\frac{(-t)^n}{1+t}$, on obtient $\ln2=\sum_{k=1}^{n}\frac{(-1)^{k+1}}{k}+(-1)^n\int_0^1\frac{t^n}{1+t}\,dt$, et $0\leq\int_0^1\frac{t^n}{1+t}\,dt\leq\frac1{n+1}$.
- $\sum_{n\geq1}\frac{(-1)^n}{\sqrt n}$ converge, mais pas absolument : c'est une série [[series-absolument-convergentes|semi-convergente]].
- $\sum_{n\geq0}\frac{(-1)^n}{2n+1}=\frac\pi4$ (série de Leibniz). Le critère donne $|R_n|\leq\frac{1}{2n+3}$ : il faut environ $500$ termes pour garantir une erreur inférieure à $10^{-3}$. La convergence est lente.
- $\sum_{n\geq0}\frac{(-1)^n}{n!}=e^{-1}$, et $|e^{-1}-S_n|\leq\frac{1}{(n+1)!}$ : convergence rapide.
- $\sum_{n\geq2}\frac{(-1)^n}{\sqrt n+(-1)^n}$ diverge : son terme est alterné, de valeur absolue tendant vers $0$, mais non décroissante, et $\frac{(-1)^n}{\sqrt n+(-1)^n}=\frac{(-1)^n}{\sqrt n}-\frac{1}{n+(-1)^n\sqrt n}$, somme du terme d'une série convergente et de l'opposé d'un terme positif équivalent à $\frac1n$.

## Erreurs classiques

- **Oublier de vérifier la décroissance** de $(a_n)$, ou la « vérifier » par un équivalent : $a_n\sim\frac1{\sqrt n}$ ne dit rien de la monotonie de $(a_n)$.
- **Utiliser des équivalents** pour une série alternée : $u_n\sim\frac{(-1)^n}{\sqrt n}$ ne permet pas de conclure (voir le dernier exemple).
- **Appliquer le critère à $u_n$ au lieu de $a_n=|u_n|$** : on demande la décroissance de la valeur absolue, pas celle du terme signé.
- **Mal indexer le reste** : $|R_n|\leq a_{n+1}$, premier terme négligé.

## À l'oral

**Bac+3.** La « règle spéciale des séries alternées » figure explicitement au programme bac+3 (rapport du jury bac+3 2026, programme 2027 p. 22) ; elle n'est pas au programme spécifique bac+5. Comme notion mise en jeu, on attend : l'énoncé avec ses trois hypothèses (alternance, décroissance, limite nulle), la démonstration par les suites adjacentes, la majoration du reste et son usage pour une valeur approchée, le contre-exemple sans décroissance, et la distinction avec la convergence absolue. Le calcul de $\ln2$ ou de $e^{-1}$ à $10^{-3}$ près, avec un script Python de quelques lignes, fait un bon exercice d'ouverture.

**Recul pour l'enseignement.** La preuve n'utilise que des suites adjacentes ; la majoration du reste illustre la différence entre une valeur approchée « garantie » et une valeur « observée » à l'écran, utile pour les leçons sur les algorithmes (leçon 41) et les valeurs approchées.

## Pour aller plus loin

Le critère d'Abel généralise ce résultat : si $(a_n)$ décroît vers $0$ et si les sommes partielles de $\sum b_n$ sont bornées, alors $\sum a_nb_n$ converge. Par exemple, $\sum\frac{\cos(n\theta)}{n}$ converge pour $\theta\notin2\pi\mathbb{Z}$.
