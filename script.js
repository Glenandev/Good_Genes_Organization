// Scroll Animation
// The items that fade in when you scroll down
const items = document.querySelectorAll(
    ".objectives section, .quote, .title, .events section, .trivia-wrapper, .contact-box, .join, .logo"
);

if ("IntersectionObserver" in window) {
    const watcher = new IntersectionObserver(function(entries, observer){

        entries.forEach(function(entry){

            // Check if the element is visible
            if (entry.isIntersecting){

                // Show the element
                entry.target.classList.add("show");

                // Stop watching the element
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.1
    });


    items.forEach(function(item){

        item.classList.add("reveal");
        watcher.observe(item);

    });

} else {

    items.forEach(function(item){
        item.classList.add("show");
    });

}


// Dark Mode
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

// Change the button icon depending on the theme
function updateIcon(){

    if (root.getAttribute("data-theme") === "dark"){
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }

}

updateIcon();

themeToggle.addEventListener("click", function(){

    // Switch the theme and save it for the next visit
    if (root.getAttribute("data-theme") === "dark"){
        root.setAttribute("data-theme", "light");
        localStorage.setItem("ggoTheme", "light");
    } else {
        root.setAttribute("data-theme", "dark");
        localStorage.setItem("ggoTheme", "dark");
    }

    updateIcon();

});


// Phone Menu
const menuBtn = document.getElementById("menuBtn");
const menuList = document.querySelector("nav ul");
const menuLinks = document.querySelectorAll("nav a");

menuBtn.addEventListener("click", function(){

    // Open or close the menu
    menuList.classList.toggle("show");

    if (menuList.classList.contains("show")){
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }

});

// Close the menu after clicking a link
menuLinks.forEach(function(link){

    link.addEventListener("click", function(){

        menuList.classList.remove("show");
        menuBtn.textContent = "☰";

    });

});


// Trivia Arrows
const triviaTrack = document.getElementById("triviaTrack");
const triviaPrev = document.getElementById("triviaPrev");
const triviaNext = document.getElementById("triviaNext");

function scrollTrivia(direction){

    // Scroll by one box (box width + the 20px gap)
    const card = triviaTrack.querySelector("section");
    const amount = card.offsetWidth + 20;

    triviaTrack.scrollBy({
        left: amount * direction,
        behavior: "smooth"
    });

}

triviaPrev.addEventListener("click", function(){
    scrollTrivia(-1);
});

triviaNext.addEventListener("click", function(){
    scrollTrivia(1);
});


// Message Box
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function(event){

    // Stop the page from reloading
    event.preventDefault();

    const name = document.getElementById("senderName").value;
    const email = document.getElementById("senderEmail").value;
    const message = document.getElementById("senderMessage").value;

    // Build the email
    const subject = "Message from " + name + " (GGO Website)";
    const body = message + "\n\nFrom: " + name + " (" + email + ")";

    // Open the email app with the message ready to send
    window.location.href = "mailto:your-email@gmail.com?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

    formStatus.textContent = "Thank you, " + name + "! Your email app is opening.";

    contactForm.reset();

});