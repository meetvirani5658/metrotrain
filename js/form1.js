let hide1 = document.getElementById("form1").style.display = "none";
function show1() {
    if (hide1) {
        document.getElementById("form1").style.display = "block";
        document.getElementById("form1").style.padding = "3% 0";
        document.getElementById("form1").className = "slideUp";
        document.getElementById("form").style.display = "none";
        document.getElementById("upi").style.display = "none";
    }
}