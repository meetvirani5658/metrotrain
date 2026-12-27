const menu = document.getElementById("menu");
const menuIcon = document.querySelector(".menu-icon");

function toggleMenu() {
    if (!menu || !menuIcon) return;

    const isOpen = menu.classList.toggle("open");
    menuIcon.setAttribute("aria-expanded", String(isOpen));
    menuIcon.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
}

if (menuIcon) {
    menuIcon.setAttribute("role", "button");
    menuIcon.setAttribute("tabindex", "0");
    menuIcon.setAttribute("aria-expanded", "false");
    menuIcon.addEventListener("click", toggleMenu);
    menuIcon.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleMenu();
        }
    });
}

document.querySelectorAll("header .dropdown").forEach(function (dropdown) {
    dropdown.addEventListener("click", function (event) {
        if (window.innerWidth > 920) return;
        if (event.target.closest(".dropdown-content")) return;
        event.preventDefault();
        dropdown.classList.toggle("mobile-open");
    });
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu) {
        menu.classList.remove("open");
        if (menuIcon) menuIcon.setAttribute("aria-expanded", "false");
    }
});