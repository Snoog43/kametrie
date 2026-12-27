# Données du mode Élite

Extraites du client Arena Returns 2.84 (décembre 2026).

- `elite.json` : règles, 13 classes, 75 objets, 130 sorts, 12 invocations, avec tous les effets.
- `objets.csv`, `sorts.csv` : les mêmes valeurs à plat, pour un tableur (séparateur `;`).
- [`CLASSEMENT.md`](CLASSEMENT.md) : objets et sorts classés par valeur / prix, équipes proposées. Tables dans `classement_objets.csv`, `classement_sorts.csv` et `classement.json`.
- [`BUGS.md`](BUGS.md) : bugs probables, vieux textes et anomalies de prix.

## Lire les effets

- `valeurs` : `[8]` = 8 fixe, `[4, 4, 3]` = 4D4+3. `moyenne` est déjà calculée.
- `critique` : l'effet s'applique sur un coup critique, à la place des effets normaux.
- `cibles` : `tous` (pas de restriction sur la cible visée), `tous les combattants` (tout le terrain), `lanceur`, `alliés`, `ennemis`, `combattants` (hors invocations), `invocations`.
- `duree` : en tours, 0 = immédiat, `combat` = tout le combat.
- `declencheurs` : l'effet part plus tard (début du tour, par PA utilisé…). Vide = tout de suite.
- `relance_equipe`, `max_par_tour`, `max_par_cible`, `max_actif_par_cible` : limites de lancer lues dans le code, 0 = aucune.
- `portee_fixe` : les bonus de PO n'agissent pas. `bonus_orientation` : faux = pas de bonus de côté ni de dos.
- `texte_affiche_en_jeu` : faux = `texte_jeu` est un vieux texte, le client écrit la description depuis les données.
- `texte_jeu` : description officielle, vide quand le jeu n'en donne pas. Les valeurs des pièges, des bombes et de Feinte sont dans `effets_indirects`.
- `verification` : nombre d'utilisations vues en combat réel, critiques à part.
- Code d'effet sans nom : Guigne, déclencheur 222.
- `zone.forme` : code brut du client. 1 = une case, 32767 = sans zone ; les autres codes ne sont pas nommés.
- `degats_moyens` : somme des dégâts directs, hors dégâts au lanceur et effets réservés aux invocations ou aux alliés. Les poisons, les pourcentages de PV et les dégâts par PA ou PM sont dans `effets` seulement.

Bonus d'objets : `pa pm po pv ini`(tiative) `cc` (critique) `soin renvoi blocage esquive rzone` (résistance aux zones), `rf rt re ra` (résistance feu, terre, eau, air), `df dt de da` (dégâts).

## Calculer une équipe

Tout est dans `regles` de `elite.json` : budget 6000, 600 par combattant, six combattants au maximum, deux par classe.

- Coût d'un combattant = 600 + prix de ses sorts + prix de ses objets.
- Dégâts = base × (1 + (bonus de l'élément + orientation − résistance de la cible) / 100). Orientation : face 0, côté 20, dos 40 ; pas de bonus d'orientation pour les zones.
- Chaque classe part avec 6 PA, 3 PM, 100 % d'esquive et 0 % de critique.

Le nombre maximum de sorts par combattant n'a pas été trouvé.

## Vérifications

- Prix, PA, portées, relances et bonus : identiques à `js/donnees.js`.
- PV, PA, PM, initiative, blocage et esquive des 13 classes : lus dans le code du client, identiques au site.
- Coût : recalculé sur 37 combattants de 8 équipes enregistrées par le jeu, sans écart. Deux de ces équipes ont des classes en double et font exactement 6000 : pas de malus en Élite, alors que l'interface du jeu en mentionne un.

### Contrôle en combat réel

Les valeurs ont été comparées aux journaux du jeu du 23 au 26 décembre 2026, soit 63 combats enregistrés (un premier comptage, faux, en annonçait 106).

- 109 sorts sur 130, 9 armes sur 23 et les 6 sorts d'invocation y apparaissent, sans valeur contraire aux données.
- 865 coups ont été recalculés avec l'équipement, les bonus, les résistances et l'orientation : 812 tombent juste. Les autres viennent surtout d'effets que le journal n'indique pas (Furie, Feinte, Flèche Absorbante).
- Peu de critiques ont été vus : 25 sorts seulement.

Quand le texte du jeu contredit les données, le combat a donné raison aux données chaque fois qu'il a pu trancher :

| Sort | Données | Texte du jeu | Vu en combat |
|---|---|---|---|
| Couper | 25 % des PV, critique 35 % | 20 %, critique 25 % | 51 coups à 25 %, 1 critique à 35 % |
| Picole | +20 % feu | +25 % feu | +20 % (4 fois) |
| Œil de Taupe | 1 tour | 2 tours | 1 tour (14 fois) |
| Brume | 3 tours | 2 tours | 3 tours |
| Pelle Massacrante, critique | 11 + 11 | 12 + 12 | pas vu |
| Larcin | 5, critique 8 | 6, critique 8 | pas vu |

Pas encore vus en combat, valeurs issues du client seulement :

- Sorts : Épée du destin, Mutilation, Fouet, Vol de vie, Attaque Mortelle, Sacrifice Poupesque, Karzam, Stabilisation, Mot de Régénération, Sacrifice, Carapace, Invisibilité d'Autrui, Perception, Loterie, Mot d'Effacement, Mot de Jouvence, Mot de Torture, Colère de Iop, Larcin, Cigüe, Évasion.
- Armes : Kwaklame, Lyoda Da, Comète, Arc Scie Clone, Meneuse, Pataflone, Cerberus, Falistos, Kassgoul, Nitruhant, Pelle Melle, Fossoyeuse Infidèle, Lune Rouge, Solote.
