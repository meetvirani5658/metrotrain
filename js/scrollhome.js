window.onscroll = function () { scroll(), scroll1() };
function scroll() {
    if (document.documentElement.scrollTop > 200) {
        document.getElementById("container").className = "slideUp";
    }
    else{
        document.getElementById("container").className = "slideDown";
    }
}

function scroll1(){
    if (document.documentElement.scrollTop > 200) {
        document.getElementById("services").className = "slideUp1";
    }
    else{
        document.getElementById("services").className = "slideDown1";
    }
}