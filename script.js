let slideIndex = 1;
showSlides(slideIndex);

// Avanzar o retroceder
function plusSlides(n) {
    showSlides(slideIndex += n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("slide");

    // Si no hay slides, salir
    if (slides.length === 0) return;

    // Control de límites
    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }

    // Ocultar todas las diapositivas
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Mostrar la diapositiva actual
    slides[slideIndex - 1].style.display = "block";
}

// Auto-avance cada 5 segundos (opcional)
// setInterval(() => plusSlides(1), 5000);