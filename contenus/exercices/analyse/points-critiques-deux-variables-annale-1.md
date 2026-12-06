---
id: points-critiques-deux-variables-annale-1
type: annale-question
titre: "Vrai ou faux : gradient nul et extremum"
notions: [points-critiques-deux-variables]
geste: verifier-hypotheses
difficulte: 2
duree: 25
profils: [capes-ext-bac3-2027]
confusions: [gradient-nul-donc-extremum, hessienne-sans-signe-de-r, hessienne-cas-douteux-tranche]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+3, première épreuve écrite, exercice 1 (vrai/faux), assertion 1, transposée aux fonctions de deux variables"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19731/download
page: 2
---

## Énoncé
Dans tout l'exercice, $f : \mathbb{R}^2 \to \mathbb{R}$ est de classe $C^2$, $a \in \mathbb{R}^2$, et $r$, $s$, $t$ désignent les dérivées secondes de $f$ en $a$ (notations de Monge). Les assertions suivantes sont-elles vraies ou fausses ? Justifie chaque réponse.

1. Si $\nabla f(a) = 0$, alors $f$ admet un minimum local ou un maximum local en $a$.
2. Si $\nabla f(a) = 0$ et $rt - s^2 > 0$, alors $f$ admet un minimum local en $a$.
3. Si $\nabla f(a) = 0$ et $rt - s^2 = 0$, alors $f$ n'admet pas d'extremum local en $a$.
4. Si $f$ admet un minimum local en $a$, alors $r \geq 0$ et $t \geq 0$.

## Indices
1. Pour les assertions 1 à 3, cherche des contre-exemples polynomiaux simples en $a = (0,0)$.
2. Pour l'assertion 3, essaie une fonction qui a un minimum évident mais une hessienne de déterminant nul.
3. Pour l'assertion 4, regarde la fonction d'une variable $\varphi(x) = f(x, a_2)$ et sa dérivée seconde en $a_1$.

## Étape clé
L'assertion 4 : comprendre que l'on peut se ramener à une variable, puis raisonner par l'absurde avec la condition suffisante d'ordre 2 de [[extremum-local]].

## Corrigé
**1. Faux.** $f(x,y) = x^2 - y^2$, $a = (0,0)$ : $\nabla f(0,0) = (0,0)$. Pour $x \neq 0$, $f(x,0) = x^2 > 0 = f(0,0)$ ; pour $y \neq 0$, $f(0,y) = -y^2 < 0$. Toute boule centrée en $(0,0)$ contient des points où $f$ est strictement plus grande et d'autres où elle est strictement plus petite que $f(0,0)$ : pas d'extremum local.

**2. Faux.** $f(x,y) = -x^2 - y^2$, $a = (0,0)$ : $\nabla f(0,0) = 0$, $r = t = -2$, $s = 0$, $rt - s^2 = 4 > 0$. Mais $f(x,y) < 0 = f(0,0)$ pour $(x,y) \neq (0,0)$ : c'est un maximum local strict, qui n'est donc pas un minimum local. La conclusion « minimum » exige en plus $r > 0$.

**3. Faux.** $f(x,y) = x^2 + y^4$, $a = (0,0)$ : $\nabla f = (2x, 4y^3)$ s'annule en $(0,0)$ ; $r = 2$, $s = 0$, $t = 12y^2 = 0$ en $(0,0)$, donc $rt - s^2 = 0$. Pourtant $f(x,y) > 0 = f(0,0)$ pour $(x,y) \neq (0,0)$ : minimum local strict. Le cas $rt - s^2 = 0$ ne permet de conclure ni dans un sens ni dans l'autre.

**4. Vrai.** Soit $\varphi(x) = f(x, a_2)$, de classe $C^2$ sur $\mathbb{R}$, avec $\varphi'(a_1) = \partial_1 f(a)$ et $\varphi''(a_1) = r$. Comme $f$ a un minimum local en $a$, $\varphi$ a un minimum local en $a_1$ (prendre les points $(x, a_2)$ de la boule), donc $\varphi'(a_1) = 0$. Supposons $r < 0$ : alors $\varphi'(a_1) = 0$ et $\varphi''(a_1) < 0$, donc $\varphi$ admet un maximum local **strict** en $a_1$, c'est-à-dire $\varphi(x) < \varphi(a_1)$ pour $0 < |x - a_1|$ petit. C'est incompatible avec $\varphi(x) \geq \varphi(a_1)$ au voisinage de $a_1$. Donc $r \geq 0$. Le même raisonnement avec $y \mapsto f(a_1, y)$ donne $t \geq 0$.

## Erreurs fréquentes
- Répondre « vrai » à l'assertion 2 en oubliant le signe de $r$.
- Pour l'assertion 3, conclure « faux » sans exhiber de fonction, ou prendre $x^2 - y^4$, qui confirme l'assertion au lieu de la réfuter.
- Pour l'assertion 4, invoquer « la hessienne est positive » sans démonstration : il faut un argument, par exemple la restriction à une droite.
