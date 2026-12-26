# Données du mode Élite

Extraites du client Arena Returns installé en décembre 2026.

- `elite.json` : règles, 13 classes, 75 objets, 130 sorts, 11 invocations, avec tous les effets.
- `objets.csv`, `sorts.csv` : les mêmes valeurs à plat, pour un tableur (séparateur `;`).

## Lire les effets

- `valeurs` : `[8]` = 8 fixe, `[4, 4, 3]` = 4D4+3. `moyenne` est déjà calculée.
- `critique` : l'effet s'applique sur un coup critique, à la place des effets normaux.
- `cibles` : `tous` (pas de restriction), `lanceur`, `alliés`, `ennemis`, `combattants` (hors invocations), `invocations`.
- `duree` : en tours, 0 = immédiat, `combat` = tout le combat.
- `zone.forme` : code brut du client. 1 = une case, 32767 = sans zone ; les autres codes ne sont pas nommés.
- `degats_moyens` : somme des dégâts directs, hors dégâts au lanceur et effets réservés aux invocations ou aux alliés. Les poisons, les pourcentages de PV et les dégâts par PA ou PM sont dans `effets` seulement.

Bonus d'objets : `pa pm po pv ini`(tiative) `cc` (critique) `soin renvoi blocage esquive rzone` (résistance aux zones), `rf rt re ra` (résistance feu, terre, eau, air), `df dt de da` (dégâts).

## Vérifications

Prix, PA, portées, relances et bonus sont identiques à ceux de `js/donnees.js`.

- **Larcin** : les données donnent 5 dégâts, le texte du jeu en annonce 6.
- **Couper** : les données donnent 25 % (critique 35 %), le texte annonce 20 % (critique 25 %).
- **Cigüe** : les 3 dégâts par PM dépensé sont inclus dans `degats_moyens`.
- PV, initiative et blocage des classes viennent du site ; ils n'ont pas été retrouvés dans les fichiers de données du client.

À tester en jeu avant de s'y fier : Larcin et Couper.
