---
id: limite-fonction-vf-1
type: vrai-faux
titre: "Non majorée, donc de limite infinie ?"
notions: [limite-fonction]
geste: verifier-hypotheses
difficulte: 2
duree: 8
profils: []
confusions: []
reponse: faux
origine: lemme
relecture: a-relire
---

## Énoncé
Vrai ou faux ? Si $f : [0, +\infty[ \to \mathbb{R}$ n'est pas majorée, alors $\lim_{x \to +\infty} f(x) = +\infty$.

## Indices
1. Écris avec des quantificateurs « $f$ n'est pas majorée » et « $f$ tend vers $+\infty$ en $+\infty$ ».
2. Cherche une fonction qui prend des valeurs arbitrairement grandes, mais revient régulièrement à $0$.

## Étape clé
« Non majorée » demande des valeurs aussi grandes qu'on veut en **certains** points ; « tend vers $+\infty$ » les exige en **tous** les points assez grands.

## Corrigé
**Faux.** Soit $f(x) = x\sin x$ sur $[0, +\infty[$.

- $f$ n'est pas majorée : pour $k \in \mathbb{N}$, $f\left(2k\pi + \frac{\pi}{2}\right) = 2k\pi + \frac{\pi}{2}$, qui dépasse tout réel $M$ pour $k$ assez grand.
- $f$ ne tend pas vers $+\infty$ : sinon, pour $M = 1$, il existerait $A$ tel que $f(x) \geq 1$ pour tout $x \geq A$ ; or $f(k\pi) = 0$ pour tout entier $k$, et il existe $k$ avec $k\pi \geq A$.

**Ce qui est vrai.** La réciproque est vraie : si $f(x) \to +\infty$, $f$ n'est pas majorée. Et si $f$ est croissante et non majorée, alors $f(x) \to +\infty$ (théorème de la limite monotone).

## Erreurs fréquentes
- Répondre « vrai » en confondant les deux définitions.
- Proposer $x \mapsto \sin x$ comme contre-exemple : elle est majorée, elle ne vérifie pas l'hypothèse.
- Oublier de prouver que le contre-exemple n'est pas majoré.
