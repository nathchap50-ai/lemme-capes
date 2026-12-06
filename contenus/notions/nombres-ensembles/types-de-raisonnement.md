---
id: types-de-raisonnement
titre: "Les différents types de raisonnement"
domaine: nombres-ensembles
programmes: [licence, specifique-bac5, lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[negation-contraposee]]"]
ouvre_sur: ["[[raisonnement-par-recurrence]]", "[[rediger-copie]]"]
voir_aussi: ["[[logique-connecteurs]]", "[[nombres-irrationnels]]"]
origine: lemme
relecture: a-relire
---

## Définition

Les principaux schémas de preuve, pour établir une assertion ou une implication $P \Rightarrow Q$ :

- **Raisonnement direct** : on suppose $P$ et on en déduit $Q$ par une suite de déductions.
- **Par contraposée** : on démontre $(\text{non}\,Q) \Rightarrow (\text{non}\,P)$, qui est équivalente à $P \Rightarrow Q$ (voir [[negation-contraposee]]).
- **Par l'absurde** : on suppose $P$ et $\text{non}\,Q$ (ou, pour une assertion $R$, on suppose $\text{non}\,R$) et on aboutit à une contradiction.
- **Disjonction de cas** : on découpe la situation en cas qui recouvrent toutes les possibilités (par exemple $n$ pair ou $n$ impair) et on traite chaque cas.
- **Contre-exemple** : pour réfuter $\forall x \in E,\ P(x)$, on exhibe un $x \in E$ tel que $P(x)$ soit fausse.
- **Analyse-synthèse** : l'analyse suppose qu'une solution existe et en déduit sa forme (conditions nécessaires) ; la synthèse vérifie que les candidats obtenus conviennent (condition suffisante). Elle sert à prouver existence et unicité.
- **Récurrence** : voir [[raisonnement-par-recurrence]].

Au collège, les élèves rencontrent la preuve en géométrie et le contre-exemple ; le lycée nomme explicitement le raisonnement par disjonction de cas, par l'absurde, par contraposée (dès la seconde) et par récurrence (en terminale, spécialité).

## Exemples et contre-exemples

- Par l'absurde : $\sqrt{2}$ est irrationnel (voir [[nombres-irrationnels]]).
- Disjonction de cas : pour tout $n \in \mathbb{N}$, $n(n^2+5)$ est divisible par $3$ ; on examine les restes $0$, $1$, $2$ de $n$ modulo $3$ (vrai-faux n° 15, épreuve 1 bac+5 2026).
- Analyse-synthèse : toute fonction $f : \mathbb{R} \to \mathbb{R}$ s'écrit de façon unique $f = p + i$ avec $p$ paire et $i$ impaire. L'analyse donne $p(x) = \frac{f(x)+f(-x)}{2}$ et $i(x) = \frac{f(x)-f(-x)}{2}$ ; la synthèse vérifie que ces fonctions conviennent.

## Erreurs classiques

- Présenter un raisonnement par contraposée comme un raisonnement par l'absurde, sans jamais utiliser l'hypothèse $P$ : la rédaction devient confuse.
- Oublier la synthèse dans une analyse-synthèse (on n'a alors prouvé que l'unicité).
- Croire qu'un exemple, même bien choisi, prouve un énoncé universel.
- Dans une disjonction de cas, oublier un cas (par exemple $x = 0$).

## À l'oral

Bac+5 : leçon 42 (types de raisonnement), qui demande des exemples variés pris à plusieurs niveaux. Le jury 2026 note que les types de raisonnement utilisés sont rarement explicités par les candidats.
