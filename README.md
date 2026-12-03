# Jeu de la vie — Spécifications fonctionnelles détaillées

| Client | Rédaction | Version | Statut |
|---|---|---|---|
| Le Labo des curieux | Sam, révisée par Janat | 2.0 | Validée |

## Contexte

Le client, un site de vulgarisation scientifique, veut une page web où l'on peut regarder évoluer le jeu de la vie de John Conway, et y jouer.

## 1. Objet

- **EF-01** — L'application affiche le jeu de la vie de John Conway dans une page web.

## 2. Le monde

- **EF-02** — Le monde est une grille de 200 × 200 cases. Chaque case est vivante ou morte. Les cases hors de la grille comptent comme mortes.
- **EF-03** — Les voisines d'une case sont les 8 cases qui l'entourent : les 4 qui la touchent par un côté et les 4 en diagonale.

## 3. Les règles

- **EF-04** — Une case morte qui a exactement 3 voisines vivantes devient vivante.
- **EF-05** — Une case vivante qui a 2 ou 3 voisines vivantes reste vivante ; sinon, elle meurt.
- **EF-06** — À chaque tour, on calcule toute la nouvelle grille à partir de l'ancienne, puis on remplace l'ancienne : toutes les cases changent en même temps.

## 4. Démarrage et commandes

- **EF-07** — Au lancement, la grille est vide et le jeu est en pause. Le joueur dessine sa figure en cliquant sur les cases, puis il clique sur « Lancer ».
- **EF-09** — Un bouton permet de mettre le jeu en pause, puis de le relancer.
- **EF-10** — Le jeu avance d'une génération toutes les 200 ms.

## 5. Exigences non fonctionnelles

- **ENF-01** — Même avec une grille de 200 × 200 cases, une génération se calcule et s'affiche en moins de 50 ms sur un ordinateur aux performances normales.

## 6. Évolutions

- **EF-11** — Un bouton « Pas à pas » fait avancer le jeu d'une seule génération.
- **EF-12** — Un bouton « Effacer » vide la grille.
- **EF-13** — Un bouton « Hasard » remplit la grille au hasard.
- **EF-14** — La page affiche « Génération : N ». N augmente de 1 à chaque tour et revient à 0 quand on efface.
-  **EF-15** — La grille fait 200 × 200 cases.
- **EF-16** — Une génération se calcule et s'affiche en moins de 50 ms : la grille est dessinée dans un canvas.
- **EF-17** — Un clic sur une case du canvas change son état.
_Chaque nouvelle exigence s'écrit ici avant d'être codée : EF-11, EF-12…_
