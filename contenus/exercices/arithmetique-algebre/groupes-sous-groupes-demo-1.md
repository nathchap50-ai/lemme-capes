---
id: groupes-sous-groupes-demo-1
type: demonstration
titre: "Réunion de deux sous-groupes"
notions: [groupes-sous-groupes]
geste: rediger-preuve
difficulte: 2
duree: 20
profils: []
confusions: [reunion-sous-groupes]
origine: lemme
relecture: a-relire
---

## Énoncé
Soit $G$ un groupe et $H$, $K$ deux sous-groupes de $G$. Montre que $H \cup K$ est un sous-groupe de $G$ si et seulement si $H \subset K$ ou $K \subset H$.

## Indices
1. Le sens « si » est immédiat.
2. Pour l'autre sens, raisonne par l'absurde : prends $h \in H \setminus K$ et $k \in K \setminus H$.
3. Où se trouve $hk$ ?

## Étape clé
Si $hk \in H$, alors $k = h^{-1}(hk) \in H$ : contradiction. De même si $hk \in K$.

## Corrigé
**Si $H \subset K$** (ou l'inverse), $H \cup K = K$ (ou $H$), qui est un sous-groupe.

**Réciproquement**, supposons que $H \cup K$ soit un sous-groupe et que ni $H \subset K$ ni $K \subset H$. Il existe $h \in H$ avec $h \notin K$, et $k \in K$ avec $k \notin H$. Comme $h, k \in H \cup K$, qui est stable par produit, $hk \in H \cup K$.
- Si $hk \in H$, alors $k = h^{-1}(hk) \in H$ car $H$ est un sous-groupe : contradiction.
- Si $hk \in K$, alors $h = (hk)k^{-1} \in K$ : contradiction.

Donc $H \subset K$ ou $K \subset H$.

Exemple : $2\mathbb{Z} \cup 3\mathbb{Z}$ n'est pas un sous-groupe de $\mathbb{Z}$, et en effet $2 + 3 = 5$ n'y est pas.
