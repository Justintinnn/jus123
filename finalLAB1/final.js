
// MOBILE MENU
function toggleMenu() {
    document.getElementById("navbar")
        .classList.toggle("active");
}

// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;

        document.getElementById("response").textContent =
            "Thank you, " + name + "! Your message has been received.";

        contactForm.reset();
    });
}
