---
id: dichotomie-calcul-1
type: calcul
titre: "Dichotomie : étapes à la main, nombre d'étapes, coût"
notions: [dichotomie]
geste: appliquer
difficulte: 2
duree: 25
profils: []
confusions: []
reponse: '[1{,}25 ;\ 1{,}375] \text{ après 3 étapes} ;\ n = 22 ;\ 23 \text{ évaluations de } f \text{ au lieu de } 44'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Soit $f(x) = x^3 - x - 1$. Justifie que la dichotomie s'applique sur $[1, 2]$, puis effectue à la main les trois premières étapes. Quel encadrement obtiens-tu ?
2. Sur un intervalle de longueur $3$, combien d'étapes faut-il au minimum pour obtenir un encadrement d'amplitude au plus $10^{-6}$ ?
3. La fonction suivante évalue $f$ deux fois par passage.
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
Réécris-la pour qu'elle n'évalue $f$ qu'une fois par passage (et une fois avant la boucle), donne un invariant de boucle qui justifie ta version, et compare le nombre d'évaluations de $f$ dans la situation de la question 2.

## Indices
1. $f$ est un polynôme ; calcule $f(1)$ et $f(2)$.
2. À chaque étape, calcule $f(m)$ et compare son signe à celui de $f(a)$.
3. Pour la seconde question, cherche le plus petit $n$ tel que $2^n \geq 3 \times 10^6$, sachant que $2^{10} = 1024$.
4. Pour la troisième question, garde dans une variable la valeur de $f$ à la borne gauche, et mets-la à jour seulement quand cette borne change.

## Étape clé
Conserver la moitié où le signe change, et résoudre $\frac{3}{2^n} \leq 10^{-6}$.

## Corrigé
1. $f$ est continue, $f(1) = -1 < 0$ et $f(2) = 5 > 0$.
   - $m = 1{,}5$ : $f(1{,}5) = 3{,}375 - 1{,}5 - 1 = 0{,}875 > 0$ ; on garde $[1 ; 1{,}5]$.
   - $m = 1{,}25$ : $f(1{,}25) \approx 1{,}953 - 1{,}25 - 1 = -0{,}297 < 0$ ; on garde $[1{,}25 ; 1{,}5]$.
   - $m = 1{,}375$ : $f(1{,}375) \approx 2{,}600 - 1{,}375 - 1 = 0{,}225 > 0$ ; on garde $[1{,}25 ; 1{,}375]$.

   Après trois étapes, le zéro est dans $[1{,}25 ; 1{,}375]$, d'amplitude $\frac{1}{8}$.
2. Il faut $\frac{3}{2^n} \leq 10^{-6}$, soit $2^n \geq 3 \times 10^6$. Or $2^{21} = 2\,097\,152 < 3 \times 10^6$ et $2^{22} = 4\,194\,304 \geq 3 \times 10^6$. Il faut donc $n = 22$ étapes.

3. On mémorise $f(a)$ :
```python
def dichotomie(f, a, b, epsilon):
    fa = f(a)
    while b - a > epsilon:
        m = (a + b) / 2
        fm = f(m)
        if fa * fm <= 0:
            b = m
        else:
            a, fa = m, fm
    return a, b
```
Invariant, vrai avant la boucle et conservé par chaque passage : `fa` vaut $f(a)$ et $f(a)\,f(b) \leq 0$. Quand on garde la moitié gauche, $a$ ne change pas, donc `fa` reste juste ; sinon $a$ prend la valeur $m$ et `fa` la valeur $f(m)$. Les intervalles successifs sont donc exactement ceux de la version initiale.

Dans la situation de la question 2, la boucle fait 22 passages : la version initiale évalue $f$ $2 \times 22 = 44$ fois, la nouvelle $1 + 22 = 23$ fois. Le gain compte quand chaque évaluation de $f$ est coûteuse.

## Erreurs fréquentes
- Garder la mauvaise moitié en comparant $f(m)$ à $0$ au lieu de comparer son signe à celui de $f(a)$ (ici, c'est équivalent car $f(a) < 0$ à chaque étape, mais pas en général).
- Répondre 21 : $\frac{3}{2^{21}} \approx 1{,}4 \times 10^{-6} > 10^{-6}$.
