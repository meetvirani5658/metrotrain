let hide = document.getElementById("form").style.display = "none";
function show() {
    if (hide) {
        document.getElementById("form").style.display = "block";
        document.getElementById("form").style.padding = "3% 0";
        document.getElementById("form").className = "slideUp";
        document.getElementById("form1").style.display = "none";
        document.getElementById("upi").style.display = "none";
    }
}