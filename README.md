# Buildarena

Builder d'équipes en français pour Arena Returns, mode Élite. Site statique, sans compte ni serveur.

- **Builder** : 6 combattants, 6 000 K, deux par classe au maximum, stats en direct, conseils d'achat.
- **Objets** : tri par PA, PM, PO, PV, résistance, dégâts, critique, renvoi, esquive, blocage, initiative, soin, prix ou rentabilité.
- **Sorts** : tri par dégâts par PA, dégâts par kama, soin, retrait de PA ou PM, portée.
- **Classement** : objets et sorts par valeur / prix, dégâts réels par sort, et dix équipes à tester, de 2 à 6 persos. Données dans `js/classement.js`, générées depuis `donnees/classement.json`.
- **Partage** : l'équipe entière tient dans le lien.
- **Export** : chaque équipe s'exporte en `.atd`, en lien ou en texte. Le builder importe aussi les fichiers `.atd` du dossier `saves/Teams`.

## Lancer

Ouvre `index.html` dans un navigateur. Aucune installation.

## Comment la valeur est calculée

Une régression sur les 52 objets portés donne le prix moyen de chaque stat (environ 190 K le PA, 220 K le PM, 190 K le PO, 8 K le PV). La valeur est le prix estimé divisé par le prix payé. Les bonus d'élément sont moyennés sur les quatre éléments, donc un bonus d'un seul élément est sous-estimé pour un perso mono-élément. Les armes ne sont pas notées.

## Ajouter des images

1. Dépose les fichiers dans `images/classes`, `images/sorts` ou `images/objets`, nommés comme dans `images/NOMS.md`.
2. Lance `node images/maj.js`.
3. Envoie les changements sur GitHub.

Sans image, le site garde son icône. N'ajoute que des images que tu as le droit de publier.

`images/sprites` contient les personnages en pied, nommés `classe-sexe-tenue-orientation.png` (ex. `iop-m-tenue1-1.png`). `images/grands` contient les vues de face agrandies quatre fois, affichées par le builder.

`donnees/` contient toutes les valeurs du mode Élite (objets, sorts, classes, invocations) en JSON et CSV. [`donnees/CLASSEMENT.md`](donnees/CLASSEMENT.md) classe les objets et les sorts par valeur / prix et propose des équipes.

## Mentions

Projet de fan non officiel, sans lien avec Ankama ni Arena Returns. Les icônes dessinées en SVG sont originales. Les images de `images/` viennent du client Arena Returns et restent la propriété d'Ankama et de leurs auteurs. Les noms appartiennent à leurs auteurs.
