---
id: instructions-conditionnelles-qcm-1
notions: [instructions-conditionnelles]
geste: verifier-hypotheses
difficulte: 2
duree: 4
confusions: [cas-particulier-apres-general]
origine: lemme
relecture: a-relire
---

## Question
Un élève écrit cette fonction pour reconnaître les années bissextiles (divisibles par 400, ou par 4 sans l'être par 100). Pour quelles années renvoie-t-elle un résultat faux ?

```python
def bissextile(annee):
    if annee % 4 == 0:
        return True
    elif annee % 100 == 0:
        return False
    elif annee % 400 == 0:
        return True
    else:
        return False
```

## Choix
- [x] 1900.
  > 1900 est divisible par 4 : le premier test renvoie `True`, alors que 1900 n'est pas bissextile (divisible par 100, pas par 400).
- [ ] 2000.
  > Le premier test renvoie `True`, et 2000 est bien bissextile (divisible par 400).
- [ ] 2023.
  > Aucun test n'est vrai : la fonction renvoie `False`, ce qui est juste.
- [x] 2100.
  > Même erreur que pour 1900 : les deux derniers tests ne sont jamais atteints pour un multiple de 4.
