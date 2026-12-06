---
id: analyser-production-eleve-prod-6
type: analyse-production
titre: "Terminale : récurrence et convergence d'une suite récurrente"
notions: [analyser-production-eleve, raisonnement-par-recurrence, suites-recurrentes, limite-monotone-suites]
geste: expliquer-oral
difficulte: 3
duree: 45
profils: [capes-ext-bac5-2027]
confusions: [constat-sans-analyse]
origine: lemme
relecture: a-relire
---

## Énoncé

Un professeur de terminale (spécialité mathématiques) donne l'exercice suivant.

**Exercice.** On considère la suite $(u_n)$ définie par $u_0 = 0$ et, pour tout $n \in \mathbb{N}$, $u_{n+1} = \sqrt{2 + u_n}$.
1. Montre par récurrence que, pour tout $n \in \mathbb{N}$, $0 \leq u_n \leq u_{n+1} \leq 2$.
2. En déduis que la suite $(u_n)$ converge.
3. Détermine sa limite.

**Production de Clara.**
> 1. Initialisation : $u_0 = 0$ et $u_1 = \sqrt2$, donc $0 \leq u_0 \leq u_1 \leq 2$. Hérédité : supposons que pour tout $n$, $0 \leq u_n \leq u_{n+1} \leq 2$. Alors en particulier $0 \leq u_{n+1} \leq u_{n+2} \leq 2$. Donc la propriété est héréditaire.
> 2. La suite est croissante et majorée par 2, donc elle converge.
> 3. La limite est 2 car la suite est majorée par 2.

**Production de Mehdi.**
> 1. Initialisation : $u_0 = 0$, $u_1 = \sqrt2 \approx 1{,}41$, donc $0 \leq u_0 \leq u_1 \leq 2$. Hérédité : on suppose $0 \leq u_n \leq u_{n+1} \leq 2$. Alors $2 \leq u_n + 2 \leq u_{n+1} + 2 \leq 4$, donc $\sqrt2 \leq u_{n+1} \leq u_{n+2} \leq 2$ car la fonction racine carrée est croissante.
> 2. Comme $u_n \leq 2$ pour tout $n$, la suite converge vers 2.
> 3. $\ell = \sqrt{2 + \ell}$ donc $\ell^2 = 2 + \ell$, donc $\ell = 2$ ou $\ell = -1$. Donc $\ell = 2$.

**Production de Rose.**
> 1. À la calculatrice : $u_1 \approx 1{,}414$ ; $u_2 \approx 1{,}848$ ; $u_3 \approx 1{,}962$ ; $u_4 \approx 1{,}990$. Les termes augmentent et restent inférieurs à 2.
> 2. D'après la question 1, la suite est croissante et majorée, donc elle converge.
> 3. La limite $\ell$ vérifie $\ell = \sqrt{2 + \ell}$, donc $\ell \geq 0$ et $\ell^2 - \ell - 2 = 0$. $\Delta = 9$, $\ell = 2$ ou $\ell = -1$. Comme $\ell \geq 0$, $\ell = 2$.

**Questions.**
1. Rédige la réponse attendue à la question 1 telle qu'elle pourrait figurer dans un cahier d'élève.
2. Analyse chaque production en termes de réussites et d'erreurs.
3. Explique pourquoi l'hérédité de Clara n'est pas une démonstration.
4. Propose une remédiation pour l'erreur commune à Clara et Mehdi sur la limite, puis ce que tu dirais à Rose sur sa question 1.

## Indices
1. Écris la propriété $P(n)$ avant de commencer ; dans l'hérédité, $n$ est fixé.
2. Une suite croissante majorée par 2 converge-t-elle toujours vers 2 ? Cherche une suite croissante majorée par 2 de limite 1.
3. Pour la question 3, quelles justifications manquent chez Mehdi ?

## Étape clé
Distinguer « supposer $P(n)$ pour un entier $n$ fixé » et « supposer $P(n)$ pour tout $n$ ». Dans le second cas, on a supposé exactement ce qu'il fallait démontrer.

## Corrigé

**1. Réponse attendue.**

Pour $n \in \mathbb{N}$, notons $P(n)$ la propriété : « $0 \leq u_n \leq u_{n+1} \leq 2$ ».

*Initialisation.* $u_0 = 0$ et $u_1 = \sqrt{2 + 0} = \sqrt2$. Comme $0 \leq \sqrt2 \leq 2$, on a $0 \leq u_0 \leq u_1 \leq 2$ : $P(0)$ est vraie.

*Hérédité.* Soit $n \in \mathbb{N}$ tel que $P(n)$ soit vraie : $0 \leq u_n \leq u_{n+1} \leq 2$. En ajoutant 2 : $2 \leq u_n + 2 \leq u_{n+1} + 2 \leq 4$. La fonction racine carrée est croissante sur $[0, +\infty[$, donc $\sqrt2 \leq \sqrt{u_n + 2} \leq \sqrt{u_{n+1} + 2} \leq \sqrt4$, c'est-à-dire $\sqrt2 \leq u_{n+1} \leq u_{n+2} \leq 2$. Comme $\sqrt2 \geq 0$, on obtient $0 \leq u_{n+1} \leq u_{n+2} \leq 2$ : $P(n+1)$ est vraie.

*Conclusion.* Par récurrence, pour tout $n \in \mathbb{N}$, $0 \leq u_n \leq u_{n+1} \leq 2$.

(Pour la suite : la question 1 montre que $(u_n)$ est croissante et majorée par 2, donc convergente par le théorème de la limite monotone. Sa limite $\ell$ vérifie $0 \leq \ell \leq 2$ par passage à la limite dans les inégalités ; la fonction $x \mapsto \sqrt{2 + x}$ étant continue sur $[0, 2]$, la limite vérifie $\ell = \sqrt{2 + \ell}$, d'où $\ell^2 - \ell - 2 = 0$, soit $(\ell - 2)(\ell + 1) = 0$, et $\ell = 2$ car $\ell \geq 0$.)

**2. Analyse.**

*Clara.*
- Initialisation juste et bien rédigée.
- Hérédité : elle suppose la propriété vraie « pour tout $n$ », ce qui est la conclusion visée ; le passage de $P(n)$ à $P(n+1)$ n'est alors qu'une relecture. Erreur de **logique** sur la structure de la récurrence, relevée par le rapport du jury bac+5 2025 (p. 31) dans une production du sujet. Elle n'utilise jamais la relation $u_{n+1} = \sqrt{2 + u_n}$, signe que le cœur du raisonnement manque.
- Question 2 juste (théorème de la limite monotone, même s'il n'est pas nommé).
- Question 3 : elle confond **majorant** et **limite**. Une suite croissante majorée converge vers sa **borne supérieure**, qui est le plus petit des majorants, pas vers un majorant quelconque.

*Mehdi.*
- Question 1 presque entièrement juste : hérédité correcte, croissance de la racine carrée invoquée. Il ne formule pas $P(n)$, ne conclut pas explicitement et ne revient pas de $\sqrt2 \leq u_{n+1}$ à $0 \leq u_{n+1}$ : défauts de **rédaction** mineurs.
- Question 2 : même confusion que Clara entre majorant et limite. De plus, il n'utilise pas la croissance : il croit qu'être majorée suffit à converger (la suite $(-1)^n$ est majorée par 2 et diverge).
- Question 3 : l'équation et sa résolution sont justes, mais deux justifications manquent : pourquoi $\ell$ vérifie $\ell = \sqrt{2+\ell}$ (passage à la limite, continuité de $x \mapsto \sqrt{2+x}$) et pourquoi on écarte $-1$ ($\ell \geq 0$). Il a de bonnes techniques, des justifications lacunaires.

*Rose.*
- Question 1 : elle calcule des valeurs approchées justes et formule une **conjecture** raisonnable, mais ne démontre rien. Elle confond observation de quelques termes et preuve pour tout $n$. Réussite toutefois sur la compétence *Chercher* : l'exploration numérique est pertinente avant la preuve.
- Question 2 : raisonnement juste **sous réserve** de la question 1.
- Question 3 : la meilleure des trois, avec l'argument $\ell \geq 0$ tiré de la racine. Seule manque la justification du passage à la limite.

**3. Pourquoi l'hérédité de Clara ne prouve rien.** L'hérédité doit établir l'implication « pour tout $n \in \mathbb{N}$, $P(n) \Rightarrow P(n+1)$ » : on fixe un entier $n$, on suppose $P(n)$ pour **cet** entier, et on démontre $P(n+1)$. Clara suppose « $\forall n,\ P(n)$ », qui est exactement la conclusion : son argument est circulaire et « prouverait » n'importe quelle propriété vraie au rang 0, par exemple « $u_n = 0$ pour tout $n$ ».

**4. Remédiations.**

*Majorant et limite (Clara, Mehdi)* : proposer la suite $v_n = 1 - \frac{1}{n+1}$, croissante et majorée par 2, dont les élèves calculent quelques termes ; elle tend vers 1, pas vers 2. Puis faire formuler : « une suite croissante majorée converge, et sa limite est inférieure ou égale à tout majorant ». Pour Mehdi, ajouter $w_n = (-1)^n$ : majorée et divergente, la croissance est indispensable.

*Pour Rose* : valoriser l'exploration (« ta conjecture est juste et tes calculs aussi »), puis montrer ses limites : quatre termes ne disent rien du millième. Lui demander ce qu'il faudrait savoir pour passer de $u_4$ à $u_5$, puis de $u_n$ à $u_{n+1}$ : cela amène l'hérédité. Pour la convaincre que l'observation des premiers termes peut tromper, une suite qui croît sur ses premiers termes puis décroît suffit, par exemple $a_n = n(10 - n)$ : $0, 9, 16, 21, 24, 25, 24, \dots$

## Erreurs fréquentes
- Écrire que Clara « a oublié l'hérédité » : elle en a écrit une, c'est sa structure logique qui est fausse.
- Ne pas repérer chez Mehdi l'absence de l'hypothèse de croissance à la question 2.
- Pénaliser Rose sans reconnaître la valeur de sa démarche exploratoire.
- Dans la correction, écrire « supposons $P(n)$ vraie pour tout $n$ » ou oublier de vérifier que la limite est positive.
