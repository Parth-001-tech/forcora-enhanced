
const API_URL = "https://forcora-api-k5nf.onrender.com";

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");

// Show Signup Form
showSignup.addEventListener("click", function (event) {
    event.preventDefault();

    loginForm.style.display = "none";
    signupForm.style.display = "block";
});

// Show Login Form
showLogin.addEventListener("click", function (event) {
    event.preventDefault();

    signupForm.style.display = "none";
    loginForm.style.display = "block";
});

// SIGNUP API
signupForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/auth/signup`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.detail || "Signup failed!");
            return;
        }

        alert("Account created successfully! Please login.");

        signupForm.reset();
        signupForm.style.display = "none";
        loginForm.style.display = "block";

        document.getElementById("loginEmail").value = email;

    } catch (error) {
        alert("Unable to connect to server. Please try again.");
        console.error(error);
    }
});

// LOGIN API
loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.detail || "Login failed!");
            return;
        }

        sessionStorage.setItem("access_token", data.access_token);

        alert("Login successful!");

        window.location.href = "index.html";

    } catch (error) {
        alert("Unable to connect to server. Please try again.");
        console.error(error);
    }
});
