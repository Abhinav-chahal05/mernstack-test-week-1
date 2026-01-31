
window.onload = function () {
    
    const heading = document.getElementById("heading");

    heading.innerText = "Welcome to JavaScript DOM Manipulation";

    heading.style.color = "white";

    heading.style.backgroundColor = "teal";

    heading.style.textAlign = "center";

    heading.style.padding = "15px";

    heading.classList.add("main-heading");
};

// This script demonstrates DOM Manipulation—using JavaScript to change a webpage after it loads.
// Selection: It locates the <h1> element using its ID (heading).
// Content: It injects the text "Welcome to JavaScript DOM Manipulation."
// Styling: It applies CSS directly (colors, alignment, padding) and adds a CSS class for extra formatting.
// Timing: The window.onload ensures the code only runs once the page is fully ready.