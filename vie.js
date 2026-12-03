// Jeu de la vie de Conway, généré selon vos spécifications.

const LARGEUR = 200;
const HAUTEUR = 200;
const DELAI_MS = 200;

const toile = document.getElementById("toile");
const contexte = toile.getContext("2d");
const boutonLancer = document.getElementById("bouton-lancer");
const boutonPas = document.getElementById("bouton-pas");
const boutonEffacer = document.getElementById("bouton-effacer");
const boutonHasard = document.getElementById("bouton-hasard");
const compteur = document.getElementById("compteur");

let grille = creerGrille(LARGEUR, HAUTEUR);
let enMarche = false;
let minuteur = null;

let generation = 0;
// Crée une grille de cases mortes (false).
function creerGrille(largeur, hauteur) {
  const nouvelleGrille = [];
  for (let y = 0; y < hauteur; y++) {
    const ligne = [];
    for (let x = 0; x < largeur; x++) {
      ligne.push(false);
    }
    nouvelleGrille.push(ligne);
  }
  return nouvelleGrille;
}

// Remplit la grille au hasard : environ une case sur trois est vivante.
function remplirAuHasard() {
  for (let y = 0; y < HAUTEUR; y++) {
    for (let x = 0; x < LARGEUR; x++) {
      grille[y][x] = Math.random() < 0.3;
    }
  }
}

// Compte les voisines vivantes d'une case : en haut, en bas, à gauche, à droite.
function compterVoisins(grille, x, y) {
  const largeur = grille[0].length;
  const hauteur = grille.length;
  const directions = [
                        [-1, -1], [0, -1], [1, -1],
                        [-1, 0],[1, 0],
                        [-1, 1], [0, 1], [1, 1],
                      ];
  let total = 0;
  for (const [dx, dy] of directions) {
    const voisinX = x + dx;
    const voisinY = y + dy;
    // Les cases hors de la grille sont considérées comme mortes.
    if (voisinX >= 0 && voisinX < largeur && voisinY >= 0 && voisinY < hauteur) {
      if (grille[voisinY][voisinX]) {
        total++;
      }
    }
  }
  return total;
}

// Applique les règles à une case : renvoie son état au tour suivant.
function prochainEtat(estVivante, voisins) {
  if (estVivante) {
    return voisins === 2 || voisins === 3;
  }
  return voisins === 3;
}

// Passe à la génération suivante : on parcourt la grille case par case.
function generationSuivante(grille) { 
  const nouvelle = creerGrille(grille[0].length, grille.length); 
  for (let y = 0; y < grille.length; y++) { 
    for (let x = 0; x < grille[0].length; x++) { 
      nouvelle[y][x] = prochainEtat(grille[y][x], compterVoisins(grille, x, y)); 
    } 
  } 
  return nouvelle; 
}

// Dessine la grille dans le canvas : un carré vert par case vivante.
function afficher() {
  contexte.clearRect(0, 0, toile.width, toile.height);
  const tailleCase = toile.width / LARGEUR; // 600 / 200 = 3 pixels
  contexte.fillStyle = "#2e7d4f";
  for (let y = 0; y < HAUTEUR; y++) {
    for (let x = 0; x < LARGEUR; x++) {
      if (grille[y][x]) {
        contexte.fillRect(x * tailleCase, y * tailleCase, tailleCase, tailleCase);
      }
    }
  }
}

// Un tour de jeu : calcule la génération suivante, puis l'affiche.
function tour() {
  grille = generationSuivante(grille);
  generation++;
  compteur.textContent = "Génération : " + generation;
  afficher();
}

function lancer() {
  enMarche = true;
  boutonLancer.textContent = "⏸ Pause";
  minuteur = setInterval(tour, DELAI_MS);
}

function arreter() {
  enMarche = false;
  boutonLancer.textContent = "▶ Lancer";
  clearInterval(minuteur);
}

boutonLancer.addEventListener("click", () => {
  if (enMarche) {
    arreter();
  } else {
    lancer();
  }
});

boutonPas.addEventListener("click", () => {
  tour();
});

boutonEffacer.addEventListener("click", () => {
  grille = creerGrille(LARGEUR, HAUTEUR);
  generation = 0;
  compteur.textContent = "Génération : 0";
  afficher();
});

boutonHasard.addEventListener("click", () => {
  remplirAuHasard();
  afficher();
});

toile.addEventListener("click", (evenement) => {
  const x = Math.floor(evenement.offsetX / toile.clientWidth * LARGEUR);
  const y = Math.floor(evenement.offsetY / toile.clientHeight * HAUTEUR);
  if (x >= 0 && x < LARGEUR && y >= 0 && y < HAUTEUR) {
    grille[y][x] = !grille[y][x];
    afficher();
  }
});

// Démarrage : grille remplie au hasard, et le jeu se lance tout seul.
//remplirAuHasard();
afficher();
//lancer();
