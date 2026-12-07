---
id: complexes-argument
titre: "Argument et forme trigonométrique"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[complexes-module-conjugue]]"]
ouvre_sur: ["[[exponentielle-complexe]]", "[[isometries-plan]]", "[[complexes-geometrie]]"]
voir_aussi: ["[[fonctions-trigonometriques]]", "[[complexes-geometrie]]"]
origine: lemme
relecture: a-relire
---

## Définition

Soit $z \in \mathbb{C}^*$ et $M$ le point d'affixe $z$ dans un repère orthonormé direct $(O ; \vec{u}, \vec{v})$. Un **argument** de $z$ est une mesure $\theta$ de l'angle orienté $(\vec{u}, \overrightarrow{OM})$. Il est défini **modulo $2\pi$** : on note $\arg z \equiv \theta \pmod{2\pi}$. Le nombre $0$ n'a pas d'argument.

Avec $r = |z|$, on a $z = r(\cos\theta + i\sin\theta)$ : c'est une **forme trigonométrique** de $z$. Réciproquement, si $z = \rho(\cos\varphi + i\sin\varphi)$ avec $\rho > 0$ et $\varphi$ réel, alors $\rho = |z|$ et $\varphi$ est un argument de $z$.

## Énoncé

Pour $z, z' \in \mathbb{C}^*$ et $n \in \mathbb{Z}$ :

1. $\arg(zz') \equiv \arg z + \arg z' \pmod{2\pi}$ ;
2. $\arg\left(\frac{z}{z'}\right) \equiv \arg z - \arg z' \pmod{2\pi}$ et $\arg \bar{z} \equiv -\arg z \pmod{2\pi}$ ;
3. $\arg(z^n) \equiv n \arg z \pmod{2\pi}$.
4. Si $A$, $B$, $C$ sont deux à deux distincts, $\arg\left(\frac{z_C - z_A}{z_B - z_A}\right) \equiv (\overrightarrow{AB}, \overrightarrow{AC}) \pmod{2\pi}$.

Ces formules découlent des formules d'addition du cosinus et du sinus, ou de l'[[exponentielle-complexe]].

## Exemples et contre-exemples

- $1 + i = \sqrt{2}\left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right)$.
- $-2\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)$ n'est pas une forme trigonométrique (le facteur est négatif) : ce nombre vaut $2\left(\cos\frac{4\pi}{3} + i\sin\frac{4\pi}{3}\right)$.
- Pour $a + ib$ avec $a < 0$, l'argument n'est pas $\arctan\frac{b}{a}$ ($\arctan$ est la réciproque de la tangente restreinte à $\left]-\frac{\pi}{2}, \frac{\pi}{2}\right[$, voir [[fonctions-trigonometriques-reciproques]]) : $\arg(-1 - i) \equiv -\frac{3\pi}{4}$, alors que $\arctan 1 = \frac{\pi}{4}$.
- Triangle équilatéral direct $ABC$ : $\frac{z_C - z_A}{z_B - z_A} = \cos\frac{\pi}{3} + i\sin\frac{\pi}{3}$ (épreuve 1 bac+5 2026, théorème de Lucas).

## Erreurs classiques

- Parler de « l'argument » d'un complexe sans préciser « modulo $2\pi$ » ou l'intervalle choisi.
- Accepter un module négatif dans une forme trigonométrique.
- Calculer $\arctan\frac{b}{a}$ sans tenir compte du signe de $a$.
- Chercher un argument de $0$.

## À l'oral

Bac+5 : leçons 09 (écritures d'un nombre complexe), 10 (complexes et géométrie) et 11 (trigonométrie).
