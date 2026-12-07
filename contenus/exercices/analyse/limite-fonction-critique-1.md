---
id: limite-fonction-critique-1
type: critique
titre: "Un δ choisi trop vite"
notions: [limite-fonction]
geste: rediger-preuve
difficulte: 2
duree: 12
profils: []
confusions: []
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat doit démontrer, **avec la définition** de la limite, que $x^2 \to 4$ quand $x \to 2$. Voici sa rédaction. Trouve la première ligne fausse, explique pourquoi la preuve ne tient pas, puis rédige une démonstration correcte.

## Raisonnement
1. Soit $\varepsilon > 0$. On cherche $\delta > 0$ tel que, pour tout réel $x$, $|x - 2| \leq \delta \Rightarrow |x^2 - 4| \leq \varepsilon$.
2. Pour tout réel $x$, $|x^2 - 4| = |x - 2|\,|x + 2|$.
3. Comme $x$ est proche de $2$, on a $|x + 2| \leq 4$.
4. Posons $\delta = \dfrac{\varepsilon}{4}$. Si $|x - 2| \leq \delta$, alors $|x^2 - 4| \leq 4\delta = \varepsilon$.
5. Donc $x^2 \to 4$ quand $x \to 2$.

## Indices
1. Teste la ligne 3 avec $x = 2{,}1$.
2. « $x$ proche de $2$ » n'est pas une hypothèse : la seule hypothèse disponible est $|x - 2| \leq \delta$, et $\delta$ n'est pas encore choisi à la ligne 3.
3. Impose d'abord $\delta \leq 1$ : que peut-on dire alors de $|x + 2|$ ?

## Étape clé
Majorer le facteur parasite $|x + 2|$ **avant** de choisir $\delta$, en s'imposant $\delta \leq 1$, puis prendre $\delta = \min\left(1, \frac{\varepsilon}{5}\right)$.

## Corrigé
**La ligne 3 est fausse.** Pour $x = 2{,}1$, $|x + 2| = 4{,}1 > 4$. Plus profondément, « $x$ est proche de $2$ » ne veut rien dire tant que $\delta$ n'est pas fixé : si $\varepsilon = 100$, la ligne 4 donne $\delta = 25$, et $x = 27$ vérifie $|x - 2| \leq \delta$ alors que $|x^2 - 4| = 725 > \varepsilon$. La majoration de $|x + 2|$ doit découler de $|x - 2| \leq \delta$, ce qui oblige à contrôler $\delta$. Les lignes 1 et 2 sont justes.

**Démonstration correcte.** Soit $\varepsilon > 0$ ; posons $\delta = \min\left(1, \frac{\varepsilon}{5}\right) > 0$. Soit $x$ réel tel que $|x - 2| \leq \delta$.

- Comme $\delta \leq 1$, $1 \leq x \leq 3$, donc $|x + 2| = x + 2 \leq 5$.
- Comme $\delta \leq \frac{\varepsilon}{5}$, $|x^2 - 4| = |x - 2|\,|x + 2| \leq 5\delta \leq \varepsilon$.

Ainsi $\forall \varepsilon > 0,\ \exists \delta > 0,\ \forall x \in \mathbb{R},\ |x - 2| \leq \delta \Rightarrow |x^2 - 4| \leq \varepsilon$ : $x^2 \to 4$ quand $x \to 2$.

**Remarque.** La conclusion de la ligne 5 est vraie (la fonction carré est continue) ; c'est la preuve qui est fausse. C'est la situation typique des copies où le résultat est juste et la démonstration ne vaut rien.

## Erreurs fréquentes
- Accuser la ligne 4 : le calcul y est juste **si** la ligne 3 l'était.
- Prendre $\delta = \frac{\varepsilon}{|x + 2|}$ : $\delta$ ne peut pas dépendre de $x$, il est choisi avant.
- Oublier le minimum avec $1$ et ne garder que $\delta = \frac{\varepsilon}{5}$, ce qui reproduit la même erreur pour $\varepsilon$ grand.
