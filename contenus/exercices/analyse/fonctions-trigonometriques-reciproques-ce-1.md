---
id: fonctions-trigonometriques-reciproques-ce-1
type: contre-exemple
titre: "Mettre en défaut la formule d'addition de arctan"
notions: [fonctions-trigonometriques-reciproques]
geste: verifier-hypotheses
difficulte: 3
duree: 15
profils: []
confusions: [reciproque-trigo-composee-identite]
origine: lemme
relecture: a-relire
---

## Énoncé
Pour des réels $a$, $b$ avec $ab \neq 1$, on considère l'égalité
$$
(\ast) \qquad \arctan a + \arctan b = \arctan\frac{a+b}{1-ab}.
$$
1. Montre que les deux membres ont toujours la même tangente (quand celle du membre de gauche est définie).
2. Donne deux réels $a$, $b$ avec $ab \neq 1$ pour lesquels $(\ast)$ est fausse, et justifie.
3. Pour $a > 0$, $b > 0$ et $ab > 1$, donne la formule correcte.

## Indices
1. Utilise $\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta}$.
2. Choisis $a$ et $b$ grands et positifs : où se situe $\arctan a + \arctan b$ ?
3. Deux réels ayant la même tangente diffèrent d'un multiple de $\pi$ ; lequel ici ?

## Étape clé
Avoir la même tangente ne signifie pas être égaux : $\arctan$ renvoie l'unique antécédent dans $\left]-\frac{\pi}{2}, \frac{\pi}{2}\right[$, et il faut vérifier que $\arctan a + \arctan b$ est dans cet intervalle.

## Corrigé
**1.** Posons $\alpha = \arctan a$, $\beta = \arctan b$. Si $\alpha + \beta \notin \frac{\pi}{2} + \pi\mathbb{Z}$, la formule d'addition donne $\tan(\alpha + \beta) = \frac{a + b}{1 - ab}$, qui est aussi la tangente du membre de droite.

**2.** Prenons $a = b = 2$ ($ab = 4 \neq 1$). Comme $\arctan$ est strictement croissante, $\arctan 2 > \arctan 1 = \frac{\pi}{4}$, donc le membre de gauche vérifie $2\arctan 2 > \frac{\pi}{2}$. Le membre de droite est $\arctan\frac{4}{-3} = -\arctan\frac43 < 0$. Les deux membres sont différents : $(\ast)$ est fausse.

**3.** Soit $a, b > 0$ avec $ab > 1$, et $\theta = \arctan a + \arctan b$. On a $b > \frac1a > 0$, donc $\arctan b > \arctan\frac1a = \frac{\pi}{2} - \arctan a$ (relation $\arctan x + \arctan\frac1x = \frac{\pi}{2}$ pour $x > 0$). Ainsi $\theta \in \left]\frac{\pi}{2}, \pi\right[$, et $\theta - \pi \in \left]-\frac{\pi}{2}, 0\right[$. Comme $\tan(\theta - \pi) = \tan\theta = \frac{a+b}{1-ab}$, on obtient
$$
\arctan a + \arctan b = \pi + \arctan\frac{a+b}{1-ab}.
$$
Vérification avec $a = b = 2$ : $2\arctan 2 \approx 2{,}2143$ et $\pi - \arctan\frac43 \approx 3{,}1416 - 0{,}9273 = 2{,}2143$.

(Pour $ab < 1$, on montre de même que $\theta \in \left]-\frac{\pi}{2}, \frac{\pi}{2}\right[$, et $(\ast)$ est vraie.)

## Erreurs fréquentes
- Conclure à l'égalité dès que les tangentes sont égales.
- Proposer $a$, $b$ avec $ab = 1$ : le membre de droite n'est alors pas défini, ce n'est pas un contre-exemple à l'égalité.
- Se tromper de signe dans la correction ($-\pi$ au lieu de $+\pi$) : un contrôle numérique l'évite.
