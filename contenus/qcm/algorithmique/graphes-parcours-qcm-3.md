---
id: graphes-parcours-qcm-3
notions: [graphes-parcours]
geste: appliquer
difficulte: 2
duree: 4
confusions: []
origine: lemme
relecture: a-relire
---

## Question
Que renvoie `connexe(voisins)` pour `voisins = [ [1, 2], [0], [0], [4], [3] ]` ?

```python
def connexe(voisins):
    n = len(voisins)
    vus = [False] * n
    vus[0] = True
    a_traiter = [0]
    while len(a_traiter) > 0:
        s = a_traiter.pop(0)
        for t in voisins[s]:
            if not vus[t]:
                vus[t] = True
                a_traiter.append(t)
    return False not in vus
```

## Choix
- [x] `False`, car les sommets 3 et 4 ne sont pas atteints depuis le sommet 0.
  > Le parcours marque 0, puis 1 et 2 ; la liste `a_traiter` se vide sans atteindre 3 ni 4.
- [ ] `True`, car chaque sommet a au moins un voisin.
  > Aucun sommet n'est isolé, mais le graphe a deux composantes : $\{0, 1, 2\}$ et $\{3, 4\}$.
- [ ] `False`, car le sommet 0 a deux voisins.
  > Le nombre de voisins ne joue aucun rôle : seule compte l'existence de chaînes.
- [ ] Une erreur, car le sommet 3 n'est jamais traité.
  > Un sommet non atteint reste simplement à `False` dans `vus`.
