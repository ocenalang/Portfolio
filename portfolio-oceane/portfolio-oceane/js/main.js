/*
  Fichier créé par Océane Langlet
  Ce script s'occupe de :
  - le mode clair / sombre
  - la langue (français / anglais)
  - le menu déroulant et les points de navigation
  - le bouton "Haut"
  - les onglets du curseur avant / après
  - l'apparition douce des blocs quand on descend dans la page
*/


// La balise <html> : c'est elle qui porte le thème et la langue
var racine = document.documentElement;

// Cette classe dit au CSS que le JavaScript fonctionne
racine.classList.add("js");


/* ---------- Se souvenir des choix de la personne ---------- */

// On range le thème et la langue dans le navigateur (localStorage).
// Le try/catch évite une erreur si le navigateur refuse de stocker.
function lireChoix(nom) {
  try {
    return localStorage.getItem(nom);
  } catch (erreur) {
    return null;
  }
}

function sauverChoix(nom, valeur) {
  try {
    localStorage.setItem(nom, valeur);
  } catch (erreur) {
    // rien à faire, le site marche quand même
  }
}


/* ---------- Mode clair / sombre ---------- */

var boutonTheme = document.getElementById("themeBtn");

function choisirTheme(theme) {
  if (theme == "light") {
    racine.setAttribute("data-theme", "light");
  } else {
    racine.removeAttribute("data-theme");
  }

  sauverChoix("theme", theme);
  ecrireBoutonTheme();
}

// Le bouton affiche le mode vers lequel on va passer
function ecrireBoutonTheme() {
  var langue = racine.getAttribute("lang");
  var clair = racine.getAttribute("data-theme") == "light";
  var texte;

  if (langue == "en") {
    texte = clair ? "Dark mode" : "Light mode";
  } else {
    texte = clair ? "Mode sombre" : "Mode clair";
  }

  boutonTheme.textContent = texte;
  boutonTheme.setAttribute("aria-label", texte);
}

boutonTheme.addEventListener("click", function () {
  if (racine.getAttribute("data-theme") == "light") {
    choisirTheme("dark");
  } else {
    choisirTheme("light");
  }
});


/* ---------- Langue : français / anglais ---------- */

var boutonsLangue = document.querySelectorAll("[data-setlang]");

var titresPage = {
  fr: "Océane Langlet | Portfolio BTS SIO SLAM",
  en: "Océane Langlet | BTS SIO SLAM Portfolio"
};

function choisirLangue(langue) {
  racine.setAttribute("lang", langue);
  document.title = titresPage[langue];
  sauverChoix("lang", langue);

  // Le bouton de la langue choisie est mis en avant
  for (var i = 0; i < boutonsLangue.length; i++) {
    var bouton = boutonsLangue[i];
    var estChoisi = bouton.getAttribute("data-setlang") == langue;
    bouton.setAttribute("aria-pressed", estChoisi ? "true" : "false");
  }

  // Les textes cachés dans des attributs (description des images, etc.)
  var attributs = ["alt", "aria-label", "placeholder"];

  for (var a = 0; a < attributs.length; a++) {
    var nom = attributs[a];
    var elements = document.querySelectorAll("[data-" + langue + "-" + nom + "]");

    for (var j = 0; j < elements.length; j++) {
      var texte = elements[j].getAttribute("data-" + langue + "-" + nom);
      elements[j].setAttribute(nom, texte);
    }
  }

  ecrireBoutonTheme();
}

for (var k = 0; k < boutonsLangue.length; k++) {
  boutonsLangue[k].addEventListener("click", function () {
    choisirLangue(this.getAttribute("data-setlang"));
  });
}

// Au chargement : sombre et français, sauf si la personne a déjà choisi autre chose
if (lireChoix("theme") == "light") {
  choisirTheme("light");
} else {
  choisirTheme("dark");
}

if (lireChoix("lang") == "en") {
  choisirLangue("en");
} else {
  choisirLangue("fr");
}


/* ---------- Le menu déroulant ---------- */

var menu = document.getElementById("menu");
var boutonMenu = document.getElementById("menuBtn");

function ouvrirMenu(ouvert) {
  if (ouvert) {
    menu.classList.add("open");
  } else {
    menu.classList.remove("open");
  }
  boutonMenu.setAttribute("aria-expanded", ouvert ? "true" : "false");
}

boutonMenu.addEventListener("click", function () {
  ouvrirMenu(!menu.classList.contains("open"));
});

// On ferme le menu quand on clique sur un lien du menu
menu.addEventListener("click", function (evenement) {
  if (evenement.target.closest("a")) {
    ouvrirMenu(false);
  }
});

// On ferme aussi quand on clique ailleurs dans la page
document.addEventListener("click", function (evenement) {
  var surMenu = menu.contains(evenement.target);
  var surBouton = boutonMenu.contains(evenement.target);

  if (!surMenu && !surBouton) {
    ouvrirMenu(false);
  }
});

// ... ou avec la touche Échap
document.addEventListener("keydown", function (evenement) {
  if (evenement.key == "Escape") {
    ouvrirMenu(false);
  }
});


/* ---------- Section en cours (menu, points) et bouton "Haut" ---------- */

var liensSections = document.querySelectorAll(".menu li a, .dots a");
var boutonHaut = document.getElementById("toTop");

function surlignerSection() {
  // On regarde un peu en dessous du haut de l'écran
  var position = window.scrollY + window.innerHeight * 0.4;
  var sectionActuelle = "";

  var sections = document.querySelectorAll("main section");
  for (var i = 0; i < sections.length; i++) {
    if (sections[i].offsetTop <= position) {
      sectionActuelle = "#" + sections[i].id;
    }
  }

  for (var j = 0; j < liensSections.length; j++) {
    var lien = liensSections[j];

    if (lien.getAttribute("href") == sectionActuelle) {
      lien.classList.add("on");
    } else {
      lien.classList.remove("on");
    }
  }

  // Le bouton "Haut" apparaît après un peu de défilement
  if (window.scrollY > 700) {
    boutonHaut.classList.add("show");
  } else {
    boutonHaut.classList.remove("show");
  }
}

window.addEventListener("scroll", surlignerSection);
surlignerSection();

boutonHaut.addEventListener("click", function () {
  window.scrollTo(0, 0);
});


/* ---------- Le curseur avant / après (stage LUDIK) ---------- */

var zoneAvantApres = document.querySelector("[data-ba]");

if (zoneAvantApres) {
  var scene = zoneAvantApres.querySelector(".ba-stage");
  var curseur = zoneAvantApres.querySelector(".ba-range");
  var imageAvant = zoneAvantApres.querySelector(".ba-before");
  var imageApres = zoneAvantApres.querySelector(".ba-after");
  var onglets = zoneAvantApres.querySelectorAll(".ba-tabs button");
  var legendes = zoneAvantApres.querySelectorAll("[data-cap]");

  // On donne la position du curseur au CSS (de 0 à 100 %)
  function placerCurseur(valeur) {
    scene.style.setProperty("--pos", valeur + "%");
    curseur.value = valeur;
  }

  curseur.addEventListener("input", function () {
    placerCurseur(curseur.value);
  });

  // Un clic sur un onglet change la paire d'images
  for (var o = 0; o < onglets.length; o++) {
    onglets[o].addEventListener("click", function () {
      for (var p = 0; p < onglets.length; p++) {
        onglets[p].classList.remove("on");
        onglets[p].setAttribute("aria-pressed", "false");
      }

      this.classList.add("on");
      this.setAttribute("aria-pressed", "true");

      imageAvant.src = this.getAttribute("data-before");
      imageApres.src = this.getAttribute("data-after");

      // On affiche la légende de la page choisie
      for (var l = 0; l < legendes.length; l++) {
        var estLaBonne = legendes[l].getAttribute("data-cap") == this.getAttribute("data-id");
        legendes[l].hidden = !estLaBonne;
      }

      placerCurseur(50);
    });
  }
}


/* ---------- Apparition douce des blocs ---------- */

// Chaque bloc de cette liste devient invisible (classe "fade").
// Quand on arrive dessus, on lui ajoute la classe "in" et il apparaît.
var moinsDAnimation = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !moinsDAnimation) {
  var blocs = document.querySelectorAll(
    ".section:not(#home) .sec-title, .sec-lead, .profil-photo, .fact-list, .quote-box, .skill-group, " +
    ".tl-item, .cert-grid, .ludik-head, .pillars, .ba-wrap, .portfolio-grid, .proj, .intern-grid, " +
    ".card-o, .problem, .vs, .bts-block, .cv-preview, .cv-sum, .contact-bloc, .thanks"
  );

  // L'observateur nous prévient quand un bloc entre dans l'écran
  var observateur = new IntersectionObserver(function (entrees) {
    for (var i = 0; i < entrees.length; i++) {
      if (entrees[i].isIntersecting) {
        entrees[i].target.classList.add("in");
        observateur.unobserve(entrees[i].target);
      }
    }
  }, { threshold: 0.1 });

  for (var b = 0; b < blocs.length; b++) {
    // Si le bloc est déjà dans un autre bloc animé, on ne l'anime pas deux fois
    if (blocs[b].parentElement.closest(".fade")) {
      continue;
    }

    blocs[b].classList.add("fade");
    observateur.observe(blocs[b]);
  }
}
