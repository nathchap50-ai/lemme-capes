---
id: fonction-exponentielle
titre: "Fonction exponentielle"
domaine: analyse
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[operations-derivees]]"]
ouvre_sur: ["[[fonction-logarithme]]", "[[fonctions-hyperboliques]]", "[[edo-lineaire-ordre-1]]", "[[loi-de-poisson]]", "[[loi-exponentielle]]"]
voir_aussi: ["[[exponentielle-complexe]]", "[[developpements-serie-entiere]]", "[[inegalites-convexite]]", "[[suites-arithmetiques-geometriques]]"]
origine: lemme
relecture: a-relire
---

## Définition

**Théorème-définition (programme de première).** Il existe une **unique** fonction $f$ dérivable sur $\mathbb{R}$ telle que $f' = f$ et $f(0) = 1$. On l'appelle fonction exponentielle et on la note $\exp$. On pose $e = \exp(1) \approx 2{,}718$.

Au lycée, l'existence est admise (on la rend plausible par la méthode d'Euler) ; l'unicité se démontre.

**Autres définitions possibles**, toutes équivalentes :
1. **Par une série entière** : $\exp(x) = \sum_{n=0}^{+\infty} \frac{x^n}{n!}$, de rayon de convergence infini.
2. **Comme réciproque du logarithme**, quand on a d'abord défini $\ln$ comme la primitive de $x \mapsto \frac1x$ sur $]0, +\infty[$ qui s'annule en $1$ (voir [[fonction-logarithme]]).
3. **Comme limite** : $\exp(x) = \lim_{n \to +\infty} \left(1 + \frac{x}{n}\right)^n$.

La cohérence repose sur l'unicité : chacune de ces constructions fournit une fonction dérivable sur $\mathbb{R}$, égale à sa dérivée et valant $1$ en $0$ ; c'est donc la même fonction.

## Énoncé

Pour tous réels $a$, $b$ et tout entier relatif $n$ :
- $\exp(a + b) = \exp(a)\exp(b)$, $\exp(-a) = \dfrac{1}{\exp(a)}$, $\exp(na) = \exp(a)^n$ ;
- $\exp(a) > 0$ ; $\exp$ est strictement croissante et convexe sur $\mathbb{R}$ ;
- $\lim_{x \to +\infty} \exp(x) = +\infty$, $\lim_{x \to -\infty} \exp(x) = 0$, $\lim_{x \to 0} \dfrac{\exp(x) - 1}{x} = 1$.

**Notation $e^x$.** Comme $\exp(n) = e^n$ pour $n \in \mathbb{Z}$ et $\exp\left(\frac{p}{q}\right) = \sqrt[q]{e^p}$ pour $p \in \mathbb{Z}$, $q \in \mathbb{N}^*$, on **pose** $e^x = \exp(x)$ pour tout réel $x$ : la notation prolonge les puissances rationnelles de $e$.

## Hypothèses à vérifier

- **La condition initiale.** Sans $f(0) = 1$, l'unicité tombe : pour tout réel $k$, $x \mapsto k\,e^x$ vérifie $f' = f$.
- **Un intervalle.** Sur $\mathbb{R} \setminus \{1\}$, la fonction égale à $e^x$ sur $]-\infty, 1[$ et à $5e^x$ sur $]1, +\infty[$ vérifie $f' = f$ et $f(0) = 1$, sans être la restriction de $\exp$. L'unicité utilise « dérivée nulle sur un intervalle, donc constante ».
- **Ne pas présupposer ce qu'on veut démontrer.** Si l'énoncé ne donne que $f' = f$ et $f(0) = 1$, ni la positivité, ni la relation fonctionnelle, ni la notation $e^x$ ne sont acquises : il faut les démontrer.

## Démonstration

Soit $f$ dérivable sur $\mathbb{R}$ avec $f' = f$ et $f(0) = 1$ (existence admise).

**1. $f$ ne s'annule pas.** Posons $\varphi(x) = f(x)f(-x)$. Alors $\varphi'(x) = f'(x)f(-x) - f(x)f'(-x) = f(x)f(-x) - f(x)f(-x) = 0$. Sur l'intervalle $\mathbb{R}$, $\varphi$ est constante, égale à $\varphi(0) = 1$. Donc $f(x)f(-x) = 1$ et $f(x) \neq 0$.

**2. Unicité.** Si $g$ vérifie aussi $g' = g$, $g(0) = 1$, alors $\left(\frac{g}{f}\right)' = \frac{g'f - gf'}{f^2} = \frac{gf - gf}{f^2} = 0$, donc $\frac{g}{f}$ est constante, égale à $\frac{g(0)}{f(0)} = 1$.

**3. Relation fonctionnelle.** Soit $a$ réel. La fonction $h : x \mapsto \frac{f(x+a)}{f(a)}$ vérifie $h' = h$ et $h(0) = 1$, donc $h = f$ par unicité : $f(x+a) = f(x)f(a)$.

**4. Signe et variations.** $f(x) = f\left(\frac{x}{2}\right)^2 > 0$ (carré d'un réel non nul). Comme $f' = f > 0$, $f$ est strictement croissante ; comme $f'' = f > 0$, elle est convexe.

**5. Limites.** Par convexité (tangente en $0$), $f(x) \geq 1 + x$, donc $f(x) \to +\infty$ en $+\infty$ ; puis $f(x) = \frac{1}{f(-x)} \to 0$ en $-\infty$. Enfin $\frac{f(x) - 1}{x} \to f'(0) = f(0) = 1$.

**Cohérence avec les autres définitions.**
- *Série entière.* $S(x) = \sum \frac{x^n}{n!}$ a un rayon infini (règle de d'Alembert). On peut dériver terme à terme sur $\mathbb{R}$ ([[series-entieres-regularite]]) : $S'(x) = \sum_{n \geq 1} \frac{x^{n-1}}{(n-1)!} = S(x)$, et $S(0) = 1$. Donc $S = \exp$.
- *Réciproque de $\ln$.* Si $\ln$ est définie comme primitive de $\frac1x$ nulle en $1$, c'est une bijection strictement croissante de $]0, +\infty[$ sur $\mathbb{R}$ ([[theoreme-bijection]]). Sa réciproque $E$ est dérivable car $\ln'$ ne s'annule pas, et $E'(y) = \frac{1}{\ln'(E(y))} = E(y)$ ([[derivee-reciproque]]), avec $E(0) = 1$. Donc $E = \exp$.
- *Limite.* Pour $x$ fixé et $n > |x|$, $n \ln\left(1 + \frac{x}{n}\right) \to x$ (car $\frac{\ln(1+u)}{u} \to 1$), et $\exp$ est continue : $\left(1 + \frac{x}{n}\right)^n \to e^x$.

## Exemples et contre-exemples

- **Équation $y' = ay$.** Les fonctions dérivables sur $\mathbb{R}$ telles que $f' = af$ sont exactement les $x \mapsto k e^{ax}$, $k \in \mathbb{R}$ : poser $g(x) = f(x)e^{-ax}$ et vérifier $g' = 0$ ([[edo-lineaire-ordre-1]]).
- **Méthode d'Euler** sur $[0,1]$ avec le pas $\frac1n$ : $y_{k+1} = y_k\left(1 + \frac1n\right)$, donc $y_n = \left(1 + \frac1n\right)^n$, qui tend vers $e$ (et reste inférieur à $e$).
- **Taux d'accroissement.** $\lim_{x \to 0} \frac{e^{3x} - 1}{x} = 3$ : c'est la dérivée en $0$ de $x \mapsto e^{3x}$.
- **Une fausse « exponentielle ».** $f : x \mapsto 2^x$ vérifie $f(a+b) = f(a)f(b)$ et $f(0) = 1$, mais $f' = (\ln 2) f \neq f$ : la relation fonctionnelle seule ne caractérise pas $\exp$ (il faut en plus $f'(0) = 1$).

## Erreurs classiques

- **Utiliser des propriétés non démontrées.** Le rapport du jury bac+5 2026 (épreuve 1, problème 2, partie III) rappelle que, lorsque l'énoncé définit $\exp$ par $f' = f$, $f(0) = 1$, aucune autre propriété ne peut être utilisée sans preuve.
- **Dériver $e^x$ comme une puissance** : « $(e^x)' = x e^{x-1}$ ». L'exposant varie ; $(e^{u})' = u' e^{u}$.
- **Oublier la constante** : « $f' = f$ donc $f = \exp$ ». Sans condition initiale, $f = k\exp$.
- **Écrire $e^{a+b} = e^a + e^b$** ou $e^{ab} = e^a e^b$. Contre-exemple : $a = b = 1$.
- **Conclure $f(x) > 0$ de $f(x) \neq 0$ sans argument** : il faut le carré $f(x/2)^2$ ou le théorème des valeurs intermédiaires.

## À l'oral

- **Leçon 33 (fonctions exponentielles)** : place la définition par l'équation différentielle (niveau première), puis l'unicité, la relation fonctionnelle, le passage à $e^x$, enfin les fonctions $x \mapsto e^{kx}$ et les modèles d'évolution. Le jury pose souvent la question « comment définis-tu l'exponentielle, et comment sais-tu que c'est la même que la somme de la série ? » : prépare la réponse par l'unicité.
- **Développement possible** : unicité et non-annulation via $\varphi(x) = f(x)f(-x)$, puis relation fonctionnelle, puis positivité et limites. Durée réaliste : 10 minutes au tableau.
- **Leçons 36 (équations différentielles), 40 (modèles d'évolution), 43 (approche historique)** : discrétisation de la croissance exponentielle par les suites géométriques ; méthode d'Euler.
- **Oral 1 bac+3** : sois prête à donner deux définitions et à justifier leur équivalence, et à prouver $e^x \geq 1 + x$.

## Pour aller plus loin

La série $\sum \frac{z^n}{n!}$ définit l'exponentielle sur $\mathbb{C}$, avec $e^{i\theta} = \cos\theta + i\sin\theta$ ([[exponentielle-complexe]]). L'encadrement $0 < e - \sum_{k=0}^{n} \frac{1}{k!} < \frac{1}{n!\,n}$, valable pour $n \geq 1$, conduit à l'irrationalité de $e$.
