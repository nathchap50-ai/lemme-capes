---
id: theoreme-de-rolle-critique-1
type: critique
titre: "Une preuve du théorème de Rolle trop rapide"
notions: [theoreme-de-rolle]
geste: verifier-hypotheses
difficulte: 2
duree: 10
profils: []
confusions: [extremum-au-bord-derivee-nulle]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Un candidat démontre le théorème de Rolle : « soit $a < b$ et $f$ continue sur $[a,b]$, dérivable sur $]a,b[$, avec $f(a) = f(b)$ ; alors il existe $c \in \,]a,b[$ tel que $f'(c) = 0$ ». Trouve la ligne fautive et répare la preuve.

## Raisonnement
1. $f$ est continue sur le segment $[a,b]$, donc elle est bornée et atteint ses bornes $m = \min f$ et $M = \max f$.
2. Si $m = M$, $f$ est constante et $f'(c) = 0$ pour tout $c \in \,]a,b[$.
3. Sinon, soit $c \in [a,b]$ tel que $f(c) = M$.
4. Comme $f$ admet un maximum en $c$, la condition nécessaire d'extremum donne $f'(c) = 0$.
5. Il existe donc $c \in \,]a,b[$ tel que $f'(c) = 0$.

## Indices
1. Où le point $c$ de la ligne 3 se trouve-t-il ? Peut-il valoir $a$ ?
2. Quelles hypothèses la condition nécessaire d'extremum demande-t-elle sur le point ?
3. Essaie $f(x) = -x(1-x)$ sur $[0,1]$ : où le maximum est-il atteint ?

## Étape clé
La condition nécessaire d'extremum ne s'applique qu'en un point **intérieur** où $f$ est **dérivable**. Il faut montrer qu'on peut choisir un extremum atteint dans $]a,b[$.

## Corrigé
**La ligne 4 est fausse.** Le point $c$ de la ligne 3 est dans $[a,b]$ et peut être une extrémité. Exemple : $f(x) = -x(1-x)$ sur $[0,1]$ vérifie les hypothèses, son maximum $M = 0$ est atteint en $0$ et en $1$, où $f$ n'est pas supposée dérivable (et où, ici, $f'(0) = -1 \neq 0$). La condition nécessaire d'extremum ne s'applique pas. La ligne 5 affirme d'ailleurs $c \in \,]a,b[$ sans justification.

**Réparation.** Remplacer les lignes 3 et 4 par :

Si $m < M$, l'un au moins des deux nombres $m$, $M$ est différent de $f(a)$. Supposons $M \neq f(a)$ (sinon, on raisonne de même avec $m$). Soit $c \in [a,b]$ tel que $f(c) = M$. Comme $f(a) = f(b) \neq M$, on a $c \neq a$ et $c \neq b$, donc $c \in \,]a,b[$. En ce point intérieur, $f$ est dérivable et admet un maximum : $f'(c) = 0$.

## Erreurs fréquentes
- Repérer la ligne 3 sans voir que le problème vient de son usage à la ligne 4 : choisir $c \in [a,b]$ n'est pas faux en soi.
- Réparer en supposant $f$ dérivable sur $[a,b]$ : même alors, un maximum en une extrémité ne donne pas $f'(c) = 0$.
