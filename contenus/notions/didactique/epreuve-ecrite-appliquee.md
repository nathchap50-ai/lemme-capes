---
id: epreuve-ecrite-appliquee
titre: "L'écrit 2 bac+5 : l'épreuve disciplinaire appliquée"
domaine: didactique
programmes: [lycee, college]
profils: [capes-ext-bac5-2027]
prerequis: ["[[analyser-production-eleve]]", "[[concevoir-sequence]]"]
ouvre_sur: []
voir_aussi: ["[[rediger-copie]]", "[[automatismes]]", "[[competences-mathematiques]]", "[[trace-ecrite]]"]
origine: lemme
relecture: a-relire
---

## Ce qui est attendu

**Format** (rapport bac+5 2026, p. 5) : cinq heures, coefficient 2, note sur 20, une note inférieure ou égale à 5 est éliminatoire. Le sujet est un **dossier** : un livret de questions (quatre à six pages) et un livret d'annexes (douze à quinze pages) contenant extraits de programmes, énoncés d'exercices, extraits de manuels, productions d'élèves, parfois des échanges retranscrits entre un professeur et sa classe. On attend la résolution des exercices, l'analyse de leur pertinence, l'évaluation des productions d'élèves et des éléments de séquence.

**Sujets récents** :

- 2025 : *les ensembles de nombres* (fractions et guide-âne, nombres décimaux, irrationalité de $\sqrt2$ et de $e$) et *situations d'alignement* (géométrie plane, complexes, espace).
- 2026 : *angles* (somme des angles du triangle, figure codée, Ératosthène, cosinus au collège et au lycée, Al-Kashi, optimisation) et *évolutions discrètes* (patterns, suite de Fibonacci avec tableur et Python, flocon de Koch).

Les questions sont de deux sortes : à dominante **didactique** (objectif, analyse de production, modalités de travail) et à dominante **mathématique** (correction rigoureuse d'un exercice, démonstration). Les rapports montrent que la réussite aux questions didactiques dépend de la maîtrise mathématique : en 2026, peu de candidats réussissent le didactique en échouant au mathématique.

## Méthode

- **Lire toutes les questions** avant de commencer, repérer les annexes associées et les questions purement mathématiques (souvent rapides à rentabiliser).
- **Répondre à la question posée, et seulement à elle**. Les deux rapports insistent : réponses trop longues où l'essentiel se dilue, et à l'inverse démonstrations bâclées.
- **S'appuyer sur les annexes en les citant** (« annexe 0, compétence *Chercher*, item “tester plusieurs pistes” ») plutôt qu'en les paraphrasant.
- **Adopter la posture d'enseignant** : on analyse ce que fait l'élève, on ne refait pas l'exercice.
- **Gérer le temps** : deux parties de poids comparable, environ deux heures et quart chacune, et quinze minutes de relecture. Ne pas s'enliser : la dernière partie est souvent la moins traitée.

Formes de questions qui reviennent, et ce qu'elles attendent :

- *« Intérêt didactique de l'activité »* : un objectif d'apprentissage précis et le moyen par lequel l'activité l'atteint (manipulation, conflit, conjecture).
- *« Prérequis »* : des énoncés précis (« la somme des angles d'un triangle vaut $180°$ »), pas des chapitres.
- *« Analyser la production »* : réussites et erreurs, avec ce qu'elles révèlent ([[analyser-production-eleve]]).
- *« Aide ou coup de pouce »* : une aide formulée comme on la dirait à l'élève, qui ne dénature pas la tâche.
- *« Telle qu'elle pourrait figurer dans un cahier d'élève »* : rédaction complète, au niveau de la classe, statut des énoncés clair ([[trace-ecrite]]).
- *« Proposer un exercice d'application / des questions flash »* : simple, ciblé, court ([[automatismes]]).

## Exemples

Question : « Peut-on exiger d'un élève de première qu'il détermine une formule explicite de la suite de Fibonacci ? » Réponse attendue : non ; le programme de première spécialité étudie les suites arithmétiques et géométriques et les suites définies par une relation $u_{n+1} = f(u_n)$, mais pas les récurrences linéaires d'ordre 2. On peut en revanche faire calculer des termes au tableur ou en Python, et justifier que la suite n'est ni arithmétique ni géométrique en exhibant des écarts et des quotients non constants, point que le jury regrette de voir rarement justifié.

## Erreurs classiques

- **Confusions logiques** dans les preuves : implication et équivalence, définition et propriété, condition nécessaire et suffisante (par exemple pour caractériser un carré).
- **Domaine de l'indice** oublié : écrire « pour tout $n > 0$, $u_n = u_{n-1} + u_{n-2}$ » alors que pour $n = 1$ le terme $u_{-1}$ n'existe pas : si $u_0$ et $u_1$ sont donnés, la relation vaut pour $n \geq 2$ (remarque du rapport 2026, p. 35).
- **Conclure à un maximum parce que la dérivée s'annule**, sans étude de signe (rapport 2026, p. 33).
- **Confondre « algorithme » et « ordinateur »** : un algorithme est une suite finie d'instructions, exécutable à la main.

## À l'oral

L'écrit 2 prépare directement la leçon : les mêmes savoir-faire (situer une notion, analyser une erreur, rédiger une trace écrite) y sont évalués à voix haute.
