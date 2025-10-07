// Get the hamburger box element
const hamburgerBox = document.querySelector(".hamburger-box");

// Get the navigation menu element
const navigationMenu = document.querySelector(".links");

// Add a click event listener to the hamburger box
hamburgerBox.addEventListener("click", function () {
    // Toggle the active class on the hamburger box
    hamburgerBox.classList.toggle("active");

    // Toggle the display of the navigation menu
    navigationMenu.classList.toggle("active");
});
