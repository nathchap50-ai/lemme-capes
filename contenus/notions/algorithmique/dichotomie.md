---
id: dichotomie
titre: "Méthode de dichotomie"
domaine: algorithmique
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[boucles]]", "[[theoreme-valeurs-intermediaires]]"]
ouvre_sur: []
voir_aussi: ["[[suites-adjacentes]]", "[[methode-de-newton]]", "[[fonctions-python]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

Soit $a < b$ deux réels et $f : [a, b] \to \mathbb{R}$ une fonction **continue** telle que $f(a)\,f(b) \leq 0$. On définit $a_0 = a$, $b_0 = b$ et, pour tout $n \in \mathbb{N}$, avec $m_n = \frac{a_n + b_n}{2}$ :

- si $f(a_n)\,f(m_n) \leq 0$, alors $a_{n+1} = a_n$ et $b_{n+1} = m_n$ ;
- sinon, $a_{n+1} = m_n$ et $b_{n+1} = b_n$.

Alors $(a_n)$ est croissante, $(b_n)$ est décroissante, $b_n - a_n = \frac{b-a}{2^n}$, et les deux suites convergent vers un même réel $c \in [a, b]$ tel que $f(c) = 0$. De plus $a_n \leq c \leq b_n$, donc $|a_n - c| \leq \frac{b-a}{2^n}$ pour tout $n$.

## Démonstration

Par récurrence, $f(a_n)\,f(b_n) \leq 0$ pour tout $n$ : c'est vrai pour $n = 0$ ; si $f(a_n) f(m_n) \leq 0$, le nouvel intervalle est $[a_n, m_n]$ ; sinon $f(a_n)$ et $f(m_n)$ sont non nuls et de même signe, et $f(m_n) f(b_n)$ a le signe de $f(a_n) f(b_n)$, donc est $\leq 0$. Les suites $(a_n)$ et $(b_n)$ sont monotones de sens contraires et leur différence tend vers 0 : elles sont adjacentes ([[suites-adjacentes]]) et ont une limite commune $c$. Par continuité de $f$ en $c$, $f(a_n) f(b_n) \to f(c)^2$, et ce nombre est $\leq 0$ par passage à la limite : $f(c) = 0$.

Cette preuve redonne le [[theoreme-valeurs-intermediaires]] ; en terminale spécialité, la dichotomie est l'algorithme associé à ce théorème.

## Exemples et contre-exemples

```python
def dichotomie(f, a, b, epsilon):
    while b - a > epsilon:
        m = (a + b) / 2
        if f(a) * f(m) <= 0:
            b = m
        else:
            a = m
    return a, b
```

Avec `f(x) = x**2 - 2` sur $[1, 2]$ et `epsilon = 0.001`, la boucle fait 10 passages (le plus petit $n$ tel que $2^{-n} \leq 10^{-3}$) et renvoie un encadrement de $\sqrt{2}$ d'amplitude inférieure à $10^{-3}$.

**Continuité indispensable.** Pour $f(x) = \frac{1}{x}$ sur $[-1, 1]$ (prolongée par $f(0) = 1$), on a $f(-1) f(1) < 0$ mais $f$ ne s'annule pas : l'algorithme renvoie un encadrement de 0, qui n'est pas un zéro.

## Erreurs classiques

- Oublier l'hypothèse de continuité, ou ne vérifier le changement de signe qu'aux bornes sans le maintenir au fil des étapes.
- Se tromper sur le nombre d'étapes : il faut $\frac{b-a}{2^n} \leq \varepsilon$, soit $n \geq \log_2\frac{b-a}{\varepsilon}$.
- Confondre précision sur $x$ (largeur de l'intervalle) et petitesse de $f(x)$.
- Croire que la méthode trouve tous les zéros : elle en approche un seul.

## À l'oral

Leçons 31 (théorème des valeurs intermédiaires), 39 (résolution approchée d'équations) et 41 (algorithmes). Comparer avec la [[methode-de-newton]] : la dichotomie gagne un chiffre binaire par étape, Newton double à peu près le nombre de décimales exactes près d'une racine simple.
