/*
⚠️ FRONTEND-ONLY AUTHENTICATION
This is for demo purposes only.
Real applications must use backend authentication.
*/

// REGISTER
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const email = document.getElementById("regEmail").value;
        const password = document.getElementById("regPassword").value;

        // Store user in LocalStorage (Demo purpose only)
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userPassword", password);

        document.getElementById("registerMessage").textContent = "Registration Successful!";
        document.getElementById("registerMessage").className = "message success";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1500);
    });
}

// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        const storedEmail = localStorage.getItem("userEmail");
        const storedPassword = localStorage.getItem("userPassword");

        if (email === storedEmail && password === storedPassword) {
            
            sessionStorage.setItem("isLoggedIn", "true");

            document.getElementById("loginMessage").textContent = "Login Successful!";
            document.getElementById("loginMessage").className = "message success";

            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1000);

        } else {
            document.getElementById("loginMessage").textContent = "Invalid Credentials!";
            document.getElementById("loginMessage").className = "message error";
        }
    });
}

// PROTECTED PAGE CHECK
if (window.location.pathname.includes("dashboard.html")) {

    const isLoggedIn = sessionStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
        window.location.href = "index.html";
    }
}

// LOGOUT
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function() {
        sessionStorage.removeItem("isLoggedIn");
        window.location.href = "index.html";
    });
}
