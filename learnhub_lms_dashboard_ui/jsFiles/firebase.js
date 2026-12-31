// ========================================
// LEARNHUB - FIREBASE CONFIGURATION
// ========================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// ========================================
// FIREBASE CONFIGURATION
// ========================================

const firebaseConfig = {
  apiKey: "AIzaSyByNPyvNib3surD6Zuqjii4HLJkr3GahKE",
  authDomain: "learnhub-lms-ff9bc.firebaseapp.com",
  projectId: "learnhub-lms-ff9bc",
  storageBucket: "learnhub-lms-ff9bc.firebasestorage.app",
  messagingSenderId: "295156866657",
  appId: "1:295156866657:web:243a1f80fa27e11c029420",
};

// ========================================
// MAIN FIREBASE APP
// ========================================

const app = initializeApp(firebaseConfig);

// ========================================
// MAIN AUTHENTICATION
// ========================================

const auth = getAuth(app);

// GOOGLE AUTHENTICATION PROVIDER

const googleProvider = new GoogleAuthProvider();

// ========================================
// SECONDARY FIREBASE APP
// ADMIN STUDENT ACCOUNT CREATION
// ========================================

const adminCreationApp = initializeApp(
  firebaseConfig,
  "LearnHubAdminCreation"
);

// SECONDARY AUTHENTICATION

const adminCreationAuth = getAuth(adminCreationApp);

// ========================================
// EXPORT FIREBASE SERVICES
// ========================================

export {
  app,
  auth,
  googleProvider,
  adminCreationApp,
  adminCreationAuth,
};