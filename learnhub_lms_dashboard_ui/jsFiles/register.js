// ========================================
// LEARNHUB - USER REGISTRATION
// ========================================

import {
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
  signInWithPopup,
  signOut,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import { auth, googleProvider } from "./firebase.js";

// HTML ELEMENTS

const registerForm = document.getElementById("registerForm");

const registerMessage = document.getElementById("registerMessage");

const registerButton = document.getElementById("registerButton");

const googleRegister = document.getElementById("googleRegister");

// DISPLAY MESSAGE

function showMessage(message, type) {
  registerMessage.textContent = message;

  registerMessage.className = "message " + type;
}

// FIREBASE ERROR HANDLING

function getErrorMessage(error) {
  switch (error.code) {
    case "auth/email-already-in-use":
      return "This email is already registered. Please login.";

    case "auth/invalid-email":
      return "Please enter a valid email address.";

    case "auth/weak-password":
      return "Your password is too weak. Use a stronger password.";

    case "auth/popup-closed-by-user":
      return "Google registration was cancelled.";

    case "auth/popup-blocked":
      return "Your browser blocked the popup. Please allow popups.";

    case "auth/operation-not-allowed":
      return "This registration method is not enabled in Firebase.";

    default:
      return error.message;
  }
}

// EMAIL AND PASSWORD REGISTRATION

registerForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const name = document.getElementById("fullName").value.trim();

  const email = document.getElementById("email").value.trim().toLowerCase();

  const password = document.getElementById("password").value;

  const confirmPassword = document.getElementById("confirmPassword").value;

  // VALIDATE NAME

  if (name.length < 2) {
    showMessage("Please enter your full name.", "error");

    return;
  }

  // GMAIL VALIDATION

  if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(email)) {
    showMessage(
      "Please register using a valid Gmail-format address ending in @gmail.com.",
      "error",
    );

    return;
  }

  // PASSWORD VALIDATION

  if (password.length < 8) {
    showMessage("Password must contain at least 8 characters.", "error");

    return;
  }

  // CONFIRM PASSWORD

  if (password !== confirmPassword) {
    showMessage("Passwords do not match.", "error");

    return;
  }

  try {
    registerButton.disabled = true;

    registerButton.textContent = "Creating Account...";

    // CREATE FIREBASE ACCOUNT

    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );

    const user = userCredential.user;

    // SAVE USER NAME IN FIREBASE AUTH PROFILE

    await updateProfile(user, {
      displayName: name,
    });
    // SEND EMAIL VERIFICATION

    await sendEmailVerification(user);

    showMessage(
      "Account created! Please check your Gmail and verify your email before logging in.",
      "success",
    );

    await signOut(auth);
  } catch (error) {
    console.error("Registration Error:", error);

    showMessage(getErrorMessage(error), "error");
  } finally {
    registerButton.disabled = false;

    registerButton.textContent = "Create Account";
  }
});

// GOOGLE REGISTRATION

googleRegister.addEventListener("click", async function () {
  try {
    googleRegister.disabled = true;

    googleRegister.textContent = "Connecting to Google...";

    const result = await signInWithPopup(auth, googleProvider);

    const user = result.user;

    showMessage(
      "Google account connected successfully! Redirecting...",
      "success",
    );

    setTimeout(() => {
      window.location.href = "student.html";
    }, 1200);
  } catch (error) {
    console.error("Google Registration Error:", error);

    showMessage(getErrorMessage(error), "error");
  } finally {
    googleRegister.disabled = false;

    googleRegister.textContent = "Continue with Google";
  }
});
