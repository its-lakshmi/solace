
document.addEventListener("DOMContentLoaded", function() {

    // REGISTRATION

    const registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", function(event) {

            event.preventDefault();

            let name = document.getElementById("regName").value.trim();
            let email = document.getElementById("regEmail").value.trim().toLowerCase();
            let password = document.getElementById("regPassword").value;
            let confirmPassword = document.getElementById("confirmPassword").value;

            if (password !== confirmPassword) {
                alert("Passwords do not match!");
                return;
            }

            if (password.length < 6) {
                alert("Password must contain at least 6 characters.");
                return;
            }

            let users = JSON.parse(localStorage.getItem("solaceUsers")) || [];

            let existingUser = users.find(function(user) {
                return user.email === email;
            });

            if (existingUser) {
                alert("This email is already registered. Please login.");
                return;
            }

            let newUser = {
                name: name,
                email: email,
                password: password
            };

            users.push(newUser);

            localStorage.setItem("solaceUsers", JSON.stringify(users));

            alert("Registration successful! Please login.");

            window.location.href = "login.html";

        });

    }


    // LOGIN

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function(event) {

            event.preventDefault();

            let email = document.getElementById("loginEmail").value.trim().toLowerCase();
            let password = document.getElementById("loginPassword").value;

            let users = JSON.parse(localStorage.getItem("solaceUsers")) || [];

            let validUser = users.find(function(user) {
                return user.email === email && user.password === password;
            });

            if (validUser) {

                sessionStorage.setItem("solaceLoggedIn", "true");
                sessionStorage.setItem("solaceUserName", validUser.name);
                sessionStorage.setItem("solaceUserEmail", validUser.email);

                alert("Login successful! Welcome to SOLACE.");

                window.location.href = "index.html";

            } else {

                alert("Invalid email or password. Please try again.");

            }

        });

    }


    // HOMEPAGE LOGIN STATUS

    const logoutBtn = document.getElementById("logoutBtn");
    const loginLink = document.getElementById("loginLink");
    const registerLink = document.getElementById("registerLink");
    const welcomeUser = document.getElementById("welcomeUser");
    const heroBtn = document.getElementById("heroBtn");

    let isLoggedIn = sessionStorage.getItem("solaceLoggedIn") === "true";

    if (isLoggedIn) {

        let userName = sessionStorage.getItem("solaceUserName");

        if (loginLink) {
            loginLink.style.display = "none";
        }

        if (registerLink) {
            registerLink.style.display = "none";
        }

        if (logoutBtn) {
            logoutBtn.style.display = "inline-block";
        }

        if (welcomeUser) {
            welcomeUser.textContent = "Welcome, " + userName + "!";
        }

        if (heroBtn) {
            heroBtn.style.display = "none";
        }

    }


    // LOGOUT

    if (logoutBtn) {

        logoutBtn.addEventListener("click", function() {

            sessionStorage.removeItem("solaceLoggedIn");
            sessionStorage.removeItem("solaceUserName");
            sessionStorage.removeItem("solaceUserEmail");

            alert("You have been logged out successfully.");

            window.location.href = "index.html";

        });

    }

});
