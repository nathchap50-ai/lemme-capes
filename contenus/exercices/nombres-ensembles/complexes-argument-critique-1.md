---
id: complexes-argument-critique-1
type: critique
titre: "Un argument calculé par l'arctangente"
notions: [complexes-argument]
geste: verifier-hypotheses
difficulte: 1
duree: 8
profils: []
confusions: [arctan-pour-argument]
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
On cherche un argument de $z = -1 - i$. Trouve la ligne fautive du raisonnement suivant, puis donne un argument correct.

## Raisonnement
1. On a $z = a + ib$ avec $a = -1$ et $b = -1$.
2. Son module est $|z| = \sqrt{1 + 1} = \sqrt{2}$.
3. Un argument $\theta$ de $z$ vérifie $\tan\theta = \frac{b}{a} = 1$.
4. Donc $\theta = \arctan 1 = \frac{\pi}{4}$.
5. Ainsi $\arg z \equiv \frac{\pi}{4} \pmod{2\pi}$.

## Indices
1. Place le point d'affixe $-1 - i$ : dans quel quadrant est-il ?
2. L'équation $\tan\theta = 1$ a-t-elle une seule solution modulo $2\pi$ ?
3. Utilise $\cos\theta = \frac{a}{|z|}$ et $\sin\theta = \frac{b}{|z|}$.

## Étape clé
L'égalité $\tan\theta = 1$ ne détermine $\theta$ que modulo $\pi$ : il faut le signe de $\cos\theta$ (ou de $\sin\theta$) pour choisir.

## Corrigé
**La ligne 4 est fausse.** L'équation $\tan\theta = 1$ a pour solutions $\theta \equiv \frac{\pi}{4} \pmod{\pi}$, soit deux valeurs modulo $2\pi$ : $\frac{\pi}{4}$ et $\frac{5\pi}{4}$. La fonction $\arctan$ ne renvoie que la solution dans $\left]-\frac{\pi}{2}, \frac{\pi}{2}\right[$, qui convient seulement si $a > 0$.

**Calcul correct.** $\cos\theta = \frac{-1}{\sqrt{2}}$ et $\sin\theta = \frac{-1}{\sqrt{2}}$, donc $\theta \equiv -\frac{3\pi}{4} \pmod{2\pi}$ (ou $\frac{5\pi}{4}$). Contrôle : le point d'affixe $-1 - i$ est dans le quadrant $x < 0$, $y < 0$.

## Erreurs fréquentes
- Accuser la ligne 3 : elle est juste, puisque $a \neq 0$.
- Corriger en $\frac{3\pi}{4}$, qui est un argument de $-1 + i$.
