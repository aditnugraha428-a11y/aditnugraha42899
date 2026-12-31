
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value;

    alert("Terima kasih " + nama + "! Pesan berhasil dicatat.");

    contactForm.reset();
});

// FITUR DARK MODE DAN LIGHT MODE

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {

    document.documentElement.classList.toggle("dark");

    if (document.documentElement.classList.contains("dark")) {
        themeButton.innerHTML = "☀️ Mode Terang";
    } else {
        themeButton.innerHTML = "🌙 Mode Malam";
    }

});
