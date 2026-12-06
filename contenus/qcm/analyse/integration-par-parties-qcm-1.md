---
id: integration-par-parties-qcm-1
notions: [integration-par-parties]
geste: verifier-hypotheses
difficulte: 1
duree: 2
confusions: [ipp-sans-verifier-c1]
origine: lemme
relecture: a-relire
---

## Question
Pour appliquer la formule $\int_a^bu'v=\big[uv\big]_a^b-\int_a^buv'$ sur un segment $[a,b]$, quelle hypothèse le programme demande-t-il de vérifier ?

## Choix
- [ ] $u$ et $v$ sont continues sur $[a,b]$.
  > Faux : la formule fait intervenir $u'$ et $v'$, qui doivent exister et être continues pour que les intégrales aient un sens dans le cadre du programme.
- [x] $u$ et $v$ sont de classe $C^1$ sur $[a,b]$.
  > Juste : alors $u'v$ et $uv'$ sont continues, et $(uv)'=u'v+uv'$ s'intègre par le théorème fondamental.
- [ ] $u$ et $v$ sont dérivables sur $]a,b[$.
  > Faux : sans continuité des dérivées sur le segment fermé, les intégrales peuvent ne pas exister au sens des fonctions continues (par exemple $u(t)=\sqrt t$ sur $[0,1]$).
- [ ] $u$ et $v$ sont positives sur $[a,b]$.
  > Faux : le signe n'intervient pas.
