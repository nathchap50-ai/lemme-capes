---
id: perimetres-aires-volumes
titre: "Périmètres, aires et volumes"
domaine: geometrie
programmes: [lycee, college]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: []
ouvre_sur: ["[[solides-espace]]"]
voir_aussi: ["[[proportionnalite]]", "[[integrale-segment]]", "[[solides-espace]]"]
origine: lemme
relecture: a-relire
---

## Définition

Le **périmètre** d'une figure plane est la longueur de son bord ; son **aire** et le **volume** d'un solide sont des grandeurs. Une aire (pour les figures planes usuelles) vérifie : invariance par isométrie, additivité pour des figures sans partie commune d'aire non nulle, normalisation (le carré de côté $1$ a pour aire $1$). Les formules s'en déduisent pour les polygones par découpage et recollement ; pour le disque, la sphère et la boule, elles demandent un passage à la limite ou le calcul intégral.

## Énoncé

**Formules usuelles** ($r$ rayon, $h$ hauteur, $\mathcal{B}$ aire de la base) :

- Triangle : $\mathcal{A}=\frac{b\times h}{2}$ ; parallélogramme : $b\times h$ ; trapèze de bases $B$ et $b$ : $\frac{(B+b)h}{2}$.
- Cercle : périmètre $2\pi r$ ; disque : aire $\pi r^2$.
- Prisme droit et cylindre : $\mathcal{V}=\mathcal{B}\times h$ (cylindre : $\pi r^2h$).
- Pyramide et cône : $\mathcal{V}=\frac13\mathcal{B}\times h$.
- Sphère : aire $4\pi r^2$ ; boule : volume $\frac43\pi r^3$.

**Agrandissement-réduction.** Dans un agrandissement ou une réduction de rapport $k>0$, les longueurs sont multipliées par $k$, les aires par $k^2$, les volumes par $k^3$.

**Inégalité isopérimétrique** (culture du professeur) : une courbe fermée simple de longueur $L$ délimite un domaine d'aire $\mathcal{A}\leq\frac{L^2}{4\pi}$, avec égalité pour le cercle seulement.

Au cycle 3, les élèves distinguent périmètre et aire et comparent des aires sans mesurer ; au cycle 4 viennent les volumes, les formules de la pyramide, du cône et de la boule, l'effet d'un agrandissement ou d'une réduction et les conversions d'unités. Le lien entre aire et intégrale est fait en terminale (voir [[integrale-segment]]).

## Exemples et contre-exemples

- Un rectangle $4\times1$ et un carré $2\times2$ ont la même aire $4$, mais des périmètres $10$ et $8$ : l'aire ne détermine pas le périmètre.
- Un cône de hauteur $h$ coupé à mi-hauteur par un plan parallèle à la base : le petit cône est une réduction de rapport $\frac12$, de volume $\frac18$ du volume initial ; le tronc représente donc $\frac78$ du volume.
- $1\ \mathrm{m}^2=100\ \mathrm{dm}^2$ et $1\ \mathrm{m}^3=1000\ \mathrm{dm}^3=1000\ \mathrm{L}$.

## Erreurs classiques

- Croire que deux figures de même aire ont même périmètre, ou que l'aire augmente quand le périmètre augmente.
- Multiplier une aire par $k$ (au lieu de $k^2$) lors d'un agrandissement.
- Convertir les unités d'aire ou de volume comme des longueurs ($1\ \mathrm{m}^2=10\ \mathrm{dm}^2$).
- Oublier le facteur $\frac13$ pour la pyramide et le cône, ou confondre rayon et diamètre.

## À l'oral

Leçon 17 (périmètres, aires, volumes) et leçon 16 (solides, volumes) ; la leçon 20 (proportionnalité et géométrie) pour l'effet d'un agrandissement.
