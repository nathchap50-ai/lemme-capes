---
id: cardinal-ensemble-fini-qcm-3
notions: [cardinal-ensemble-fini]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Soient $E$ et $F$ deux ensembles et $f:E\to F$ une application. Quelles affirmations sont vraies ?

## Choix
- [x] Si $E$ et $F$ sont finis de même cardinal et $f$ injective, alors $f$ est bijective.
  > Juste : $f(E)$ est en bijection avec $E$, donc $\operatorname{card} f(E)=\operatorname{card}F$ ; une partie de $F$ de même cardinal que $F$ est égale à $F$, donc $f$ est surjective.
- [x] Si $E$ et $F$ sont finis de même cardinal et $f$ surjective, alors $f$ est injective.
  > Juste : c'est l'autre moitié du même théorème, valable pour des ensembles finis de même cardinal.
- [ ] Si $E=F=\mathbb{N}$ et $f$ injective, alors $f$ est surjective.
  > Faux : $n\mapsto n+1$ est injective, mais $0$ n'a pas d'antécédent. Le théorème exige des ensembles **finis**.
- [ ] Si $E$ et $F$ sont finis et $f$ injective, alors $\operatorname{card}(E)=\operatorname{card}(F)$.
  > Faux : on a seulement $\operatorname{card}(E)\leq\operatorname{card}(F)$ ; l'inclusion de $\{1\}$ dans $\{1,2\}$ est injective.
