---
id: logique-connecteurs
titre: "Connecteurs logiques, implication et équivalence"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: []
ouvre_sur: ["[[quantificateurs]]", "[[ensembles-operations]]"]
voir_aussi: ["[[types-de-raisonnement]]"]
origine: lemme
relecture: a-relire
---

## Définition

Une **assertion** (ou proposition) est un énoncé mathématique qui est soit vrai, soit faux. À partir d'assertions $P$ et $Q$, on construit :

- la **négation** $\text{non}\,P$ (notée $\neg P$), vraie exactement quand $P$ est fausse ;
- la **conjonction** $P$ et $Q$, vraie exactement quand $P$ et $Q$ sont vraies toutes les deux ;
- la **disjonction** $P$ ou $Q$, vraie quand au moins l'une des deux est vraie (« ou » inclusif) ;
- l'**implication** $P \Rightarrow Q$, définie comme $(\text{non}\,P)$ ou $Q$ : elle n'est fausse que dans le cas « $P$ vraie et $Q$ fausse » ;
- l'**équivalence** $P \Leftrightarrow Q$, qui signifie $(P \Rightarrow Q)$ et $(Q \Rightarrow P)$ : elle est vraie quand $P$ et $Q$ ont la même valeur de vérité.

Dans $P \Rightarrow Q$, on dit que $P$ est une **condition suffisante** pour $Q$ et que $Q$ est une **condition nécessaire** pour $P$.

Lois de De Morgan : $\text{non}(P \text{ et } Q) \Leftrightarrow (\text{non}\,P)$ ou $(\text{non}\,Q)$, et $\text{non}(P \text{ ou } Q) \Leftrightarrow (\text{non}\,P)$ et $(\text{non}\,Q)$. La négation de $P \Rightarrow Q$ est « $P$ et $\text{non}\,Q$ ».

Au lycée, ces notions sont travaillées en situation (vocabulaire « condition nécessaire, condition suffisante », réciproque, contraposée), sans table de vérité exigible.

## Exemples et contre-exemples

- « Si $2+2=5$, alors $\pi$ est rationnel » est une implication **vraie** : son hypothèse est fausse.
- Pour $x$ réel : $x = 2 \Rightarrow x^2 = 4$ est vraie, mais la réciproque $x^2 = 4 \Rightarrow x = 2$ est fausse ($x=-2$). Donc « $x=2$ » est suffisante mais pas nécessaire pour « $x^2=4$ ».

## Erreurs classiques

- Utiliser $\Rightarrow$ comme une abréviation de « donc » dans une phrase : le rapport du jury 2026 (bac+5) le sanctionne explicitement. $P \Rightarrow Q$ n'affirme ni $P$ ni $Q$.
- Écrire une chaîne d'équivalences $\Leftrightarrow$ alors que seule une implication a été justifiée (par exemple en élevant au carré, ou en divisant par une quantité qui peut être nulle).
- Nier « $P$ et $Q$ » en « $\text{non}\,P$ et $\text{non}\,Q$ ».
- Confondre condition nécessaire et condition suffisante.

## À l'oral

Bac+5 : leçon 42 (types de raisonnement). Notion transversale : le jury de chaque leçon attend un usage exact des connecteurs au tableau. Voir aussi [[quantificateurs]] et [[negation-contraposee]].
