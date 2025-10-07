document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") {
        document.title = "Come Back!";
    } else {
        document.title = "OI-Robotics";
    }
});
document.onkeydown = function (e) {
    if (event.keyCode == 123) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.keyCode == 's'.charCodeAt(0)) {
        return false;
    }
    if (e.ctrlKey && e.keyCode == 'S'.charCodeAt(0)) {
        return false;
    }
}

// Get the hamburger box element
const hamburgerBox = document.querySelector("#menu-toggle");

// Get the navigation menu element
const navigationMenu = document.querySelector(".li");

// Add a click event listener to the hamburger box
hamburgerBox.addEventListener("click", function () {
    // Toggle the active class on the hamburger box
    hamburgerBox.classList.toggle("hidden");

    // Toggle the display of the navigation menu
    navigationMenu.classList.toggle("hidden");
});
