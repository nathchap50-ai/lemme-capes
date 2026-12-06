---
id: oral-exercice-notion-oral-2
type: oral-exercice
titre: "Oral 1 bac+3 : point fixe, cos x = x et théorème des valeurs intermédiaires"
notions: [oral-exercice-notion, theoreme-valeurs-intermediaires, dichotomie]
geste: expliquer-oral
difficulte: 2
duree: 60
profils: [capes-ext-bac3-2027]
confusions: [propriete-non-demontrable]
origine: lemme
relecture: a-relire
---

## Énoncé

Sujet sur le modèle de l'oral 1 bac+3 (exercice, puis notion mise en jeu avec attendus ; rapport du jury bac+3 2026, p. 63-67). Prépare un exposé de 20 minutes qui présente la résolution de l'exercice et la notion, puis entraîne-toi aux questions de l'échange.

**Exercice.**
1. Soit $f : [0, 1] \to [0, 1]$ une fonction continue. Montre que $f$ admet un point fixe.
2. Montre qu'il existe un unique réel $\alpha \in [0, 1]$ tel que $\cos \alpha = \alpha$.
3. Écris un algorithme de dichotomie qui fournit un encadrement de $\alpha$ d'amplitude au plus $10^{-3}$. Combien d'itérations sont nécessaires ?
4. On définit $g$ sur $[-1, 1]$ par $g(x) = \sin\frac{1}{x}$ si $x \neq 0$ et $g(0) = 0$. Montre que $g$ n'est pas continue en $0$, mais que pour tous $a < b$ dans $[-1, 1]$ et tout $k$ compris entre $g(a)$ et $g(b)$, il existe $c \in [a, b]$ tel que $g(c) = k$.

**Notion mise en jeu** : continuité et théorème des valeurs intermédiaires. Il est attendu que le candidat sache démontrer le théorème des valeurs intermédiaires et donner des contre-exemples lorsque ses hypothèses ne sont pas satisfaites.

## Indices
1. Pour la question 1, applique le TVI à $x \mapsto f(x) - x$.
2. Pour l'unicité à la question 2, étudie les variations de $h(x) = \cos x - x$.
3. Pour la question 4, sur tout intervalle $]0, \varepsilon[$, la fonction $x \mapsto \sin\frac1x$ prend toutes les valeurs de $[-1, 1]$.

## Étape clé
Dans la démonstration du TVI, le passage à la limite qui donne $f(c) = k$ : il utilise la continuité de $f$ **au point** $c$, et c'est la seule hypothèse de continuité dont on a besoin. La question 4 montre que la réciproque est fausse.

## Corrigé

**1. Point fixe.** Soit $\varphi(x) = f(x) - x$, continue sur $[0, 1]$ comme différence de fonctions continues. Comme $f$ est à valeurs dans $[0, 1]$, $\varphi(0) = f(0) \geq 0$ et $\varphi(1) = f(1) - 1 \leq 0$. Par le TVI, $0$ étant compris entre $\varphi(1)$ et $\varphi(0)$, il existe $c \in [0, 1]$ tel que $\varphi(c) = 0$, soit $f(c) = c$.

**2. Équation $\cos x = x$.** Pour $x \in [0, 1] \subset [0, \frac{\pi}{2}]$, $\cos x \in [\cos 1, 1] \subset [0, 1]$, donc la question 1 donne l'existence. Pour l'unicité, soit $h(x) = \cos x - x$ : $h$ est dérivable et $h'(x) = -\sin x - 1 < 0$ sur $[0, 1]$ (car $\sin x \geq 0$), donc $h$ est strictement décroissante et s'annule au plus une fois. Avec $h(0) = 1 > 0$ et $h(1) = \cos 1 - 1 < 0$, il existe un unique $\alpha \in\, ]0, 1[$ tel que $\cos \alpha = \alpha$ ; numériquement $\alpha \approx 0{,}739$.

**3. Dichotomie.**
```python
from math import cos

def dichotomie(precision):
    a, b = 0, 1
    while b - a > precision:
        m = (a + b) / 2
        if cos(m) - m > 0:
            a = m
        else:
            b = m
    return a, b
```
Invariant : $h(a) > 0 \geq h(b)$ à chaque étape (c'est vrai au départ puisque $h(0) > 0 > h(1)$), donc $\alpha \in\, ]a, b]$ par stricte décroissance de $h$. Après $n$ itérations, $b - a = 2^{-n}$ ; il faut $2^{-n} \leq 10^{-3}$, soit $n \geq 10$ (car $2^{10} = 1024$). L'algorithme termine puisque l'amplitude est divisée par 2 à chaque tour.

**4. Réciproque fausse.**
*Non-continuité en $0$.* Pour $x_n = \frac{1}{\frac{\pi}{2} + 2n\pi}$, $x_n \to 0$ et $g(x_n) = 1$, qui ne tend pas vers $g(0) = 0$.
*Propriété des valeurs intermédiaires.* Soient $a < b$ dans $[-1, 1]$ et $k$ entre $g(a)$ et $g(b)$ ; on a $k \in [-1, 1]$. Si $0 \notin [a, b]$, $g$ est continue sur $[a, b]$ et le TVI s'applique. Si $0 \in [a, b]$, alors $[a, b]$ contient un intervalle $]0, \varepsilon[$ ou $]-\varepsilon, 0[$ avec $\varepsilon > 0$. Sur $]0, \varepsilon[$, $\frac1x$ parcourt $]\frac{1}{\varepsilon}, +\infty[$, qui contient un intervalle de longueur $2\pi$, sur lequel le sinus prend toutes les valeurs de $[-1, 1]$ ; de même sur $]-\varepsilon, 0[$ par imparité. Il existe donc $c \in [a, b]$ tel que $g(c) = k$.

**Exposé de la notion (à intégrer à la présentation).**

*Définition.* $f$ définie sur un intervalle $I$ est continue en $a \in I$ si : $\forall \varepsilon > 0,\ \exists \eta > 0,\ \forall x \in I,\ |x - a| < \eta \Rightarrow |f(x) - f(a)| < \varepsilon$.

*Théorème des valeurs intermédiaires.* Si $f$ est continue sur $[a, b]$, pour tout $k$ compris entre $f(a)$ et $f(b)$, il existe $c \in [a, b]$ tel que $f(c) = k$. Forme équivalente : l'image d'un intervalle par une fonction continue est un intervalle.

*Démonstration par dichotomie.* On suppose $f(a) \leq k \leq f(b)$ (sinon on remplace $f$ par $-f$ et $k$ par $-k$). On construit $a_0 = a$, $b_0 = b$ et, avec $m_n = \frac{a_n + b_n}{2}$ : si $f(m_n) \leq k$, $(a_{n+1}, b_{n+1}) = (m_n, b_n)$, sinon $(a_{n+1}, b_{n+1}) = (a_n, m_n)$. Par récurrence, $f(a_n) \leq k \leq f(b_n)$ et $b_n - a_n = \frac{b - a}{2^n}$. Les suites $(a_n)$ croissante et $(b_n)$ décroissante sont adjacentes, de limite commune $c \in [a, b]$ ([[suites-adjacentes]]). Par continuité de $f$ en $c$, $f(a_n) \to f(c)$ et $f(b_n) \to f(c)$ ; le passage à la limite dans les inégalités larges donne $f(c) \leq k \leq f(c)$.

*Contre-exemples aux hypothèses.* Continuité : la partie entière sur $[0, 1]$ ne prend pas la valeur $\frac12$. Intervalle : $x \mapsto \frac1x$ sur $[-1, 0[ \cup ]0, 1]$ ne s'annule pas. Unicité : $\cos$ sur $[0, 3\pi]$ s'annule trois fois. Réciproque : la question 4.

## Questions du jury
1. Où intervient la propriété de la borne supérieure (ou un axiome équivalent) dans votre démonstration ?
2. Donnez une autre démonstration du TVI, en considérant la borne supérieure de $\{x \in [a, b] \mid f(x) \leq k\}$.
3. Le TVI est-il vrai pour une fonction continue de $\mathbb{Q}$ dans $\mathbb{Q}$ ?
4. Une fonction continue et injective sur un intervalle est-elle nécessairement strictement monotone ?
5. Le point fixe de la question 1 est-il unique en général ? Donnez un exemple.
6. Le résultat de la question 1 reste-t-il vrai pour une fonction continue de $]0, 1[$ dans $]0, 1[$ ?
7. La suite définie par $u_0 = 0$ et $u_{n+1} = \cos u_n$ converge-t-elle vers $\alpha$ ? Comparez sa vitesse avec celle de la dichotomie.
8. Écrivez la négation de la continuité de $g$ en $0$ avec des quantificateurs.
9. Une fonction dérivée vérifie-t-elle toujours la propriété des valeurs intermédiaires ?
10. Comment le TVI est-il présenté en terminale ? Qu'est-ce qui y est admis ?

## Erreurs fréquentes
- Oublier de justifier que $\cos$ envoie $[0, 1]$ dans $[0, 1]$ avant d'appliquer la question 1.
- Conclure à l'unicité directement par le TVI.
- Dans la démonstration du TVI, affirmer $f(c) = k$ sans passage à la limite ni continuité en $c$.
- Croire qu'une fonction vérifiant la propriété des valeurs intermédiaires est continue.
- Citer le théorème de Darboux ou la borne supérieure sans savoir les énoncer : le jury demandera les détails.
