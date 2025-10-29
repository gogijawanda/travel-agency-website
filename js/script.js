// Wait for the DOM to be fully loaded before running the script
document.addEventListener("DOMContentLoaded", function() {

    const header = document.getElementById("main-header");

    // Function to add a 'scrolled' class to the header
    function handleScroll() {
        // If user scrolls more than 50 pixels, add class, else remove it
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    // Listen for the 'scroll' event on the window
    window.addEventListener("scroll", handleScroll);

});