---
id: fonction-logarithme
titre: "Fonction logarithme népérien"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[fonction-exponentielle]]", "[[theoreme-bijection]]"]
ouvre_sur: ["[[puissances-croissances-comparees]]"]
voir_aussi: ["[[derivee-reciproque]]", "[[theoreme-fondamental-analyse]]", "[[inegalites-convexite]]", "[[primitives-usuelles]]"]
origine: lemme
relecture: a-relire
---

## Définition

**Définition du programme de terminale.** La fonction $\exp$ est continue et strictement croissante sur $\mathbb{R}$, de limites $0$ en $-\infty$ et $+\infty$ en $+\infty$. Elle réalise donc une bijection de $\mathbb{R}$ sur $]0, +\infty[$ ([[theoreme-bijection]]). Pour $x > 0$, $\ln x$ est l'**unique réel $y$ tel que $e^y = x$**. Ainsi :
$$
\text{pour } x > 0 \text{ et } y \in \mathbb{R}, \qquad y = \ln x \iff e^y = x .
$$

**Définition par l'intégrale** (ancienne définition du lycée, courante en licence). $\ln$ est l'unique primitive sur $]0, +\infty[$ de $x \mapsto \frac1x$ qui s'annule en $1$ :
$$
\ln x = \int_1^x \frac{\mathrm{d}t}{t} \qquad (x > 0).
$$
Dans cette approche, on construit $\ln$ d'abord, puis on définit $\exp$ comme sa réciproque.

**Cohérence des deux définitions.** Avec la première, $\ln$ est dérivable ([[derivee-reciproque]], car $\exp'$ ne s'annule pas) et $\ln'(x) = \frac{1}{\exp'(\ln x)} = \frac{1}{\exp(\ln x)} = \frac1x$, avec $\ln 1 = 0$ : c'est la primitive de la seconde définition. Réciproquement, la fonction $L$ définie par l'intégrale est une bijection de $]0, +\infty[$ sur $\mathbb{R}$ dont la réciproque $E$ vérifie $E' = E$ et $E(0) = 1$, donc $E = \exp$ (voir [[fonction-exponentielle]]) et $L = \ln$.

**Logarithme de base $a$** ($a > 0$, $a \neq 1$) : $\log_a x = \dfrac{\ln x}{\ln a}$ ; $\log_{10}$ est le logarithme décimal.

## Énoncé

Pour tous réels $a, b > 0$ et tout $n \in \mathbb{Z}$ :
- $\ln(ab) = \ln a + \ln b$, $\ln\frac1a = -\ln a$, $\ln \frac{a}{b} = \ln a - \ln b$, $\ln(a^n) = n\ln a$, $\ln\sqrt{a} = \frac12 \ln a$ ;
- $\ln$ est dérivable sur $]0, +\infty[$, $\ln'(x) = \frac1x$ ; elle est strictement croissante et concave ;
- $\lim_{x \to +\infty} \ln x = +\infty$, $\lim_{x \to 0^+} \ln x = -\infty$, $\lim_{x \to 0} \dfrac{\ln(1+x)}{x} = 1$ ;
- si $u$ est dérivable et **strictement positive** sur un intervalle $I$, $(\ln u)' = \dfrac{u'}{u}$ ; sur $\mathbb{R}^*$, $x \mapsto \ln|x|$ a pour dérivée $x \mapsto \frac1x$.

## Hypothèses à vérifier

- **Positivité des arguments.** $\ln(ab) = \ln a + \ln b$ demande $a, b > 0$ : pour $a = b = -1$, $\ln(ab) = \ln 1 = 0$ existe mais $\ln a$ n'est pas défini. Pour $x \neq 0$, la formule correcte est $\ln(x^2) = 2\ln|x|$.
- **Un intervalle pour les primitives.** Sur $\mathbb{R}^*$, les primitives de $x \mapsto \frac1x$ sont les fonctions égales à $\ln|x| + C_1$ sur $]-\infty, 0[$ et à $\ln|x| + C_2$ sur $]0, +\infty[$, avec deux constantes **indépendantes**.
- **Le domaine de $\ln \circ u$** : $x \mapsto \ln(x^2 - 1)$ est définie sur $]-\infty, -1[ \cup ]1, +\infty[$, pas sur $\mathbb{R}$.

## Démonstration

**Relation fonctionnelle** (première définition). Pour $a, b > 0$ : $e^{\ln a + \ln b} = e^{\ln a}e^{\ln b} = ab$, donc $\ln(ab) = \ln a + \ln b$ par définition. On en déduit $\ln\frac1a = -\ln a$ (prendre $b = \frac1a$), puis $\ln(a^n) = n\ln a$ par récurrence pour $n \in \mathbb{N}$, et pour $n < 0$ avec $\ln\frac1a$.

**Relation fonctionnelle** (seconde définition). Fixons $a > 0$ et posons $g(x) = L(ax) - L(x)$ sur $]0, +\infty[$. Alors $g'(x) = \frac{a}{ax} - \frac1x = 0$ ; sur l'intervalle $]0, +\infty[$, $g$ est constante, égale à $g(1) = L(a)$.

**Limites** (seconde définition). $L$ est strictement croissante ($L' > 0$) et $L(2^n) = nL(2)$ avec $L(2) > 0$, donc $L$ n'est pas majorée : $L(x) \to +\infty$ en $+\infty$ (limite monotone). Et $L(x) = -L\left(\frac1x\right) \to -\infty$ en $0^+$. Par le théorème de la bijection, $L$ est une bijection de $]0, +\infty[$ sur $\mathbb{R}$, et sa réciproque $E$ vérifie $E'(y) = \frac{1}{L'(E(y))} = E(y)$, $E(0) = 1$.

**Concavité.** $\ln''(x) = -\frac{1}{x^2} < 0$. D'où $\ln x \leq x - 1$ (tangente en $1$, voir [[inegalites-convexite]]).

**Limite en $0$ du taux.** $\frac{\ln(1+x)}{x} = \frac{\ln(1+x) - \ln 1}{x} \to \ln'(1) = 1$.

## Exemples et contre-exemples

- **Équations.** $\ln(x - 1) + \ln(x + 1) = \ln 3$ : on doit avoir $x > 1$ ; alors $\ln(x^2 - 1) = \ln 3$, $x^2 = 4$, et seule $x = 2$ convient. La solution $x = -2$ de l'équation transformée est étrangère : elle n'est pas dans le domaine.
- **Deux fonctions différentes.** $f : x \mapsto \ln(x^2)$ est définie sur $\mathbb{R}^*$, $g : x \mapsto 2\ln x$ seulement sur $]0, +\infty[$ ; elles coïncident sur $]0, +\infty[$.
- **Taux moyen.** Une grandeur multipliée par $1{,}35$ en $10$ ans a un coefficient multiplicateur annuel moyen $1{,}35^{1/10} = e^{\frac{\ln 1{,}35}{10}} \approx 1{,}0305$, soit un taux d'environ $3{,}05\,\%$ par an, et non $3{,}5\,\%$.
- **Caractérisation.** Les fonctions $f$ dérivables sur $]0, +\infty[$ telles que $f(xy) = f(x) + f(y)$ sont les $x \mapsto k\ln x$ : en dérivant par rapport à $x$, $y f'(xy) = f'(x)$, d'où (avec $x = 1$) $f'(y) = \frac{f'(1)}{y}$, et $f(1) = 0$.

## Erreurs classiques

- **« $\ln(a + b) = \ln a + \ln b$ »** : pour $a = b = 1$, $\ln 2 \neq 0$.
- **« $(\ln u)' = \frac1u$ »** : on oublie $u'$.
- **Résoudre sans domaine**, puis garder des solutions étrangères (exemple ci-dessus).
- **« $\ln(x^2) = 2\ln x$ » sur $\mathbb{R}^*$** ; ou primitive de $\frac1x$ sur $\mathbb{R}^*$ « égale à $\ln|x| + C$ » avec une seule constante.
- **Confondre réciproque et inverse** : $\ln$ est la réciproque de $\exp$, alors que $\frac{1}{\exp} = \exp(-\cdot)$.

## À l'oral

- **Leçon 34 (fonctions logarithmes)** : le jury attend un choix de définition assumé et cohérent avec la leçon 33. En terminale, $\ln$ est la réciproque de $\exp$ ; signale que l'on peut aussi partir de l'intégrale $\int_1^x \frac{\mathrm{d}t}{t}$ et définir $\exp$ ensuite, et sache montrer que les deux chemins mènent à la même fonction. Question fréquente : « Ta définition de $\ln$ dépend de celle de $\exp$ ; et si l'on part de l'intégrale ? »
- **Développement possible** : à partir de $L(x) = \int_1^x \frac{\mathrm{d}t}{t}$, relation fonctionnelle, limites, bijection, réciproque égale à $\exp$.
- **Leçons 24 (taux d'évolution), 43 (approche historique), 44 (autres disciplines)** : taux moyen, logarithmes de Neper et Briggs (tables de calcul, antérieures à la fonction exponentielle), aire sous l'hyperbole (Grégoire de Saint-Vincent), pH, décibels.
- **Oral 1 bac+3** : sois prête à énoncer les deux définitions et à prouver leur équivalence, et à justifier la dérivée de $\ln|x|$ sur $\mathbb{R}^*$.

## Pour aller plus loin

Sur $\mathbb{C}$, il n'existe pas de logarithme continu sur $\mathbb{C}^*$ tout entier : on se restreint à un domaine comme $\mathbb{C} \setminus\, ]-\infty, 0]$ (détermination principale de l'argument).
