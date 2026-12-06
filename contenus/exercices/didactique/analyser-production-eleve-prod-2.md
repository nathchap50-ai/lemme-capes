---
id: analyser-production-eleve-prod-2
type: analyse-production
titre: "Troisième : développer, factoriser, évaluer une expression"
notions: [analyser-production-eleve, remediation-differenciation, calcul-litteral]
geste: expliquer-oral
difficulte: 2
duree: 40
profils: [capes-ext-bac5-2027]
confusions: [constat-sans-analyse]
origine: lemme
relecture: a-relire
---

## Énoncé

Un professeur de troisième donne l'exercice suivant.

**Exercice.** On considère l'expression $A = (x+3)^2 - (x+3)(2x-1)$.
1. Développe et réduis $A$.
2. Factorise $A$.
3. Calcule $A$ pour $x = -2$.

**Production de Léa.**
> 1. $A = x^2 + 9 - 2x^2 + 5x - 3 = -x^2 + 5x + 6$
> 2. $A = (x+3)(x + 3 - 2x - 1) = (x+3)(-x+2)$
> 3. $A = -(-2)^2 + 5 \times (-2) + 6 = 4 - 10 + 6 = 0$

**Production de Hugo.**
> 1. $A = x^2 + 6x + 9 - 2x^2 - 5x + 3 = -x^2 + x + 12$
> 2. $A = x(-x + 1) + 12$
> 3. $A = -(-2)^2 + (-2) + 12 = -4 - 2 + 12 = 6$

**Production de Sarah.**
> 1. $(x+3)^2 = x^2 + 6x + 9$ et $(x+3)(2x-1) = 2x^2 - x + 6x - 3 = 2x^2 + 5x - 3$.
> Donc $A = x^2 + 6x + 9 - 2x^2 + 5x - 3 = -x^2 + 11x + 6$.
> 2. $A = (x+3)(x + 3 - 2x + 1) = (x+3)(-x+4)$
> 3. Avec la forme factorisée : $A = (-2+3)(2+4) = 6$. Avec la forme développée je trouve $-4 - 22 + 6 = -20$. Je ne comprends pas.

**Questions.**
1. Rédige une correction de l'exercice.
2. Analyse chaque production en termes de réussites et d'erreurs, en précisant la nature probable de chaque erreur.
3. Propose une remédiation pour l'erreur commise par Léa sur $(x+3)^2$, puis une autre pour l'erreur commune à Léa et Sarah dans la question 1.
4. Que révèle la question 3 de la production de Sarah ? Comment exploiter ce type de contrôle en classe ?

## Indices
1. Écris la forme développée exacte et vérifie-la en $x = -2$ et en $x = 0$ avec la forme de départ.
2. Compare la façon dont Léa et Sarah traitent le signe « moins » devant le produit : est-ce la même erreur que dans la factorisation de Léa ?
3. Pour Hugo, demande-toi s'il sait reconnaître une forme factorisée.

## Étape clé
Repérer que deux erreurs différentes en apparence (le développement de Léa et la factorisation de Léa) relèvent de la même difficulté : l'opposé d'une somme. Et voir que la production la plus fausse en résultat (Sarah, question 1) contient la meilleure attitude de contrôle.

## Corrigé

**1. Correction.**

On a $(x+3)^2 = x^2 + 6x + 9$ et $(x+3)(2x-1) = 2x^2 - x + 6x - 3 = 2x^2 + 5x - 3$. Donc
$$
A = x^2 + 6x + 9 - (2x^2 + 5x - 3) = x^2 + 6x + 9 - 2x^2 - 5x + 3 = -x^2 + x + 12.
$$
Le facteur $(x+3)$ est commun aux deux termes :
$$
A = (x+3)\big[(x+3) - (2x-1)\big] = (x+3)(x + 3 - 2x + 1) = (x+3)(4 - x).
$$
Pour $x = -2$ : $A = (-2+3)(4+2) = 1 \times 6 = 6$. Vérification avec la forme développée : $-(-2)^2 + (-2) + 12 = -4 - 2 + 12 = 6$.

**2. Analyse.**

*Léa.*
- Question 1 : $(x+3)^2$ devient $x^2 + 9$. C'est la **linéarité abusive** : elle applique au carré une « distributivité » qui n'existe pas, comme si $(a+b)^2 = a^2 + b^2$. Erreur de conception, très fréquente. Le produit $(x+3)(2x-1)$ est bien développé (on retrouve $2x^2 + 5x - 3$), mais en enlevant les parenthèses précédées de « $-$ », elle ne change que le signe du premier terme : $-2x^2 + 5x - 3$. Erreur sur l'**opposé d'une somme**.
- Question 2 : elle repère le facteur commun $(x+3)$, ce qui est une vraie réussite ; mais elle écrit $-(2x-1) = -2x - 1$, même difficulté que ci-dessus.
- Question 3 : elle calcule $-(-2)^2$ comme $4$. Elle lit « $-(-2)^2$ » comme le carré de $2$ sans tenir compte du signe devant, confusion entre $-(-2)^2 = -4$ et $(-(-2))^2 = 4$, liée aux priorités opératoires. Elle obtient $0$ et ne compare pas avec une autre forme.
- Bilan : elle connaît les procédures (repérer un facteur commun, substituer), mais le statut du signe « $-$ » devant une parenthèse ou une puissance est fragile.

*Hugo.*
- Question 1 : entièrement juste, y compris la soustraction du produit.
- Question 2 : il écrit $x(-x+1) + 12$, qui est une expression égale à $A$ mais **pas une forme factorisée** (c'est une somme). Il part de la forme développée, où le facteur $(x+3)$ n'est plus visible. Erreur de connaissance sur ce qu'est une factorisation, et de stratégie (il faut factoriser à partir de l'expression initiale).
- Question 3 : juste, avec la bonne gestion de $-(-2)^2$.

*Sarah.*
- Question 1 : identités et double distributivité justes ; même erreur que Léa sur l'opposé de $2x^2 + 5x - 3$, d'où $-x^2 + 11x + 6$.
- Question 2 : juste, y compris $-(2x-1) = -2x + 1$. L'erreur de la question 1 n'est donc pas une méconnaissance de la règle : elle apparaît quand l'expression à soustraire vient d'être calculée et n'est plus écrite entre parenthèses. C'est une erreur de **procédure** (l'étape « je mets le produit développé entre parenthèses » est sautée).
- Question 3 : calculs justes avec les deux formes, et surtout elle **constate l'incohérence**. Elle sait que deux expressions égales doivent donner la même valeur : réussite importante sur le sens du signe « $=$ ».

**3. Remédiations.**

*Pour $(x+3)^2 = x^2 + 9$* :
- conflit numérique : calculer $(1+3)^2 = 16$ et $1^2 + 9 = 10$ ;
- représentation : un carré de côté $x + 3$ découpé en un carré de côté $x$, un carré de côté $3$ et deux rectangles de dimensions $x$ et $3$, dont l'aire totale est $x^2 + 6x + 9$ ; les deux rectangles sont ce que Léa oublie ;
- revenir à la définition : $(x+3)^2 = (x+3)(x+3)$, puis double distributivité.

*Pour l'opposé d'une somme* :
- imposer une étape écrite : on recopie le produit développé **entre parenthèses** avant de supprimer celles-ci ;
- justifier la règle : $-(2x^2 + 5x - 3) = (-1) \times (2x^2 + 5x - 3)$, puis distributivité ;
- contrôle numérique : pour $x = 0$, $A = 9 - (-3) = 12$ ; la forme de Léa donne $6$, celle de Sarah aussi $6$ : la forme est fausse.

**4. Le contrôle de Sarah.** Sa remarque montre qu'elle a compris qu'une égalité d'expressions vaut pour toutes les valeurs de $x$, et qu'un test numérique peut invalider un calcul. C'est la compétence *Calculer* au sens du programme (contrôler la vraisemblance d'un résultat). En classe : faire de ce test un réflexe explicite (« tester en $x = 0$ et en $x = 1$ avant de rendre »), le valoriser à l'oral, et proposer des exercices où l'on donne deux développements et où il faut trouver, par un test, lequel est faux. Il faut aussi préciser la portée du test : une égalité vérifiée pour une valeur ne prouve pas l'égalité des expressions, mais une valeur qui diffère prouve qu'elles sont différentes.

## Erreurs fréquentes
- Écrire « Léa fait des erreurs de signe » sans distinguer les trois erreurs, qui n'ont pas la même origine.
- Ne pas voir que l'expression de Hugo à la question 2 est égale à $A$ mais n'est pas factorisée.
- Considérer que la question 3 de Sarah est « fausse » parce qu'elle conclut par « je ne comprends pas » : c'est au contraire le point le plus intéressant de sa copie.
- Affirmer qu'un test numérique réussi prouve l'égalité de deux expressions.
