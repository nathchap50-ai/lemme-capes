---
id: suites-generalites-demo-1
type: demonstration
titre: "Suites bornées, somme et produit"
notions: [suites-generalites]
geste: rediger-preuve
difficulte: 1
duree: 15
profils: []
confusions: []
origine: lemme
relecture: a-relire
---

## Énoncé
1. Montre qu'une suite réelle $(u_n)$ est bornée si et seulement s'il existe $M \geq 0$ tel que pour tout $n\in\mathbb{N}$, $|u_n| \leq M$.
2. Montre que la somme et le produit de deux suites bornées sont bornés.
3. Le produit de deux suites non bornées peut-il être borné ? Donne un exemple ou démontre le contraire.

## Indices
1. Si $m \leq u_n \leq M$, majore $|u_n|$ à l'aide de $|m|$ et $|M|$.
2. Pour le produit, utilise $|u_n v_n| = |u_n|\,|v_n|$.
3. Pour la question 3, pense à deux suites qui sont « grandes » à tour de rôle et nulles le reste du temps.

## Étape clé
Choisir un majorant de $|u_n|$ qui ne dépend pas de $n$ : $\max(|m|, |M|)$.

## Corrigé
**1.** Supposons $(u_n)$ bornée : il existe $m, M$ réels tels que $m \leq u_n \leq M$ pour tout $n$. Posons $K = \max(|m|, |M|) \geq 0$. Pour tout $n$, $u_n \leq M \leq |M| \leq K$ et $u_n \geq m \geq -|m| \geq -K$, donc $|u_n| \leq K$.

Réciproquement, si $|u_n| \leq M$ pour tout $n$, alors $-M \leq u_n \leq M$ : la suite est minorée par $-M$ et majorée par $M$.

**2.** Soient $(u_n)$ et $(v_n)$ bornées : il existe $A, B \geq 0$ tels que $|u_n| \leq A$ et $|v_n| \leq B$ pour tout $n$. Alors, pour tout $n$,
$$
|u_n + v_n| \leq |u_n| + |v_n| \leq A + B \quad\text{et}\quad |u_n v_n| = |u_n|\,|v_n| \leq AB,
$$
la seconde inégalité utilisant que les quantités sont positives. D'après 1, $(u_n + v_n)$ et $(u_n v_n)$ sont bornées.

**3.** Oui. Posons $u_n = n$ si $n$ est pair, $u_n = 0$ si $n$ est impair, et $v_n = 0$ si $n$ est pair, $v_n = n$ si $n$ est impair. Aucune des deux suites n'est majorée ($u_{2k} = 2k$ et $v_{2k+1} = 2k+1$ dépassent tout réel pour $k$ assez grand), mais $u_n v_n = 0$ pour tout $n$ : le produit est borné.

## Erreurs fréquentes
- Écrire « $|u_n| \leq M$ » avec un $M$ qui dépend de $n$.
- Majorer $|u_n v_n|$ par $AB$ en multipliant des inégalités sans vérifier que les termes sont positifs.
- Prendre $u_n = n$ et $v_n = \frac{1}{n^2}$ en question 3 : $(v_n)$ est bornée, l'exemple ne répond pas.
