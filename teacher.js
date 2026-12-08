// Manager credentials
const managerUsername = "admin";
const managerPassword = "GGO12345";

// Login form
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (
        username === managerUsername &&
        password === managerPassword
    ) {
        window.location.href = "teacher_db.html";
    } else {
        document.getElementById("errorMessage").textContent =
            "Invalid username or password.";
    }
});