---
id: theoreme-valeurs-intermediaires-qcm-3
notions: [theoreme-valeurs-intermediaires]
geste: verifier-hypotheses
difficulte: 2
duree: 2
confusions: [meme-signe-donc-pas-de-zero]
origine: lemme
relecture: a-relire
---

## Question
Soit $f$ une fonction continue sur un intervalle $[a,b]$ avec $a < b$. Quelles affirmations sont vraies ?

## Choix
- [ ] Si $f(a) f(b) > 0$, alors $f$ ne s'annule pas sur $[a,b]$.
  > Faux : $x \mapsto x^2 - \frac14$ sur $[-1,1]$ vaut $\frac34$ aux deux bornes et s'annule en $\pm \frac12$. C'est la réciproque du corollaire, et elle est fausse.
- [x] Si $f$ ne s'annule pas sur $[a,b]$, alors $f$ garde un signe constant sur $[a,b]$.
  > Juste : sinon $f$ prendrait une valeur strictement négative et une valeur strictement positive, et le théorème des valeurs intermédiaires la ferait s'annuler entre les deux.
- [x] L'ensemble $f([a,b])$ est un intervalle.
  > Juste : c'est la forme « image d'un intervalle » du théorème. (On sait de plus que c'est un segment, par le théorème des bornes atteintes.)
- [ ] Si $f(a) < f(b)$, alors $f$ est croissante sur $[a,b]$.
  > Faux : une fonction continue peut descendre puis remonter. Par exemple $x \mapsto x^2$ sur $[-1,2]$.
