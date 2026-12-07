---
id: primitives-fractions-rationnelles-critique-1
type: critique
titre: "Un pôle double à qui il manque un terme"
notions: [primitives-fractions-rationnelles]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: []
ligne_fautive: 2
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat calcule $I = \displaystyle\int_0^1 \frac{\mathrm{d}x}{(x+1)^2(x+2)}$. Repère la ligne fausse, explique l'erreur et donne la valeur de $I$.

## Raisonnement
1. Les pôles $-1$ et $-2$ ne sont pas dans $[0,1]$ : l'intégrande est continu sur $[0,1]$.
2. Il existe deux réels $a$ et $b$ tels que $\dfrac{1}{(x+1)^2(x+2)} = \dfrac{a}{(x+1)^2} + \dfrac{b}{x+2}$.
3. En multipliant par $(x+1)^2$ et en faisant $x = -1$ : $a = 1$. En multipliant par $x+2$ et en faisant $x = -2$ : $b = 1$.
4. Une primitive sur $[0,1]$ est donc $x \mapsto -\dfrac{1}{x+1} + \ln(x+2)$.
5. Ainsi $I = \left(-\dfrac12 + \ln 3\right) - (-1 + \ln 2) = \dfrac12 + \ln\dfrac32$.

## Indices
1. Teste l'égalité de la ligne 2 en $x = 0$ avec les valeurs de la ligne 3.
2. Combien de termes un pôle double apporte-t-il dans la décomposition en éléments simples ?
3. Pour le coefficient manquant, multiplie par $x$ et fais tendre $x$ vers $+\infty$.

## Étape clé
Le facteur $(x+1)^2$ apporte **deux** termes, $\frac{\alpha}{x+1}$ et $\frac{\beta}{(x+1)^2}$. La méthode « multiplier puis évaluer au pôle » donne $\beta$ et le coefficient de $\frac{1}{x+2}$, mais pas $\alpha$, qu'il faut obtenir autrement.

## Corrigé
**La ligne 2 est fausse.** La forme proposée oublie le terme en $\frac{1}{x+1}$. Avec $a = b = 1$, elle donnerait en $x = 0$ : $1 + \frac12 = \frac32$, alors que $\frac{1}{1^2 \cdot 2} = \frac12$. La ligne 3 applique correctement la méthode, mais à une forme impossible ; les lignes 4 et 5 en héritent. La ligne 1 est juste.

**Décomposition correcte.** Il existe des réels $\alpha, \beta, \gamma$ tels que

$$
\frac{1}{(x+1)^2(x+2)} = \frac{\alpha}{x+1} + \frac{\beta}{(x+1)^2} + \frac{\gamma}{x+2} .
$$

- Multiplier par $(x+1)^2$ et faire $x = -1$ : $\beta = 1$.
- Multiplier par $x+2$ et faire $x = -2$ : $\gamma = \frac{1}{(-1)^2} = 1$.
- Multiplier par $x$ et faire tendre $x$ vers $+\infty$ : $0 = \alpha + \gamma$, donc $\alpha = -1$.

Contrôle en $x = 0$ : $-1 + 1 + \frac12 = \frac12$.

**Calcul.** Sur $[0,1]$, une primitive est $G(x) = -\ln(x+1) - \dfrac{1}{x+1} + \ln(x+2)$, d'où

$$
I = G(1) - G(0) = \left(-\ln 2 - \frac12 + \ln 3\right) - (0 - 1 + \ln 2) = \frac12 + \ln\frac34 \approx 0{,}212 .
$$

**Vraisemblance.** L'intégrande est compris entre $\frac{1}{12}$ et $\frac12$ sur $[0,1]$ : la valeur trouvée par le candidat, environ $0{,}905$, était impossible.

## Erreurs fréquentes
- Accuser la ligne 3 : le calcul y est juste, c'est la forme de départ qui ne convient pas.
- Chercher $\alpha$ en évaluant en $x = -1$ après multiplication par $x+1$ : l'expression reste infinie.
- Oublier de contrôler la décomposition en un point simple, comme $x = 0$.
