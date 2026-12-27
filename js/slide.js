document.addEventListener("DOMContentLoaded", function () {
    const slides = Array.from(document.querySelectorAll(".mySlides"));
    const dots = Array.from(document.querySelectorAll(".dot"));

    if (!slides.length) return;

    let slideIndex = 0;
    let timer;

    function showSlide(index) {
        slideIndex = (index + slides.length) % slides.length;
        slides.forEach(function (slide, slideNumber) {
            slide.style.display = slideNumber === slideIndex ? "block" : "none";
        });
        dots.forEach(function (dot, dotNumber) {
            dot.classList.toggle("active", dotNumber === slideIndex);
        });
    }

    function restartTimer() {
        clearTimeout(timer);
        timer = setTimeout(function () {
            showSlide(slideIndex + 1);
            restartTimer();
        }, 4000);
    }

    showSlide(0);
    restartTimer();
});