---
id: borne-superieure-demo-1
type: demonstration
titre: "Borne supérieure d'une somme de parties"
notions: [borne-superieure]
geste: rediger-preuve
difficulte: 3
duree: 25
profils: []
confusions: [inegalite-stricte-passee-au-sup]
origine: lemme
relecture: a-relire
---

## Énoncé
Soient $A$ et $B$ deux parties non vides et majorées de $\mathbb{R}$, et $A + B = \{a + b \mid a \in A,\ b \in B\}$. Montre que $A + B$ admet une borne supérieure et que
$$
\sup(A + B) = \sup A + \sup B .
$$

## Indices
1. Commence par montrer que $\sup A + \sup B$ majore $A + B$ ; l'existence de $\sup(A + B)$ en découle.
2. Pour l'autre inégalité, utilise la caractérisation par $\varepsilon$ : pour $\varepsilon > 0$, approche $\sup A$ et $\sup B$ à $\frac{\varepsilon}{2}$ près.
3. Variante : fixe $b \in B$, montre que $\sup(A + B) - b$ majore $A$, puis recommence en faisant varier $b$.

## Étape clé
Montrer que $\sup A + \sup B$ est le **plus petit** majorant, en partageant $\varepsilon$ entre les deux parties.

## Corrigé
Notons $\alpha = \sup A$ et $\beta = \sup B$, qui existent par l'axiome de la borne supérieure.

**Majorant.** Pour $a \in A$ et $b \in B$, $a \leq \alpha$ et $b \leq \beta$, donc $a + b \leq \alpha + \beta$. La partie $A + B$ est non vide (elle contient $a_0 + b_0$ pour $a_0 \in A$, $b_0 \in B$) et majorée par $\alpha + \beta$ : elle admet une borne supérieure, et $\sup(A + B) \leq \alpha + \beta$.

**Plus petit majorant.** Soit $\varepsilon > 0$. Par la caractérisation de $\alpha$, il existe $a \in A$ tel que $a > \alpha - \frac{\varepsilon}{2}$ ; de même il existe $b \in B$ tel que $b > \beta - \frac{\varepsilon}{2}$. Alors $a + b \in A + B$ et $a + b > \alpha + \beta - \varepsilon$. Aucun réel $\alpha + \beta - \varepsilon$ ne majore $A + B$.

Donc $\sup(A + B) = \alpha + \beta = \sup A + \sup B$.

**Variante sans $\varepsilon$.** Posons $s = \sup(A + B)$. Pour $b \in B$ fixé et tout $a \in A$, $a \leq s - b$ : $s - b$ majore $A$, donc $\alpha \leq s - b$, soit $b \leq s - \alpha$ pour tout $b \in B$. Ainsi $s - \alpha$ majore $B$, d'où $\beta \leq s - \alpha$, c'est-à-dire $\alpha + \beta \leq s$.

## Erreurs fréquentes
- Ne prouver que la majoration, sans la seconde condition.
- Écrire « $\sup(A + B) = \sup(a + b) = \sup a + \sup b$ » : ce n'est pas une preuve.
- Oublier de justifier que $A + B$ est non vide.
- Utiliser des éléments $a$, $b$ qui dépendent de $\varepsilon$ sans le dire, puis faire tendre $\varepsilon$ vers $0$ sans précaution.
