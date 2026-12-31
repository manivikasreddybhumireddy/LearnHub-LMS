// ==========================================
// LEARNHUB - STUDENT DASHBOARD
// ==========================================

// ==========================================
// 1. GET LOGGED-IN STUDENT
// ==========================================

const currentStudent = getCurrentUser();

let studentRecord = null;

if (currentStudent) {
  const loggedInName = currentStudent.name || currentStudent.username || "";

  studentRecord = students.find(function (student) {
    return student.name.toLowerCase() === loggedInName.toLowerCase();
  });
}

// ==========================================
// 2. LOAD DASHBOARD DATA
// ==========================================

function getStudentDashboardData(storageKey, defaultData) {
  try {
    const savedData = localStorage.getItem(storageKey);

    return savedData ? JSON.parse(savedData) : defaultData;
  } catch (error) {
    console.error("Error loading data:", error);

    return defaultData;
  }
}

function getStudentAttendancePercentage() {
  if (!studentRecord) return 0;

  const savedAttendance = getStudentDashboardData(
    "learnhub_attendance",
    attendance,
  );

  const studentRecords = savedAttendance.filter(function (record) {
    return String(record.studentId) === String(studentRecord.id);
  });

  const totalClasses = studentRecords.reduce(function (sum, record) {
    return sum + (Number(record.totalClasses) || 0);
  }, 0);

  const attendedClasses = studentRecords.reduce(function (sum, record) {
    return sum + (Number(record.attendedClasses) || 0);
  }, 0);

  if (totalClasses === 0) return 0;

  return Math.round((attendedClasses / totalClasses) * 100);
}

const studentCourses = getStudentDashboardData("learnhub_courses", courses);

const studentAssignments = getStudentDashboardData(
  "learnhub_assignments",
  assignments,
);

const studentClasses = getStudentDashboardData("learnhub_classes", classes);

const studentAnnouncements = getStudentDashboardData(
  "learnhub_announcements",
  announcements,
);

// ==========================================
// 3. STUDENT SUBMISSION STORAGE
// ==========================================

const STUDENT_SUBMISSION_KEY = "learnhub_student_submissions";

function getStudentSubmissions() {
  try {
    return JSON.parse(localStorage.getItem(STUDENT_SUBMISSION_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveStudentSubmissions(submissions) {
  localStorage.setItem(STUDENT_SUBMISSION_KEY, JSON.stringify(submissions));
}

function getCurrentStudentSubmission(assignmentId) {
  if (!studentRecord) return null;

  return (
    getStudentSubmissions().find(function (submission) {
      return (
        submission.assignmentId === assignmentId &&
        submission.studentId === studentRecord.id
      );
    }) || null
  );
}

// ==========================================
// 4. HELPER FUNCTIONS
// ==========================================

function escapeStudentHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, function (character) {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[character];
  });
}

function formatStudentDate(dateValue) {
  if (!dateValue) return "Date not available";

  const date = new Date(dateValue + "T00:00:00");

  if (isNaN(date.getTime())) return dateValue;

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function showStudentEmptyMessage(container, message) {
  if (!container) return;

  container.innerHTML = `
        <div class="student-empty-message">
            <span>📭</span>
            <p>${escapeStudentHTML(message)}</p>
        </div>
    `;
}

// ==========================================
// 5. STUDENT INFORMATION
// ==========================================

function displayStudentInformation() {
  if (!studentRecord) return;

  const studentName = document.getElementById("studentName");
  const welcomeName = document.getElementById("welcomeName");
  const myCourseCount = document.getElementById("myCourseCount");
  const myCompletedCount = document.getElementById("myCompletedCount");
  const myAttendance = document.getElementById("myAttendance");
  const myAverageScore = document.getElementById("myAverageScore");
  const attendanceSummary = document.getElementById("attendanceSummary");
  const studentAvatar = document.querySelector(".student-avatar");

  if (studentName) studentName.textContent = studentRecord.name;

  if (welcomeName) welcomeName.textContent = studentRecord.name;

  if (studentAvatar) {
    studentAvatar.textContent = studentRecord.name.charAt(0).toUpperCase();
  }

  const enrolledCourses = studentCourses.filter(function (course) {
    return studentRecord.courses.includes(course.id);
  });

  const completedCourses = enrolledCourses.filter(function (course) {
    return course.status === "Completed" || Number(course.progress) >= 100;
  });

  if (myCourseCount) {
    myCourseCount.textContent = enrolledCourses.length;
  }

  if (myCompletedCount) {
    myCompletedCount.textContent = completedCourses.length;
  }

  const currentAttendance = getStudentAttendancePercentage();

  if (myAttendance) {
    myAttendance.textContent = currentAttendance + "%";
  }

  if (myAverageScore) {
    myAverageScore.textContent = studentRecord.averageScore + "%";
  }

  if (attendanceSummary) {
    attendanceSummary.textContent = currentAttendance + "%";
  }
}
// ==========================================
// STUDENT ATTENDANCE HISTORY
// ==========================================

function displayStudentAttendanceHistory() {
  if (!studentRecord) return;

  const attendanceRecords = getStudentDashboardData(
    "learnhub_attendance",
    attendance,
  );

  const enrolledCourses = studentCourses.filter(function (course) {
    return studentRecord.courses.includes(course.id);
  });

  let totalClasses = 0;
  let attendedClasses = 0;

  const historyContainer = document.getElementById("studentAttendanceHistory");

  if (!historyContainer) return;

  let historyHTML = "";

  enrolledCourses.forEach(function (course) {
    const record = attendanceRecords.find(function (item) {
      return item.studentId === studentRecord.id && item.courseId === course.id;
    });

    const courseTotal = record ? Number(record.totalClasses) || 0 : 0;

    const courseAttended = record ? Number(record.attendedClasses) || 0 : 0;

    const percentage =
      courseTotal > 0 ? Math.round((courseAttended / courseTotal) * 100) : 0;

    const missed = Math.max(0, courseTotal - courseAttended);

    totalClasses += courseTotal;
    attendedClasses += courseAttended;

    const status = percentage >= 75 ? "Good" : "Low";

    historyHTML += `
            <div class="student-attendance-course">

                <div class="student-attendance-course-top">

                    <div>
                        <h4>${escapeStudentHTML(course.name)}</h4>

                        <p>
                            ${courseAttended} attended
                            · ${missed} missed
                            · ${courseTotal} total
                        </p>
                    </div>

                    <div class="student-attendance-percentage">
                        <strong>${percentage}%</strong>

                        <span class="${status.toLowerCase()}">
                            ${status === "Good" ? "Good Attendance" : "Low Attendance"}
                        </span>
                    </div>

                </div>

                <div class="student-attendance-progress">

                    <div
                        class="${status === "Good" ? "good" : "low"}"
                        style="width: ${percentage}%">
                    </div>

                </div>

            </div>
        `;
  });

  const missedClasses = Math.max(0, totalClasses - attendedClasses);

  const overallPercentage = getStudentAttendancePercentage();

  document.getElementById("attendanceSummary").textContent =
    overallPercentage + "%";

  document.getElementById("attendanceCircleValue").textContent =
    overallPercentage + "%";

  document.getElementById("studentTotalClasses").textContent = totalClasses;

  document.getElementById("studentAttendedClasses").textContent =
    attendedClasses;

  document.getElementById("studentMissedClasses").textContent = missedClasses;

  const circle = document.querySelector(".student-attendance-circle");

  if (circle) {
    circle.style.background = `conic-gradient(#20B49D ${overallPercentage * 3.6}deg, #EAE7EF 0deg)`;
  }

  if (historyHTML === "") {
    showStudentEmptyMessage(
      historyContainer,
      "No attendance records available.",
    );

    return;
  }

  historyContainer.innerHTML = historyHTML;
}

// ==========================================
// 6. STUDENT COURSES
// ==========================================

function displayStudentCourses() {
  const container = document.getElementById("studentCoursesGrid");

  if (!container || !studentRecord) return;

  const enrolledCourses = studentCourses.filter(function (course) {
    return studentRecord.courses.includes(course.id);
  });

  if (enrolledCourses.length === 0) {
    showStudentEmptyMessage(
      container,
      "You have not enrolled in any courses yet.",
    );

    return;
  }

  container.innerHTML = enrolledCourses
    .map(function (course) {
      const progress = Math.min(100, Math.max(0, Number(course.progress) || 0));

      const completed = course.status === "Completed" || progress >= 100;

      return `
            <div class="student-course-card">

                <div class="student-course-icon">
                    ${escapeStudentHTML(course.image || "📘")}
                </div>

                <h3>${escapeStudentHTML(course.name)}</h3>

                <p>Instructor: ${escapeStudentHTML(course.instructor || "Not assigned")}</p>

                <p>Category: ${escapeStudentHTML(course.category || "General")}</p>

                <div class="student-progress-track">
                    <div class="student-progress-fill"
                         style="width: ${progress}%">
                    </div>
                </div>

                <p class="student-progress-text">
                    ${progress}% Completed
                </p>

                <span class="student-course-status">
                    ${completed ? "Completed" : "In Progress"}
                </span>

                <button class="student-view-course-btn"
                    onclick="openStudentCourseDetails(${Number(course.id)})">
                    View Details →
                </button>

            </div>
        `;
    })
    .join("");
}

// ==========================================
// 7. COURSE DETAILS POPUP
// ==========================================

function createStudentCourseModal() {
  if (document.getElementById("studentCourseModal")) return;

  const modal = document.createElement("div");

  modal.id = "studentCourseModal";
  modal.className = "student-course-modal";

  modal.innerHTML = `
        <div class="student-course-modal-content">

            <button class="student-course-modal-close"
                onclick="closeStudentCourseDetails()">
                &times;
            </button>

            <div class="student-course-modal-header">

                <div class="student-course-modal-icon" id="modalCourseIcon">
                    📘
                </div>

                <div>
                    <span class="student-modal-label">COURSE INFORMATION</span>
                    <h2 id="modalCourseName">Course Name</h2>
                    <p id="modalCourseCategory">Category</p>
                </div>

            </div>

            <div class="student-course-modal-body">

                <div class="student-course-detail-grid">

                    <div class="student-course-detail-item">
                        <span>Instructor</span>
                        <strong id="modalCourseInstructor">-</strong>
                    </div>

                    <div class="student-course-detail-item">
                        <span>Duration</span>
                        <strong id="modalCourseDuration">-</strong>
                    </div>

                    <div class="student-course-detail-item">
                        <span>Rating</span>
                        <strong id="modalCourseRating">-</strong>
                    </div>

                    <div class="student-course-detail-item">
                        <span>Course ID</span>
                        <strong id="modalCourseId">-</strong>
                    </div>

                </div>

                <div class="student-modal-progress-section">

                    <div class="student-modal-progress-heading">
                        <strong>Learning Progress</strong>
                        <strong id="modalCourseProgress">0%</strong>
                    </div>

                    <div class="student-progress-track">
                        <div class="student-progress-fill"
                            id="modalCourseProgressBar">
                        </div>
                    </div>

                </div>

                <div class="student-modal-status-section">
                    <span>Course Status</span>
                    <strong id="modalCourseStatus">In Progress</strong>
                </div>

            </div>

        </div>
    `;

  document.body.appendChild(modal);

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeStudentCourseDetails();
    }
  });
}

function openStudentCourseDetails(courseId) {
  const course = studentCourses.find(function (item) {
    return item.id === courseId;
  });

  if (!course || !studentRecord.courses.includes(course.id)) return;

  createStudentCourseModal();

  const modal = document.getElementById("studentCourseModal");

  const progress = Math.min(100, Math.max(0, Number(course.progress) || 0));

  const completed = course.status === "Completed" || progress >= 100;

  document.getElementById("modalCourseIcon").textContent = course.image || "📘";

  document.getElementById("modalCourseName").textContent = course.name;

  document.getElementById("modalCourseCategory").textContent =
    course.category || "General";

  document.getElementById("modalCourseInstructor").textContent =
    course.instructor || "Not assigned";

  document.getElementById("modalCourseDuration").textContent = course.duration
    ? course.duration + " minutes"
    : "Not specified";

  document.getElementById("modalCourseRating").textContent = course.rating
    ? "★ " + course.rating
    : "Not rated";

  document.getElementById("modalCourseId").textContent = course.id;

  document.getElementById("modalCourseProgress").textContent = progress + "%";

  document.getElementById("modalCourseProgressBar").style.width =
    progress + "%";

  document.getElementById("modalCourseStatus").textContent = completed
    ? "Completed"
    : "In Progress";

  modal.classList.add("show");

  document.body.style.overflow = "hidden";
}

function closeStudentCourseDetails() {
  const modal = document.getElementById("studentCourseModal");

  if (modal) modal.classList.remove("show");

  document.body.style.overflow = "";
}

// ==========================================
// 8. ASSIGNMENT STATUS
// ==========================================

function getAssignmentStatus(assignment) {
  const submission = getCurrentStudentSubmission(assignment.id);

  if (submission) {
    return "Submitted";
  }

  let status = assignment.status || "Pending";

  if (status === "Completed") {
    return "Completed";
  }

  const dueDate = new Date(assignment.dueDate + "T00:00:00");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (!isNaN(dueDate.getTime()) && dueDate < today && status !== "Submitted") {
    return "Overdue";
  }

  return status;
}

// ==========================================
// 9. DISPLAY ASSIGNMENTS
// ==========================================

function displayStudentAssignments() {
  const container = document.getElementById("studentAssignments");

  if (!container || !studentRecord) return;

  const enrolledAssignments = studentAssignments.filter(function (assignment) {
    return studentRecord.courses.includes(assignment.courseId);
  });

  if (enrolledAssignments.length === 0) {
    showStudentEmptyMessage(
      container,
      "No assignments are available for your courses.",
    );

    return;
  }

  let table = `
        <table class="student-data-table">

            <thead>
                <tr>
                    <th>Assignment</th>
                    <th>Due Date</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Action</th>
                </tr>
            </thead>

            <tbody>
    `;

  enrolledAssignments.forEach(function (assignment) {
    const status = getAssignmentStatus(assignment);

    table += `
            <tr>

                <td>${escapeStudentHTML(assignment.title)}</td>

                <td>${formatStudentDate(assignment.dueDate)}</td>

                <td>${escapeStudentHTML(assignment.priority || "Normal")}</td>

                <td>
                    <span class="student-assignment-status ${status.toLowerCase()}">
                        ${status}
                    </span>
                </td>

                <td>
                    <button
                        class="student-assignment-view-btn"
                        onclick="openStudentAssignmentDetails(${Number(assignment.id)})">

                        View Details

                    </button>
                </td>

            </tr>
        `;
  });

  table += `
            </tbody>
        </table>
    `;

  container.innerHTML = table;
}

// ==========================================
// 10. ASSIGNMENT DETAILS MODAL
// ==========================================

function createStudentAssignmentModal() {
  if (document.getElementById("studentAssignmentModal")) return;

  const modal = document.createElement("div");

  modal.id = "studentAssignmentModal";
  modal.className = "student-assignment-modal";

  modal.innerHTML = `
        <div class="student-assignment-modal-content">

            <button class="student-assignment-close"
                onclick="closeStudentAssignmentDetails()">
                &times;
            </button>

            <div class="student-assignment-modal-header">

                <span>ASSIGNMENT DETAILS</span>

                <h2 id="modalAssignmentTitle">Assignment Title</h2>

                <p id="modalAssignmentCourse">Course Name</p>

            </div>

            <div class="student-assignment-modal-body">

                <div class="student-assignment-info-grid">

                    <div>
                        <span>Due Date</span>
                        <strong id="modalAssignmentDueDate">-</strong>
                    </div>

                    <div>
                        <span>Priority</span>
                        <strong id="modalAssignmentPriority">-</strong>
                    </div>

                    <div>
                        <span>Status</span>
                        <strong id="modalAssignmentStatus">-</strong>
                    </div>

                    <div>
                        <span>Marks</span>
                        <strong id="modalAssignmentMarks">Not evaluated</strong>
                    </div>

                </div>

                <div class="student-assignment-description">

                    <h3>Assignment Instructions</h3>

                    <p id="modalAssignmentDescription">
                        No additional instructions provided.
                    </p>

                </div>

                <div id="studentSubmissionArea">

                    <h3>Your Submission</h3>

                    <p class="student-submission-help">
                        Enter your submission text or a link to your completed work.
                    </p>

                    <textarea
                        id="studentSubmissionText"
                        placeholder="Write your submission or paste your project link..."
                        rows="5">
                    </textarea>

                    <button
                        class="student-submit-assignment-btn"
                        id="studentSubmitAssignmentBtn"
                        onclick="submitStudentAssignment()">

                        Submit Assignment

                    </button>

                    <p id="studentSubmissionMessage"></p>

                </div>

            </div>

        </div>
    `;

  document.body.appendChild(modal);

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeStudentAssignmentDetails();
    }
  });
}

// Currently opened assignment

let activeStudentAssignmentId = null;

// ==========================================
// 11. OPEN ASSIGNMENT DETAILS
// ==========================================

function openStudentAssignmentDetails(assignmentId) {
  const assignment = studentAssignments.find(function (item) {
    return item.id === assignmentId;
  });

  if (!assignment || !studentRecord.courses.includes(assignment.courseId)) {
    return;
  }

  activeStudentAssignmentId = assignmentId;

  createStudentAssignmentModal();

  const modal = document.getElementById("studentAssignmentModal");

  const course = studentCourses.find(function (item) {
    return item.id === assignment.courseId;
  });

  const submission = getCurrentStudentSubmission(assignmentId);

  const status = getAssignmentStatus(assignment);

  document.getElementById("modalAssignmentTitle").textContent =
    assignment.title;

  document.getElementById("modalAssignmentCourse").textContent = course
    ? course.name
    : "Course";

  document.getElementById("modalAssignmentDueDate").textContent =
    formatStudentDate(assignment.dueDate);

  document.getElementById("modalAssignmentPriority").textContent =
    assignment.priority || "Normal";

  document.getElementById("modalAssignmentStatus").textContent = status;

  document.getElementById("modalAssignmentMarks").textContent =
    assignment.marks !== null && assignment.marks !== undefined
      ? assignment.marks
      : "Not evaluated";

  document.getElementById("modalAssignmentDescription").textContent =
    assignment.description ||
    assignment.instructions ||
    "No additional instructions have been provided by the administrator.";

  const textarea = document.getElementById("studentSubmissionText");

  const submitButton = document.getElementById("studentSubmitAssignmentBtn");

  const message = document.getElementById("studentSubmissionMessage");

  textarea.value = submission ? submission.content : "";

  message.textContent = "";

  if (submission) {
    submitButton.textContent = "Update Submission";
  } else {
    submitButton.textContent = "Submit Assignment";
  }

  const isClosed =
    status === "Overdue" ||
    status === "Completed" ||
    assignment.status === "Submitted";

  if (isClosed && !submission) {
    textarea.disabled = true;
    submitButton.disabled = true;

    message.textContent = "This assignment is not accepting submissions.";
  } else {
    textarea.disabled = false;
    submitButton.disabled = false;
  }

  if (submission) {
    message.textContent =
      "Your submission was saved on " +
      new Date(submission.submittedAt).toLocaleString("en-IN");
  }

  modal.classList.add("show");

  document.body.style.overflow = "hidden";
}

// ==========================================
// 12. SUBMIT ASSIGNMENT
// ==========================================

function submitStudentAssignment() {
  if (!activeStudentAssignmentId || !studentRecord) return;

  const assignment = studentAssignments.find(function (item) {
    return item.id === activeStudentAssignmentId;
  });

  if (!assignment) return;

  const textarea = document.getElementById("studentSubmissionText");

  const message = document.getElementById("studentSubmissionMessage");

  const content = textarea.value.trim();

  if (!content) {
    message.textContent = "Please enter your assignment submission.";

    message.style.color = "#C64E5A";

    textarea.focus();

    return;
  }

  const status = getAssignmentStatus(assignment);

  if (
    status === "Overdue" ||
    status === "Completed" ||
    assignment.status === "Submitted"
  ) {
    message.textContent = "This assignment is closed for submissions.";

    message.style.color = "#C64E5A";

    return;
  }

  const submissions = getStudentSubmissions();

  const existingIndex = submissions.findIndex(function (item) {
    return (
      item.assignmentId === activeStudentAssignmentId &&
      item.studentId === studentRecord.id
    );
  });

  const submissionData = {
    assignmentId: activeStudentAssignmentId,

    studentId: studentRecord.id,

    studentName: studentRecord.name,

    content: content,

    submittedAt: new Date().toISOString(),
  };

  if (existingIndex >= 0) {
    submissions[existingIndex] = submissionData;
  } else {
    submissions.push(submissionData);
  }

  try {
    saveStudentSubmissions(submissions);

    message.textContent = "Assignment submitted successfully!";

    message.style.color = "#16845F";

    textarea.disabled = true;

    document.getElementById("studentSubmitAssignmentBtn").textContent =
      "Submitted";

    document.getElementById("studentSubmitAssignmentBtn").disabled = true;

    displayStudentAssignments();
  } catch (error) {
    message.textContent = "Unable to save submission. Please try again.";

    message.style.color = "#C64E5A";

    console.error(error);
  }
}

// ==========================================
// 13. CLOSE ASSIGNMENT MODAL
// ==========================================

function closeStudentAssignmentDetails() {
  const modal = document.getElementById("studentAssignmentModal");

  if (modal) {
    modal.classList.remove("show");
  }

  document.body.style.overflow = "";

  activeStudentAssignmentId = null;
}

// ==========================================
// 14. UPCOMING CLASSES
// ==========================================

function displayStudentClasses() {
  const container = document.getElementById("studentClasses");

  if (!container || !studentRecord) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingClasses = studentClasses
    .filter(function (item) {
      const courseIsEnrolled = studentRecord.courses.includes(item.courseId);

      const classDate = new Date(item.date + "T00:00:00");

      return (
        courseIsEnrolled && !isNaN(classDate.getTime()) && classDate >= today
      );
    })
    .sort(function (a, b) {
      return new Date(a.date) - new Date(b.date);
    });

  if (upcomingClasses.length === 0) {
    showStudentEmptyMessage(container, "No upcoming classes scheduled.");

    return;
  }

  container.innerHTML = upcomingClasses
    .map(function (item) {
      return `
            <div class="student-list-card">

                <h3>${escapeStudentHTML(item.title)}</h3>

                <p>Instructor: ${escapeStudentHTML(item.instructor || "Not assigned")}</p>

                <p>📅 ${formatStudentDate(item.date)}</p>

                <p>
                    🕒 ${escapeStudentHTML(item.startTime || "Time not set")}
                    - ${escapeStudentHTML(item.endTime || "")}
                </p>

            </div>
        `;
    })
    .join("");
}

// ==========================================
// 15. ANNOUNCEMENTS
// ==========================================

function displayStudentAnnouncements() {
  const container = document.getElementById("studentAnnouncements");

  if (!container) return;

  const sortedAnnouncements = [...studentAnnouncements].sort(function (a, b) {
    return new Date(b.date || 0) - new Date(a.date || 0);
  });

  if (sortedAnnouncements.length === 0) {
    showStudentEmptyMessage(container, "No announcements available.");

    return;
  }

  container.innerHTML = sortedAnnouncements
    .map(function (item) {
      return `
            <div class="student-list-card">

                <h3>${escapeStudentHTML(item.title)}</h3>

                <p>${escapeStudentHTML(item.message)}</p>

                <p>
                    ${escapeStudentHTML(item.type || "Announcement")}
                    |
                    ${formatStudentDate(item.date)}
                </p>

            </div>
        `;
    })
    .join("");
}

// ==========================================
// 16. SIDEBAR NAVIGATION
// ==========================================

function initializeStudentNavigation() {
  const navLinks = document.querySelectorAll(".student-nav-link");

  const sections = document.querySelectorAll(".student-main section[id]");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.forEach(function (item) {
        item.classList.remove("active");
      });

      this.classList.add("active");
    });
  });

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (link) {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + entry.target.id) {
              link.classList.add("active");
            }
          });
        }
      });
    },
    {
      threshold: 0.25,
      rootMargin: "-100px 0px -45% 0px",
    },
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
}

// ==========================================
// 17. ESCAPE KEY SUPPORT
// ==========================================

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeStudentCourseDetails();

    closeStudentAssignmentDetails();
  }
});

// ==========================================
// STUDENT LEARNING PROGRESS CHART
// ==========================================

let studentWeeklyChartInstance = null;
let studentCompletionChartInstance = null;

function displayStudentLearningProgress() {
  if (!studentRecord) return;

  const weeklyCanvas = document.getElementById("studentWeeklyChart");

  const completionCanvas = document.getElementById("studentCompletionChart");

  if (!weeklyCanvas || !completionCanvas) return;

  // Different sample activity for each demo student
  const weeklyDemoData = {
    201: [1.5, 2, 1, 2.5, 3, 1.5, 2],
    202: [2, 1, 2.5, 1.5, 2, 3, 1],
    203: [1, 1.5, 2, 2.5, 1, 2, 3],
    204: [2.5, 2, 1.5, 3, 2, 1, 2],
    205: [1, 2, 1.5, 2, 3, 2.5, 1],
    206: [2, 3, 2, 1, 2.5, 1.5, 2],
  };

  const weeklyHours = weeklyDemoData[studentRecord.id] || [
    1, 2, 1.5, 2, 2.5, 1, 2,
  ];

  // WEEKLY STUDY ACTIVITY CHART

  if (studentWeeklyChartInstance) {
    studentWeeklyChartInstance.destroy();
  }

  studentWeeklyChartInstance = new Chart(weeklyCanvas, {
    type: "bar",

    data: {
      labels: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],

      datasets: [
        {
          label: "Study Hours",
          data: weeklyHours,
          backgroundColor: "#6E58C8",
          borderRadius: 7,
          maxBarThickness: 32,
        },
      ],
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          display: false,
        },

        tooltip: {
          callbacks: {
            label: function (context) {
              return context.parsed.y + " study hours";
            },
          },
        },
      },

      scales: {
        y: {
          beginAtZero: true,
          max: 4,
          ticks: {
            stepSize: 1,
          },
          grid: {
            color: "#F0EEF4",
          },
        },

        x: {
          grid: {
            display: false,
          },
        },
      },
    },
  });

  // COURSE COMPLETION CHART

  const enrolledCourses = studentCourses.filter(function (course) {
    return studentRecord.courses.includes(course.id);
  });

  const courseProgress = enrolledCourses.map(function (course) {
    return Math.min(100, Math.max(0, Number(course.progress) || 0));
  });

  const averageProgress = courseProgress.length
    ? Math.round(
        courseProgress.reduce((total, value) => total + value, 0) /
          courseProgress.length,
      )
    : 0;

  if (studentCompletionChartInstance) {
    studentCompletionChartInstance.destroy();
  }

  studentCompletionChartInstance = new Chart(completionCanvas, {
    type: "doughnut",

    data: {
      labels: ["Completed Progress", "Remaining Progress"],

      datasets: [
        {
          data: [averageProgress, 100 - averageProgress],

          backgroundColor: ["#20B49D", "#EAE7EF"],

          borderWidth: 0,
          hoverOffset: 5,
        },
      ],
    },

    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "75%",

      plugins: {
        legend: {
          display: false,
        },

        tooltip: {
          callbacks: {
            label: function (context) {
              return context.label + ": " + context.parsed + "%";
            },
          },
        },
      },
    },
  });

  // COURSE-WISE PROGRESS LIST

  const progressList = document.getElementById("studentCourseProgressList");

  if (progressList) {
    if (enrolledCourses.length === 0) {
      showStudentEmptyMessage(progressList, "No enrolled courses available.");
    } else {
      progressList.innerHTML = enrolledCourses
        .map(function (course) {
          const progress = Math.min(
            100,
            Math.max(0, Number(course.progress) || 0),
          );

          return `
                    <div class="student-course-progress-item">

                        <div class="student-course-progress-heading">
                            <span>${escapeStudentHTML(course.name)}</span>
                            <strong>${progress}%</strong>
                        </div>

                        <div class="student-course-progress-track">
                            <div style="width: ${progress}%"></div>
                        </div>

                    </div>
                `;
        })
        .join("");
    }
  }
}

// ==========================================
// 18. INITIALIZE DASHBOARD
// ==========================================

function initializeStudentDashboard() {
  if (!currentStudent || !studentRecord) {
    alert("Student record not found. Please log in again.");

    logoutUser();

    return;
  }

  displayStudentInformation();

  displayStudentLearningProgress();

  displayStudentAttendanceHistory();

  displayStudentCourses();

  displayStudentAssignments();

  displayStudentClasses();

  displayStudentAnnouncements();

  initializeStudentNavigation();
}

initializeStudentDashboard();

// =====================================================
// LEARNHUB - STUDENT NOTIFICATION CENTER
// =====================================================

function initializeStudentNotifications() {
  if (!studentRecord) return;

  const studentId = studentRecord.id;

  const storageKey = "learnhub_student_notifications_" + studentId;

  // -----------------------------------------
  // GET SAVED NOTIFICATION STATUS
  // -----------------------------------------

  function getSavedNotifications() {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || "{}");
    } catch (error) {
      return {};
    }
  }

  // -----------------------------------------
  // GENERATE STUDENT NOTIFICATIONS
  // -----------------------------------------

  function generateNotifications() {
    const generated = [];

    const enrolledCourseIds = studentRecord.courses || [];

    // ASSIGNMENT NOTIFICATIONS

    studentAssignments.forEach(function (assignment) {
      if (!enrolledCourseIds.includes(assignment.courseId)) {
        return;
      }

      const submission = getCurrentStudentSubmission(assignment.id);

      if (submission) {
        return;
      }

      const dueDate = new Date(assignment.dueDate + "T23:59:59");

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const isOverdue = dueDate < today;

      generated.push({
        id: "assignment-" + assignment.id,

        title: isOverdue ? "Assignment Overdue" : "Assignment Reminder",

        message: isOverdue
          ? assignment.title + " has passed its deadline."
          : assignment.title + " is awaiting your submission.",

        type: "assignment",

        date: assignment.dueDate,
      });
    });

    // CLASS NOTIFICATIONS

    studentClasses.forEach(function (classItem) {
      const classDate = new Date(classItem.date + "T23:59:59");

      if (
        !enrolledCourseIds.includes(classItem.courseId) ||
        classDate < new Date()
      ) {
        return;
      }

      generated.push({
        id: "class-" + classItem.id,

        title: "Upcoming Class",

        message: classItem.title + " starts at " + classItem.startTime + ".",

        type: "class",

        date: classItem.date,
      });
    });

    // ANNOUNCEMENT NOTIFICATIONS

    studentAnnouncements.forEach(function (announcement) {
      generated.push({
        id: "announcement-" + announcement.id,

        title: announcement.title || "New Announcement",

        message: announcement.message,

        type: "announcement",

        date: announcement.date,
      });
    });

    return generated.sort(function (a, b) {
      return new Date(b.date) - new Date(a.date);
    });
  }

  // -----------------------------------------
  // MERGE SAVED READ STATUS
  // -----------------------------------------

  let savedNotifications = getSavedNotifications();

  let notifications = generateNotifications().map(function (notification) {
    return {
      ...notification,

      read: savedNotifications[notification.id] === true,
    };
  });

  // -----------------------------------------
  // SAVE NOTIFICATION STATUS
  // -----------------------------------------

  function saveNotificationStatus() {
    const status = {};

    notifications.forEach(function (notification) {
      status[notification.id] = notification.read;
    });

    localStorage.setItem(storageKey, JSON.stringify(status));
  }

  // -----------------------------------------
  // CREATE NOTIFICATION BUTTON
  // -----------------------------------------

  const topbar = document.querySelector(".student-topbar");

  if (!topbar) return;

  let notificationButton = document.getElementById("studentNotificationButton");

  if (!notificationButton) {
    notificationButton = document.createElement("button");

    notificationButton.id = "studentNotificationButton";

    notificationButton.className = "student-notification-button";

    notificationButton.type = "button";

    notificationButton.setAttribute("aria-label", "Open notifications");

    notificationButton.innerHTML = `
            <span class="student-bell-icon">♢</span>
            <span id="studentNotificationBadge">0</span>
        `;

    const userInfo = topbar.querySelector(".student-user-info");

    if (userInfo) {
      topbar.insertBefore(notificationButton, userInfo);
    } else {
      topbar.appendChild(notificationButton);
    }
  }

  // -----------------------------------------
  // CREATE NOTIFICATION SECTION
  // -----------------------------------------

  const main = document.querySelector(".student-main");

  if (!main) return;

  let notificationSection = document.getElementById("studentNotifications");

  if (!notificationSection) {
    notificationSection = document.createElement("section");

    notificationSection.id = "studentNotifications";

    notificationSection.className = "student-section";

    notificationSection.innerHTML = `

            <div class="student-section-heading">

                <div>
                    <h2>Notifications</h2>
                    <span>Stay updated with your learning activities.</span>
                </div>

                <button
                    type="button"
                    id="studentMarkAllRead"
                    class="student-mark-all-button"
                >
                    Mark All as Read
                </button>

            </div>

            <div id="studentNotificationList"
                 class="student-notification-list">
            </div>

        `;

    main.appendChild(notificationSection);
  }

  // -----------------------------------------
  // ADD SIDEBAR NAVIGATION
  // -----------------------------------------

  const navigation = document.querySelector(".student-navigation");

  if (
    navigation &&
    !navigation.querySelector('a[href="#studentNotifications"]')
  ) {
    const link = document.createElement("a");

    link.href = "#studentNotifications";

    link.className = "student-nav-link";

    link.innerHTML = `
            <span>♢</span>
            <span>Notifications</span>
        `;

    navigation.appendChild(link);
  }

  // -----------------------------------------
  // DISPLAY NOTIFICATIONS
  // -----------------------------------------

  function displayNotifications() {
    const list = document.getElementById("studentNotificationList");

    const badge = document.getElementById("studentNotificationBadge");

    if (!list || !badge) return;

    const unreadCount = notifications.filter(function (notification) {
      return !notification.read;
    }).length;

    badge.textContent = unreadCount;

    badge.style.display = unreadCount > 0 ? "flex" : "none";

    if (notifications.length === 0) {
      list.innerHTML = `
                <div class="student-notification-empty">
                    <span>✓</span>
                    <h3>You're all caught up!</h3>
                    <p>No new notifications available.</p>
                </div>
            `;

      return;
    }

    list.innerHTML = notifications
      .map(function (notification) {
        const icon =
          notification.type === "assignment"
            ? "▤"
            : notification.type === "class"
              ? "◷"
              : "✉";

        return `

                    <article class="
                        student-notification-card
                        ${notification.read ? "read" : "unread"}
                    ">

                        <div class="student-notification-icon
                            ${notification.type}">
                            ${icon}
                        </div>

                        <div class="student-notification-content">

                            <h3>
                                ${escapeStudentHTML(notification.title)}
                            </h3>

                            <p>
                                ${escapeStudentHTML(notification.message)}
                            </p>

                            <small>
                                ${formatStudentDate(notification.date)}
                            </small>

                        </div>

                        ${
                          notification.read
                            ? `<span class="student-read-label">Read</span>`
                            : `
                                <button
                                    type="button"
                                    class="student-read-button"
                                    data-notification-id="${notification.id}"
                                >
                                    Mark Read
                                </button>
                            `
                        }

                    </article>

                `;
      })
      .join("");
  }

  // -----------------------------------------
  // MARK SINGLE NOTIFICATION AS READ
  // -----------------------------------------

  document
    .getElementById("studentNotificationList")
    .addEventListener("click", function (event) {
      const button = event.target.closest(".student-read-button");

      if (!button) return;

      const notificationId = button.dataset.notificationId;

      const notification = notifications.find(function (item) {
        return item.id === notificationId;
      });

      if (notification) {
        notification.read = true;

        saveNotificationStatus();

        displayNotifications();
      }
    });

  // -----------------------------------------
  // MARK ALL NOTIFICATIONS AS READ
  // -----------------------------------------

  document
    .getElementById("studentMarkAllRead")
    .addEventListener("click", function () {
      notifications.forEach(function (notification) {
        notification.read = true;
      });

      saveNotificationStatus();

      displayNotifications();
    });

  // -----------------------------------------
  // BELL BUTTON SCROLLS TO NOTIFICATIONS
  // -----------------------------------------

  notificationButton.addEventListener("click", function () {
    notificationSection.scrollIntoView({
      behavior: "smooth",

      block: "start",
    });
  });

  // -----------------------------------------
  // INITIAL DISPLAY
  // -----------------------------------------

  displayNotifications();
}

// INITIALIZE STUDENT NOTIFICATIONS

initializeStudentNotifications();
