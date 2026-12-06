---
id: scratch-college
titre: "Programmer au collège avec Scratch"
domaine: algorithmique
programmes: [college]
profils: [capes-ext-bac5-2027]
prerequis: ["[[boucles]]"]
ouvre_sur: []
voir_aussi: ["[[variables-affectation]]", "[[instructions-conditionnelles]]", "[[transformations-du-plan]]", "[[programmes-et-cycles]]"]
origine: lemme
relecture: a-relire
---

## Définition

**Scratch** est un langage de programmation visuel : on assemble des blocs emboîtables qui commandent un ou plusieurs « lutins » sur une scène. Il sert de support au thème « algorithmique et programmation » du cycle 4, et le brevet comporte régulièrement un exercice qui s'appuie sur un script Scratch.

Les blocs utiles en mathématiques :

- **événements** : « quand le drapeau vert est cliqué », envoi et réception de messages (plusieurs scripts peuvent s'exécuter en parallèle) ;
- **mouvement et stylo** : « avancer de … », « tourner de … degrés », « aller à x: … y: … » ; la scène est repérée par $x \in [-240, 240]$ et $y \in [-180, 180]$, et l'orientation 90 correspond à « vers la droite » ;
- **variables** : « mettre … à … » (affectation), « ajouter … à … » ([[variables-affectation]]) ;
- **contrôle** : « répéter … fois » (boucle bornée), « répéter jusqu'à … » (boucle non bornée, voir [[boucles]]), « si … alors … sinon » ([[instructions-conditionnelles]]) ;
- **opérateurs** : opérations, comparaisons, « nombre aléatoire entre 1 et 6 », reste de la division ;
- **mes blocs** : blocs personnalisés avec paramètres, qui jouent le rôle de fonctions sans valeur de retour.

## Exemples et contre-exemples

**Polygone régulier à $n$ côtés.** Le script « répéter $n$ fois : avancer de 50, tourner de $360/n$ degrés » trace un polygone régulier : le lutin tourne à chaque sommet de l'angle **extérieur**, et la somme des angles extérieurs vaut $360^\circ$. Pour un triangle équilatéral, il faut tourner de $120^\circ$ ; tourner de $60^\circ$ (l'angle intérieur) trois fois trace trois côtés consécutifs d'un hexagone régulier, sans refermer la figure.

**Programme de calcul.** « Demander un nombre, le multiplier par 3, ajouter 5, dire le résultat » se traduit par une affectation par étape ; l'exercice classique consiste ensuite à prouver par le calcul littéral une propriété observée sur quelques exemples.

**Frises.** Un bloc personnalisé « motif » répété avec un déplacement entre deux appels produit une frise : c'est une translation, ce qui relie programmation et [[transformations-du-plan]].

## Erreurs classiques

- Tourner de l'angle intérieur au lieu de l'angle extérieur d'un polygone.
- Oublier « stylo en position d'écriture », ou le replacer au départ, ce qui fausse la figure.
- Placer une instruction hors de la boucle (ou dans la boucle) par erreur d'emboîtement, l'équivalent graphique d'une erreur d'indentation en Python.
- Confondre « répéter jusqu'à » (s'arrête quand la condition devient vraie) et « tant que » en Python (continue tant que la condition est vraie) : la condition de l'un est la négation de celle de l'autre.

## À l'oral

Leçon 41 (problèmes et algorithmes), leçon 14 (transformations, frises et pavages) et leçon 21 (constructions géométriques) au niveau collège. Le passage de Scratch à Python au lycée (variables, boucles, fonctions) est une question fréquente sur la progressivité des apprentissages ([[programmes-et-cycles]]).
