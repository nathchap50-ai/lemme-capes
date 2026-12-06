---
id: fonctions-deux-variables-ce-1
type: contre-exemple
titre: "Continue sur chaque droite, discontinue en l'origine"
notions: [fonctions-deux-variables]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: [capes-ext-bac3-2027]
confusions: [limite-le-long-des-droites]
origine: lemme
relecture: a-relire
---

## Énoncé
Donne une fonction $f : \mathbb{R}^2 \to \mathbb{R}$, **bornée**, telle que :
- pour tout vecteur non nul $(\alpha, \beta)$, $f(t\alpha, t\beta) \to f(0,0)$ quand $t \to 0$ ;
- $f$ n'est pas continue en $(0,0)$.

Vérifie toutes les propriétés.

## Indices
1. Le long d'une droite $y = mx$, il faut que $f$ tende vers $f(0,0)$ ; le long d'une courbe tangente à l'axe des abscisses, ce n'est pas obligatoire.
2. Cherche une fraction dont le numérateur et le dénominateur ont le même « poids » quand on remplace $y$ par $x^2$.
3. Essaie $f(x,y) = \frac{x^2y}{x^4+y^2}$, $f(0,0) = 0$. Pour la borne, compare $x^4+y^2$ et $2|x^2y|$.

## Étape clé
Choisir le bon chemin non rectiligne : la parabole $y = x^2$ rend le numérateur et le dénominateur du même ordre ($x^4$).

## Corrigé
Soit $f(x,y) = \dfrac{x^2y}{x^4+y^2}$ si $(x,y) \neq (0,0)$ et $f(0,0) = 0$. Le dénominateur ne s'annule qu'en $(0,0)$, donc $f$ est bien définie.

**Bornée.** Pour tous réels $u, v$, $u^2+v^2 \geq 2|uv|$ ; avec $u = x^2$, $v = y$ : $x^4+y^2 \geq 2x^2|y|$. Donc $|f(x,y)| \leq \frac12$ pour $(x,y) \neq (0,0)$, et $|f| \leq \frac12$ sur $\mathbb{R}^2$.

**Limite nulle le long de chaque droite.** Soit $(\alpha,\beta) \neq (0,0)$ et $t \neq 0$.
- Si $\beta = 0$ : $f(t\alpha, 0) = 0$.
- Si $\beta \neq 0$ : $f(t\alpha, t\beta) = \dfrac{t^3\alpha^2\beta}{t^4\alpha^4 + t^2\beta^2} = \dfrac{t\alpha^2\beta}{t^2\alpha^4+\beta^2}$. Le dénominateur tend vers $\beta^2 > 0$ et le numérateur vers $0$ : la limite est $0 = f(0,0)$.

**Non continue en $(0,0)$.** Pour $x \neq 0$, $f(x,x^2) = \dfrac{x^4}{x^4+x^4} = \dfrac12$. La suite $u_n = (\frac1n, \frac1{n^2})$ tend vers $(0,0)$ et $f(u_n) = \frac12$ ne tend pas vers $f(0,0) = 0$.

## Erreurs fréquentes
- Proposer $\frac{xy}{x^2+y^2}$ : elle est bien bornée et discontinue, mais elle vaut $\frac{\alpha\beta}{\alpha^2+\beta^2}$ le long de la droite dirigée par $(\alpha,\beta)$, qui n'est pas nul en général. Elle ne vérifie pas la première condition.
- Traiter seulement les droites $y = mx$ et oublier l'axe vertical ($\alpha = 0$), ou l'inverse.
- Oublier de justifier que $f$ est bornée.
