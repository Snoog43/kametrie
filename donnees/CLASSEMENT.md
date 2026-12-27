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

**Impact par tour** = dégâts en 6 PA, plus les effets annexes convertis en PV, corrigés de la part des tours où un combattant attaque vraiment (52 % au contact, 59 % à moyenne portée, 66 % de loin). **Valeur** = gain par tour sur les mains nues, pour 100 K.

|#|Sort|Classe|Prix|PA|Impact/tour|Valeur|Joué par|
|---|---|---|---|---|---|---|---|
|1|Pied du sacrieur|Sacrieur|100|3|9,2|5,2|1 sur 35|
|2|Couper|Iop|150|3|8,6|4,4|23 sur 27|
|3|Vol de vie|Sram|200|3|11,4|3,8|0 sur 12|
|4|Furie|Sacrieur|150|2|9,4|3,6|1 sur 35|
|5|Larcin|Roublard|200|3|10,6|3,4|0 sur 19|
|6|Horloge|Xélor|300|6|13,9|3,3|3 sur 31|
|7|Pression|Iop|200|3|10,4|3,2|19 sur 27|
|8|Fossilisation|Énutrof|200|5|9,4|3,0|10 sur 23|
|9|Souffle Alcoolisé|Pandawa|150|3|11,2|2,9|3 sur 13|
|10|Flèche Magique|Crâ|150|3|8,3|2,9|5 sur 37|
|11|Poussière Temporelle|Xélor|300|6|12,3|2,8|3 sur 31|
|12|Cigüe|Roublard|150|4|6,5|2,6|0 sur 19|
|13|Pulsar|Roublard|200|3|8,8|2,5|18 sur 19|
|14|Coup Sournois|Sram|150|4|6,2|2,4|8 sur 12|
|15|Épée Céleste|Iop|200|4|7,4|2,4|0 sur 27|
|16|Bashers|arme|100|3|6,2|2,3|6 sur 301|
|17|Fourbeuses|arme|100|3|6,2|2,3|8 sur 301|
|18|Rafeuses|arme|100|3|6,2|2,3|4 sur 301|
|19|Hishantes|arme|100|3|6,2|2,3|2 sur 301|
|20|Flèche Enflammée|Crâ|350|6|11,8|2,3|3 sur 37|
|21|Épée du destin|Iop|250|5|8,8|2,2|0 sur 27|
|22|Assaut|Sacrieur|200|3|8,3|2,2|28 sur 35|
|23|Razielle|arme|200|3|8,3|2,2|13 sur 301|
|24|Kwaklame|arme|200|3|8,3|2,2|0 sur 301|
|25|Lyoda Da|arme|200|3|8,3|2,2|0 sur 301|

Souffle Alcoolisé exige Picole : sa valeur est calculée sur 250 K. La valeur baisse quand un sort est cher, même s'il frappe fort : regarde aussi l'impact par tour.

## Par classe

|Classe|Meilleurs sorts de dégâts (valeur)|Meilleurs effets (estimation)|
|---|---|---|
|Crâ|Flèche Magique (2,9), Flèche Enflammée (2,3), Flèche Glacée (2,2)|Tourmente Visuelle, Flèche Absorbante|
|Féca|Bulle (1,9), Attaque Nuageuse (1,3)|Faiblesse, Rebond|
|Iop|Couper (4,4), Pression (3,2), Épée Céleste (2,4)|Guide de Bravoure, Vitalité|
|Osamodas|Corbeau (1,4)|Craqueleur, Bouftou|
|Pandawa|Souffle Alcoolisé (2,9), Flasque Explosive (1,5), Pandatak (1,4)|Coup de bambou, Picole|
|Roublard|Larcin (3,4), Cigüe (2,6), Pulsar (2,5)|Évanescence, Feinte|
|Sacrieur|Pied du sacrieur (5,2), Furie (3,6), Assaut (2,2)|Transfert de Vie, Sacrifice|
|Sadida|Ronce (1,9), Tremblement (1,8)|Poison, Arbre|
|Sram|Vol de vie (3,8), Coup Sournois (2,4), Attaque Mortelle (2,1)|Double, Brume|
|Xélor|Horloge (3,3), Poussière Temporelle (2,8), Aiguille (2,0)|Contre, Ralentissement|
|Écaflip|Esprit Félin (1,9), Loterie (1,8), Pile ou Face (1,3)|Guigne, Tout ou Rien|
|Éniripsa|aucun|Mot Revitalisant, Mot d'Effacement|
|Énutrof|Fossilisation (3,0), Lancer de Pièces (2,0), Pelle Massacrante (1,9)|Force de l'Âge, Accélération|

Les effets (soins, retraits, invocations, protections, déplacements) sont convertis en PV avec des hypothèses, écrites dans la colonne `base` du CSV. Cet ordre est donc une estimation, surtout pour les déplacements et l'invisibilité.

## Équipes

Recherche du meilleur score sous les règles Élite (6000 K, deux par classe, relances communes, une invocation à la fois), avec des sorts joués par au moins cinq combattants.

### Cinq combattants

[Ouvrir dans le builder](https://snoog43.github.io/kametrie/#e=Cinq%20combattants;Osa:143:163.113.118:;Iop:4.164:163.113:;Iop:4.164:163.113:;Sacri:26:113:;Sacri:26:99.113:)

|Classe|Prix|Sorts|Objets|
|---|---|---|---|
|Osamodas|1550|Craqueleur|Kwoko, Champo, Dofus Émeraude|
|Iop|1300|Pression, Couper|Kwoko, Champo|
|Iop|1300|Pression, Couper|Kwoko, Champo|
|Sacrieur|900|Assaut|Champo|
|Sacrieur|950|Assaut|Cape du Tofu Fou, Champo|

### Quatre blindés

[Ouvrir dans le builder](https://snoog43.github.io/kametrie/#e=Quatre%20blind%C3%A9s;Iop:4.164:163.113:;Iop:4.7.164:163.105.113.118:;Osa:61.143:163.130.113.118:;Sacri:26:91.113:)

|Classe|Prix|Sorts|Objets|
|---|---|---|---|
|Iop|1300|Pression, Couper|Kwoko, Champo|
|Iop|1900|Pression, Vitalité, Couper|Kwoko, Abracapa, Champo, Dofus Émeraude|
|Osamodas|1850|Corbeau, Craqueleur|Kwoko, Craquelocape, Champo, Dofus Émeraude|
|Sacrieur|950|Assaut|Bwak de Terre, Champo|

### Cinq classes différentes

[Ouvrir dans le builder](https://snoog43.github.io/kametrie/#e=Cinq%20classes%20diff%C3%A9rentes;Osa:61.143:163.113.118:;Iop:4.164:163.113:;Enu:148:163:;Sacri:26::;Feca:137:163:)

|Classe|Prix|Sorts|Objets|
|---|---|---|---|
|Osamodas|1650|Corbeau, Craqueleur|Kwoko, Champo, Dofus Émeraude|
|Iop|1300|Pression, Couper|Kwoko, Champo|
|Énutrof|1050|Fossilisation|Kwoko|
|Sacrieur|800|Assaut|aucun|
|Féca|1200|Bulle|Kwoko|

**À prendre comme des pistes.** Sur les combats réels, ce score désigne le camp qui finit avec la plus grande part de survivants dans 16 cas sur 28 seulement, à peine mieux que le hasard. Il ignore le placement, l'initiative, les synergies et le niveau des joueurs. Ces équipes n'ont pas été testées en jeu.
