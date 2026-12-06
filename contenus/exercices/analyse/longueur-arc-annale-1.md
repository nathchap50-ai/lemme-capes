---
id: longueur-arc-annale-1
type: annale-question
titre: "Le flocon de Koch : périmètre infini, aire finie"
notions: [longueur-arc]
geste: rediger-preuve
difficulte: 2
duree: 30
profils: [capes-ext-bac3-2027]
confusions: []
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, voie bac+5, deuxième épreuve écrite, annexes 2.11 et 2.15 (flocon de Koch)"
session: 2026
url: https://www.devenirenseignant.gouv.fr/media/19856/download
page: 13
---

## Énoncé
On part d'un triangle équilatéral $P_0$ de côté $\ell > 0$. Pour passer du polygone $P_n$ au polygone $P_{n+1}$, on partage chaque côté de $P_n$ en trois segments de même longueur et on remplace le segment du milieu par les deux autres côtés d'un triangle équilatéral construit vers l'extérieur sur ce segment. On note $c_n$ le nombre de côtés de $P_n$, $p_n$ son périmètre et $a_n$ l'aire qu'il délimite.

1. Exprime $c_n$, la longueur d'un côté de $P_n$, puis $p_n$ en fonction de $n$ et $\ell$. Quelle est la limite de $(p_n)$ ?
2. Justifie que $a_{n+1} = a_n + c_n \cdot \dfrac{\sqrt3}{4}\left(\dfrac{\ell}{3^{n+1}}\right)^2$, puis montre que $a_n = \dfrac{\sqrt3}{4}\ell^2\left[1 + \dfrac35\left(1 - \left(\dfrac49\right)^n\right)\right]$. Quelle est la limite de $(a_n)$ ?
3. On admet que les sommets de $P_n$ sont aussi des sommets de $P_m$ pour $m \geq n$, et on suppose qu'il existe un arc $\gamma : [0,1] \to \mathbb{R}^2$ de classe $C^1$ tel que, pour tout $n$, les sommets de $P_n$ soient, dans leur ordre de parcours, des points $\gamma(t_0), \gamma(t_1), \dots, \gamma(t_{c_n})$ avec $0 = t_0 < t_1 < \dots < t_{c_n} = 1$ et $\gamma(1) = \gamma(0)$. Montre que c'est impossible.

## Indices
1. Chaque côté est remplacé par quatre côtés trois fois plus courts.
2. À l'étape $n+1$, on ajoute un petit triangle équilatéral sur chacun des $c_n$ côtés de $P_n$ ; somme ensuite une série géométrique de raison $\frac49$.
3. Compare $p_n$ à la longueur de la ligne polygonale inscrite dans $\gamma$ et utilise l'inégalité « corde $\leq$ arc » sur chaque $[t_{i-1}, t_i]$.

## Étape clé
La question 3 : reconnaître que $p_n$ est la longueur d'une ligne polygonale inscrite dans l'arc $\gamma$, donc majorée par $L(\gamma) = \int_0^1 \|\gamma'\|$, nombre fini puisque $\|\gamma'\|$ est continue sur un segment.

## Corrigé
**1.** Chaque côté de $P_n$ donne quatre côtés de $P_{n+1}$, de longueur divisée par $3$. Donc $c_n = 3 \cdot 4^n$, chaque côté mesure $\frac{\ell}{3^n}$ et
$$
p_n = 3 \cdot 4^n \cdot \frac{\ell}{3^n} = 3\ell\left(\frac43\right)^n.
$$
Comme $\frac43 > 1$, $p_n \to +\infty$.

**2.** Le passage de $P_n$ à $P_{n+1}$ ajoute, sur chacun des $c_n$ côtés, un triangle équilatéral de côté $\frac{\ell}{3^{n+1}}$, d'aire $\frac{\sqrt3}4\left(\frac{\ell}{3^{n+1}}\right)^2$ (on admet, comme sur la figure, que ces triangles ne se chevauchent pas et sont extérieurs à $P_n$). D'où la relation. Avec $c_n = 3\cdot 4^n$,
$$
a_{k+1} - a_k = \frac{\sqrt3}{4}\ell^2 \cdot \frac{3\cdot 4^k}{9^{k+1}} = \frac{\sqrt3}{4}\ell^2 \cdot \frac13\left(\frac49\right)^k.
$$
En sommant pour $k$ de $0$ à $n-1$ avec $a_0 = \frac{\sqrt3}4\ell^2$ :
$$
a_n = \frac{\sqrt3}{4}\ell^2\left[1 + \frac13 \cdot \frac{1 - (4/9)^n}{1 - 4/9}\right] = \frac{\sqrt3}{4}\ell^2\left[1 + \frac35\left(1 - \left(\frac49\right)^n\right)\right].
$$
Comme $0 < \frac49 < 1$, $a_n \to \frac{\sqrt3}4\ell^2 \cdot \frac85 = \frac{2\sqrt3}{5}\ell^2$ : l'aire reste finie.

**3.** Par l'absurde. Pour tout $n$, les sommets consécutifs de $P_n$ sont $\gamma(t_{i-1})$ et $\gamma(t_i)$, donc
$$
p_n = \sum_{i=1}^{c_n} \|\gamma(t_i) - \gamma(t_{i-1})\|.
$$
Sur chaque $[t_{i-1}, t_i]$, l'inégalité « corde $\leq$ arc » donne $\|\gamma(t_i) - \gamma(t_{i-1})\| \leq \int_{t_{i-1}}^{t_i}\|\gamma'(t)\|\,dt$. En sommant (relation de Chasles), $p_n \leq \int_0^1 \|\gamma'(t)\|\,dt = L(\gamma)$. Or $\|\gamma'\|$ est continue sur $[0,1]$, donc $L(\gamma)$ est un réel. La suite $(p_n)$ serait majorée, ce qui contredit $p_n \to +\infty$.

Le flocon de Koch n'est donc parcouru par aucun arc $C^1$ (ni $C^1$ par morceaux, par le même argument) : la formule de la longueur ne s'y applique pas, et son « périmètre » est infini.

## Erreurs fréquentes
- Écrire $c_n = 3 \cdot 3^n$ (confondre le nombre de morceaux, $3$, et le nombre de côtés obtenus, $4$).
- Sommer la série géométrique avec le mauvais premier terme ou la mauvaise raison ($\frac43$ au lieu de $\frac49$).
- Conclure « l'aire est infinie car le périmètre l'est » : la figure reste dans un disque fixe, son aire est bornée.
- En question 3, majorer $p_n$ par la longueur d'un autre polygone au lieu d'utiliser l'arc $\gamma$.
