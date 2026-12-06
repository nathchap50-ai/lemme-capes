---
id: suites-extraites-annale-1
type: annale-question
titre: "Suite alternée : limite ou pas ?"
notions: [suites-extraites]
geste: verifier-hypotheses
difficulte: 1
duree: 15
profils: []
confusions: [suite-alternee-sans-limite-finie]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, épreuve disciplinaire, problème vrai-faux, question 10 (réécrite)"
session: 2025
url: https://www.devenirenseignant.gouv.fr/media/16306/download
page: 2
---

## Énoncé
Pour tout $n \in \mathbb{N}$, on pose
$$
u_n = (-1)^n + \frac{2}{n+1} \qquad \text{et} \qquad v_n = \frac{(-1)^n}{n+1}.
$$

Pour chacune des deux affirmations suivantes, dis si elle est vraie ou fausse et justifie.

1. La suite $(u_n)_{n\in\mathbb{N}}$ n'admet pas de limite.
2. La suite $(v_n)_{n\in\mathbb{N}}$ n'admet pas de limite.

## Indices
1. Regarde séparément les termes de rang pair et ceux de rang impair.
2. Si une suite a une limite, toutes ses suites extraites ont la même.
3. Pour $(v_n)$, calcule $|v_n|$.

## Étape clé
Pour l'affirmation 2, ne pas confondre « change de signe à chaque rang » et « n'a pas de limite » : seule une limite non nulle est exclue.

## Corrigé
**1. Vrai.** Pour tout $p \in \mathbb{N}$,
$$
u_{2p} = 1 + \frac{2}{2p+1} \qquad \text{et} \qquad u_{2p+1} = -1 + \frac{2}{2p+2} = -1 + \frac{1}{p+1}.
$$
Comme $\frac{2}{2p+1} \to 0$ et $\frac{1}{p+1} \to 0$, on obtient $u_{2p} \to 1$ et $u_{2p+1} \to -1$.

Si $(u_n)$ avait une limite $\ell$ (finie ou infinie), ses suites extraites $(u_{2p})$ et $(u_{2p+1})$ auraient toutes deux pour limite $\ell$, d'où $\ell = 1$ et $\ell = -1$ par unicité de la limite : c'est absurde. Donc $(u_n)$ n'admet pas de limite.

**2. Faux.** Pour tout $n$, $|v_n - 0| = \frac{1}{n+1}$, qui tend vers $0$. Donc $(v_n)$ converge vers $0$. Le fait que $v_n$ change de signe à chaque rang n'empêche pas la convergence ; il interdit seulement une limite non nulle (si $v_n \to \ell \neq 0$, les termes seraient du signe de $\ell$ à partir d'un certain rang).

## Erreurs fréquentes
- Répondre « faux » à l'affirmation 1 en ne regardant que les termes pairs, qui convergent.
- Répondre « vrai » à l'affirmation 2 au motif que la suite est alternée : c'est l'erreur relevée par le jury en 2025.
- Oublier de dire pourquoi deux suites extraites de limites différentes empêchent l'existence d'une limite (proposition sur les suites extraites et unicité de la limite).
