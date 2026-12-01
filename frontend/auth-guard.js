
const API_URL = "https://forcora-api-k5nf.onrender.com";

async function checkAuthentication() {
    const token = sessionStorage.getItem("access_token");

    // Token nahi hai toh login page par bhejo
    if (!token) {
        window.location.href = "login.html";
        return;
    }

    try {
        const response = await fetch(`${API_URL}/auth/me`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            sessionStorage.removeItem("access_token");
            window.location.href = "login.html";
            return;
        }

        const user = await response.json();

        // User ka naam dashboard par show karo
        document.querySelector(".sidebar-user-info strong").textContent = user.name;
        document.querySelector(".profile span").textContent = user.name;

        // Authentication successful hone ke baad dashboard JS load karo
        const script = document.createElement("script");
        script.src = "script.js";
        document.body.appendChild(script);

    } catch (error) {
        console.error("Authentication error:", error);
        alert("Unable to verify login. Please check your backend.");
    }
}

// LOGOUT FUNCTIONALITY
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        sessionStorage.removeItem("access_token");
        window.location.href = "login.html";
    });
}

checkAuthentication();


