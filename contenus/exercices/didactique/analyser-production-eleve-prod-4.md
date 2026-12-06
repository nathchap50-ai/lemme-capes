---
id: analyser-production-eleve-prod-4
type: analyse-production
titre: "Quatrième : théorème de Pythagore, réciproque et contraposée"
notions: [analyser-production-eleve, erreurs-et-obstacles, theoreme-pythagore]
geste: expliquer-oral
difficulte: 2
duree: 40
profils: [capes-ext-bac5-2027]
confusions: [constat-sans-analyse]
origine: lemme
relecture: a-relire
---

## Énoncé

Un professeur de quatrième propose l'exercice suivant à la fin de la séquence sur le théorème de Pythagore.

**Exercice.**
1. Le triangle $ABC$ vérifie $AB = 6$ cm, $AC = 8$ cm et $BC = 10$ cm. Est-il rectangle ? Justifie.
2. Le triangle $DEF$ vérifie $DE = 4$ cm, $EF = 7$ cm et $DF = 8$ cm. Est-il rectangle ? Justifie.
3. Le triangle $GHI$ est rectangle en $H$, avec $GH = 5$ cm et $HI = 3$ cm. Calcule $GI$, arrondi au millimètre.

**Production d'Emma.**
> 1. D'après le théorème de Pythagore, $BC^2 = AB^2 + AC^2$, donc $10^2 = 6^2 + 8^2$, $100 = 100$. Donc $ABC$ est rectangle.
> 2. $DF^2 = 64$ et $DE^2 + EF^2 = 16 + 49 = 65$. C'est presque pareil et sur ma figure l'angle $\widehat{E}$ est droit, donc $DEF$ est rectangle en $E$.
> 3. $GI^2 = 5^2 + 3^2 = 25 + 9 = 34$, donc $GI = 34 : 2 = 17$ cm.

**Production de Lucas.**
> 1. $AB^2 + AC^2 = 36 + 64 = 100$ et $BC^2 = 100$. L'égalité est vraie, donc d'après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $A$.
> 2. Est-ce que $EF^2 = DE^2 + DF^2$ ? $49$ et $16 + 64 = 80$. Non, donc $DEF$ n'est pas rectangle.
> 3. $GI^2 = GH^2 - HI^2 = 25 - 9 = 16$, donc $GI = 4$ cm.

**Production de Zoé.**
> 1. Même rédaction que Lucas.
> 2. Le plus grand côté est $[DF]$. $DF^2 = 64$ et $DE^2 + EF^2 = 65$. $64 \neq 65$ donc $DEF$ n'est pas rectangle.
> 3. $GI^2 = 25 + 9 = 34$ donc $GI = \sqrt{34} = 5{,}8$ cm.

**Questions.**
1. Rédige la correction attendue de la question 2, en nommant la propriété utilisée.
2. Analyse chaque production en termes de réussites et d'erreurs.
3. Quel est l'intérêt du choix des longueurs 4, 7 et 8 à la question 2 ?
4. Propose une remédiation pour l'erreur d'Emma à la question 1 et pour celle de Lucas à la question 3.

## Indices
1. Pour la question 2, quel côté faut-il tester, et pourquoi ?
2. Distingue, dans la question 1, les élèves qui utilisent le théorème et ceux qui utilisent sa réciproque : quelle est l'hypothèse de chacun ?
3. Calcule l'angle $\widehat{E}$ du triangle $DEF$ (avec la loi des cosinus, pour toi) : la figure d'Emma pouvait-elle la détromper ?

## Étape clé
Comprendre que l'erreur d'Emma à la question 1 n'est pas dans les calculs mais dans le **statut** de l'énoncé invoqué : elle utilise comme hypothèse la conclusion à établir. Et voir que Lucas conclut juste à la question 2 avec un raisonnement incomplet.

## Corrigé

**1. Correction de la question 2.**

Dans le triangle $DEF$, le plus grand côté est $[DF]$. D'une part $DF^2 = 8^2 = 64$ ; d'autre part $DE^2 + EF^2 = 4^2 + 7^2 = 16 + 49 = 65$. Comme $DF^2 \neq DE^2 + EF^2$, le triangle $DEF$ n'est pas rectangle. (Propriété utilisée : la **contraposée** du théorème de Pythagore. Si le triangle était rectangle, l'hypoténuse serait le plus grand côté et l'égalité serait vraie.)

**2. Analyse.**

*Emma.*
- Question 1 : calculs justes et conclusion juste, mais elle invoque le **théorème** de Pythagore, dont l'hypothèse est « le triangle est rectangle » : elle suppose ce qu'elle veut démontrer. Elle pose l'égalité $BC^2 = AB^2 + AC^2$ avant de l'avoir vérifiée. Confusion entre une propriété et sa réciproque, c'est-à-dire entre hypothèse et conclusion : erreur de **connaissance** et de logique. Elle ne précise pas non plus en quel sommet le triangle est rectangle.
- Question 2 : elle a bien choisi le plus grand côté (réussite), mais conclut par la perception (« presque pareil », « sur ma figure »). Elle reste dans une géométrie **perceptive** : la figure fait preuve. Or l'angle $\widehat{E}$ vaut environ $89°$ (son cosinus vaut $\frac{16 + 49 - 64}{2 \times 4 \times 7} = \frac{1}{56}$) : aucun rapporteur ne le distingue d'un angle droit. Une égalité de nombres est vraie ou fausse, il n'y a pas de « presque ».
- Question 3 : relation de Pythagore juste, puis $\sqrt{34}$ remplacé par $34 : 2$. Elle confond « racine carrée » et « moitié », peut-être par analogie entre « carré » et « double ». Erreur de connaissance sur la racine carrée ; aucun contrôle de vraisemblance (une hypoténuse de 17 cm pour des côtés de 5 et 3 cm est impossible, puisque $GI < GH + HI = 8$).

*Lucas.*
- Question 1 : rédaction modèle (calcul séparé des deux membres, réciproque nommée, sommet de l'angle droit précisé).
- Question 2 : il teste l'égalité avec $[EF]$ comme hypoténuse, ce qui revient à tester un angle droit en $D$ seulement. Sa conclusion « pas rectangle » est juste, mais son raisonnement ne l'établit pas : il n'a pas exclu un angle droit en $E$ ou en $F$. Erreur de **raisonnement** : il ne sait pas que l'hypoténuse est nécessairement le plus grand côté.
- Question 3 : il prend $[GH]$ comme hypoténuse et soustrait. Il ne relie pas l'angle droit en $H$ au côté opposé $[GI]$. Même difficulté qu'à la question 2 : identifier l'hypoténuse. Sa procédure de soustraction est par ailleurs maîtrisée (elle sera utile pour calculer un côté de l'angle droit).

*Zoé.*
- Questions 1 et 2 justes : elle identifie le plus grand côté et conclut par une inégalité. Elle pourrait nommer la propriété (contraposée).
- Question 3 : juste, mais elle écrit $\sqrt{34} = 5{,}8$ au lieu de $\sqrt{34} \approx 5{,}8$. Erreur de **communication** à signaler.

**3. Intérêt des longueurs 4, 7, 8.** Les nombres $64$ et $65$ sont très proches : sur une figure, le triangle paraît rectangle. Le choix oblige à **dépasser la perception** et à faire confiance au calcul : c'est l'enjeu du passage de la géométrie perceptive à la géométrie déductive au cycle 4. Il permet aussi de travailler la contraposée, souvent moins pratiquée que la réciproque.

**4. Remédiations.**

*Emma, question 1* : faire écrire, pour le théorème et pour sa réciproque, une phrase « Si … alors … » et souligner en deux couleurs hypothèse et conclusion. Puis lui demander : « Dans la question 1, que sais-tu au départ ? Que cherches-tu ? » Elle constate que « rectangle » est ce qu'elle cherche, donc que seule la réciproque convient. Un contre-exemple aide : si l'on pouvait écrire « d'après le théorème » pour tout triangle, on « démontrerait » que $DEF$ est rectangle aussi.

*Lucas, question 3* : sur la figure, colorier l'angle droit puis le côté **opposé** ; rappeler que dans un triangle rectangle l'hypoténuse est le plus grand côté (le cercle de diamètre $[GI]$ passe par $H$, ou plus simplement $GI^2 = GH^2 + HI^2 > GH^2$). Faire contrôler : avec $GI = 4$ cm, $GI$ serait plus court que $GH = 5$ cm, impossible pour l'hypoténuse. Même travail pour sa question 2 : tester le plus grand côté.

## Erreurs fréquentes
- Considérer la question 1 d'Emma comme juste parce que la conclusion l'est.
- Ne pas voir que la conclusion juste de Lucas à la question 2 est mal justifiée.
- Ignorer le « $=$ » de Zoé pour une valeur approchée, ou au contraire le compter comme une erreur grave.
- Qualifier l'erreur « $34 : 2$ » d'inattention sans chercher de conception (carré et double).
