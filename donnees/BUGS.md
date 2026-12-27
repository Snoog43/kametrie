# Bugs et anomalies de valeur, mode Élite

Relevé du 27 décembre 2026 sur le client Arena Returns 2.84. Trois sources sont comparées : le code du client, les données des sorts et objets, et les journaux de 63 combats.

Le serveur n'est pas lisible : un bug qui n'existe que là-bas ne peut apparaître que dans les journaux.

- **Prouvé** : au moins deux sources le montrent, dont un combat.
- **Code** : visible dans le code ou les données, pas encore vu en combat.
- **Avis** : rien ne prouve une erreur, le chiffre est seulement hors norme pour son prix.

## Bugs probables

| Quoi | Le jeu annonce | Ce qui se passe | Certitude |
|---|---|---|---|
| Brume | 2 tours, critique 3 | 3 tours, critique 4 dans les données | Prouvé (normal), Code (critique) |
| Mot d'Effacement | invisible 1 tour | 2 tours dans les données | Code |
| Délais d'équipe non annoncés | rien dans la description | Voir la liste plus bas | Code |
| Flèche Glacée | rien | seul sort de dégâts sur une cible sans bonus de côté (+20) ni de dos (+40) | Code |
| Piège Mortel | 80 dégâts | une version critique à 200 dégâts existe | Code |
| Poison | « une fois par tour » par cible | exact, mais les poisons des tours précédents s'additionnent : 3, puis 6, puis 9 PV par tour | Prouvé |
| Couper | bonus de dos activé dans les données | le calcul l'ignore : aucun effet | Code |

**Délais d'équipe jamais annoncés** (nombre de tours) : Œil de Lynx 1, Coup de bambou 1, La Sacrifiée 1, Arbre 2, Tout ou Rien 3, Roulette 3, Piège Mortel 3, Tourmente Visuelle 4, Invisibilité 4, Stabilisation de groupe 4, Téléportation 6, Maladresse de Masse 6, Brume 8.

Pendant ce délai, un deuxième combattant de la même classe ne peut pas lancer le sort. Le jeu l'annonce seulement pour Flèche Enflammée, Flèche Absorbante, Double, Craqueleur, Trêve, Cadran de Xélor et Invisibilité d'Autrui.

## Vieux textes, sans effet en jeu

Ces textes sont dans les fichiers mais le client ne les affiche pas : il écrit la description à partir des vraies données.

| Sort | Vieux texte | Vraie valeur |
|---|---|---|
| Couper | 20 %, critique 25 % | 25 %, critique 35 % |
| Picole | +25 % feu, +20 % esquive | +20 % feu, pas d'esquive |
| Œil de Taupe | 2 tours, critique 3 | 1 tour, critique 2 |
| Larcin | 6, critique 8 ; plus sur les invocations | 5, critique 8, sans bonus sur les invocations |
| Pelle Massacrante, critique | 12 + 12 | 11 + 11 |

## Anomalies de valeur

| Quoi | Pourquoi c'est anormal |
|---|---|
| Faiblesse, 100 K, 1 PA | −25 % dégâts, −15 % résistance et −20 % esquive pour 1 PA. Coup de bambou coûte 2 PA pour la résistance seule (−30 %). |
| Force de l'Âge, 100 K, 2 PA | +30 % dégâts, +2 PM et immunité aux pertes de PM. Amplification : même prix, mêmes PA, +15 % seulement. |
| Démence, 200 K, 4 PA | 36 dégâts, 9 par PA. Pression en fait 3,3 par PA. Limite : 25 % des PV ou moins, une fois par tour. |
| Folie Sanguinaire, 200 K, 2 PA | vole 10 PV, mais sur un allié. Sur un ennemi, 3 seulement. |
| Couper, 150 K, 3 PA | ignore les résistances : 16 dégâts en moyenne sur 67 coups réels. |
| Mutilation, 150 K, 1 PA | 3 fois par tour : +75 % de dégâts pour 3 PA et 15 dégâts air subis. |
| Furie, 150 K, 2 PA | +15 % air à chaque lancer, sans limite de cumul dans les données. |
| Champo et Clint, 100 K | 70 points de résistance au total. Dragocoiffe en donne 40 et 10 PV pour 150 K. |
| Kwoko, 250 K | +20 % dans les quatre éléments et 15 PV. Un Bwak à 50 K ne protège que d'un élément. |

**Trop chers ou inutiles**

- Chacha (+30 initiative) et Corbaka (+60) : même prix que Fotome (+80), 50 K. Ne se justifient que pour viser une place précise dans l'ordre de jeu.
- Flasque Explosive, 350 K : 7 dégâts de zone pour 4 PA, portée non augmentable. Épée Céleste fait 10 pour 4 PA à 200 K.
- Poussière Temporelle, 300 K : 11 dégâts pour 6 PA.
- Arc Scie Clone, 200 K : 8 dégâts pour 5 PA, contre 11 pour Arc Hidsad au même prix. Rentable seulement contre deux combattants de la même classe.

## Règles confirmées par le code

- Dégâts = base × (100 + position + bonus − résistances) / 100. Les pourcentages s'additionnent.
- L'arrondi est tiré au hasard : 8,4 donne 9 dans 40 % des cas.
- Poison et Couper ignorent les résistances. Le poison s'arrête si le Sadida meurt.
- Un retrait de PA se joue PA par PA contre l'esquive aux pertes de PA.
- Un échec critique ne compte ni dans les lancers par tour ni dans la relance.
- Relances : le délai du code n'a jamais été enfreint sur les 29 sorts où deux lancers d'un même combattant ont été vus.

## À tester en jeu

1. Mot d'Effacement : compter les tours d'invisibilité.
2. Flèche Glacée dans le dos, sans objet : 4 dégâts si le bonus manque vraiment, 5 ou 6 sinon.
3. Deux Pandawas avec Coup de bambou le même tour : le second doit être refusé.
