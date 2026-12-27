# Classement valeur / prix, mode Élite

Calculé à partir de `elite.json` et de 33 combats complets (301 combattants), joués du 23 au 26 décembre 2026. Tous viennent des journaux d'un seul joueur : ses propres équipes y sont surreprésentées.

Tables complètes : `classement_objets.csv`, `classement_sorts.csv`, `classement.json`.

## Objets

**Valeur** = % de force gagnée (résister plus longtemps + frapper plus fort) pour 100 K, sur un combattant type de 68 PV et 6 PA. Un bonus de dégâts sur un élément suppose que le combattant ne frappe que dans cet élément. **Solidité** = % des 400 essais où l'objet reste dans les 10 premiers quand chaque hypothèse varie de moitié.

|#|Objet|Type|Prix|Valeur|Solidité|Porté par|
|---|---|---|---|---|---|---|
|1|Champo|coiffe|100|19,2|94 %|15|
|2|Clint|coiffe|100|19,2|95 %|30|
|3|Kwoko|familier|250|16,9|95 %|19|
|4|Dragocoiffe|coiffe|150|16,2|92 %|26|
|5|Dofus Émeraude|dofus|300|15,4|75 %|15|
|6|Craquelocape|cape|200|13,6|65 %|8|
|7|Coiffe du Ploukosse|coiffe|150|12,2|25 %|2|
|8|Dantgoule|coiffe|150|12,2|27 %|10|
|9|Caracoiffe|coiffe|150|12,2|31 %|5|
|10|Corbacoiffe|coiffe|150|12,2|31 %|20|
|11|Coiffe du Prespic|coiffe|150|12,2|62 %|6|
|12|Cape du Prespic|cape|250|12,0|68 %|6|
|13|Dofus Pourpre|dofus|250|10,5|11 %|5|
|14|Dofus des Glaces|dofus|250|10,5|14 %|3|
|15|Bwak de Terre|familier|50|10,3|22 %|0|
|16|Bwak de Feu|familier|50|10,3|26 %|10|
|17|Bwak d'Air|familier|50|10,3|37 %|2|
|18|Bwak d'Eau|familier|50|10,3|38 %|2|
|19|Cape Tainflam|cape|50|9,8|1 %|0|
|20|Cape du Coq Hû|cape|50|9,8|1 %|2|

Meilleurs par emplacement (prix, valeur) :

|Emplacement|Objets|
|---|---|
|Coiffe|Champo (100 K, 19,2), Clint (100 K, 19,2), Dragocoiffe (150 K, 16,2), Coiffe du Ploukosse (150 K, 12,2)|
|Familier|Kwoko (250 K, 16,9), Bwak de Terre (50 K, 10,3), Bwak de Feu (50 K, 10,3), Bwak d'Air (50 K, 10,3)|
|Dofus|Dofus Émeraude (300 K, 15,4), Dofus Pourpre (250 K, 10,5), Dofus des Glaces (250 K, 10,5), Dofus Turquoise (250 K, 5,1)|
|Cape|Craquelocape (200 K, 13,6), Cape du Prespic (250 K, 12,0), Cape Tainflam (50 K, 9,8), Cape du Coq Hû (50 K, 9,8)|

Les bonus de PA, PM et PO sont les plus difficiles à chiffrer. Les joueurs portent surtout la Cape Bouffante (41 fois), que ce calcul place loin : elle peut valoir plus que sa note si le PA gagné permet un lancer de plus.

La page Objets du site utilise une autre mesure : le prix payé comparé au prix habituel des mêmes bonus. Champo et Clint sont bien classés dans les deux.

## Sorts et armes de dégâts

**Impact par tour** = dégâts en 6 PA, plus les effets annexes convertis en PV, corrigés du nombre moyen de cibles touchées (zones) et de la part des tours où la cible est à portée : 52 % au contact, jusqu'à 67 % à 8 cases, moins si le sort se lance en ligne, a une portée minimale ou vise une distance exacte (ces trois gênes sont estimées). **Valeur** = gain par tour sur les mains nues, pour 100 K.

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

Recherche du meilleur score sous les règles Élite (6000 K, deux par classe, relances communes, une invocation à la fois), avec des sorts joués par au moins cinq combattants.

### Cinq combattants

[Ouvrir dans le builder](https://snoog43.github.io/kametrie/#e=Cinq%20combattants;Sacri:26::;Osa:110:163.113:;Iop:4:118:;Osa:143:163.113.118:;Iop:4.164:163.105.113:)

|Classe|Prix|Sorts|Objets|
|---|---|---|---|
|Sacrieur|800|Assaut|aucun|
|Osamodas|1200|Bouftou|Kwoko, Champo|
|Iop|1100|Pression|Dofus Émeraude|
|Osamodas|1550|Craqueleur|Kwoko, Champo, Dofus Émeraude|
|Iop|1350|Pression, Couper|Kwoko, Abracapa, Champo|

### Quatre blindés

[Ouvrir dans le builder](https://snoog43.github.io/kametrie/#e=Quatre%20blind%C3%A9s;Osa:61.143:163.130.113.118:;Iop:4:163.105.113:;Iop:4.7:163.105.113.118:;Osa:110:163.113:)

|Classe|Prix|Sorts|Objets|
|---|---|---|---|
|Osamodas|1850|Corbeau, Craqueleur|Kwoko, Craquelocape, Champo, Dofus Émeraude|
|Iop|1200|Pression|Kwoko, Abracapa, Champo|
|Iop|1750|Pression, Vitalité|Kwoko, Abracapa, Champo, Dofus Émeraude|
|Osamodas|1200|Bouftou|Kwoko, Champo|

### Cinq classes différentes

[Ouvrir dans le builder](https://snoog43.github.io/kametrie/#e=Cinq%20classes%20diff%C3%A9rentes;Roub:443.452:163.113:;Sacri:26::;Sram:69:113:;Osa:61.143:163.130.113.118:;Iop:4:163.113:)

|Classe|Prix|Sorts|Objets|
|---|---|---|---|
|Roublard|1300|Pulsar, Feinte|Kwoko, Champo|
|Sacrieur|800|Assaut|aucun|
|Sram|900|Double|Champo|
|Osamodas|1850|Corbeau, Craqueleur|Kwoko, Craquelocape, Champo, Dofus Émeraude|
|Iop|1150|Pression|Kwoko, Champo|

**À prendre comme des pistes.** Sur les combats réels, ce score désigne le camp qui finit avec la plus grande part de survivants dans 16 cas sur 28 seulement, à peine mieux que le hasard. Il ignore le placement, l'initiative, les synergies et le niveau des joueurs. Ces équipes n'ont pas été testées en jeu.
