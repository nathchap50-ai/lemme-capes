---
id: continuite-critique-1
type: critique
titre: "Une fonction continue de carré égal à 1"
notions: [theoreme-valeurs-intermediaires, continuite]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: []
ligne_fautive: 3
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques (bac+3), épreuve d'admissibilité 2, partie 1, exercice 2 (réécrit)"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19734/download
page: 2
---

## Énoncé
Soit $f : \mathbb{R} \to \mathbb{R}$ continue telle que $f(x)^2 = 1$ pour tout réel $x$. On veut montrer que $f$ est constante. Trouve la ligne fausse du raisonnement suivant, puis rédige une preuve correcte.

## Raisonnement
1. Soit $x \in \mathbb{R}$. On a $f(x)^2 = 1$.
2. Donc $f(x) = 1$ ou $f(x) = -1$.
3. Donc $f$ est la fonction constante égale à $1$ ou la fonction constante égale à $-1$.

## Indices
1. À la ligne 2, le choix entre $1$ et $-1$ dépend-il de $x$ ?
2. Écris avec des quantificateurs ce que montre la ligne 2 et ce qu'affirme la ligne 3.
3. Utilise le théorème des valeurs intermédiaires.

## Étape clé
Passer de « $\forall x,\ (f(x) = 1 \text{ ou } f(x) = -1)$ » à « $(\forall x,\ f(x) = 1)$ ou $(\forall x,\ f(x) = -1)$ » : c'est là que la continuité est indispensable.

## Corrigé
**La ligne 3 est fausse.** Les lignes 1 et 2 établissent
$$
\forall x \in \mathbb{R},\quad f(x) = 1 \ \text{ou}\ f(x) = -1,
$$
alors que la ligne 3 affirme
$$
\big(\forall x \in \mathbb{R},\ f(x) = 1\big) \ \text{ou}\ \big(\forall x \in \mathbb{R},\ f(x) = -1\big).
$$
Ce n'est pas la même chose : le « ou » ne s'échange pas avec le « pour tout ». La continuité de $f$, hypothèse de l'énoncé, n'a d'ailleurs jamais servi ; sans elle, le résultat est faux ($f = 2\cdot\mathbf{1}_{\mathbb{Q}} - 1$ vérifie $f^2 = 1$ sans être constante).

**Preuve correcte.** D'après les lignes 1 et 2, $f$ ne prend que les valeurs $1$ et $-1$. Raisonnons par l'absurde : supposons $f$ non constante. Il existe alors $x_1, x_2 \in \mathbb{R}$ avec $f(x_1) = 1$ et $f(x_2) = -1$ ; on a $x_1 \neq x_2$. La fonction $f$ est continue sur le segment d'extrémités $x_1$ et $x_2$, et $0$ est compris entre $f(x_1)$ et $f(x_2)$. Par le théorème des valeurs intermédiaires, il existe $x_3$ entre $x_1$ et $x_2$ tel que $f(x_3) = 0$. Alors $f(x_3)^2 = 0 \neq 1$ : contradiction. Donc $f$ est constante, égale à $1$ ou à $-1$.

## Erreurs fréquentes
- Accuser la ligne 2 : elle est juste, pour chaque $x$ fixé.
- Écrire « $f$ est continue, donc elle ne peut pas sauter de $1$ à $-1$ » sans citer le théorème des valeurs intermédiaires ni préciser l'intervalle : le jury 2026 parle d'argument « magique ».
- Appliquer le théorème des valeurs intermédiaires sans vérifier que $0$ est compris entre $f(x_1)$ et $f(x_2)$.
