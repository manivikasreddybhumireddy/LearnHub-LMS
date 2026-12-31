// ==========================================
// LEARNHUB - FIREBASE STUDENT LOGIN
// ==========================================

import {
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import { auth, googleProvider } from "./firebase.js";

// ==========================================
// LOGIN ELEMENTS
// ==========================================

const firebaseLoginForm = document.getElementById("firebaseLoginForm");
const googleLoginButton = document.getElementById("googleLoginButton");
const firebaseLoginMessage = document.getElementById("firebaseLoginMessage");

// ==========================================
// DISPLAY MESSAGE
// ==========================================

function showFirebaseMessage(message, type) {
  firebaseLoginMessage.textContent = message;
  firebaseLoginMessage.className = "login-error " + type;
}

// ==========================================
// SAVE STUDENT SESSION
// ==========================================

function saveStudentSession(user) {
  const session = {
    username: user.email,
    name: user.displayName || user.email.split("@")[0],
    role: "student",
    email: user.email,
    authType: "firebase",
  };

  localStorage.setItem("learnhub_session", JSON.stringify(session));

  window.location.href = "student.html";
}

// ==========================================
// EMAIL AND PASSWORD LOGIN
// ==========================================

if (firebaseLoginForm) {
  firebaseLoginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document
      .getElementById("firebaseEmail")
      .value.trim()
      .toLowerCase();

    const password = document.getElementById("firebasePassword").value;

    const button = firebaseLoginForm.querySelector("button");

    try {
      button.disabled = true;
      button.textContent = "Signing In...";

      const result = await signInWithEmailAndPassword(auth, email, password);

      const user = result.user;

      // CHECK EMAIL VERIFICATION

      if (!user.emailVerified) {
        await signOut(auth);

        showFirebaseMessage(
          "Please verify your email through the verification link sent to your Gmail before logging in.",
          "error",
        );

        return;
      }

      // ALLOW VERIFIED STUDENT LOGIN

      saveStudentSession(user);
    } catch (error) {
      console.error("Firebase Login Error:", error);

      let message = "Login failed. Please check your details.";

      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/user-not-found" ||
        error.code === "auth/wrong-password"
      ) {
        message = "Invalid email or password.";
      }

      if (error.code === "auth/too-many-requests") {
        message = "Too many attempts. Please try again later.";
      }

      showFirebaseMessage(message, "error");
    } finally {
      button.disabled = false;
      button.textContent = "Sign In with Gmail";
    }
  });
}

// ==========================================
// GOOGLE LOGIN
// ==========================================

if (googleLoginButton) {
  googleLoginButton.addEventListener("click", async function () {
    try {
      googleLoginButton.disabled = true;
      googleLoginButton.textContent = "Connecting to Google...";

      const result = await signInWithPopup(auth, googleProvider);

      const user = result.user;

      if (!user.emailVerified) {
        await signOut(auth);

        showFirebaseMessage("Please use a verified Google account.", "error");

        return;
      }

      saveStudentSession(user);
    } catch (error) {
      console.error("Google Login Error:", error);

      showFirebaseMessage("Google login failed. Please try again.", "error");
    } finally {
      googleLoginButton.disabled = false;
      googleLoginButton.textContent = "Continue with Google";
    }
  });
}
