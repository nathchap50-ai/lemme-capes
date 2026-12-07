---
id: limite-de-la-derivee
titre: "Théorème de la limite de la dérivée"
domaine: analyse
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[accroissements-finis]]"]
ouvre_sur: []
voir_aussi: ["[[derivabilite]]", "[[derivees-successives]]", "[[developpements-limites]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $I$ un intervalle, $a \in I$ et $f : I \to \mathbb{R}$ telle que

- $f$ est **continue sur $I$** (en particulier en $a$),
- $f$ est dérivable sur $I \setminus \{a\}$,
- $f'(x)$ admet une limite $\ell$ quand $x \to a$, $x \neq a$.

Alors :

- si $\ell \in \mathbb{R}$, $f$ est dérivable en $a$ et $f'(a) = \ell$ ; la fonction $f'$ est alors continue en $a$ ;
- si $\ell = +\infty$ ou $-\infty$, $\dfrac{f(x) - f(a)}{x - a} \to \ell$ : $f$ n'est pas dérivable en $a$ et sa courbe admet une tangente verticale au point d'abscisse $a$.

Le résultat vaut aussi d'un seul côté (limite à droite de $f'$, dérivée à droite de $f$). C'est l'outil standard pour montrer qu'une fonction définie par morceaux, ou prolongée par continuité, est dérivable, voire de classe $\mathcal{C}^1$.

## Hypothèses à vérifier

- **Continuité en $a$.** $f(x) = x$ pour $x \leq 0$ et $f(x) = x + 1$ pour $x > 0$ : $f'(x) = 1$ pour tout $x \neq 0$, donc $f' \to 1$ ; mais $f$ n'est pas continue en $0$, donc pas dérivable en $0$.
- **Le théorème donne une condition suffisante, pas nécessaire.** $f(x) = x^2 \sin\frac1x$ pour $x \neq 0$, $f(0) = 0$. Comme $\left|\frac{f(x)}{x}\right| \leq |x|$, $f$ est dérivable en $0$ avec $f'(0) = 0$. Mais $f'(x) = 2x\sin\frac1x - \cos\frac1x$ pour $x \neq 0$ n'a pas de limite en $0$ (le premier terme tend vers $0$, le second prend les valeurs $-1$ et $1$ aussi près de $0$ qu'on veut). Si $f'$ n'a pas de limite, il faut revenir au taux d'accroissement.

## Démonstration

Soit $x \in I$, $x \neq a$. Notons $J_x$ le segment d'extrémités $a$ et $x$ ; il est inclus dans $I$ (intervalle). La fonction $f$ est continue sur $J_x$ et dérivable à l'intérieur de $J_x$ (qui ne contient pas $a$). L'égalité des [[accroissements-finis]] fournit $c_x$ strictement compris entre $a$ et $x$ tel que
$$
\frac{f(x) - f(a)}{x - a} = f'(c_x).
$$
Comme $0 < |c_x - a| < |x - a|$, on a $c_x \to a$ quand $x \to a$, avec $c_x \neq a$. Par composition des limites, $f'(c_x) \to \ell$. Donc le taux d'accroissement de $f$ en $a$ tend vers $\ell$ : c'est la conclusion dans les deux cas ($\ell$ fini ou infini). Si $\ell$ est fini, $f'(a) = \ell = \lim_{x \to a} f'(x)$, ce qui est la continuité de $f'$ en $a$.

Ici le point $c_x$ n'est pas maîtrisé, mais on n'en a pas besoin : il suffit qu'il soit coincé entre $a$ et $x$.

## Exemples et contre-exemples

- **$x \mapsto x|x|$.** Continue sur $\mathbb{R}$, dérivable sur $\mathbb{R}^*$ avec $f'(x) = 2|x|$ (calcul sur $]0,+\infty[$ où $f(x) = x^2$ et sur $]-\infty,0[$ où $f(x) = -x^2$). Comme $2|x| \to 0$, $f$ est dérivable en $0$ avec $f'(0) = 0$, et $f' : x \mapsto 2|x|$ est continue : $f$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}$. Elle n'est pas deux fois dérivable en $0$, puisque $x \mapsto 2|x|$ ne l'est pas.
- **Raccord d'une fonction plate.** $f(x) = e^{-1/x}$ pour $x > 0$ et $f(x) = 0$ pour $x \leq 0$. $f$ est continue en $0$ ($e^{-1/x} \to 0$). Pour $x > 0$, $f'(x) = \frac{1}{x^2}e^{-1/x} \to 0$ quand $x \to 0^+$ (poser $u = \frac1x \to +\infty$ : $u^2 e^{-u} \to 0$) ; pour $x < 0$, $f'(x) = 0$. Donc $f$ est dérivable en $0$, $f'(0) = 0$, et $f$ est de classe $\mathcal{C}^1$ sur $\mathbb{R}$. En itérant le raisonnement, on montre qu'elle est de classe $\mathcal{C}^\infty$.
- **Prolongement par continuité.** $f(x) = \frac{\sin x}{x}$, $f(0) = 1$. Pour $x \neq 0$, $f'(x) = \frac{g(x)}{x^2}$ avec $g(x) = x\cos x - \sin x$. On a $g(0) = 0$ et $g'(t) = -t\sin t$, donc $|g'(t)| \leq t^2 \leq x^2$ pour $|t| \leq |x|$ (car $|\sin t| \leq |t|$). L'inégalité des accroissements finis donne $|g(x)| \leq x^2|x|$, d'où $|f'(x)| \leq |x| \to 0$. Ainsi $f'(0) = 0$ et $f$ est $\mathcal{C}^1$ sur $\mathbb{R}$.
- **Tangente verticale.** $x \mapsto \sqrt{x}$ sur $[0,+\infty[$ : $f'(x) = \frac{1}{2\sqrt x} \to +\infty$ quand $x \to 0^+$, donc pas de dérivée à droite en $0$ et tangente verticale.

## Erreurs classiques

- **Oublier de vérifier la continuité en $a$** (premier contre-exemple).
- **Croire la réciproque** : « $f$ dérivable en $a$, donc $f'$ a une limite en $a$ », ou « dérivable, donc de classe $\mathcal{C}^1$ ». Le contre-exemple $x^2\sin\frac1x$ est à connaître.
- **Calculer $f'(a)$ en remplaçant $x$ par $a$ dans une formule établie seulement pour $x \neq a$** : pour $x|x|$, la formule $f'(x) = 2|x|$ n'est démontrée qu'en dehors de $0$ ; c'est le théorème qui l'étend.
- **Conclure qu'une fonction n'est pas dérivable en $a$ parce que $f'$ n'a pas de limite en $a$** : c'est encore la réciproque.

## À l'oral

- Hors programme du lycée, mais utile au professeur pour les fonctions définies par morceaux. **Leçon 32 (nombre dérivé, fonction dérivée)** : la dérivabilité de $x \mapsto x|x|$ ou d'un raccord se traite au lycée par le taux d'accroissement ; le théorème donne le recul pour concevoir ces exemples.
- **Leçon 44 (applications à d'autres disciplines)** et **leçon 25 (modélisation)** : raccords « sans à-coup » de deux morceaux de courbes (toboggan, route, rail), où l'on demande égalité des valeurs et des pentes au point de raccord. Le théorème justifie qu'alors la fonction raccordée est dérivable.
- **Oral 1 bac+3** : énoncé avec l'hypothèse de continuité, preuve par les accroissements finis, et le contre-exemple $x^2\sin\frac1x$ pour la réciproque.

## Pour aller plus loin

Une fonction dérivée, même discontinue, vérifie la propriété des valeurs intermédiaires (théorème de Darboux) : une dérivée ne peut donc pas présenter de saut (limites à gauche et à droite finies et distinctes). Avec le théorème de la limite de la dérivée, on obtient : si $f'$ a des limites finies à gauche et à droite en $a$, elles sont égales à $f'(a)$.
