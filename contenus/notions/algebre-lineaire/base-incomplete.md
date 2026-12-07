---
id: base-incomplete
titre: "Théorème de la base incomplète"
domaine: algebre-lineaire
programmes: [licence, specifique-bac5]
profils: [capes-ext-bac3-2027, capes-ext-bac5-2027]
prerequis: ["[[bases-dimension]]"]
ouvre_sur: ["[[formule-grassmann]]"]
voir_aussi: ["[[theoreme-du-rang]]"]
origine: lemme
relecture: a-relire
---

## Énoncé

**Théorème de la base incomplète.** Soit $E$ un $\mathbb{K}$-espace vectoriel de dimension finie, $\mathcal{L}=(x_1,\dots,x_p)$ une famille libre de $E$ et $\mathcal{G}=(g_1,\dots,g_q)$ une famille génératrice de $E$. Alors on peut compléter $\mathcal{L}$ par des vecteurs **choisis parmi ceux de** $\mathcal{G}$ pour obtenir une base de $E$.

Idée de preuve : parmi les familles libres formées de $\mathcal{L}$ et de vecteurs de $\mathcal{G}$, on en prend une de cardinal maximal ; par maximalité, chaque $g_j$ est dans le sous-espace qu'elle engendre, donc elle engendre $E$.

Conséquences :
- toute famille libre de $E$ se complète en une base de $E$ ;
- de toute famille génératrice finie on peut extraire une base (cas $\mathcal{L}$ vide) ;
- plus loin : tout sous-espace $F$ de $E$ admet un supplémentaire ; on complète une base de $F$ en une base de $E$, et les vecteurs ajoutés engendrent un supplémentaire ([[somme-directe]]).

## Exemples et contre-exemples

- Dans $\mathbb{R}^3$, on complète $\big((1,1,0)\big)$ avec des vecteurs de la base canonique : $\big((1,1,0),(1,0,0),(0,0,1)\big)$ convient : $a(1,1,0)+b(1,0,0)+c(0,0,1)=0$ donne $c=0$, $a=0$ (deuxième coordonnée), puis $b=0$. En revanche $\big((1,1,0),(1,0,0),(0,1,0)\big)$ n'est pas une base, car $(0,1,0)=(1,1,0)-(1,0,0)$ : chaque ajout doit être vérifié.
- La complétion n'est pas unique : $\big((1,1,0),(0,1,0),(0,0,1)\big)$ convient aussi.

## Erreurs classiques

- Ajouter des vecteurs sans vérifier que la famille reste libre (exemple ci-dessus).
- Croire que la base complétée, ou le supplémentaire obtenu, est unique.
- Oublier l'hypothèse « dimension finie » dans un énoncé de concours.

## À l'oral

Notion mise en jeu à l'oral bac+3 : le jury apprécie un énoncé avec ses deux familles et l'usage pour la [[formule-grassmann]] ou le [[theoreme-du-rang]].
