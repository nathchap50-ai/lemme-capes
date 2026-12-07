---
notions: [changement-de-base]
origine: lemme
relecture: a-relire
---

## Comment se construit la matrice de passage $P_{\mathcal{B}\to\mathcal{B}'}$ ? {#definition}
Sa $j$-ième colonne contient les coordonnées du $j$-ième vecteur de la **nouvelle** base $\mathcal{B}'$ dans l'**ancienne** base $\mathcal{B}$.

## Changement de coordonnées {#coordonnees}
$X=PX'$ : la matrice de passage donne les anciennes coordonnées en fonction des nouvelles. Donc $X'=P^{-1}X$.

## Changement de base pour un endomorphisme {#endomorphisme}
Si $A=\operatorname{Mat}_{\mathcal{B}}(f)$ et $P=P_{\mathcal{B}\to\mathcal{B}'}$, alors $\operatorname{Mat}_{\mathcal{B}'}(f)=P^{-1}AP$.

## Inverse d'une matrice de passage {#inverse}
$P_{\mathcal{B}\to\mathcal{B}'}^{-1}=P_{\mathcal{B}'\to\mathcal{B}}$.

## Changement de bases pour $f\in\mathcal{L}(E,F)$ {#application}
$\operatorname{Mat}_{\mathcal{B}',\mathcal{C}'}(f)=Q^{-1}\operatorname{Mat}_{\mathcal{B},\mathcal{C}}(f)\,P$, avec $P=P_{\mathcal{B}\to\mathcal{B}'}$ et $Q=P_{\mathcal{C}\to\mathcal{C}'}$.

## Contrôle rapide de la formule $P^{-1}AP$ {#controle}
Si la $j$-ième colonne $u_j$ de $P$ vérifie $Au_j=\lambda_ju_j$ pour chaque $j$, la matrice $P^{-1}AP$ doit être $\operatorname{diag}(\lambda_1,\dots,\lambda_n)$, dans le même ordre.
