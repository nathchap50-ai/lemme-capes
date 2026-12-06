---
id: rediger-copie
titre: "Rédiger une copie de concours"
domaine: didactique
programmes: [licence, specifique-bac5, lycee]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[types-de-raisonnement]]"]
ouvre_sur: ["[[oral-exercice-notion]]"]
voir_aussi: ["[[logique-connecteurs]]", "[[quantificateurs]]", "[[negation-contraposee]]", "[[trace-ecrite]]"]
origine: lemme
relecture: a-relire
---

## Ce qui est attendu

Les correcteurs lisent des centaines de copies : ils valorisent la clarté, la rigueur et la concision, et pénalisent ce qui reste implicite. Le rapport bac+5 2026 (p. 18) insiste sur trois points pour l'écrit 1 : la langue française et le langage mathématique doivent chacun respecter leurs règles ; le symbole $\Rightarrow$ n'est pas une abréviation de « donc » ; les notations distinguent des objets différents (segment, droite, vecteur ; fonction et ensemble image ; suite et terme général ; appartenance et inclusion), et leurs confusions sont pénalisées. À l'écrit 2, s'ajoute la qualité d'une rédaction adressée à des élèves.

## Méthode

1. **Annoncer** ce que l'on démontre et la méthode : « Montrons par récurrence que, pour tout $n \in \mathbb{N}$, $P(n)$ : … ».
2. **Introduire chaque objet** avant de s'en servir : « Soit $x \in \mathbb{R}$ », « Soit $\varepsilon > 0$ ». Un objet non quantifié n'a pas de sens.
3. **Vérifier et écrire les hypothèses** de chaque théorème utilisé : « $f$ est continue sur le segment $[a,b]$, donc… ». Les rapports reprochent chaque année l'oubli des conditions d'application.
4. **Séparer** hypothèses, propriétés invoquées et conclusion. Une ligne, un pas logique.
5. **Distinguer implication et équivalence** : n'écrire $\iff$ que si l'on a vérifié les deux sens, en particulier dans les résolutions d'équations (élévation au carré, division par une quantité qui peut s'annuler).
6. **Conclure** en répondant exactement à la question posée.
7. **Numéroter** les questions comme dans le sujet, souligner ou encadrer les résultats, laisser de l'air.

Quand une question résiste, écris ce que tu sais établir et signale clairement ce que tu admets pour la suite (« on admet le résultat de la question 3 »). Une tentative honnête rapporte plus qu'un « il est clair que », formule que le jury bac+3 2026 qualifie de tentative d'« entourloupe ».

## Exemples

Énoncé : montrer que si $n^2$ est pair, alors $n$ est pair ($n \in \mathbb{Z}$).

**Rédaction fautive** : « $n^2$ pair $\Rightarrow n^2 = 2k \Rightarrow n = \sqrt{2k}$ $\Rightarrow$ $n$ pair. » Les flèches remplacent des « donc », $k$ n'est pas introduit, et l'étape « $n = \sqrt{2k}$ donc $n$ pair » est fausse ($\sqrt{2k}$ n'est en général pas un entier) et d'ailleurs $n$ peut être négatif.

**Rédaction attendue** : « Raisonnons par contraposée : montrons que si $n$ est impair, alors $n^2$ est impair. Soit $n \in \mathbb{Z}$ impair ; il existe $k \in \mathbb{Z}$ tel que $n = 2k + 1$. Alors $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, avec $2k^2 + 2k \in \mathbb{Z}$, donc $n^2$ est impair. Par contraposition, si $n^2$ est pair, alors $n$ est pair. »

Voir aussi [[negation-contraposee]] et [[types-de-raisonnement]].

## Erreurs classiques

- **Le symbole $\Rightarrow$ comme « donc »** et le symbole $=$ entre objets de natures différentes (« $f = x^2$ » au lieu de $f(x) = x^2$ ou $f : x \mapsto x^2$).
- **Quantificateurs absents ou mal placés** : « $\exists N, \forall n \geq N$ » et « $\forall n, \exists N$ » ne disent pas la même chose.
- **Récurrence mal posée** : hérédité où l'on suppose la propriété vraie pour tout $n$ (rapport bac+5 2025, p. 31).
- **Réponses trop longues** dans les questions didactiques, où l'essentiel se perd (rapports bac+5 2025 et 2026).
- **Orthographe et syntaxe** : prises en compte dans la note, car attendues d'un professeur.

## À l'oral

Les mêmes exigences valent au tableau : le jury de l'oral 1 bac+3 relève des quantificateurs manquants et des confusions entre condition nécessaire et condition suffisante (rapport bac+3 2026, p. 67). Dire « je vais raisonner par analyse-synthèse » suffit ; inutile de tout écrire.
