//About page scroll
window.onscroll = function () { myscroll() };
function myscroll() {
    if (document.documentElement.scrollTop > 100) {
        document.getElementById("featured-content").className = "slideUp";
    }
    else {
        document.getElementById("featured-content").className = "slideDown";
    }
}

