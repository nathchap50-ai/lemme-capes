---
id: theoreme-thales-calcul-1
type: calcul
titre: "Thalès en configuration papillon, moyenne harmonique dans un trapèze"
notions: [theoreme-thales]
geste: appliquer
difficulte: 2
duree: 20
profils: []
confusions: [thales-rapports-melanges]
reponse: '\frac{15}{2}\ ;\ 6'
origine: lemme
relecture: a-relire
---

## Énoncé
1. Les droites $(BM)$ et $(CN)$ se coupent en $A$, avec $A$ entre $B$ et $M$ et entre $C$ et $N$. On sait que $(BC)\parallel(MN)$, $AB=4$, $AM=6$ et $BC=5$. Calcule $MN$.
2. $BCMN$ est alors un trapèze de bases $[BC]$ et $[MN]$, dont les diagonales $[BM]$ et $[CN]$ se coupent en $A$. La parallèle à $(BC)$ passant par $A$ coupe $[CM]$ en $E$ et $[BN]$ en $F$. Calcule $EF$. Démontre ensuite que, pour un trapèze de bases $b = BC$ et $m = MN$ quelconques, $A$ est le milieu de $[EF]$ et $EF = \dfrac{2bm}{b+m}$.

## Indices
1. Les rapports de Thalès se prennent depuis le point d'intersection $A$.
2. Quel rapport relie $MN$ et $BC$ ?
3. Applique Thalès dans le triangle $MBC$ (droite $(AE)$) puis dans le triangle $BMN$ (droite $(AF)$), et exprime $\frac{AB}{BM}$ et $\frac{AM}{BM}$ à l'aide de $b$ et $m$.

## Étape clé
$\frac{MN}{BC}=\frac{AM}{AB}$.

## Corrigé
**1.** Les droites $(BM)$ et $(CN)$ sont sécantes en $A$ et $(BC)\parallel(MN)$ : d'après le théorème de Thalès,
$$
\frac{AM}{AB}=\frac{AN}{AC}=\frac{MN}{BC},\qquad\text{donc}\qquad MN=BC\times\frac{AM}{AB}=5\times\frac64=\frac{15}{2}=7{,}5.
$$

**2.** Dans le triangle $MBC$, $A \in [MB]$, $E \in [MC]$ et $(AE) \parallel (BC)$ : $\frac{AE}{BC} = \frac{MA}{MB}$. Dans le triangle $BMN$, $A \in [BM]$, $F \in [BN]$ et $(AF) \parallel (MN)$ : $\frac{AF}{MN} = \frac{BA}{BM}$. Ici $BM = 10$, d'où $AE = 5 \times \frac{6}{10} = 3$, $AF = \frac{15}{2} \times \frac{4}{10} = 3$ et
$$
EF = AE + AF = 6.
$$
En général, la question 1 donne $\frac{AB}{AM} = \frac{BC}{MN} = \frac{b}{m}$, donc $\frac{AB}{BM} = \frac{b}{b+m}$ et $\frac{AM}{BM} = \frac{m}{b+m}$. Alors
$$
AE = b \cdot \frac{m}{b+m} = \frac{bm}{b+m} = m \cdot \frac{b}{b+m} = AF,
$$
donc $A$ est le milieu de $[EF]$ et $EF = \frac{2bm}{b+m}$ : c'est la **moyenne harmonique** des deux bases ($\frac{2}{EF} = \frac{1}{b} + \frac{1}{m}$). Contrôle : $\frac{2 \times 5 \times 7{,}5}{12{,}5} = 6$.

## Erreurs fréquentes
- Utiliser $\frac{AB}{AM}$ et trouver $\frac{10}{3}$.
- Écrire $\frac{MN}{BC}=\frac{BM}{AB}$, en prenant la longueur $BM=10$ au lieu de $AM$.
