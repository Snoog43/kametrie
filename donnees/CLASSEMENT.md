# Classement valeur / prix, mode Élite

Calculé à partir de `elite.json` et de 33 combats complets (301 combattants), joués du 23 au 26 décembre 2026. Tous viennent des journaux d'un seul joueur : ses propres équipes y sont surreprésentées.

Tables complètes : `classement_objets.csv`, `classement_sorts.csv`, `classement.json`.

## Objets

**Valeur** = % de force gagnée (résister plus longtemps + frapper plus fort) pour 100 K. Chaque objet est essayé sur les meilleurs kits de sorts de chaque classe, seul puis avec d'autres objets ; on garde les 3 kits où il sert le mieux, et la note est la moyenne des 13 classes (détail par classe dans `classement.json`). Les résistances sont pondérées par la part réelle de chaque élément dans les dégâts relevés : air 30 %, feu 24 %, terre 21 %, eau 17 %, neutre 8 %. **Solidité** = % des 400 essais où l'objet reste dans les 10 premiers quand chaque hypothèse varie de moitié.

|#|Objet|Type|Prix|Valeur|Solidité|Porté par|
|---|---|---|---|---|---|---|
|1|Clint|coiffe|100|23,3|94 %|31|
|2|Champo|coiffe|100|19,7|87 %|15|
|3|Kwoko|familier|250|16,9|94 %|17|
|4|Dragocoiffe|coiffe|150|15,6|90 %|19|
|5|Dofus Émeraude|dofus|300|15,5|79 %|18|
|6|Bwak d'Air|familier|50|14,7|59 %|1|
|7|Craquelocape|cape|200|11,8|68 %|11|
|8|Bwak de Feu|familier|50|11,7|32 %|15|
|9|Coiffe du Prespic|coiffe|150|11,3|66 %|9|
|10|Cape du Prespic|cape|250|11,2|72 %|9|
|11|Bwak de Terre|familier|50|10,0|11 %|1|
|12|Cape du Wa Wabbit|cape|300|9,1|14 %|20|
|13|Cheveuleuse|coiffe|300|9,1|20 %|13|
|14|Bwak d'Eau|familier|50|8,3|2 %|3|
|15|Cape Bouffante|cape|200|7,8|5 %|58|
|16|Fotome|familier|50|7,8|9 %|30|
|17|Atouin|familier|50|7,8|12 %|20|
|18|Le Casqueleur|coiffe|200|7,3|11 %|0|
|19|Coiffe du Bouftou|coiffe|350|7,1|6 %|16|
|20|Champcoiffe|coiffe|150|6,0|3 %|3|

Meilleurs par emplacement (prix, valeur) :

|Emplacement|Objets|
|---|---|
|Coiffe|Clint (100 K, 23,3), Champo (100 K, 19,7), Dragocoiffe (150 K, 15,6), Coiffe du Prespic (150 K, 11,3)|
|Familier|Kwoko (250 K, 16,9), Bwak d'Air (50 K, 14,7), Bwak de Feu (50 K, 11,7), Bwak de Terre (50 K, 10,0)|
|Dofus|Dofus Émeraude (300 K, 15,5), Dofus des Glaces (250 K, 4,9), Dofus Pourpre (250 K, 4,5), Dofus Turquoise (250 K, 3,6)|
|Cape|Craquelocape (200 K, 11,8), Cape du Prespic (250 K, 11,2), Cape du Wa Wabbit (300 K, 9,1), Cape Bouffante (200 K, 7,8)|

**Porté par** = nombre de combattants différents qui portent l'objet, sur 353 combattants équipés vus dans les historiques des joueurs du classement et en combat (équipes de l'auteur retirées, tous modes de jeu, vainqueurs et perdants mélangés). La Cape Bouffante est la plus portée (58 fois) : un PA de plus est compté comme au moins un sixième de tour.

La page Objets du site utilise une autre mesure : le prix payé comparé au prix habituel des mêmes bonus. Champo et Clint sont bien classés dans les deux.

## Sorts et armes de dégâts

**Impact par tour** = dégâts en 6 PA, plus les effets annexes convertis en PV, corrigés du nombre moyen de cibles touchées (zones) et de la part des tours où la cible est à portée : 44 % au contact, jusqu'à 61 % à 8 cases, moins si le sort se lance en ligne ou vise une distance exacte (ces deux gênes sont estimées). **Valeur** = gain par tour sur les mains nues, pour 100 K. La colonne `en_kit` du CSV mesure ce que le sort ajoute quand il partage les PA avec un autre sort, et `duo` donne son meilleur partenaire.

|#|Sort|Classe|Prix|PA|Impact/tour|Valeur|Joué par|
|---|---|---|---|---|---|---|---|
|1|Pied du sacrieur|Sacrieur|100|3|7,7|4,4|1 sur 35|
|2|Vol de vie|Sram|200|3|9,7|3,2|0 sur 12|
|3|Furie|Sacrieur|150|2|7,9|3,1|1 sur 35|
|4|Couper|Iop|150|3|6,2|3,0|23 sur 27|
|5|Pression|Iop|200|3|8,9|2,8|19 sur 27|
|6|Larcin|Roublard|200|3|8,5|2,6|0 sur 19|
|7|Flèche Magique|Crâ|150|3|7,1|2,5|5 sur 37|
|8|Horloge|Xélor|300|6|10,4|2,4|3 sur 31|
|9|Poussière Temporelle|Xélor|300|6|10,4|2,4|3 sur 31|
|10|Souffle Alcoolisé|Pandawa|150|3|9,0|2,3|3 sur 13|
|11|Cigüe|Roublard|150|4|5,4|2,1|0 sur 19|
|12|Pulsar|Roublard|200|3|7,5|2,1|18 sur 19|
|13|Coup Sournois|Sram|150|4|5,3|2,0|8 sur 12|
|14|Bashers|arme|100|3|5,3|2,0|18 sur 353|
|15|Fourbeuses|arme|100|3|5,3|2,0|8 sur 353|
|16|Rafeuses|arme|100|3|5,3|2,0|21 sur 353|
|17|Hishantes|arme|100|3|5,3|2,0|7 sur 353|
|18|Fossilisation|Énutrof|200|5|6,7|2,0|10 sur 23|
|19|Razielle|arme|200|3|7,1|1,9|8 sur 353|
|20|Kwaklame|arme|200|3|7,1|1,9|1 sur 353|
|21|Lyoda Da|arme|200|3|7,1|1,9|1 sur 353|
|22|Comète|arme|200|3|7,1|1,9|0 sur 353|
|23|Attaque Mortelle|Sram|350|6|9,8|1,8|0 sur 12|
|24|Épée du destin|Iop|250|5|7,1|1,8|0 sur 27|
|25|Esprit Félin|Écaflip|200|3|6,6|1,6|4 sur 22|

Souffle Alcoolisé exige Picole : sa valeur est calculée sur 250 K. La valeur baisse quand un sort est cher, même s'il frappe fort : regarde aussi l'impact par tour.

## Par classe

|Classe|Meilleurs sorts de dégâts (valeur)|Meilleurs effets (estimation)|
|---|---|---|
|Crâ|Flèche Magique (2,5), Flèche Glacée (1,6), Flèche Chercheuse (1,4)|Tourmente Visuelle, Œil de Lynx|
|Féca|Bulle (1,1), Attaque Nuageuse (0,8)|Faiblesse, Rebond|
|Iop|Couper (3,0), Pression (2,8), Épée du destin (1,8)|Guide de Bravoure, Vitalité|
|Osamodas|Corbeau (1,0)|Tofu, Bouftou|
|Pandawa|Souffle Alcoolisé (2,3), Flasque Explosive (1,3), Pandatak (1,0)|Coup de bambou, Picole|
|Roublard|Larcin (2,6), Cigüe (2,1), Pulsar (2,1)|Évanescence, Feinte|
|Sacrieur|Pied du sacrieur (4,4), Furie (3,1), Folie Sanguinaire (1,6)|Transfert de Vie, Sacrifice|
|Sadida|Ronce (1,6), Tremblement (1,5)|Poison, Arbre|
|Sram|Vol de vie (3,2), Coup Sournois (2,0), Attaque Mortelle (1,8)|Double, Brume|
|Xélor|Horloge (2,4), Poussière Temporelle (2,4), Aiguille (1,5)|Contre, Ralentissement|
|Écaflip|Esprit Félin (1,6), Loterie (1,5), Pile ou Face (1,1)|Guigne, Tout ou Rien|
|Éniripsa|aucun|Mot Revitalisant, Mot de Régénération|
|Énutrof|Fossilisation (2,0), Lancer de Pièces (1,6), Pelle Massacrante (1,4)|Force de l'Âge, Accélération|

Les effets (soins, retraits, invocations, protections, déplacements) sont convertis en PV avec des hypothèses, écrites dans la colonne `base` du CSV. Cet ordre est donc une estimation, surtout pour les déplacements et l'invisibilité.

## Équipes

Quatre vraies équipes de 6 000 K, relevées sur des captures du jeu. Les sorts grisés à l'écran ont été identifiés par leur icône et par le prix du combattant. Les victoires sont celles du joueur en Élite au 27 décembre 2026, pas forcément toutes avec cette équipe.

### L'équipe du n° 1 (n° 1 du classement Élite)

66 victoires et 15 défaites en Élite. Le Sacrieur place les cibles, le Roublard vide ses PA avec Feinte et Pulsar, le Craqueleur bloque. Le Xélor et l'Écaflip font perdre des tours à l'adversaire.

[Ouvrir dans le builder](https://snoog43.github.io/kametrie/#e=L%27%C3%A9quipe%20du%20n%C2%B0%201;Sacri:28.26.27.176:92.106.114:;Osa:143.61:40.89:;Roub:452.443:40.164:;Eca:160.15:21.114:;Xel:43.42:110:)

|Classe|Prix|Sorts|Objets|
|---|---|---|---|
|Xélor|1050|Aiguille, Ralentissement|Dora|
|Roublard|1100|Feinte, Pulsar|Célestine, Corbaka|
|Sacrieur|1600|Transposition, Assaut, Attirance, Transfert de Vie|Bwak de Feu, Cape Bouffante, Clint|
|Écaflip|1100|Fascination, Guigne|Fourbeuses, Clint|
|Osamodas|1150|Craqueleur, Corbeau|Célestine, Chacha|

### L'équipe du n° 2 (n° 2 du classement Élite)

18 victoires et 2 défaites en Élite. Même base que le n° 1 (Sacrieur, Roublard, Osamodas), avec un Pandawa qui affaiblit les résistances et un Crâ qui réduit la portée adverse.

[Ouvrir dans le builder](https://snoog43.github.io/kametrie/#e=L%27%C3%A9quipe%20du%20n%C2%B0%202;Sacri:28.26.27:166.106.114:;Panda:408.129.179:165.106:;Osa:143.61:40.88:;Roub:452.443:40:;Cra:16.20.171:166:)

|Classe|Prix|Sorts|Objets|
|---|---|---|---|
|Osamodas|1150|Craqueleur, Corbeau|Célestine, Chienchien|
|Roublard|1050|Feinte, Pulsar|Célestine|
|Pandawa|1350|Coup de bambou, Pandatak, Stabilisation de groupe|Atouin, Cape Bouffante|
|Sacrieur|1450|Transposition, Assaut, Attirance|Abra, Cape Bouffante, Clint|
|Crâ|1000|Flèche Magique, Œil de Lynx, Tourmente Visuelle|Abra|

### Le Pandawa et l'Enutrof (relevée en combat)

Presque l'équipe du n° 2 : l'Enutrof remplace le Roublard, avec Accélération et Lancer de Pièces.

[Ouvrir dans le builder](https://snoog43.github.io/kametrie/#e=Le%20Pandawa%20et%20l%27Enutrof;Panda:408.129.179:165.106:;Enu:39.38.147:40.166:;Osa:143.61:40.88:;Sacri:26.28:22.165:;Cra:16.20.171.19:166:)

|Classe|Prix|Sorts|Objets|
|---|---|---|---|
|Osamodas|1150|Craqueleur, Corbeau|Célestine, Chienchien|
|Sacrieur|1150|Assaut, Transposition|Rafeuses, Atouin|
|Pandawa|1350|Coup de bambou, Pandatak, Stabilisation de groupe|Atouin, Cape Bouffante|
|Crâ|1100|Flèche Magique, Œil de Lynx, Tourmente Visuelle, Œil de Taupe|Abra|
|Énutrof|1250|Accélération, Lancer de Pièces, Corruption|Célestine, Abra|

### L'Enutrof porteur (relevée en combat)

Un seul combattant reçoit presque tout l'équipement : l'Enutrof, à 1 800 K. Les quatre autres le protègent, le placent et lui donnent des PA.

[Ouvrir dans le builder](https://snoog43.github.io/kametrie/#e=L%27Enutrof%20porteur;Enu:41.39.49.149:15.90.123:;Panda:126.132.179:88:;Cra:16.20.171.19::;Iop:167.8.164:22:;Xel:46.42::)

|Classe|Prix|Sorts|Objets|
|---|---|---|---|
|Énutrof|1800|Pelle Massacrante, Accélération, Force de l'Âge, Maladresse de Masse|Bashers, Wabbit, Dofus des Glaces|
|Pandawa|1150|Karcham, Chamrak, Stabilisation de groupe|Chienchien|
|Xélor|950|Dévouement, Ralentissement|aucun|
|Crâ|1050|Flèche Magique, Œil de Lynx, Tourmente Visuelle, Œil de Taupe|aucun|
|Iop|1050|Amplification, Guide de Bravoure, Couper|Rafeuses|

**Limite.** Le score de force calculé pour les équipes n'est plus publié : sur les combats réels il ne désigne le bon camp que 13 fois sur 28, comme le hasard.
