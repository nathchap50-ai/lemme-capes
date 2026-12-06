---
id: algorithmes-suites-qcm-3
notions: [algorithmes-suites]
geste: verifier-hypotheses
difficulte: 2
duree: 3
confusions: [seuil-renvoie-le-terme]
origine: lemme
relecture: a-relire
---

## Question
Quelles affirmations sur cette fonction sont vraies ?

```python
def seuil():
    n = 0
    c = 1
    while c < 2:
        c = c * 1.05
        n = n + 1
    return n
```

## Choix
- [x] Elle renvoie 15.
  > $1{,}05^{14} \approx 1{,}980 < 2$ et $1{,}05^{15} \approx 2{,}079 \geq 2$.
- [x] La boucle s'arrête parce que $1{,}05^n$ tend vers $+\infty$.
  > Sans un tel argument, une boucle de seuil peut ne jamais s'arrêter.
- [ ] Elle renvoie environ 2,079.
  > Elle renvoie le rang `n`, pas la valeur de `c`.
- [ ] En remplaçant `1.05` par `0.95`, elle renverrait aussi un entier.
  > $0{,}95^n$ reste inférieur à 2 : la condition `c < 2` est toujours vraie et la boucle ne s'arrête pas.
