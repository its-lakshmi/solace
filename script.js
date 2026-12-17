
document.addEventListener("DOMContentLoaded", function() {

    // ==============================
    // REGISTRATION
    // ==============================

    const registerForm = document.getElementById("registerForm");

    if (registerForm) {

        registerForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const name = document.getElementById("regName").value.trim();
            const email = document.getElementById("regEmail").value.trim().toLowerCase();
            const password = document.getElementById("regPassword").value;
            const confirmPassword = document.getElementById("confirmPassword").value;

            if (password.length < 6) {
                alert("Password must contain at least 6 characters.");
                return;
            }

            if (password !== confirmPassword) {
                alert("Passwords do not match!");
                return;
            }

            let users = JSON.parse(localStorage.getItem("solaceUsers")) || [];

            const existingUser = users.find(function(user) {
                return user.email === email;
            });

            if (existingUser) {
                alert("This email is already registered. Please login.");
                return;
            }

            const newUser = {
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


    // ==============================
    // LOGIN
    // ==============================

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const email = document.getElementById("loginEmail").value.trim().toLowerCase();
            const password = document.getElementById("loginPassword").value;

            const users = JSON.parse(localStorage.getItem("solaceUsers")) || [];

            const validUser = users.find(function(user) {
                return user.email === email && user.password === password;
            });

            if (validUser) {

                sessionStorage.setItem("solaceLoggedIn", "true");
                sessionStorage.setItem("solaceUserName", validUser.name);
                sessionStorage.setItem("solaceUserEmail", validUser.email);

                alert("Login successful! Welcome to SOLACE.");

                window.location.href = "dashboard.html";

            } else {

                alert("Invalid email or password. Please try again.");

            }

        });

    }


    // ==============================
    // LOGIN STATUS
    // ==============================

    const logoutBtn = document.getElementById("logoutBtn");
    const loginLink = document.getElementById("loginLink");
    const registerLink = document.getElementById("registerLink");
    const welcomeUser = document.getElementById("welcomeUser");
    const heroBtn = document.getElementById("heroBtn");

    const isLoggedIn = sessionStorage.getItem("solaceLoggedIn") === "true";

    if (isLoggedIn) {

        const userName = sessionStorage.getItem("solaceUserName");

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


    // ==============================
    // DASHBOARD LOGIN CHECK
    // ==============================

    if (window.location.pathname.endsWith("dashboard.html")) {

        if (!isLoggedIn) {

            alert("Please login to access your dashboard.");

            window.location.href = "login.html";

        } else {

            const userName = sessionStorage.getItem("solaceUserName");

            const dashboardName = document.getElementById("dashboardName");

            if (dashboardName) {
                dashboardName.textContent = userName;
            }

        }

    }


    // ==============================
    // LOGOUT
    // ==============================

    if (logoutBtn) {

        logoutBtn.addEventListener("click", function() {

            sessionStorage.removeItem("solaceLoggedIn");
            sessionStorage.removeItem("solaceUserName");
            sessionStorage.removeItem("solaceUserEmail");

            alert("You have been logged out successfully.");

            window.location.href = "index.html";

        });

    }


    // ==============================
    // MOOD TRACKER
    // ==============================

    const moodOptions = document.querySelectorAll(".mood-option");
    const moodMessage = document.getElementById("moodMessage");

    if (moodOptions.length > 0) {

        const userEmail = sessionStorage.getItem("solaceUserEmail");
        const today = new Date().toLocaleDateString("en-CA");

        const moodKey = "solaceMood_" + userEmail + "_" + today;

        const messages = {

            Happy: "That's wonderful! Keep spreading your happiness. 💛",

            Calm: "Enjoy this peaceful moment. You deserve it. 🌿",

            Okay: "It's okay to simply be okay. Take things slowly. 💜",

            Sad: "It's okay to feel sad. Be gentle with yourself. 💗",

            Anxious: "Take a deep breath. You are not alone. 🌸"

        };


        // Restore saved mood

        const savedMood = localStorage.getItem(moodKey);

        if (savedMood && messages[savedMood]) {

            moodOptions.forEach(function(button) {

                if (button.dataset.mood === savedMood) {
                    button.classList.add("selected");
                }

            });

            moodMessage.textContent = messages[savedMood];

        }


        // Select mood

        moodOptions.forEach(function(button) {

            button.addEventListener("click", function() {

                const selectedMood = button.dataset.mood;

                moodOptions.forEach(function(option) {
                    option.classList.remove("selected");
                });

                button.classList.add("selected");

                localStorage.setItem(moodKey, selectedMood);

                moodMessage.textContent = messages[selectedMood];

            });

        });

    }

});
