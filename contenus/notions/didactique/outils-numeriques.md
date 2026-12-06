---
id: outils-numeriques
titre: "Outils numériques en classe"
domaine: didactique
programmes: [lycee, college]
profils: [capes-ext-bac5-2027]
prerequis: ["[[concevoir-sequence]]"]
ouvre_sur: []
voir_aussi: ["[[tableur]]", "[[fonctions-python]]", "[[boucles]]", "[[scratch-college]]", "[[simulation-aleatoire]]"]
origine: lemme
relecture: a-relire
---

## Ce qui est attendu

L'écrit 2 demande une réflexion sur l'usage d'outils numériques dans une séquence ; à la leçon, les illustrations GeoGebra ou Python sont appréciées (rapports bac+5 2025 et 2026). Les logiciels disponibles en préparation de la leçon sont GeoGebra, Python (éditeur Pyzo avec numpy, scipy, matplotlib), Scratch, LibreOffice et un émulateur de calculatrice NumWorks (rapport bac+5 2025, p. 41). Il ne s'agit pas d'utiliser un outil pour lui-même, mais de dire **ce qu'il apporte à l'apprentissage**.

## Méthode

Quatre fonctions principales, à nommer explicitement :

- **Conjecturer** : multiplier les cas (déplacer un point dans GeoGebra, calculer cent termes d'une suite au tableur). Le numérique **ne démontre pas** : la conjecture appelle une preuve.
- **Visualiser** : une courbe, une tangente qui glisse, un solide dans l'espace, un nuage de points.
- **Simuler** : répéter une expérience aléatoire pour observer la stabilisation des fréquences ([[simulation-aleatoire]], [[loi-grands-nombres]]).
- **Calculer et programmer** : automatiser un calcul long, mettre en œuvre un algorithme (seuil, dichotomie, méthode d'Euler). La programmation est aussi un objet d'enseignement en soi (Scratch au collège, Python au lycée).

Pour chaque usage, précise : qui manipule (le professeur en vidéoprojection ou l'élève), à quel moment de la séquence, et ce que l'élève écrit ensuite.

## Exemples

**Tableur, suite géométrique.** En colonne A les rangs $n$, en B les termes : `B2` contient $u_0 = 1000$ et `B3` la formule `=B2*1,05`, recopiée vers le bas. La recopie illustre la relation de récurrence $u_{n+1} = 1{,}05\,u_n$. Si la raison est dans une cellule, disons `E1`, il faut écrire `=B2*$E$1` : la référence absolue est une source d'erreur classique ([[tableur]]).

**Python, recherche de seuil** ([[boucles]]) :

```python
def seuil(S):
    n = 0
    u = 1000
    while u < S:
        u = 1.05 * u
        n = n + 1
    return n
```

`seuil(2000)` renvoie $15$ : $1000 \times 1{,}05^{14} \approx 1979{,}9$ et $1000 \times 1{,}05^{15} \approx 2078{,}9$. Une boucle `while` convient car on ne connaît pas à l'avance le nombre d'itérations ; quand on le connaît (calculer $u_{20}$), une boucle `for` est plus naturelle. Le jury 2026 note que cette différence est mal connue (rapport bac+5 2026, p. 35).

**GeoGebra, géométrie** : construire un triangle quelconque et ses trois médianes, déplacer un sommet : les médianes restent concourantes. Conjecture, puis preuve (vectorielle en seconde, ou par les milieux au collège).

## Erreurs classiques

- **Confondre conjecture et preuve** : « on voit sur GeoGebra que les points sont alignés ». Le sujet 2025 de l'écrit 2 partait justement d'une figure qui semblait montrer un alignement inexact.
- **Assimiler algorithme et ordinateur** : un algorithme peut s'exécuter à la main (rapport bac+5 2026, p. 35).
- **Erreurs d'arrondi non commentées** : $0{,}1 + 0{,}2$ ne vaut pas exactement $0{,}3$ en Python, à cause de la représentation binaire des flottants.
- **Outil plaqué** sur une séance sans lui donner de fonction précise.

## À l'oral

Dans le plan d'une leçon, une illustration numérique bien choisie (une seule, préparée et testée) vaut mieux que trois improvisées. Leçons naturellement concernées : 29 (suites $u_{n+1} = f(u_n)$), 38 (calculs approchés d'intégrales), 39 (résolution approchée d'équations), 41 (problèmes et algorithmes).
