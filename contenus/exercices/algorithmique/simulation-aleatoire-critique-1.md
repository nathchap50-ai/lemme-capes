---
id: simulation-aleatoire-critique-1
type: critique
titre: "Une simulation pour juger des dés"
notions: [simulation-aleatoire]
geste: verifier-hypotheses
difficulte: 1
duree: 10
profils: []
confusions: [frequence-egale-probabilite]
ligne_fautive: 3
origine: lemme
relecture: a-relire
---

## Énoncé
Un élève utilise la fonction suivante, qui simule $n$ lancers de deux dés équilibrés et renvoie la fréquence des sommes égales à 7. Trouve la ligne fautive de son raisonnement.

```python
from random import randint

def frequence_sept(n):
    compteur = 0
    for k in range(n):
        if randint(1, 6) + randint(1, 6) == 7:
            compteur = compteur + 1
    return compteur / n
```

## Raisonnement
1. On exécute `frequence_sept(1000)`, qui simule 1000 lancers de deux dés.
2. On obtient $0{,}172$.
3. La probabilité d'obtenir une somme égale à 7 vaut donc $0{,}172$.
4. Elle diffère de $\frac{1}{6} \approx 0{,}167$ : les dés sont mal équilibrés.

## Indices
1. Si on exécute de nouveau la fonction, obtient-on le même résultat ?
2. Les dés simulés par `randint(1, 6)` sont-ils équilibrés ?
3. Quel ordre de grandeur de fluctuation attendre pour 1000 essais ?

## Étape clé
Une fréquence observée est une valeur aléatoire, qui fluctue autour de la probabilité.

## Corrigé
**La ligne 3 est fausse.** $0{,}172$ est une fréquence observée sur un échantillon de 1000 lancers ; une nouvelle exécution donnera une autre valeur. La probabilité, elle, vaut $\frac{6}{36} = \frac{1}{6}$ pour des dés équilibrés, et c'est ce que simule le programme.

Pour $n = 1000$ et $p = \frac16$, l'écart-type de la fréquence observée vaut $\sqrt{\frac{p(1-p)}{n}} \approx 0{,}012$ : des écarts de l'ordre du centième sont courants. L'écart observé, $0{,}172 - 0{,}167 \approx 0{,}005$, vaut moins d'un demi écart-type : la valeur $0{,}172$ n'a rien d'anormal. (Le repère de seconde « environ 95 % des fréquences dans $\left[p - \frac{1}{\sqrt n}, p + \frac{1}{\sqrt n}\right]$ » est ici très prudent : pour $p = \frac16$, la probabilité exacte est voisine de $0{,}99$.) La ligne 4 découle de l'erreur : ici les dés simulés sont équilibrés par construction.

## Erreurs fréquentes
- Accuser la ligne 1 : `range(1000)` donne bien 1000 lancers.
- Conclure à partir d'une seule simulation.
