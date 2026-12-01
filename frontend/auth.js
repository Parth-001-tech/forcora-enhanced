
const API_URL = "https://forcora-api-k5nf.onrender.com";

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");

// Wait helper
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Wake up backend and wait until it is ready
async function waitForServer() {
    const maxWaitTime = 120000; // 2 minutes
    const startTime = Date.now();

    while (Date.now() - startTime < maxWaitTime) {
        try {
            const controller = new AbortController();
            const timeout = setTimeout(() => controller.abort(), 10000);

            const response = await fetch(`${API_URL}/health`, {
                method: "GET",
                signal: controller.signal
            });

            clearTimeout(timeout);

            if (response.ok) {
                return true;
            }
        } catch (error) {
            console.log("Waiting for backend to wake up...");
        }

        await sleep(2000);
    }

    throw new Error("Server is taking too long to respond.");
}

// Submit button loading state
function setLoading(form, loading, message = "Please wait...") {
    const button = form.querySelector('button[type="submit"]');

    if (!button) return;

    if (loading) {
        button.dataset.originalText = button.textContent;
        button.disabled = true;
        button.textContent = message;
    } else {
        button.disabled = false;
        button.textContent = button.dataset.originalText || "Submit";
    }
}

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

    setLoading(signupForm, true, "Waking up server...");

    try {
        await waitForServer();

        setLoading(signupForm, true, "Creating account...");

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
        alert(error.message || "Unable to connect to server. Please try again.");
        console.error(error);
    } finally {
        setLoading(signupForm, false);
    }
});

// LOGIN API
loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    setLoading(loginForm, true, "Waking up server...");

    try {
        await waitForServer();

        setLoading(loginForm, true, "Logging in...");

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
        alert(error.message || "Unable to connect to server. Please try again.");
        console.error(error);
    } finally {
        setLoading(loginForm, false);
    }
});
