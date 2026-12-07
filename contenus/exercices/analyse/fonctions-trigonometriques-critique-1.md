---
id: fonctions-trigonometriques-critique-1
type: critique
titre: "La limite de sin x / x par la dérivée : un cercle vicieux"
notions: [fonctions-trigonometriques]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: []
ligne_fautive: 4
origine: lemme
relecture: a-relire
---

## Énoncé
Dans une leçon dont l'objectif est d'établir que $\sin$ est dérivable de dérivée $\cos$, à partir de la définition de $\cos$ et $\sin$ par le cercle trigonométrique, un candidat commence par la limite suivante. Trouve la ligne qui ne peut pas figurer à cet endroit, explique pourquoi, puis rédige une démonstration acceptable.

## Raisonnement
1. On cherche $\displaystyle\lim_{x \to 0} \frac{\sin x}{x}$.
2. Comme $\sin 0 = 0$, pour $x \neq 0$ on a $\dfrac{\sin x}{x} = \dfrac{\sin x - \sin 0}{x - 0}$.
3. C'est le taux d'accroissement de $\sin$ en $0$ : il tend vers $\sin'(0)$ si $\sin$ est dérivable en $0$.
4. Or $\sin' = \cos$, donc $\sin'(0) = \cos 0 = 1$.
5. Donc $\dfrac{\sin x}{x} \to 1$ quand $x \to 0$.

## Indices
1. Les lignes 2 et 3 sont des réécritures exactes. D'où vient l'information utilisée à la ligne 4 ?
2. Comment démontre-t-on habituellement que $\sin'(a) = \cos a$ ? Quelle limite cette preuve utilise-t-elle ?
3. Pour une preuve directe, compare les aires du triangle $OIM$, du secteur angulaire $OIM$ et du triangle $OIT$, où $T$ est sur la tangente au cercle en $I$.

## Étape clé
Repérer que la ligne 4 suppose le résultat que la leçon veut établir : la preuve de $\sin' = \cos$ repose sur $\frac{\sin h}{h} \to 1$. Il faut donc obtenir cette limite par un autre moyen, ici l'encadrement géométrique.

## Corrigé
**La ligne 4 est fautive.** Le calcul est juste si l'on sait déjà que $\sin' = \cos$, mais c'est précisément ce que la leçon veut démontrer. Or la preuve de $\sin'(a) = \cos a$ passe par
$$
\frac{\sin(a+h) - \sin a}{h} = \cos a \cdot \frac{\sin h}{h} + \sin a \cdot \frac{\cos h - 1}{h},
$$
et utilise $\frac{\sin h}{h} \to 1$. Le raisonnement tourne en rond : il démontre la limite à l'aide d'un résultat qui en dépend. Les lignes 2 et 3 sont justes ; elles montrent seulement que la limite cherchée **est** $\sin'(0)$.

**Démonstration acceptable.** Soit $0 < x < \frac{\pi}{2}$, $M$ le point du cercle associé à $x$ et $T$ le point d'intersection de la demi-droite $[OM)$ avec la tangente au cercle en $I(1, 0)$. Le triangle $OIM$ est contenu dans le secteur angulaire $OIM$, lui-même contenu dans le triangle $OIT$ ; leurs aires sont $\frac{\sin x}{2}$, $\frac{x}{2}$ et $\frac{\tan x}{2}$. Donc
$$
\sin x < x < \tan x, \qquad\text{d'où}\qquad \cos x < \frac{\sin x}{x} < 1
$$
(en divisant par $\sin x > 0$ et en passant aux inverses). Les deux membres sont pairs en $x$ : l'encadrement vaut aussi sur $\left]-\frac{\pi}{2}, 0\right[$. Comme $\cos$ est continue en $0$ avec $\cos 0 = 1$, le théorème des gendarmes donne $\frac{\sin x}{x} \to 1$.

**Remarque.** Le cercle vicieux dépend de la définition choisie. Si $\sin$ est définie par sa série entière, $\sin' = \cos$ s'obtient par dérivation terme à terme, sans cette limite, et les lignes 1 à 5 deviennent une preuve correcte. Dans une leçon, il faut donc annoncer la définition et l'ordre des résultats.

## Erreurs fréquentes
- Accuser la ligne 3 : elle est juste, elle conditionne la limite à la dérivabilité.
- Remplacer la ligne 4 par la règle de L'Hôpital : elle utilise elle aussi $\sin' = \cos$.
- Oublier, dans l'encadrement, de traiter $x < 0$ (parité) ou d'invoquer la continuité de $\cos$ en $0$.
