// User Registration
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("registerName").value;
        const email = document.getElementById("registerEmail").value;
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const existingUser = users.find(
            user => user.email.toLowerCase() === email.toLowerCase()
        );

        if (existingUser) {
            alert("Email already registered!");
            return;
        }

        const newUser = {
            name: name,
            email: email,
            password: password
        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration successful!");

        window.location.href = "login.html";

    });

}

// User Login
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const validUser = users.find(function(user) {
            return user.email.toLowerCase() === email.toLowerCase()
                && user.password === password;
        });

        if (validUser) {

            localStorage.setItem("loggedInUser", JSON.stringify(validUser));

            alert("Login successful! Welcome " + validUser.name);

            window.location.href = "index.html";

        } else {

            alert("Invalid email or password!");

        }

    });

}
// User Logout
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function(event) {

        event.preventDefault();

        localStorage.removeItem("loggedInUser");

        alert("Logged out successfully!");

        window.location.href = "login.html";

    });

}
// Protect Dashboard
if (
    window.location.pathname.endsWith("index.html") ||
    window.location.pathname.endsWith("/")
) {
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (!loggedInUser) {
        window.location.href = "login.html";
    }
}
// Display Logged-in User Name
const nameElement = document.getElementById("loggedInName");
console.log("Name element:", nameElement);
console.log("Logged in user:", localStorage.getItem("loggedInUser"));

if (nameElement) {

    const currentUser = JSON.parse(
        localStorage.getItem("loggedInUser")
    );

    if (currentUser) {
        nameElement.textContent = currentUser.name;
    }

}
