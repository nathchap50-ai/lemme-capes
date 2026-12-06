---
id: integration-par-parties-annale-1
type: annale-question
titre: "Une récurrence entre intégrales de t (ln t)^n"
notions: [integration-par-parties]
geste: verifier-hypotheses
difficulte: 2
duree: 15
profils: []
confusions: [ipp-sans-verifier-c1]
origine: lemme
relecture: a-relire
source: "CAPES externe de mathématiques, session 2025, première épreuve écrite, vrai-faux, question 17 (réécrite et prolongée)"
session: 2025
url: https://www.devenirenseignant.gouv.fr/media/16306/download
page: 3
---

## Énoncé
Pour $n\in\mathbb{N}$, on pose $I_n=\displaystyle\int_1^{\mathrm{e}}t\,(\ln t)^n\,\mathrm{d}t$.

1. Calcule $I_0$.
2. Vrai ou faux : pour tout $n\in\mathbb{N}$, $I_{n+1}=\dfrac12\big(\mathrm{e}^2+(n+1)I_n\big)$. Justifie en établissant la relation exacte entre $I_{n+1}$ et $I_n$.
3. En déduire $I_1$, et vérifie la valeur obtenue par un calcul direct.

## Indices
1. Dans $I_{n+1}$, dérive $(\ln t)^{n+1}$ et intègre $t$.
2. Vérifie que les deux fonctions choisies sont de classe $C^1$ sur $[1,\mathrm{e}]$.
3. Au bord : $\ln 1=0$ et $\ln\mathrm{e}=1$.

## Étape clé
Le signe devant l'intégrale restante : la formule d'intégration par parties introduit un « moins ».

## Corrigé
**1.** $I_0=\int_1^{\mathrm{e}}t\,\mathrm{d}t=\left[\frac{t^2}2\right]_1^{\mathrm{e}}=\frac{\mathrm{e}^2-1}2$.

**2. Faux.** Soit $n\in\mathbb{N}$. Posons, pour $t\in[1,\mathrm{e}]$, $v(t)=(\ln t)^{n+1}$ et $u(t)=\frac{t^2}2$. Ces fonctions sont de classe $C^1$ sur $[1,\mathrm{e}]$, avec $v'(t)=\frac{(n+1)(\ln t)^n}{t}$ et $u'(t)=t$. Par intégration par parties,

$$
I_{n+1}=\int_1^{\mathrm{e}}u'(t)v(t)\,\mathrm{d}t=\left[\frac{t^2}2(\ln t)^{n+1}\right]_1^{\mathrm{e}}-\int_1^{\mathrm{e}}\frac{t^2}2\cdot\frac{(n+1)(\ln t)^n}{t}\,\mathrm{d}t=\frac{\mathrm{e}^2}2-\frac{n+1}2I_n .
$$

La relation exacte est donc $I_{n+1}=\frac12\big(\mathrm{e}^2-(n+1)I_n\big)$. Pour montrer que l'assertion est fausse, il suffit d'un rang : pour $n=0$, la relation exacte donne $I_1=\frac{\mathrm{e}^2}2-\frac{\mathrm{e}^2-1}4=\frac{\mathrm{e}^2+1}4$, alors que la formule proposée donnerait $\frac12\left(\mathrm{e}^2+\frac{\mathrm{e}^2-1}2\right)=\frac{3\mathrm{e}^2-1}4$. Ces deux nombres diffèrent, car leur égalité équivaudrait à $\mathrm{e}^2=1$.

**3.** $I_1=\frac{\mathrm{e}^2+1}4$. Calcul direct : $\int_1^{\mathrm{e}}t\ln t\,\mathrm{d}t=\left[\frac{t^2}2\ln t\right]_1^{\mathrm{e}}-\int_1^{\mathrm{e}}\frac t2\,\mathrm{d}t=\frac{\mathrm{e}^2}2-\frac{\mathrm{e}^2-1}4=\frac{\mathrm{e}^2+1}4$.

Contrôle de vraisemblance : sur $[1,\mathrm{e}]$, $0\leq\ln t\leq1$, donc $(I_n)$ est positive et décroissante ; la formule proposée donnerait $I_1=\frac{3\mathrm{e}^2-1}4\approx5{,}29>I_0\approx3{,}19$, ce qui est impossible.

## Erreurs fréquentes
- Conclure « vrai » après une erreur de signe dans la formule.
- Ne pas nommer $u$ et $v$ ni vérifier leur caractère $C^1$ ; le jury le demande explicitement.
- Croire qu'il faut réfuter l'égalité pour tout $n$ : un seul rang suffit.
