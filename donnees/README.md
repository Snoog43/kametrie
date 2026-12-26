# Données du mode Élite

Extraites du client Arena Returns 2.84 (décembre 2026).

- `elite.json` : règles, 13 classes, 75 objets, 130 sorts, 11 invocations, avec tous les effets.
- `objets.csv`, `sorts.csv` : les mêmes valeurs à plat, pour un tableur (séparateur `;`).

## Lire les effets

- `valeurs` : `[8]` = 8 fixe, `[4, 4, 3]` = 4D4+3. `moyenne` est déjà calculée.
- `critique` : l'effet s'applique sur un coup critique, à la place des effets normaux.
- `cibles` : `tous` (pas de restriction), `lanceur`, `alliés`, `ennemis`, `combattants` (hors invocations), `invocations`.
- `duree` : en tours, 0 = immédiat, `combat` = tout le combat.
- `declencheurs` : l'effet part plus tard (début du tour, par PA utilisé…). Vide = tout de suite.
- `texte_jeu` : description officielle, vide quand le jeu n'en donne pas. Pour les pièges, les bombes et Feinte, les valeurs ne sont que là.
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

Trois sorts ont des valeurs différentes dans les données et dans le texte du jeu, à tester en combat :

| Sort | Données | Texte |
|---|---|---|
| Larcin | 5 dégâts | 6 dégâts |
| Couper | 25 % des PV | 20 % des PV |
| Picole | +20 % feu | +25 % feu |
