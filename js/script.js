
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
