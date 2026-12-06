---
id: isometries-affines-plan-demo-1
type: demonstration
titre: "Deux réflexions d'axes sécants"
notions: [isometries-affines-plan]
geste: rediger-preuve
difficulte: 2
duree: 15
profils: []
confusions: [composee-ordre-indifferent]
origine: lemme
relecture: a-relire
---

## Énoncé
Dans le plan complexe, on note $s_\alpha$ la réflexion d'axe la droite passant par $O$ et faisant un angle $\alpha$ avec l'axe des abscisses.

1. Démontre que $s_\alpha(z)=e^{2i\alpha}\bar z$.
2. En déduire que $s_\beta\circ s_\alpha$ est la rotation de centre $O$ et d'angle $2(\beta-\alpha)$.

## Indices
1. Écris $z=re^{i\theta}$ : la réflexion conserve le module et change l'argument $\theta$ en $2\alpha-\theta$.
2. Compose et simplifie $\overline{e^{2i\alpha}\bar z}$.

## Étape clé
$\overline{e^{2i\alpha}\bar z}=e^{-2i\alpha}z$.

## Corrigé
1. Soit $z=re^{i\theta}$ ($r\geq 0$). La réflexion d'axe $\Delta_\alpha$ (passant par $O$) conserve la distance à $O$, donc le module $r$, et elle échange les demi-droites d'angles $\alpha+\varphi$ et $\alpha-\varphi$ : l'argument $\theta=\alpha+(\theta-\alpha)$ devient $\alpha-(\theta-\alpha)=2\alpha-\theta$. Ainsi $s_\alpha(z)=re^{i(2\alpha-\theta)}=e^{2i\alpha}\,\overline{re^{i\theta}}=e^{2i\alpha}\bar z$ (et $s_\alpha(0)=0$).

2. Pour tout $z$,
$$
s_\beta\circ s_\alpha(z)=e^{2i\beta}\,\overline{e^{2i\alpha}\bar z}=e^{2i\beta}e^{-2i\alpha}z=e^{2i(\beta-\alpha)}z.
$$
C'est la rotation de centre $O$ et d'angle $2(\beta-\alpha)$, le double de l'angle orienté de l'axe de $s_\alpha$ vers l'axe de $s_\beta$. En échangeant l'ordre, on obtient l'angle opposé.

## Erreurs fréquentes
- Écrire $s_\alpha(z)=e^{i\alpha}\bar z$, sans le facteur $2$.
- Oublier de conjuguer $e^{2i\alpha}$ lors de la composition.
