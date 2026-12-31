// ==========================================
// LEARNHUB - ADMIN-CREATED STUDENT ACCOUNTS
// ==========================================

import {
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import { adminCreationAuth } from "./firebase.js";

// ==========================================
// 1. STORAGE
// ==========================================

const STUDENT_ACCOUNTS_KEY = "learnhub_student_accounts";
const STUDENTS_STORAGE_KEY = "learnhub_students";

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    console.error("Unable to read " + key, error);
    return fallback;
  }
}

function saveStudentRecords() {
  localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(students));
}

function saveStudentAccounts(accounts) {
  localStorage.setItem(STUDENT_ACCOUNTS_KEY, JSON.stringify(accounts));
}

// Restore previously saved students
const savedStudentRecords = readStorage(STUDENTS_STORAGE_KEY, null);

if (Array.isArray(savedStudentRecords)) {
  students.splice(0, students.length, ...savedStudentRecords);
}

// ==========================================
// 2. MODAL ELEMENTS
// ==========================================

const addStudentForm = document.getElementById("addStudentForm");
const addStudentModal = document.getElementById("addStudentModal");

const openAddStudentModalButton = document.getElementById(
  "openAddStudentModal",
);

const closeAddStudentModalButton = document.getElementById(
  "closeAddStudentModal",
);

const cancelAddStudentButton = document.getElementById("cancelAddStudent");

const createStudentAccountButton = document.getElementById(
  "createStudentAccountBtn",
);

const addStudentMessage = document.getElementById("addStudentMessage");

// ==========================================
// 3. MODAL FUNCTIONS
// ==========================================

function showAddStudentMessage(message, type = "error") {
  if (!addStudentMessage) return;

  addStudentMessage.textContent = message;
  addStudentMessage.className = "form-message " + type;
}

function openAddStudentModal() {
  if (!addStudentModal) return;

  addStudentForm?.reset();
  showAddStudentMessage("");

  addStudentModal.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeAddStudentModal() {
  if (!addStudentModal) return;

  addStudentModal.classList.remove("show");
  document.body.style.overflow = "";
}

openAddStudentModalButton?.addEventListener("click", openAddStudentModal);

closeAddStudentModalButton?.addEventListener("click", closeAddStudentModal);

cancelAddStudentButton?.addEventListener("click", closeAddStudentModal);

addStudentModal?.addEventListener("click", (event) => {
  if (event.target === addStudentModal) {
    closeAddStudentModal();
  }
});

// ==========================================
// 4. STUDENT ACCOUNT FUNCTIONS
// ==========================================

function getStudentUsernameEmail(username) {
  return username.toLowerCase() + "@learnhub-lms.com";
}

function getNextStudentId() {
  const highestId = students.reduce((highest, student) => {
    return Math.max(highest, Number(student.id) || 0);
  }, 200);

  return highestId + 1;
}

function refreshAdminStudentTable() {
  if (typeof displayStudents === "function") {
    displayStudents(students);
  }

  if (typeof updateDashboardStatistics === "function") {
    updateDashboardStatistics();
  }
}

// ==========================================
// 5. CREATE STUDENT ACCOUNT
// ==========================================

async function createAdminStudentAccount(event) {
  event.preventDefault();

  const name = document.getElementById("newStudentName").value.trim();

  const username = document
    .getElementById("newStudentUsername")
    .value.trim()
    .toLowerCase();

  const password = document.getElementById("newStudentPassword").value;

  const contactEmail = document
    .getElementById("newStudentEmail")
    .value.trim()
    .toLowerCase();

  const courseValue = document.getElementById("newStudentCourse").value;

  if (!name || !username || !password || !contactEmail || !courseValue) {
    showAddStudentMessage("Please complete all fields.");
    return;
  }

  if (!/^[a-z0-9._-]{3,24}$/.test(username)) {
    showAddStudentMessage(
      "Username must be 3–24 characters. Use letters, numbers, dots, underscores or hyphens.",
    );
    return;
  }

  if (password.length < 8) {
    showAddStudentMessage("Password must contain at least 8 characters.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
    showAddStudentMessage("Enter a valid contact email.");
    return;
  }

  const accounts = readStorage(STUDENT_ACCOUNTS_KEY, []);

  const usernameExists = accounts.some(
    (account) => account.username === username,
  );

  const studentExists = students.some(
    (student) => String(student.username || "").toLowerCase() === username,
  );

  if (usernameExists || studentExists) {
    showAddStudentMessage("This username is already in use.");
    return;
  }

  const courseId = Number(courseValue);

  const selectedCourse = courses.find(
    (course) => Number(course.id) === courseId,
  );

  if (!selectedCourse) {
    showAddStudentMessage("Please select a valid course.");
    return;
  }

  const authEmail = getStudentUsernameEmail(username);

  try {
    if (createStudentAccountButton) {
      createStudentAccountButton.disabled = true;
      createStudentAccountButton.textContent = "Creating Account...";
    }

    // Create Firebase account using secondary authentication
    const credential = await createUserWithEmailAndPassword(
      adminCreationAuth,
      authEmail,
      password,
    );

    const firebaseUser = credential.user;

    await updateProfile(firebaseUser, {
      displayName: name,
    });

    const studentId = getNextStudentId();

    const studentRecord = {
      id: studentId,
      uid: firebaseUser.uid,
      name: name,
      username: username,
      email: contactEmail,
      department: "Computer Science",
      courses: [courseId],
      attendance: 0,
      averageScore: 0,
      status: "Active",
    };

    const accountRecord = {
      uid: firebaseUser.uid,
      studentId: studentId,
      name: name,
      username: username,
      authEmail: authEmail,
      contactEmail: contactEmail,
      role: "student",
      createdAt: new Date().toISOString(),
    };

    students.push(studentRecord);
    accounts.push(accountRecord);

    saveStudentRecords();
    saveStudentAccounts(accounts);

    // Create initial attendance record
    const attendanceRecords = readStorage("learnhub_attendance", attendance);

    attendanceRecords.push({
      id: Date.now(),
      studentId: studentId,
      courseId: courseId,
      totalClasses: 0,
      attendedClasses: 0,
    });

    localStorage.setItem(
      "learnhub_attendance",
      JSON.stringify(attendanceRecords),
    );

    await signOut(adminCreationAuth);

    refreshAdminStudentTable();

    showAddStudentMessage("Student account created successfully.", "success");

    addStudentForm.reset();

    setTimeout(() => {
      closeAddStudentModal();

      alert(
        "Student account created successfully. Share the username and initial password securely with the student.",
      );
    }, 900);
  } catch (error) {
    console.error("Create Student Account Error:", error);

    let message = "Unable to create student account.";

    if (error.code === "auth/email-already-in-use") {
      message = "This username already has a Firebase account.";
    } else if (error.code === "auth/weak-password") {
      message = "Use a stronger password with at least 8 characters.";
    } else if (error.code === "auth/network-request-failed") {
      message = "Network error. Check your internet connection.";
    }

    showAddStudentMessage(message);
  } finally {
    if (createStudentAccountButton) {
      createStudentAccountButton.disabled = false;
      createStudentAccountButton.textContent = "Create Account";
    }
  }
}

addStudentForm?.addEventListener("submit", createAdminStudentAccount);

// ==========================================
// 6. INITIALIZE
// ==========================================

refreshAdminStudentTable();

console.log("LearnHub admin student account module loaded.");
