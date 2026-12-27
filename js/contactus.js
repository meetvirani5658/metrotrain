const checkbox = document.getElementById("robotCheck");
const submitBtn = document.getElementById("submitBtn");

checkbox.addEventListener("change", () => {
    submitBtn.disabled = !checkbox.checked;
});