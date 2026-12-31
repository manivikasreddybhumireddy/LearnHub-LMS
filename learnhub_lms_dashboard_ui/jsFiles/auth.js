// ==========================================
// LEARNHUB - LOGIN AND ROLE MANAGEMENT
// ==========================================

// DEMO LOGIN ACCOUNTS

const loginAccounts = [
    {
        username: "admin",
        password: "admin123",
        role: "admin",
        name: "Administrator"
    },
    {
        username: "manivikas",
        password: "student123",
        role: "student",
        name: "Manivikas"
    },
    {
        username: "charan",
        password: "student123",
        role: "student",
        name: "Charan"
    },
    {
        username: "sundhar",
        password: "student123",
        role: "student",
        name: "Sundhar"
    },
    {
        username: "vishnu",
        password: "student123",
        role: "student",
        name: "Vishnu"
    },
    {
        username: "abhi",
        password: "student123",
        role: "student",
        name: "Abhi"
    },
    {
        username: "ananyu",
        password: "student123",
        role: "student",
        name: "Ananyu"
    }
];


// ==========================================
// LOGIN FORM
// ==========================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const username = document
            .getElementById("username")
            .value.trim()
            .toLowerCase();

        const password = document
            .getElementById("password")
            .value;

        const role = document
            .getElementById("role")
            .value;

        const errorMessage = document.getElementById("loginError");

        const account = loginAccounts.find(function (user) {

            return (
                user.username === username &&
                user.password === password &&
                user.role === role
            );

        });

        if (!account) {

            errorMessage.textContent =
                "Invalid username, password or role.";

            return;

        }

        // Save demo login session

        const session = {
            username: account.username,
            name: account.name,
            role: account.role
        };

        localStorage.setItem(
            "learnhub_session",
            JSON.stringify(session)
        );

        // Redirect according to role

        if (account.role === "admin") {

            window.location.href = "admin.html";

        } else {

            window.location.href = "student.html";

        }

    });

}


// ==========================================
// CHECK USER SESSION
// ==========================================

function getCurrentUser() {

    const session = localStorage.getItem("learnhub_session");

    if (!session) {
        return null;
    }

    try {

        return JSON.parse(session);

    } catch (error) {

        localStorage.removeItem("learnhub_session");

        return null;

    }

}


// ==========================================
// PROTECT ADMIN PAGE
// ==========================================

if (window.location.pathname.endsWith("admin.html")) {

    const currentUser = getCurrentUser();

    if (!currentUser || currentUser.role !== "admin") {

        window.location.replace("index.html");

    }

}


// ==========================================
// PROTECT STUDENT PAGE
// ==========================================

if (window.location.pathname.endsWith("student.html")) {

    const currentUser = getCurrentUser();

    if (!currentUser || currentUser.role !== "student") {

        window.location.replace("index.html");

    }

}


// ==========================================
// LOGOUT FUNCTION
// ==========================================

function logoutUser() {

    localStorage.removeItem("learnhub_session");

    window.location.replace("index.html");

}