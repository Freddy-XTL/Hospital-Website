
/* =========================================
   MOBILE NAVIGATION MENU
========================================= */

// Get the hamburger button
const menuToggle = document.querySelector(".menu-toggle");

// Get the navigation links
const navLinks = document.querySelector(".nav-links");


// When the hamburger button is clicked
menuToggle.addEventListener("click", function () {

    // Add or remove the "active" class
    navLinks.classList.toggle("active");

    // Check if the menu is currently open
    const menuIsOpen = navLinks.classList.contains("active");

    // Update the accessibility attribute
    menuToggle.setAttribute("aria-expanded", menuIsOpen);

});


// Get all navigation links
const navigationLinks = document.querySelectorAll(".nav-links a");

// Loop through each navigation link
navigationLinks.forEach(function (link) {

    // When a link is clicked
    link.addEventListener("click", function () {

        // Close the mobile navigation menu
        navLinks.classList.remove("active");

        // Update the accessibility attribute
        menuToggle.setAttribute("aria-expanded", "false");

    });

});
// Event-listener pattern reference: W3Schools DOM event listeners, https://www.w3schools.com/js/js_htmldom_eventlistener.asp.
// preventDefault reference: MDN, https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault. The message is local demo behavior; no request is sent.
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    const formStatus = document.querySelector("#form-status");
    const emailInput = document.querySelector("#email-address");
    const phoneInput = document.querySelector("#phone-number");
    const emailError = document.querySelector("#email-error");
    const phoneError = document.querySelector("#phone-error");

    const setFieldError = (input, errorElement, message) => {
        input.setAttribute("aria-invalid", message ? "true" : "false");
        errorElement.textContent = message;
    };

    const validateEmail = () => {
        if (!emailInput.value.trim()) {
            setFieldError(emailInput, emailError, "Enter an email address.");
            return false;
        }

        if (!emailInput.validity.valid) {
            setFieldError(emailInput, emailError, "Enter a valid email address, for example name@example.com.");
            return false;
        }

        setFieldError(emailInput, emailError, "");
        return true;
    };

    const validatePhone = () => {
        if (!phoneInput.value.trim()) {
            setFieldError(phoneInput, phoneError, "");
            return true;
        }

        const digits = phoneInput.value.replace(/\D/g, "");
        const onlyPhoneCharacters = /^[0-9 +()\-]+$/.test(phoneInput.value);

        if (!onlyPhoneCharacters || digits.length < 7 || digits.length > 15) {
            setFieldError(phoneInput, phoneError, "Use only numbers, spaces, brackets or a + sign. Enter 7 to 15 digits.");
            return false;
        }

        setFieldError(phoneInput, phoneError, "");
        return true;
    };

    emailInput.addEventListener("input", () => {
        if (emailInput.value) validateEmail();
    });

    phoneInput.addEventListener("input", () => {
        validatePhone();
    });

    contactForm.addEventListener("submit", (event) => {
        const emailIsValid = validateEmail();
        const phoneIsValid = validatePhone();

        if (!emailIsValid || !phoneIsValid) {
            event.preventDefault();
            formStatus.textContent = "Please correct the highlighted fields.";
            (!emailIsValid ? emailInput : phoneInput).focus();
            return;
        }

        event.preventDefault();
        formStatus.textContent = "Thanks for your message. This demonstration form does not send messages.";
    });
}

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    const closeMenu = () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        navLinks.classList.remove("is-open");
        document.body.classList.remove("menu-open");
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

        if (isOpen) {
            closeMenu();
            return;
        }

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");
        navLinks.classList.add("is-open");
        document.body.classList.add("menu-open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
            menuToggle.focus();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 1000) {
            closeMenu();
        }
    });
}