let slideIndex = 0;
let slideTimer;

function showSlide(index) {
    const slides = document.getElementsByClassName("mySlides");
    const dots = document.getElementsByClassName("dot");
    const slideshowWrapper = document.querySelector(".slideshow-wrapper");

    if (!slides.length || !slideshowWrapper) return;

    slideIndex = (index + slides.length) % slides.length;
    slideshowWrapper.style.transform = `translateX(-${slideIndex * 100}%)`;

    for (let i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    if (dots[slideIndex]) dots[slideIndex].className += " active";
}

function plusSlides(amount) {
    showSlide(slideIndex + amount);
    clearTimeout(slideTimer);
    slideTimer = setTimeout(showSlides, 4000);
}

function currentSlide(index) {
    showSlide(index - 1);
    clearTimeout(slideTimer);
    slideTimer = setTimeout(showSlides, 4000);
}

function showSlides() {
    showSlide(slideIndex + 1);
    clearTimeout(slideTimer);
    slideTimer = setTimeout(showSlides, 4000);
}

showSlide(0);