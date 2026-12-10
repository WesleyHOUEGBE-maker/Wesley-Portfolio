
// Récupérer le bouton du menu
const menuToggle = document.getElementById("menu-toggle");

// Récupérer la liste des liens
const navLinks = document.querySelector(".nav-links");

// Ouvrir ou fermer le menu au clic
menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    // Mettre à jour l'état du bouton
    const menuOuvert = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", menuOuvert);

    // Changer le symbole du bouton
    menuToggle.textContent = menuOuvert ? "✕" : "☰";
});

// Fermer le menu après avoir cliqué sur un lien
const liens = document.querySelectorAll(".nav-links a");

liens.forEach(function(lien) {
    lien.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});



// Récupérer les sections à animer
const sections = document.querySelectorAll("section");

// Observer le défilement
const observateur = new IntersectionObserver(function(entrees) {

    entrees.forEach(function(entree) {

        if (entree.isIntersecting) {
            entree.target.classList.add("visible");
        }

    });

}, {
    threshold: 0.15
});

// Observer chaque section
sections.forEach(function(section) {
    section.classList.add("reveal");
    observateur.observe(section);
});




// Récupérer le formulaire
const formulaire = document.getElementById("contact-form");

// Récupérer la zone du message
const formStatus = document.getElementById("form-status");

// Écouter l'envoi du formulaire
formulaire.addEventListener("submit", function(event) {

    // Empêcher le rechargement de la page
    event.preventDefault();

    // Vérifier les champs
    if (formulaire.checkValidity()) {

        formStatus.textContent =
            "Merci ! Votre message a bien été pris en compte.";

        // Vider les champs
        formulaire.reset();

    } else {

        formulaire.reportValidity();

    }

});



/* =================================
   CARROUSEL DES TÉMOIGNAGES
================================= */

const testimonialTrack =
    document.getElementById("testimonial-track");

const testimonialDots =
    document.querySelectorAll(".testimonial-dot");

const testimonialPrev =
    document.getElementById("testimonial-prev");

const testimonialNext =
    document.getElementById("testimonial-next");

let testimonialIndex = 0;

const testimonialCards =
    document.querySelectorAll(".testimonial-card");

const totalTestimonials = testimonialCards.length;


function showTestimonial(index) {

    if (!testimonialTrack || totalTestimonials === 0) {
        return;
    }

    testimonialIndex =
        (index + totalTestimonials) % totalTestimonials;

    testimonialTrack.style.transform =
        `translateX(-${testimonialIndex * 100}%)`;

    testimonialDots.forEach(function(dot, i) {

        dot.classList.toggle(
            "active",
            i === testimonialIndex
        );

    });

}


if (testimonialNext) {

    testimonialNext.addEventListener("click", function() {
        showTestimonial(testimonialIndex + 1);
    });

}


if (testimonialPrev) {

    testimonialPrev.addEventListener("click", function() {
        showTestimonial(testimonialIndex - 1);
    });

}


testimonialDots.forEach(function(dot) {

    dot.addEventListener("click", function() {

        const index = Number(dot.dataset.index);

        showTestimonial(index);

    });

});




/* =================================
   LIRE LA SUITE - TÉMOIGNAGES
================================= */

const testimonialTexts =
    document.querySelectorAll(".testimonial-text");

testimonialTexts.forEach(function(text) {

    const button = text.nextElementSibling;

    if (!button || !button.classList.contains("read-more")) {
        return;
    }

    // Vérifier si le texte dépasse 5 lignes
    if (text.scrollHeight > text.clientHeight + 5) {

        button.style.display = "inline-block";

    }

    button.addEventListener("click", function() {

        text.classList.toggle("expanded");

        if (text.classList.contains("expanded")) {

            button.textContent = "Réduire";

        } else {

            button.textContent = "Lire la suite";

        }

    });

});
