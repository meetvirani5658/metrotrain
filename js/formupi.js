let hide2 = document.getElementById("upi").style.display = "none";
function show2() {
    if (hide2) {
        document.getElementById("upi").style.display = "block";
        document.getElementById("upi").style.padding = "3% 0";
        document.getElementById("upi").className = "slideUp";
        document.getElementById("form").style.display = "none";
        document.getElementById("form1").style.display = "none";
    }
}