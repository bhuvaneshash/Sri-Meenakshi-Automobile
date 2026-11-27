// Sri Meenakshi Automobiles JavaScript

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", function () {
    navbar.classList.toggle("active");

    const isOpen = navbar.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// CLOSE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();

// CUSTOMER FORM BASIC VALIDATION

const enquiryForm = document.querySelector(
    'form[name="customer-enquiry"]'
);

enquiryForm.addEventListener("submit", function (event) {

    const phone = document.getElementById("customerPhone").value.trim();

    const phonePattern = /^[0-9+\-\s]{10,15}$/;

    if (!phonePattern.test(phone)) {
        event.preventDefault();

        alert("Please enter a valid mobile number.");

        return;
    }

});
