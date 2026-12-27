# Classement valeur / prix, mode Élite

Calculé à partir de `elite.json` et de 33 combats complets (301 combattants), joués du 23 au 26 décembre 2026. Tous viennent des journaux d'un seul joueur : ses propres équipes y sont surreprésentées.

Tables complètes : `classement_objets.csv`, `classement_sorts.csv`, `classement.json`.

## Objets

**Valeur** = % de force gagnée (résister plus longtemps + frapper plus fort) pour 100 K. Chaque objet est essayé sur les meilleurs kits de sorts de chaque classe, seul puis avec d'autres objets ; on garde les 3 kits où il sert le mieux, et la note est la moyenne des 13 classes (détail par classe dans `classement.json`). Les résistances sont pondérées par la part réelle de chaque élément dans les dégâts relevés : air 30 %, feu 24 %, terre 21 %, eau 17 %, neutre 8 %. **Solidité** = % des 400 essais où l'objet reste dans les 10 premiers quand chaque hypothèse varie de moitié.

|#|Objet|Type|Prix|Valeur|Solidité|Porté par|
|---|---|---|---|---|---|---|
|1|Clint|coiffe|100|21,4|94 %|30|
|2|Champo|coiffe|100|18,1|87 %|15|
|3|Kwoko|familier|250|15,5|94 %|19|
|4|Dragocoiffe|coiffe|150|14,4|90 %|26|
|5|Dofus Émeraude|dofus|300|14,3|79 %|15|
|6|Bwak d'Air|familier|50|13,5|59 %|2|
|7|Craquelocape|cape|200|10,9|68 %|8|
|8|Bwak de Feu|familier|50|10,7|32 %|10|
|9|Cape du Prespic|cape|250|9,8|72 %|6|
|10|Coiffe du Prespic|coiffe|150|9,8|66 %|6|
|11|Bwak de Terre|familier|50|9,2|11 %|0|
|12|Fotome|familier|50|7,8|9 %|12|
|13|Atouin|familier|50|7,8|12 %|4|
|14|Bwak d'Eau|familier|50|7,6|2 %|2|
|15|Le Casqueleur|coiffe|200|6,8|11 %|0|
|16|Corbaka|familier|50|5,9|0 %|9|
|17|Abra|familier|50|5,9|0 %|5|
|18|Champcoiffe|coiffe|150|5,8|3 %|0|
|19|Cape du Wa Wabbit|cape|300|5,5|14 %|18|
|20|Cheveuleuse|coiffe|300|5,5|20 %|16|

Meilleurs par emplacement (prix, valeur) :

|Emplacement|Objets|
|---|---|
|Coiffe|Clint (100 K, 21,4), Champo (100 K, 18,1), Dragocoiffe (150 K, 14,4), Coiffe du Prespic (150 K, 9,8)|
|Familier|Kwoko (250 K, 15,5), Bwak d'Air (50 K, 13,5), Bwak de Feu (50 K, 10,7), Bwak de Terre (50 K, 9,2)|
|Dofus|Dofus Émeraude (300 K, 14,3), Dofus des Glaces (250 K, 5,1), Dofus Pourpre (250 K, 4,6), Dofus Turquoise (250 K, 3,7)|
|Cape|Craquelocape (200 K, 10,9), Cape du Prespic (250 K, 9,8), Cape du Wa Wabbit (300 K, 5,5), Dofusteuse (300 K, 5,2)|

Les bonus de PA, PM et PO sont les plus difficiles à chiffrer. Les joueurs portent surtout la Cape Bouffante (41 fois), que ce calcul place loin : elle peut valoir plus que sa note si le PA gagné permet un lancer de plus.

La page Objets du site utilise une autre mesure : le prix payé comparé au prix habituel des mêmes bonus. Champo et Clint sont bien classés dans les deux.

## Sorts et armes de dégâts

**Impact par tour** = dégâts en 6 PA, plus les effets annexes convertis en PV, corrigés du nombre moyen de cibles touchées (zones) et de la part des tours où la cible est à portée : 52 % au contact, jusqu'à 67 % à 8 cases, moins si le sort se lance en ligne, a une portée minimale ou vise une distance exacte (ces trois gênes sont estimées). **Valeur** = gain par tour sur les mains nues, pour 100 K. La colonne `en_kit` du CSV mesure ce que le sort ajoute quand il partage les PA avec un autre sort, et `duo` donne son meilleur partenaire.

|#|Sort|Classe|Prix|PA|Impact/tour|Valeur|Joué par|
|---|---|---|---|---|---|---|---|
|1|Pied du sacrieur|Sacrieur|100|3|9,2|5,2|1 sur 35|
|2|Vol de vie|Sram|200|3|11,4|3,8|0 sur 12|
|3|Furie|Sacrieur|150|2|9,4|3,6|1 sur 35|
|4|Couper|Iop|150|3|7,3|3,6|23 sur 27|
|5|Pression|Iop|200|3|10,5|3,3|19 sur 27|
|6|Larcin|Roublard|200|3|9,9|3,0|0 sur 19|
|7|Flèche Magique|Crâ|150|3|8,2|2,9|5 sur 37|
|8|Poussière Temporelle|Xélor|300|6|12,3|2,8|3 sur 31|
|9|Souffle Alcoolisé|Pandawa|150|3|10,6|2,7|3 sur 13|
|10|Pulsar|Roublard|200|3|9,0|2,5|18 sur 19|
|11|Cigüe|Roublard|150|4|6,4|2,5|0 sur 19|
|12|Horloge|Xélor|300|6|11,3|2,5|3 sur 31|
|13|Coup Sournois|Sram|150|4|6,2|2,4|8 sur 12|
|14|Bashers|arme|100|3|6,3|2,4|6 sur 301|
|15|Fourbeuses|arme|100|3|6,3|2,4|8 sur 301|
|16|Rafeuses|arme|100|3|6,3|2,4|4 sur 301|
|17|Hishantes|arme|100|3|6,3|2,4|2 sur 301|
|18|Fossilisation|Énutrof|200|5|8,0|2,4|10 sur 23|
|19|Razielle|arme|200|3|8,4|2,2|13 sur 301|
|20|Kwaklame|arme|200|3|8,4|2,2|0 sur 301|
|21|Lyoda Da|arme|200|3|8,4|2,2|0 sur 301|
|22|Comète|arme|200|3|8,4|2,2|0 sur 301|
|23|Attaque Mortelle|Sram|350|6|11,5|2,2|0 sur 12|
|24|Épée du destin|Iop|250|5|8,3|2,0|0 sur 27|
|25|Esprit Félin|Écaflip|200|3|7,8|1,9|4 sur 22|

Souffle Alcoolisé exige Picole : sa valeur est calculée sur 250 K. La valeur baisse quand un sort est cher, même s'il frappe fort : regarde aussi l'impact par tour.

## Par classe

|Classe|Meilleurs sorts de dégâts (valeur)|Meilleurs effets (estimation)|
|---|---|---|
|Crâ|Flèche Magique (2,9), Flèche Glacée (1,9), Flèche Enflammée (1,5)|Tourmente Visuelle, Œil de Lynx|
|Féca|Bulle (1,1), Attaque Nuageuse (1,0)|Faiblesse, Rebond|
|Iop|Couper (3,6), Pression (3,3), Épée du destin (2,0)|Guide de Bravoure, Vitalité|
|Osamodas|Corbeau (1,1)|Craqueleur, Bouftou|
|Pandawa|Souffle Alcoolisé (2,7), Flasque Explosive (1,5), Pandatak (1,1)|Coup de bambou, Picole|
|Roublard|Larcin (3,0), Pulsar (2,5), Cigüe (2,5)|Évanescence, Feinte|
|Sacrieur|Pied du sacrieur (5,2), Furie (3,6), Folie Sanguinaire (1,9)|Transfert de Vie, Sacrifice|
|Sadida|Ronce (1,9), Tremblement (1,9)|Poison, Arbre|
|Sram|Vol de vie (3,8), Coup Sournois (2,4), Attaque Mortelle (2,2)|Double, Brume|
|Xélor|Poussière Temporelle (2,8), Horloge (2,5), Aiguille (1,7)|Contre, Ralentissement|
|Écaflip|Esprit Félin (1,9), Loterie (1,8), Pile ou Face (1,2)|Guigne, Tout ou Rien|
|Éniripsa|aucun|Mot Revitalisant, Mot d'Effacement|
|Énutrof|Fossilisation (2,4), Lancer de Pièces (1,9), Pelle Massacrante (1,7)|Force de l'Âge, Accélération|

Les effets (soins, retraits, invocations, protections, déplacements) sont convertis en PV avec des hypothèses, écrites dans la colonne `base` du CSV. Cet ordre est donc une estimation, surtout pour les déplacements et l'invisibilité.

## Équipes

Recherche du meilleur score sous les règles Élite (6000 K, deux par classe, relances communes, une invocation à la fois), classées par chance de gagner estimée, avec des sorts joués par au moins cinq combattants.

### La meute et les lames : 66 % (entre 28 et 94 %)

Deux Osamodas remplissent le terrain d'invocations pendant que deux Iops tapent au contact. Le Crâ finit les blessés de loin.

[Ouvrir dans le builder](https://snoog43.github.io/kametrie/#e=La%20meute%20et%20les%20lames;Osa:61.143:163.114.118:;Iop:4.164:163.105.114:;Osa:110:163.114:;Iop:4:93.114:;Cra:16:114:)

|Classe|Prix|Sorts|Objets|
|---|---|---|---|
|Osamodas|1650|Corbeau, Craqueleur|Kwoko, Clint, Dofus Émeraude|
|Iop|1350|Pression, Couper|Kwoko, Abracapa, Clint|
|Iop|950|Pression|Bwak d'Air, Clint|
|Osamodas|1200|Bouftou|Kwoko, Clint|
|Crâ|850|Flèche Magique|Clint|

### La vague à six : 66 % (entre 28 et 93 %)

Six combattants bon marché autour d'un gros Osamodas : plus de tours de jeu que l'adversaire et plus de cibles à abattre.

[Ouvrir dans le builder](https://snoog43.github.io/kametrie/#e=La%20vague%20%C3%A0%20six;Osa:143:163.114.118:;Iop:4:93.114:;Iop:4:114:;Roub:443:114:;Cra:16:114:;Cra:16:114:)

|Classe|Prix|Sorts|Objets|
|---|---|---|---|
|Iop|900|Pression|Clint|
|Crâ|850|Flèche Magique|Clint|
|Roublard|900|Pulsar|Clint|
|Crâ|850|Flèche Magique|Clint|
|Osamodas|1550|Craqueleur|Kwoko, Clint, Dofus Émeraude|
|Iop|950|Pression|Bwak d'Air, Clint|

### Les quatre piliers : 65 % (entre 29 et 93 %)

Quatre classes différentes, très solides. Deux encaissent, le Roublard et le Crâ frappent à distance.

[Ouvrir dans le builder](https://snoog43.github.io/kametrie/#e=Les%20quatre%20piliers;Iop:4.7.164:163.114.118:;Osa:61.143:163.130.114.118:;Roub:443.452:163.114:;Cra:16:163:)

|Classe|Prix|Sorts|Objets|
|---|---|---|---|
|Iop|1850|Pression, Vitalité, Couper|Kwoko, Clint, Dofus Émeraude|
|Roublard|1300|Pulsar, Feinte|Kwoko, Clint|
|Osamodas|1850|Corbeau, Craqueleur|Kwoko, Craquelocape, Clint, Dofus Émeraude|
|Crâ|1000|Flèche Magique|Kwoko|

**À prendre comme des pistes.** Sur les combats réels, ce score désigne le camp qui finit avec la plus grande part de survivants dans 16 cas sur 28 seulement, à peine mieux que le hasard. La chance de gagner est ajustée sur ces mêmes combats ; ils sont trop peu nombreux pour la préciser, et l'écart entre ces équipes n'est pas significatif. Il ignore le placement, l'initiative, les synergies et le niveau des joueurs. Ces équipes n'ont pas été testées en jeu.
