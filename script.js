// Fonction appelée quand la page est chargée
function initGallery() {
    console.log("La galerie est initialisée !");

    let images = document.querySelectorAll(".gallery img");

    // Ajout automatique des tabindex
    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
    }
}

// Fonction pour mettre en valeur une image
function highlight(img) {
    img.classList.add("highlighted");
}

// Fonction pour enlever la mise en valeur
function removeHighlight(img) {
    img.classList.remove("highlighted");
}