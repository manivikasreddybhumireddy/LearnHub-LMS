// ========================================
// LEARNHUB - SMART LEARNING DASHBOARD
// ========================================

// ========================================
// 1. LOCAL STORAGE COURSE MANAGEMENT
// ========================================

function loadSavedCourses() {
  try {
    const savedCourses = localStorage.getItem("learnhub_courses");

    if (savedCourses) {
      const parsedCourses = JSON.parse(savedCourses);

      if (Array.isArray(parsedCourses)) {
        courses.splice(0, courses.length, ...parsedCourses);
      }
    }
  } catch (error) {
    console.error("Unable to load saved courses:", error);
  }
}

function saveCourses() {
  localStorage.setItem("learnhub_courses", JSON.stringify(courses));
}

// ========================================
// 2. DISPLAY COURSE CARDS
// ========================================

function displayCourses(courseList) {
  const coursesGrid = document.getElementById("coursesGrid");

  if (!coursesGrid) return;

  coursesGrid.innerHTML = "";

  if (courseList.length === 0) {
    coursesGrid.innerHTML = `
            <div class="empty-message">
                <h3>No courses found!</h3>
                <p>Try another search or category.</p>
            </div>
        `;

    document.getElementById("courseCount").textContent = "0 Courses";

    return;
  }

  courseList.forEach((course) => {
    const courseCard = document.createElement("div");

    courseCard.className = "course-card";

    courseCard.innerHTML = `

            <div class="course-image">
                <span>${course.image}</span>
                <p>${course.category.toUpperCase()}</p>
            </div>

            <div class="course-content">

                <span class="category-tag">
                    ${course.category}
                </span>

                <h3>${course.name}</h3>

                <p>By ${course.instructor}</p>

                <div class="course-progress">
                    <span>Progress</span>
                    <strong>${course.progress}%</strong>
                </div>

                <div class="progress-track">
                    <div class="progress-fill"
                         style="width: ${course.progress}%">
                    </div>
                </div>

                <div class="course-management-buttons">

                    <button class="course-button view-course"
                            data-course-id="${course.id}">
                        View
                    </button>

                    <button class="course-button edit-course"
                            data-course-id="${course.id}">
                        Edit
                    </button>

                    <button class="course-button delete-course"
                            data-course-id="${course.id}">
                        Delete
                    </button>

                </div>

            </div>
        `;

    coursesGrid.appendChild(courseCard);
  });

  document.getElementById("courseCount").textContent =
    `${courseList.length} Courses`;
}

// ========================================
// 3. CATEGORY DROPDOWN
// ========================================

function displayCategories() {
  const categoryFilter = document.getElementById("categoryFilter");

  if (!categoryFilter) return;

  const previousValue = categoryFilter.value || "All";

  const categories = [...new Set(courses.map((course) => course.category))];

  categoryFilter.innerHTML = `
        <option value="All">All Categories</option>
    `;

  categories.forEach((category) => {
    const option = document.createElement("option");

    option.value = category;
    option.textContent = category;

    categoryFilter.appendChild(option);
  });

  categoryFilter.value = categories.includes(previousValue)
    ? previousValue
    : "All";
}

// ========================================
// 4. COURSE SEARCH AND FILTER
// ========================================

function filterCourses() {
  const categoryFilter = document.getElementById("categoryFilter");
  const searchInput = document.getElementById("courseSearchInput");

  if (!categoryFilter || !searchInput) return;

  const selectedCategory = categoryFilter.value;

  const searchText = searchInput.value.toLowerCase().trim();

  const filteredCourses = courses.filter((course) => {
    const matchesCategory =
      selectedCategory === "All" || course.category === selectedCategory;

    const matchesSearch =
      course.name.toLowerCase().includes(searchText) ||
      course.instructor.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  displayCourses(filteredCourses);
}

// ========================================
// 5. DASHBOARD STATISTICS
// ========================================

// ========================================
// ADMIN DASHBOARD STATISTICS
// ========================================

function updateDashboardStatistics() {
  const totalStudents = students.length;
  const totalCourses = courses.length;
  const totalAssignments = assignments.length;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingClasses = classes.filter((item) => {
    const classDate = new Date(item.date + "T00:00:00");
    return classDate >= today;
  }).length;

  document.getElementById("totalStudents").textContent = totalStudents;
  document.getElementById("totalCourses").textContent = totalCourses;
  document.getElementById("totalAssignments").textContent = totalAssignments;
  document.getElementById("upcomingClasses").textContent = upcomingClasses;
}

// ========================================
// 6. COURSE MANAGEMENT BUTTON
// ========================================

function createAddCourseButton() {
  const courseControls = document.querySelector(".course-controls");

  if (!courseControls) return;

  if (document.getElementById("addCourseButton")) return;

  const addButton = document.createElement("button");

  addButton.id = "addCourseButton";
  addButton.textContent = "+ Add Course";
  addButton.className = "add-course-button";

  courseControls.appendChild(addButton);

  addButton.addEventListener("click", () => {
    openCourseForm();
  });
}

// ========================================
// 7. COURSE FORM MODAL
// ========================================

function createCourseModal() {
  if (document.getElementById("courseModal")) return;

  const modal = document.createElement("div");

  modal.id = "courseModal";
  modal.className = "course-modal";

  modal.innerHTML = `

        <div class="course-modal-content">

            <div class="course-modal-header">

                <h2 id="courseFormTitle">Add New Course</h2>

                <button type="button"
                        id="closeCourseModal"
                        class="close-modal-button">
                    ×
                </button>

            </div>

            <form id="courseForm">

                <input type="hidden" id="courseId">

                <div class="form-group">
                    <label for="courseName">Course Name</label>

                    <input type="text"
                           id="courseName"
                           placeholder="Enter course name"
                           required>
                </div>

                <div class="form-group">
                    <label for="courseInstructor">Instructor</label>

                    <input type="text"
                           id="courseInstructor"
                           placeholder="Enter instructor name"
                           required>
                </div>

                <div class="form-group">
                    <label for="courseCategory">Category</label>

                    <select id="courseCategory" required>

                        <option value="">Select Category</option>

                        <option value="Programming">Programming</option>

                        <option value="Web Development">Web Development</option>

                        <option value="Database">Database</option>

                        <option value="Data Science">Data Science</option>

                        <option value="Cyber Security">Cyber Security</option>

                        <option value="Other">Other</option>

                    </select>
                </div>

                <div class="form-group">
                    <label for="courseDuration">Duration (Hours)</label>

                    <input type="number"
                           id="courseDuration"
                           min="1"
                           max="1000"
                           placeholder="Enter duration"
                           required>
                </div>

                <div class="form-group">
                    <label for="courseProgress">Progress (%)</label>

                    <input type="number"
                           id="courseProgress"
                           min="0"
                           max="100"
                           value="0"
                           required>
                </div>

                <div class="form-group">
                    <label for="courseRating">Rating</label>

                    <input type="number"
                           id="courseRating"
                           min="0"
                           max="5"
                           step="0.1"
                           value="4.5"
                           required>
                </div>

                <div class="form-group">
                    <label for="courseStatus">Status</label>

                    <select id="courseStatus" required>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>

                <div class="course-form-actions">

                    <button type="button"
                            id="cancelCourseButton"
                            class="cancel-course-button">
                        Cancel
                    </button>

                    <button type="submit"
                            class="save-course-button">
                        Save Course
                    </button>

                </div>

            </form>

        </div>

    `;

  document.body.appendChild(modal);

  document
    .getElementById("closeCourseModal")
    .addEventListener("click", closeCourseForm);

  document
    .getElementById("cancelCourseButton")
    .addEventListener("click", closeCourseForm);

  document
    .getElementById("courseForm")
    .addEventListener("submit", saveCourseForm);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeCourseForm();
    }
  });
}

// ========================================
// 8. OPEN COURSE FORM
// ========================================

function openCourseForm(courseId = null) {
  createCourseModal();

  const modal = document.getElementById("courseModal");

  const form = document.getElementById("courseForm");

  const title = document.getElementById("courseFormTitle");

  form.reset();

  document.getElementById("courseId").value = "";

  if (courseId !== null) {
    const course = courses.find((item) => item.id === Number(courseId));

    if (!course) return;

    title.textContent = "Edit Course";

    document.getElementById("courseId").value = course.id;

    document.getElementById("courseName").value = course.name;

    document.getElementById("courseInstructor").value = course.instructor;

    document.getElementById("courseCategory").value = course.category;

    document.getElementById("courseDuration").value = course.duration;

    document.getElementById("courseProgress").value = course.progress;

    document.getElementById("courseRating").value = course.rating;

    document.getElementById("courseStatus").value = course.status;
  } else {
    title.textContent = "Add New Course";

    document.getElementById("courseProgress").value = 0;

    document.getElementById("courseRating").value = 4.5;
  }

  modal.style.display = "flex";
}

// ========================================
// 9. CLOSE COURSE FORM
// ========================================

function closeCourseForm() {
  const modal = document.getElementById("courseModal");

  if (modal) {
    modal.style.display = "none";
  }
}

// ========================================
// 10. SAVE COURSE
// ========================================

function saveCourseForm(event) {
  event.preventDefault();

  const courseId = document.getElementById("courseId").value;

  const name = document.getElementById("courseName").value.trim();

  const instructor = document.getElementById("courseInstructor").value.trim();

  const category = document.getElementById("courseCategory").value;

  const duration = Number(document.getElementById("courseDuration").value);

  const progress = Number(document.getElementById("courseProgress").value);

  const rating = Number(document.getElementById("courseRating").value);

  const status = document.getElementById("courseStatus").value;

  // Validation

  if (!name || !instructor || !category) {
    alert("Please fill in all required fields.");

    return;
  }

  if (!Number.isInteger(duration) || duration < 1 || duration > 1000) {
    alert("Duration must be between 1 and 1000 hours.");

    return;
  }

  if (!Number.isInteger(progress) || progress < 0 || progress > 100) {
    alert("Progress must be between 0 and 100.");

    return;
  }

  if (!Number.isFinite(rating) || rating < 0 || rating > 5) {
    alert("Rating must be between 0 and 5.");

    return;
  }

  const courseData = {
    id: courseId ? Number(courseId) : Date.now(),

    name: name,

    instructor: instructor,

    category: category,

    duration: duration,

    progress: progress,

    rating: rating,

    status: progress === 100 ? "Completed" : status,

    image: name.substring(0, 2).toUpperCase(),
  };

  if (courseId) {
    const index = courses.findIndex((course) => course.id === Number(courseId));

    if (index !== -1) {
      courses[index] = courseData;

      alert("Course updated successfully!");
    }
  } else {
    courses.push(courseData);

    alert("New course added successfully!");
  }

  saveCourses();

  refreshCourseDashboard();

  closeCourseForm();
}

// ========================================
// 11. DELETE COURSE
// ========================================

function deleteCourse(courseId) {
  const course = courses.find((item) => item.id === Number(courseId));

  if (!course) return;

  const confirmation = confirm(
    `Are you sure you want to delete "${course.name}"?`,
  );

  if (!confirmation) return;

  const index = courses.findIndex((item) => item.id === Number(courseId));

  courses.splice(index, 1);

  saveCourses();

  refreshCourseDashboard();

  alert("Course deleted successfully!");
}

// ========================================
// 12. VIEW COURSE DETAILS
// ========================================

function viewCourse(courseId) {
  const course = courses.find((item) => item.id === Number(courseId));

  if (!course) return;

  alert(`
COURSE DETAILS

Course: ${course.name}

Instructor: ${course.instructor}

Category: ${course.category}

Duration: ${course.duration} hours

Progress: ${course.progress}%

Rating: ${course.rating}/5

Status: ${course.status}
    `);
}

// ========================================
// 13. COURSE BUTTON EVENTS
// ========================================

function initializeCourseButtons() {
  const coursesGrid = document.getElementById("coursesGrid");

  if (!coursesGrid) return;

  coursesGrid.addEventListener("click", (event) => {
    const button = event.target.closest("button");

    if (!button) return;

    const courseId = button.dataset.courseId;

    if (button.classList.contains("view-course")) {
      viewCourse(courseId);
    }

    if (button.classList.contains("edit-course")) {
      openCourseForm(courseId);
    }

    if (button.classList.contains("delete-course")) {
      deleteCourse(courseId);
    }
  });
}

// ========================================
// 14. REFRESH COURSE DASHBOARD
// ========================================

function refreshCourseDashboard() {
  displayCategories();

  filterCourses();

  updateDashboardStatistics();
}

// ========================================
// 15. LEARNING ANALYTICS
// ========================================

let learningChart = null;

function createLearningAnalytics() {
  const chartContainer = document.querySelector(".chart-container");

  if (!chartContainer || typeof Chart === "undefined") {
    console.error("Chart container or Chart.js not found.");

    return;
  }

  chartContainer.innerHTML = `
        <canvas id="learningActivityChart"></canvas>
    `;

  const canvas = document.getElementById("learningActivityChart");

  const labels = learningActivity.map((item) => item.day);

  const hours = learningActivity.map((item) => item.hours);

  if (learningChart) {
    learningChart.destroy();
  }

  learningChart = new Chart(canvas, {
    type: "bar",

    data: {
      labels: labels,

      datasets: [
        {
          label: "Study Hours",

          data: hours,

          backgroundColor: [
            "#7667f8",
            "#7667f8",
            "#7667f8",
            "#7667f8",
            "#7667f8",
            "#4e8df5",
            "#4e8df5",
          ],

          borderRadius: 8,

          borderSkipped: false,

          barThickness: 25,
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
          backgroundColor: "#202747",

          padding: 12,

          callbacks: {
            label: (context) => {
              return ` ${context.parsed.y} study hours`;
            },
          },
        },
      },

      scales: {
        y: {
          beginAtZero: true,

          title: {
            display: true,
            text: "Study Hours",
          },

          ticks: {
            stepSize: 1,
          },

          grid: {
            color: "#eeeeF5",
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
}

// ========================================
// 16. STUDENT MANAGEMENT
// ========================================

function displayStudents(studentList) {
  const studentTableBody = document.getElementById("studentTableBody");

  const studentCount = document.getElementById("studentCount");

  if (!studentTableBody || !studentCount) return;

  studentCount.textContent = `${studentList.length} Students`;

  studentTableBody.innerHTML = "";

  if (studentList.length === 0) {
    studentTableBody.innerHTML = `
            <tr>
                <td colspan="5" class="no-students">
                    No students found.
                </td>
            </tr>
        `;

    return;
  }

  studentList.forEach((student) => {
    const statusClass =
      student.status === "Active" ? "active-status" : "attention-status";
    const attendancePercentage = calculateStudentAttendance(student.id);

    const row = document.createElement("tr");

    row.innerHTML = `

            <td>
                <div class="student-name">

                    <div class="student-avatar">
                        ${student.name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <strong>${student.name}</strong>
                        <small>${student.email}</small>
                    </div>

                </div>
            </td>

            <td>${student.department}</td>

            <td>
                <div class="student-progress">
                    <div class="student-progress-bar"
                         style="width: ${attendancePercentage}%">
                    </div>
                </div>

                <small>${attendancePercentage}%</small>
            </td>

            <td>
                <strong>${student.averageScore}%</strong>
            </td>

            <td>
                <span class="student-status ${statusClass}">
                    ${student.status}
                </span>
            </td>

        `;

    studentTableBody.appendChild(row);
  });
}

function filterStudents() {
  const searchInput = document.getElementById("studentSearch");

  const statusFilter = document.getElementById("studentStatusFilter");

  if (!searchInput || !statusFilter) return;

  const searchValue = searchInput.value.toLowerCase().trim();

  const selectedStatus = statusFilter.value;

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchValue) ||
      student.email.toLowerCase().includes(searchValue);

    const matchesStatus =
      selectedStatus === "All" || student.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  displayStudents(filteredStudents);
}

// ========================================
// 17. INITIALIZE APPLICATION
// ========================================

function initializeDashboard() {
  loadSavedCourses();

  displayCategories();

  displayCourses(courses);

  updateDashboardStatistics();

  createAddCourseButton();

  initializeCourseButtons();

  createCourseModal();

  createLearningAnalytics();

  displayStudents(students);

  const courseSearchInput = document.getElementById("courseSearchInput");

  const categoryFilter = document.getElementById("categoryFilter");

  const studentSearch = document.getElementById("studentSearch");

  const studentStatusFilter = document.getElementById("studentStatusFilter");

  if (courseSearchInput) {
    courseSearchInput.addEventListener("input", filterCourses);
  }

  if (categoryFilter) {
    categoryFilter.addEventListener("change", filterCourses);
  }

  if (studentSearch) {
    studentSearch.addEventListener("input", filterStudents);
  }

  if (studentStatusFilter) {
    studentStatusFilter.addEventListener("change", filterStudents);
  }

  console.log("LearnHub Smart Dashboard Initialized Successfully!");
}

// START APPLICATION

initializeDashboard();

// =============================================
// LEARNHUB - ATTENDANCE MANAGEMENT
// =============================================

// 1. DISPLAY ATTENDANCE RECORDS

function displayAttendanceRecords(recordList = attendance) {
  const tableBody = document.getElementById("attendanceTableBody");

  if (!tableBody) return;

  tableBody.innerHTML = "";

  if (recordList.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="7">No attendance records found.</td>
      </tr>
    `;
    return;
  }

  recordList.forEach((record) => {
    const student = students.find((student) => student.id === record.studentId);

    const course = courses.find((course) => course.id === record.courseId);

    if (!student) return;

    const percentage =
      record.totalClasses > 0
        ? Math.round((record.attendedClasses / record.totalClasses) * 100)
        : 0;

    const status = percentage >= 75 ? "Good" : "Low";

    const statusClass = percentage >= 75 ? "attendance-good" : "attendance-low";

    const row = document.createElement("tr");

    row.innerHTML = `
      <td>
        <strong>${student.name}</strong>
        <br>
        <small>${student.email}</small>
      </td>

      <td>${course ? course.name : "Not assigned"}</td>

      <td>${record.totalClasses}</td>

      <td>${record.attendedClasses}</td>

      <td>
        <strong>${percentage}%</strong>
        <div class="attendance-progress">
          <div style="width: ${percentage}%"></div>
        </div>
      </td>

      <td>
        <span class="attendance-badge ${statusClass}">
          ${status === "Good" ? "Good" : "Low Attendance"}
        </span>
      </td>

      <td>
        <button
          type="button"
          onclick="editAttendanceRecord(${record.id})"
        >
          Edit
        </button>
      </td>
    `;

    tableBody.appendChild(row);
  });
}

// 2. UPDATE ATTENDANCE SUMMARY

function updateAttendanceStatistics() {
  const totalRecords = attendance.length;

  const totalClasses = attendance.reduce(
    (sum, record) => sum + record.totalClasses,
    0,
  );

  const totalAttended = attendance.reduce(
    (sum, record) => sum + record.attendedClasses,
    0,
  );

  const averageAttendance =
    totalClasses > 0 ? Math.round((totalAttended / totalClasses) * 100) : 0;

  const goodAttendance = attendance.filter((record) => {
    const percentage =
      record.totalClasses > 0
        ? (record.attendedClasses / record.totalClasses) * 100
        : 0;

    return percentage >= 75;
  }).length;

  const lowAttendance = totalRecords - goodAttendance;

  document.getElementById("attendanceTotalRecords").textContent = totalRecords;

  document.getElementById("averageAttendance").textContent =
    averageAttendance + "%";

  document.getElementById("goodAttendanceCount").textContent = goodAttendance;

  document.getElementById("lowAttendanceCount").textContent = lowAttendance;

  document.getElementById("attendanceRecordCount").textContent =
    totalRecords + " Records";
}

// 3. SEARCH ATTENDANCE RECORDS

function filterAttendanceRecords() {
  const searchInput = document.getElementById("attendanceSearch");

  const filterInput = document.getElementById("attendanceFilter");

  if (!searchInput || !filterInput) return;

  const searchValue = searchInput.value.toLowerCase().trim();

  const filterValue = filterInput.value;

  const filteredRecords = attendance.filter((record) => {
    const student = students.find((student) => student.id === record.studentId);

    const course = courses.find((course) => course.id === record.courseId);

    if (!student) return false;

    const matchesSearch =
      student.name.toLowerCase().includes(searchValue) ||
      student.email.toLowerCase().includes(searchValue) ||
      (course && course.name.toLowerCase().includes(searchValue)) ||
      (!course && "not assigned".includes(searchValue));

    const percentage =
      record.totalClasses > 0
        ? (record.attendedClasses / record.totalClasses) * 100
        : 0;

    const matchesFilter =
      filterValue === "All" ||
      (filterValue === "Good" && percentage >= 75) ||
      (filterValue === "Low" && percentage < 75);

    return matchesSearch && matchesFilter;
  });

  displayAttendanceRecords(filteredRecords);
}

// 4. INITIALIZE ATTENDANCE MANAGEMENT

function initializeAttendanceManagement() {
  updateAttendanceStatistics();

  displayAttendanceRecords();

  const searchInput = document.getElementById("attendanceSearch");

  const filterInput = document.getElementById("attendanceFilter");

  if (searchInput) {
    searchInput.addEventListener("input", filterAttendanceRecords);
  }

  if (filterInput) {
    filterInput.addEventListener("change", filterAttendanceRecords);
  }
}

// INITIALIZE

initializeAttendanceManagement();

// ======================================
// LEARNHUB - CLASS MANAGEMENT
// ======================================

// 1. LOAD CLASS DATA

function loadClassData() {
  const savedClasses = localStorage.getItem("learnhub_classes");

  if (savedClasses) {
    const parsedClasses = JSON.parse(savedClasses);

    classes.splice(0, classes.length, ...parsedClasses);
  }
}

// 2. SAVE CLASS DATA

function saveClassData() {
  localStorage.setItem("learnhub_classes", JSON.stringify(classes));
}

// 3. GET CLASS STATUS

function getClassStatus(classDate) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const date = new Date(classDate + "T00:00:00");

  return date < today ? "Completed" : "Upcoming";
}

// 4. FORMAT DATE

function formatClassDate(date) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// 5. CONVERT 24-HOUR TIME TO 12-HOUR TIME

function formatClassTime(time) {
  if (!time) return "";

  const [hours, minutes] = time.split(":");

  const date = new Date();
  date.setHours(Number(hours), Number(minutes));

  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

// 6. CONVERT 12-HOUR TIME TO 24-HOUR TIME

function convertClassTime(time) {
  if (!time) return "";

  const [clock, period] = time.split(" ");
  let [hours, minutes] = clock.split(":");

  hours = Number(hours);

  if (period === "PM" && hours !== 12) {
    hours += 12;
  }

  if (period === "AM" && hours === 12) {
    hours = 0;
  }

  return `${String(hours).padStart(2, "0")}:${minutes}`;
}

// 7. DISPLAY CLASSES

function displayClasses(classList = classes) {
  const tableBody = document.getElementById("classTableBody");

  if (!tableBody) return;

  if (classList.length === 0) {
    tableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center;">
                    No classes found.
                </td>
            </tr>
        `;
    return;
  }

  tableBody.innerHTML = classList
    .map((item) => {
      const course = courses.find((course) => course.id == item.courseId);

      const status = getClassStatus(item.date);

      return `
            <tr>
                <td>${item.title}</td>

                <td>${course ? course.name : "Unknown Course"}</td>

                <td>${item.instructor}</td>

                <td>${formatClassDate(item.date)}</td>

                <td>
                    ${formatClassTime(item.startTime)}
                    -
                    ${formatClassTime(item.endTime)}
                </td>

                <td>
                    <span class="class-status-badge ${status.toLowerCase()}">
                        ${status}
                    </span>
                </td>

                <td>
                    <button class="edit-btn"
                        onclick="editClass(${item.id})">
                        Edit
                    </button>

                    <button class="delete-btn"
                        onclick="deleteClass(${item.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    })
    .join("");
}

// 8. UPDATE CLASS STATISTICS

function updateClassStatistics() {
  const total = classes.length;

  const upcoming = classes.filter(
    (item) => getClassStatus(item.date) === "Upcoming",
  ).length;

  const completed = classes.filter(
    (item) => getClassStatus(item.date) === "Completed",
  ).length;

  document.getElementById("totalClassCount").textContent = total;

  document.getElementById("upcomingClassCount").textContent = upcoming;

  document.getElementById("completedClassCount").textContent = completed;
}

// 9. FILTER CLASSES

function filterClasses() {
  const search = document.getElementById("classSearch").value.toLowerCase();

  const filter = document.getElementById("classFilter").value;

  const filteredClasses = classes.filter((item) => {
    const course = courses.find((course) => course.id == item.courseId);

    const matchesSearch =
      item.title.toLowerCase().includes(search) ||
      item.instructor.toLowerCase().includes(search) ||
      (course && course.name.toLowerCase().includes(search));

    const status = getClassStatus(item.date).toLowerCase();

    const matchesFilter = filter === "all" || status === filter;

    return matchesSearch && matchesFilter;
  });

  displayClasses(filteredClasses);
}

// 10. LOAD COURSES INTO DROPDOWN

function loadClassCourses() {
  const courseDropdown = document.getElementById("classCourse");

  if (!courseDropdown) return;

  courseDropdown.innerHTML = `
        <option value="">Select Course</option>
        ${courses
          .map(
            (course) => `
            <option value="${course.id}">
                ${course.name}
            </option>
        `,
          )
          .join("")}
    `;
}

// 11. OPEN CLASS MODAL

function openClassModal() {
  document.getElementById("classForm").reset();

  document.getElementById("classId").value = "";

  document.getElementById("classModalTitle").textContent = "Schedule New Class";

  document.getElementById("classModal").style.display = "flex";
}

// 12. CLOSE CLASS MODAL

function closeClassModal() {
  document.getElementById("classModal").style.display = "none";
}

// 13. EDIT CLASS

function editClass(id) {
  const item = classes.find((item) => item.id === id);

  if (!item) return;

  document.getElementById("classId").value = item.id;

  document.getElementById("classTitle").value = item.title;

  document.getElementById("classCourse").value = item.courseId;

  document.getElementById("classInstructor").value = item.instructor;

  document.getElementById("classDate").value = item.date;

  document.getElementById("classStartTime").value = convertClassTime(
    item.startTime,
  );

  document.getElementById("classEndTime").value = convertClassTime(
    item.endTime,
  );

  document.getElementById("classModalTitle").textContent = "Edit Class";

  document.getElementById("classModal").style.display = "flex";
}

// 14. DELETE CLASS

function deleteClass(id) {
  const confirmation = confirm("Are you sure you want to delete this class?");

  if (!confirmation) return;

  const index = classes.findIndex((item) => item.id === id);

  if (index !== -1) {
    classes.splice(index, 1);

    saveClassData();

    displayClasses();

    updateClassStatistics();
  }
}

// 15. SAVE CLASS

function saveClass(event) {
  event.preventDefault();

  const id = document.getElementById("classId").value;

  const startTime = document.getElementById("classStartTime").value;

  const endTime = document.getElementById("classEndTime").value;

  if (endTime <= startTime) {
    alert("End time must be later than start time.");
    return;
  }

  const classDetails = {
    id: id ? Number(id) : Date.now(),

    title: document.getElementById("classTitle").value.trim(),

    courseId: Number(document.getElementById("classCourse").value),

    instructor: document.getElementById("classInstructor").value.trim(),

    date: document.getElementById("classDate").value,

    startTime: formatClassTime(startTime),

    endTime: formatClassTime(endTime),
  };

  if (id) {
    const index = classes.findIndex((item) => item.id === Number(id));

    if (index !== -1) {
      classes[index] = classDetails;
    }
  } else {
    classes.push(classDetails);
  }

  saveClassData();

  displayClasses();

  updateClassStatistics();

  closeClassModal();
}

// 16. INITIALIZE CLASS MANAGEMENT

function initializeClassManagement() {
  loadClassData();

  loadClassCourses();

  displayClasses();

  updateClassStatistics();

  document.getElementById("classForm").addEventListener("submit", saveClass);
}

// START CLASS MANAGEMENT

initializeClassManagement();

// ======================================
// ASSIGNMENT COURSE DROPDOWN
// ======================================

function loadAssignmentCourses() {
  const dropdown = document.getElementById("assignmentCourse");

  if (!dropdown) return;

  dropdown.innerHTML = `
        <option value="">Select Course</option>

        ${courses
          .map(
            (course) => `
            <option value="${course.id}">
                ${course.name}
            </option>
        `,
          )
          .join("")}
    `;
}

loadAssignmentCourses();

// ======================================
// LEARNHUB - ASSIGNMENT MANAGEMENT
// ======================================

// 1. LOAD ASSIGNMENTS FROM LOCAL STORAGE

function loadAssignmentData() {
  const savedAssignments = localStorage.getItem("learnhub_assignments");

  if (savedAssignments) {
    const parsedAssignments = JSON.parse(savedAssignments);

    assignments.splice(0, assignments.length, ...parsedAssignments);
  }
}

// 2. SAVE ASSIGNMENTS

function saveAssignmentData() {
  localStorage.setItem("learnhub_assignments", JSON.stringify(assignments));
}

// 3. CHECK ASSIGNMENT STATUS

function getAssignmentDisplayStatus(item) {
  if (item.status === "Pending") {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dueDate = new Date(item.dueDate + "T00:00:00");

    if (dueDate < today) {
      return "Overdue";
    }
  }

  return item.status;
}

// 4. DISPLAY ASSIGNMENTS

function displayAssignments(assignmentList = assignments) {
  const tableBody = document.getElementById("assignmentTableBody");

  if (!tableBody) return;

  if (assignmentList.length === 0) {
    tableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center;">
                    No assignments found.
                </td>
            </tr>
        `;

    return;
  }

  tableBody.innerHTML = assignmentList
    .map((item) => {
      const course = courses.find((course) => course.id == item.courseId);

      const status = getAssignmentDisplayStatus(item);

      const formattedDate = new Date(
        item.dueDate + "T00:00:00",
      ).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

      return `
            <tr>

                <td>${item.title}</td>

                <td>${course ? course.name : "Unknown Course"}</td>

                <td>${formattedDate}</td>

                <td>
                    <span class="priority-badge ${item.priority.toLowerCase()}">
                        ${item.priority}
                    </span>
                </td>

                <td>
                    <span class="assignment-status-badge ${status.toLowerCase()}">
                        ${status}
                    </span>
                </td>

                <td>
                    ${
                      item.marks !== null && item.marks !== undefined
                        ? item.marks + "/100"
                        : "Not Graded"
                    }
                </td>

                <td>
                    <button class="edit-btn"
                        onclick="editAssignment(${item.id})">
                        Edit
                    </button>

                    <button class="delete-btn"
                        onclick="deleteAssignment(${item.id})">
                        Delete
                    </button>
                </td>

            </tr>
        `;
    })
    .join("");
}

// 5. UPDATE ASSIGNMENT STATISTICS

function updateAssignmentStatistics() {
  const total = assignments.length;

  const pending = assignments.filter(
    (item) => item.status === "Pending",
  ).length;

  const submitted = assignments.filter(
    (item) => item.status === "Submitted",
  ).length;

  const overdue = assignments.filter(
    (item) => getAssignmentDisplayStatus(item) === "Overdue",
  ).length;

  document.getElementById("assignmentTotalCount").textContent = total;

  document.getElementById("assignmentPendingCount").textContent = pending;

  document.getElementById("assignmentSubmittedCount").textContent = submitted;

  document.getElementById("assignmentOverdueCount").textContent = overdue;
}

// 6. SEARCH AND FILTER ASSIGNMENTS

function filterAssignments() {
  const search = document
    .getElementById("assignmentSearch")
    .value.toLowerCase();

  const statusFilter = document.getElementById("assignmentStatusFilter").value;

  const priorityFilter = document.getElementById(
    "assignmentPriorityFilter",
  ).value;

  const filteredAssignments = assignments.filter((item) => {
    const course = courses.find((course) => course.id == item.courseId);

    const matchesSearch =
      item.title.toLowerCase().includes(search) ||
      (course && course.name.toLowerCase().includes(search));

    const actualStatus = getAssignmentDisplayStatus(item);

    const matchesStatus =
      statusFilter === "all" ||
      item.status === statusFilter ||
      (statusFilter === "Pending" && actualStatus === "Overdue");

    const matchesPriority =
      priorityFilter === "all" || item.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  displayAssignments(filteredAssignments);
}

// 7. OPEN ADD ASSIGNMENT MODAL

function openAssignmentModal() {
  document.getElementById("assignmentForm").reset();

  document.getElementById("assignmentId").value = "";

  document.getElementById("assignmentModalTitle").textContent =
    "Add Assignment";

  document.getElementById("assignmentModal").style.display = "flex";
}

// 8. CLOSE ASSIGNMENT MODAL

function closeAssignmentModal() {
  document.getElementById("assignmentModal").style.display = "none";
}

// 9. EDIT ASSIGNMENT

function editAssignment(id) {
  const item = assignments.find((item) => item.id === id);

  if (!item) return;

  document.getElementById("assignmentId").value = item.id;

  document.getElementById("assignmentTitle").value = item.title;

  document.getElementById("assignmentCourse").value = item.courseId;

  document.getElementById("assignmentDueDate").value = item.dueDate;

  document.getElementById("assignmentPriority").value = item.priority;

  document.getElementById("assignmentStatus").value = item.status;

  document.getElementById("assignmentMarks").value = item.marks ?? "";

  document.getElementById("assignmentModalTitle").textContent =
    "Edit Assignment";

  document.getElementById("assignmentModal").style.display = "flex";
}

// 10. DELETE ASSIGNMENT

function deleteAssignment(id) {
  const confirmation = confirm(
    "Are you sure you want to delete this assignment?",
  );

  if (!confirmation) return;

  const index = assignments.findIndex((item) => item.id === id);

  if (index !== -1) {
    assignments.splice(index, 1);

    saveAssignmentData();

    displayAssignments();

    updateAssignmentStatistics();
  }
}

// 11. SAVE ASSIGNMENT

function saveAssignment(event) {
  event.preventDefault();

  const id = document.getElementById("assignmentId").value;

  const marksValue = document.getElementById("assignmentMarks").value;

  const marks = marksValue === "" ? null : Number(marksValue);

  const assignmentDetails = {
    id: id ? Number(id) : Date.now(),

    title: document.getElementById("assignmentTitle").value.trim(),

    courseId: Number(document.getElementById("assignmentCourse").value),

    dueDate: document.getElementById("assignmentDueDate").value,

    priority: document.getElementById("assignmentPriority").value,

    status: document.getElementById("assignmentStatus").value,

    marks: marks,
  };

  if (id) {
    const index = assignments.findIndex((item) => item.id === Number(id));

    if (index !== -1) {
      assignments[index] = assignmentDetails;
    }
  } else {
    assignments.push(assignmentDetails);
  }

  saveAssignmentData();

  displayAssignments();

  updateAssignmentStatistics();

  closeAssignmentModal();
}

// 12. INITIALIZE ASSIGNMENT MANAGEMENT

function initializeAssignmentManagement() {
  loadAssignmentData();

  loadAssignmentCourses();

  displayAssignments();

  updateAssignmentStatistics();

  document
    .getElementById("assignmentForm")
    .addEventListener("submit", saveAssignment);
}

// START ASSIGNMENT MANAGEMENT

initializeAssignmentManagement();

// ======================================
// LEARNHUB - ANNOUNCEMENTS MANAGEMENT
// ======================================

// 1. LOAD ANNOUNCEMENTS

function loadAnnouncementData() {
  const saved = localStorage.getItem("learnhub_announcements");

  if (saved) {
    const parsed = JSON.parse(saved);

    announcements.splice(0, announcements.length, ...parsed);
  }
}

// 2. SAVE ANNOUNCEMENTS

function saveAnnouncementData() {
  localStorage.setItem("learnhub_announcements", JSON.stringify(announcements));
}

// 3. FORMAT ANNOUNCEMENT DATE

function formatAnnouncementDate(date) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// 4. DISPLAY ANNOUNCEMENTS

function displayAnnouncements(list = announcements) {
  const container = document.getElementById("announcementList");

  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = `
            <div class="announcement-empty">
                No announcements found.
            </div>
        `;

    return;
  }

  container.innerHTML = list
    .map(
      (item) => `

        <div class="announcement-card">

            <div class="announcement-card-header">

                <div>
                    <h4>${escapeAnnouncementText(item.title)}</h4>

                    <span class="announcement-category ${item.type.toLowerCase()}">
                        ${escapeAnnouncementText(item.type)}
                    </span>
                </div>

                <span class="announcement-date">
                    ${formatAnnouncementDate(item.date)}
                </span>

            </div>

            <p>${escapeAnnouncementText(item.message)}</p>

            <div class="announcement-actions">

                <button
                    class="edit-btn"
                    onclick="editAnnouncement(${item.id})"
                >
                    Edit
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteAnnouncement(${item.id})"
                >
                    Delete
                </button>

            </div>

        </div>

    `,
    )
    .join("");
}

// 5. SAFELY DISPLAY TEXT

function escapeAnnouncementText(value) {
  const element = document.createElement("div");

  element.textContent = value ?? "";

  return element.innerHTML;
}

// 6. UPDATE STATISTICS

function updateAnnouncementStatistics() {
  document.getElementById("announcementTotalCount").textContent =
    announcements.length;

  document.getElementById("announcementAcademicCount").textContent =
    announcements.filter((item) => item.type === "Academic").length;

  document.getElementById("announcementReminderCount").textContent =
    announcements.filter((item) => item.type === "Reminder").length;

  document.getElementById("announcementAssessmentCount").textContent =
    announcements.filter((item) => item.type === "Assessment").length;
}

// 7. SEARCH AND FILTER

function filterAnnouncements() {
  const search = document
    .getElementById("announcementSearch")
    .value.toLowerCase();

  const type = document.getElementById("announcementTypeFilter").value;

  const filtered = announcements.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search) ||
      item.message.toLowerCase().includes(search);

    const matchesType = type === "all" || item.type === type;

    return matchesSearch && matchesType;
  });

  displayAnnouncements(filtered);
}

// 8. OPEN MODAL

function openAnnouncementModal() {
  document.getElementById("announcementForm").reset();

  document.getElementById("announcementId").value = "";

  document.getElementById("announcementDate").value = new Date()
    .toISOString()
    .split("T")[0];

  document.getElementById("announcementModalTitle").textContent =
    "New Announcement";

  document.getElementById("announcementModal").style.display = "flex";
}

// 9. CLOSE MODAL

function closeAnnouncementModal() {
  document.getElementById("announcementModal").style.display = "none";
}

// 10. EDIT ANNOUNCEMENT

function editAnnouncement(id) {
  const item = announcements.find((item) => item.id === id);

  if (!item) return;

  document.getElementById("announcementId").value = item.id;

  document.getElementById("announcementTitle").value = item.title;

  document.getElementById("announcementMessage").value = item.message;

  document.getElementById("announcementType").value = item.type;

  document.getElementById("announcementDate").value = item.date;

  document.getElementById("announcementModalTitle").textContent =
    "Edit Announcement";

  document.getElementById("announcementModal").style.display = "flex";
}

// 11. DELETE ANNOUNCEMENT

function deleteAnnouncement(id) {
  if (!confirm("Are you sure you want to delete this announcement?")) {
    return;
  }

  const index = announcements.findIndex((item) => item.id === id);

  if (index !== -1) {
    announcements.splice(index, 1);

    saveAnnouncementData();

    displayAnnouncements();

    updateAnnouncementStatistics();
  }
}

// 12. SAVE ANNOUNCEMENT

function saveAnnouncement(event) {
  event.preventDefault();

  const id = document.getElementById("announcementId").value;

  const announcementDetails = {
    id: id ? Number(id) : Date.now(),

    title: document.getElementById("announcementTitle").value.trim(),

    message: document.getElementById("announcementMessage").value.trim(),

    type: document.getElementById("announcementType").value,

    date: document.getElementById("announcementDate").value,
  };

  if (id) {
    const index = announcements.findIndex((item) => item.id === Number(id));

    if (index !== -1) {
      announcements[index] = announcementDetails;
    }
  } else {
    announcements.unshift(announcementDetails);
  }

  saveAnnouncementData();

  displayAnnouncements();

  updateAnnouncementStatistics();

  closeAnnouncementModal();
}

// 13. INITIALIZE ANNOUNCEMENT MANAGEMENT

function initializeAnnouncementManagement() {
  loadAnnouncementData();

  displayAnnouncements();

  updateAnnouncementStatistics();

  document
    .getElementById("announcementForm")
    .addEventListener("submit", saveAnnouncement);
}

// START ANNOUNCEMENT MANAGEMENT

initializeAnnouncementManagement();

// ======================================
// LEARNHUB - SETTINGS MANAGEMENT
// ======================================

// DEFAULT SETTINGS

const defaultLearnHubSettings = {
  profile: {
    name: "Administrator",
    email: "admin@learnhub.com",
    department: "Computer Science",
  },

  notifications: {
    assignments: true,
    classes: true,
    students: true,
  },

  preferences: {
    welcomeMessage: true,
    showAnalytics: true,
  },
};

// LOAD SETTINGS

function loadLearnHubSettings() {
  const savedSettings = localStorage.getItem("learnhub_settings");

  if (savedSettings) {
    return JSON.parse(savedSettings);
  }

  return JSON.parse(JSON.stringify(defaultLearnHubSettings));
}

// SAVE SETTINGS

function saveLearnHubSettings(settings) {
  localStorage.setItem("learnhub_settings", JSON.stringify(settings));
}

// DISPLAY SETTINGS

function displayLearnHubSettings() {
  const settings = loadLearnHubSettings();
  // UPDATE ADMIN WELCOME MESSAGE

  const adminWelcomeName = document.getElementById("adminWelcomeName");

  if (adminWelcomeName) {
    adminWelcomeName.textContent = `Welcome, ${settings.profile.name}! 👋`;
  }

  document.getElementById("adminName").value = settings.profile.name;

  document.getElementById("adminEmail").value = settings.profile.email;

  document.getElementById("adminDepartment").value =
    settings.profile.department;

  document.getElementById("assignmentNotifications").checked =
    settings.notifications.assignments;

  document.getElementById("classNotifications").checked =
    settings.notifications.classes;

  document.getElementById("studentNotifications").checked =
    settings.notifications.students;

  document.getElementById("welcomeMessage").checked =
    settings.preferences.welcomeMessage;

  document.getElementById("showAnalytics").checked =
    settings.preferences.showAnalytics;

  // APPLY SAVED DASHBOARD PREFERENCES

  const welcomeSection = document.querySelector(".welcome-section");

  if (welcomeSection) {
    welcomeSection.style.display = settings.preferences.welcomeMessage
      ? ""
      : "none";
  }

  const analyticsSection = document.getElementById("analytics");

  if (analyticsSection) {
    analyticsSection.style.display = settings.preferences.showAnalytics
      ? ""
      : "none";
  }
  // UPDATE TOPBAR PROFILE DETAILS

  const topProfileName = document.getElementById("topProfileName");
  const dropdownProfileName = document.getElementById("dropdownProfileName");

  if (topProfileName) {
    topProfileName.textContent = settings.profile.name;
  }

  if (dropdownProfileName) {
    dropdownProfileName.textContent = settings.profile.name;
  }

  // UPDATE PROFILE INITIALS

  const initials = settings.profile.name
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0))
    .join("")
    .substring(0, 2)
    .toUpperCase();

  document.querySelectorAll(".profile-avatar").forEach((avatar) => {
    avatar.textContent = initials;
  });
}

// SAVE PROFILE

function saveAdminProfile(event) {
  event.preventDefault();

  const settings = loadLearnHubSettings();

  settings.profile.name = document.getElementById("adminName").value.trim();

  settings.profile.email = document.getElementById("adminEmail").value.trim();

  settings.profile.department = document
    .getElementById("adminDepartment")
    .value.trim();

  saveLearnHubSettings(settings);

  displayLearnHubSettings();

  // Update profile name in the topbar
  const topProfileName = document.getElementById("topProfileName");
  const dropdownProfileName = document.getElementById("dropdownProfileName");

  if (topProfileName) {
    topProfileName.textContent = settings.profile.name;
  }

  if (dropdownProfileName) {
    dropdownProfileName.textContent = settings.profile.name;
  }

  // Update profile initials
  const initials = settings.profile.name
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  document.querySelectorAll(".profile-avatar").forEach((avatar) => {
    avatar.textContent = initials;
  });

  alert("Profile information saved successfully!");
}

// SAVE AND APPLY NOTIFICATION AND DASHBOARD PREFERENCES

function saveDashboardPreferences() {
  const settings = loadLearnHubSettings();

  // Notification preferences
  settings.notifications.assignments = document.getElementById(
    "assignmentNotifications",
  ).checked;

  settings.notifications.classes =
    document.getElementById("classNotifications").checked;

  settings.notifications.students = document.getElementById(
    "studentNotifications",
  ).checked;

  // Dashboard preferences
  settings.preferences.welcomeMessage =
    document.getElementById("welcomeMessage").checked;

  settings.preferences.showAnalytics =
    document.getElementById("showAnalytics").checked;

  // Save settings
  saveLearnHubSettings(settings);

  // APPLY WELCOME MESSAGE PREFERENCE
  const welcomeSection = document.querySelector(".welcome-section");

  if (welcomeSection) {
    welcomeSection.style.display = settings.preferences.welcomeMessage
      ? ""
      : "none";
  }

  // APPLY ANALYTICS PREFERENCE
  const analyticsSection = document.getElementById("analytics");

  if (analyticsSection) {
    analyticsSection.style.display = settings.preferences.showAnalytics
      ? ""
      : "none";
  }

  // Update notification center immediately
  window.dispatchEvent(new Event("learnhub:preferences-updated"));

  alert("Dashboard preferences saved successfully!");
}

// RESET SETTINGS

function resetLearnHubSettings() {
  const confirmReset = confirm("Are you sure you want to reset all settings?");

  if (!confirmReset) {
    return;
  }

  localStorage.removeItem("learnhub_settings");

  displayLearnHubSettings();

  alert("Settings have been reset successfully!");
}

// INITIALIZE SETTINGS

function initializeLearnHubSettings() {
  displayLearnHubSettings();

  document
    .getElementById("profileSettingsForm")
    .addEventListener("submit", saveAdminProfile);

  document
    .getElementById("savePreferencesBtn")
    .addEventListener("click", saveDashboardPreferences);

  document
    .getElementById("resetSettingsBtn")
    .addEventListener("click", resetLearnHubSettings);
}

// RUN SETTINGS

initializeLearnHubSettings();
// ======================================
// ADMIN PROFILE DROPDOWN
// ======================================

function initializeAdminProfile() {
  const profileTrigger = document.getElementById("profileTrigger");
  const profileDropdown = document.getElementById("profileDropdown");
  const profileMenu = document.getElementById("profileMenu");

  if (!profileTrigger || !profileDropdown || !profileMenu) {
    return;
  }

  profileTrigger.addEventListener("click", function (event) {
    event.stopPropagation();

    profileDropdown.classList.toggle("show");

    profileTrigger.setAttribute(
      "aria-expanded",
      profileDropdown.classList.contains("show"),
    );
  });

  document.addEventListener("click", function (event) {
    if (!profileMenu.contains(event.target)) {
      profileDropdown.classList.remove("show");

      profileTrigger.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      profileDropdown.classList.remove("show");

      profileTrigger.setAttribute("aria-expanded", "false");
    }
  });
}

initializeAdminProfile();
// ==========================================
// LEARNHUB - INTERACTIVE OVERVIEW STAT CARDS
// ==========================================

function initializeInteractiveStats() {
  const statCards = document.querySelectorAll(".interactive-stat");

  if (!statCards.length) return;

  function getStatDetails(type) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    switch (type) {
      case "students":
        return students.map((student) => ({
          title: student.name,
          subtitle: student.department,
        }));

      case "courses":
        return courses.map((course) => ({
          title: course.name,
          subtitle: course.instructor,
        }));

      case "assignments":
        return assignments.map((assignment) => ({
          title: assignment.title,
          subtitle: assignment.status,
        }));

      case "classes":
        return classes
          .filter((classItem) => {
            const classDate = new Date(classItem.date + "T00:00:00");
            return classDate >= today;
          })
          .map((classItem) => ({
            title: classItem.title,
            subtitle: classItem.date,
          }));

      default:
        return [];
    }
  }

  function createDetails(card, type) {
    let existing = card.querySelector(".stat-details-popup");

    if (existing) {
      existing.remove();
    }

    const details = getStatDetails(type);

    const popup = document.createElement("div");

    popup.className = "stat-details-popup";

    const heading = document.createElement("h4");

    const headings = {
      students: "Registered Students",
      courses: "Available Courses",
      assignments: "Assignments",
      classes: "Upcoming Classes",
    };

    heading.textContent = headings[type];

    popup.appendChild(heading);

    if (details.length === 0) {
      const empty = document.createElement("p");
      empty.className = "stat-empty";
      empty.textContent = "No records available.";

      popup.appendChild(empty);
    } else {
      details.forEach((item) => {
        const row = document.createElement("div");
        row.className = "stat-detail-item";

        const title = document.createElement("strong");
        title.textContent = item.title;

        const subtitle = document.createElement("span");
        subtitle.textContent = item.subtitle;

        row.appendChild(title);
        row.appendChild(subtitle);

        popup.appendChild(row);
      });
    }

    card.appendChild(popup);
  }

  statCards.forEach((card) => {
    const type = card.dataset.stat;

    createDetails(card, type);

    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", "View " + type + " details");

    card.addEventListener("mouseenter", () => {
      createDetails(card, type);
      card.classList.add("show-details");
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("show-details");
    });

    card.addEventListener("click", () => {
      const isOpen = card.classList.contains("show-details");

      statCards.forEach((otherCard) => {
        otherCard.classList.remove("show-details");
      });

      if (!isOpen) {
        card.classList.add("show-details");
      }
    });

    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        card.click();
      }

      if (event.key === "Escape") {
        card.classList.remove("show-details");
      }
    });
  });
}

initializeInteractiveStats();
// ==========================================
// LEARNHUB - STUDENT PROFILE DETAILS
// ==========================================

function initializeStudentProfiles() {
  const studentTable = document.getElementById("studentTableBody");

  if (!studentTable) return;

  // Create profile popup
  const modal = document.createElement("div");

  modal.id = "studentProfileModal";
  modal.className = "student-profile-overlay";

  modal.innerHTML = `
        <div class="student-profile-card">

            <button class="profile-close-btn" id="closeStudentProfile">
                &times;
            </button>

            <div class="profile-header">
                <div class="profile-avatar" id="profileAvatar">S</div>

                <div>
                    <h2 id="profileStudentName">Student Name</h2>
                    <p id="profileStudentId">Student ID</p>
                </div>
            </div>

            <div class="profile-status">
                <span id="profileStatus">Active</span>
            </div>

            <div class="profile-information">

                <div class="profile-info-item">
                    <span>Email Address</span>
                    <strong id="profileEmail">-</strong>
                </div>

                <div class="profile-info-item">
                    <span>Department</span>
                    <strong id="profileDepartment">-</strong>
                </div>

                <div class="profile-info-item">
                    <span>Attendance</span>
                    <strong id="profileAttendance">-</strong>
                </div>

                <div class="profile-info-item">
                    <span>Average Score</span>
                    <strong id="profileScore">-</strong>
                </div>

            </div>

            <div class="profile-courses-section">

                <h3>Enrolled Courses</h3>

                <div id="profileCourses"></div>

            </div>

        </div>
    `;

  document.body.appendChild(modal);

  // Display student details
  function openStudentProfile(student) {
    document.getElementById("profileAvatar").textContent = student.name
      .charAt(0)
      .toUpperCase();

    document.getElementById("profileStudentName").textContent = student.name;

    document.getElementById("profileStudentId").textContent =
      "Student ID: " + student.id;

    document.getElementById("profileEmail").textContent = student.email;

    document.getElementById("profileDepartment").textContent =
      student.department;

    document.getElementById("profileAttendance").textContent =
      calculateStudentAttendance(student.id) + "%";

    document.getElementById("profileScore").textContent =
      student.averageScore + "%";

    const status = document.getElementById("profileStatus");

    status.textContent = student.status;
    status.className =
      student.status === "Active" ? "active-status" : "attention-status";

    // Display enrolled courses
    const courseContainer = document.getElementById("profileCourses");

    courseContainer.innerHTML = "";

    const enrolledCourses = courses.filter((course) =>
      student.courses.includes(course.id),
    );

    if (enrolledCourses.length === 0) {
      courseContainer.innerHTML = "<p>No enrolled courses found.</p>";
    } else {
      enrolledCourses.forEach((course) => {
        const courseItem = document.createElement("div");

        courseItem.className = "profile-course-item";

        courseItem.innerHTML = `
                    <div>
                        <strong>${course.name}</strong>
                        <span>${course.instructor}</span>
                    </div>

                    <div class="profile-course-progress">
                        ${course.progress}%
                    </div>
                `;

        courseContainer.appendChild(courseItem);
      });
    }

    modal.classList.add("active");
  }

  // Click student row to open profile
  studentTable.addEventListener("click", function (event) {
    // Don't open profile when clicking an action button
    if (event.target.closest("button, a")) return;

    const row = event.target.closest("tr");

    if (!row) return;

    const student = students.find((student) =>
      row.textContent.includes(student.name),
    );

    if (student) {
      openStudentProfile(student);
    }
  });

  // Close popup
  document
    .getElementById("closeStudentProfile")
    .addEventListener("click", function () {
      modal.classList.remove("active");
    });

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      modal.classList.remove("active");
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      modal.classList.remove("active");
    }
  });
}

initializeStudentProfiles();
/// ==========================================
// LEARNHUB - PAGE SCROLL & NAVIGATION
// ==========================================

// Always start at the top when page loads or refreshes
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

window.addEventListener("load", function () {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant",
  });
});

// Sidebar navigation and active color change
const sidebarLinks = document.querySelectorAll(".sidebar-nav .nav-link");

sidebarLinks.forEach((link) => {
  link.addEventListener("click", function (event) {
    const targetId = this.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      event.preventDefault();

      // Remove active color from all sidebar links
      sidebarLinks.forEach((item) => {
        item.classList.remove("active");
      });

      // Add active color to the clicked link
      this.classList.add("active");

      // Scroll to selected section
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      // Update URL
      history.replaceState(null, "", targetId);
    }
  });
});
// ==========================================
// LEARNHUB - GLOBAL DASHBOARD SEARCH
// ==========================================

function initializeGlobalSearch() {
  const searchInput = document.getElementById("courseSearchInput");

  if (!searchInput) return;

  // Create search results container
  const resultsBox = document.createElement("div");

  resultsBox.id = "globalSearchResults";
  resultsBox.className = "global-search-results";

  document.body.appendChild(resultsBox);

  // Position results below search input
  function positionResults() {
    const rect = searchInput.getBoundingClientRect();

    resultsBox.style.top = rect.bottom + 8 + "px";
    resultsBox.style.left = rect.left + "px";
    resultsBox.style.width = rect.width + "px";
  }

  // Collect searchable records
  function getSearchResults(query) {
    const results = [];

    // Search students
    students.forEach((student) => {
      const searchableText = `
                ${student.name}
                ${student.email}
                ${student.department}
            `;

      if (searchableText.toLowerCase().includes(query)) {
        results.push({
          title: student.name,
          subtitle: student.department,
          category: "Student",
          section: "students",
        });
      }
    });

    // Search courses
    courses.forEach((course) => {
      const searchableText = `
                ${course.name}
                ${course.instructor}
                ${course.category}
            `;

      if (searchableText.toLowerCase().includes(query)) {
        results.push({
          title: course.name,
          subtitle: course.instructor,
          category: "Course",
          section: "courses",
        });
      }
    });

    // Search assignments
    assignments.forEach((assignment) => {
      const searchableText = `
                ${assignment.title}
                ${assignment.status}
                ${assignment.priority}
            `;

      if (searchableText.toLowerCase().includes(query)) {
        results.push({
          title: assignment.title,
          subtitle: assignment.status,
          category: "Assignment",
          section: "assignments",
        });
      }
    });

    // Search classes
    classes.forEach((classItem) => {
      const searchableText = `
                ${classItem.title}
                ${classItem.instructor}
            `;

      if (searchableText.toLowerCase().includes(query)) {
        results.push({
          title: classItem.title,
          subtitle: classItem.instructor,
          category: "Class",
          section: "classes",
        });
      }
    });

    // Search announcements
    announcements.forEach((announcement) => {
      const searchableText = `
                ${announcement.title || ""}
                ${announcement.message}
                ${announcement.type}
            `;

      if (searchableText.toLowerCase().includes(query)) {
        results.push({
          title: announcement.title || announcement.message,
          subtitle: announcement.type,
          category: "Announcement",
          section: "announcements",
        });
      }
    });

    return results;
  }

  // Display search results
  function displaySearchResults(query) {
    resultsBox.innerHTML = "";

    if (!query.trim()) {
      resultsBox.classList.remove("active");
      return;
    }

    const results = getSearchResults(query.toLowerCase());

    positionResults();

    // No results found
    if (results.length === 0) {
      resultsBox.innerHTML = `
                <div class="search-no-results">
                    <strong>No results found</strong>
                    <span>Try searching with another keyword.</span>
                </div>
            `;

      resultsBox.classList.add("active");
      return;
    }

    // Results heading
    const heading = document.createElement("div");

    heading.className = "search-results-heading";
    heading.textContent = `${results.length} result(s) found`;

    resultsBox.appendChild(heading);

    // Create individual results
    results.forEach((result) => {
      const item = document.createElement("button");

      item.type = "button";
      item.className = "global-search-item";

      const details = document.createElement("div");

      details.className = "global-search-details";

      const title = document.createElement("strong");
      title.textContent = result.title;

      const subtitle = document.createElement("span");
      subtitle.textContent = result.subtitle;

      details.appendChild(title);
      details.appendChild(subtitle);

      const badge = document.createElement("span");

      badge.className = "global-search-badge";
      badge.textContent = result.category;

      item.appendChild(details);
      item.appendChild(badge);

      // Navigate to the relevant section
      item.addEventListener("click", function () {
        const target = document.getElementById(result.section);

        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });

          history.replaceState(null, "", "#" + result.section);
        }

        searchInput.value = "";
        resultsBox.classList.remove("active");
      });

      resultsBox.appendChild(item);
    });

    resultsBox.classList.add("active");
  }

  // Search while typing
  searchInput.addEventListener("input", function () {
    displaySearchResults(this.value.trim());
  });

  // Close results when clicking outside
  document.addEventListener("click", function (event) {
    if (
      !searchInput.contains(event.target) &&
      !resultsBox.contains(event.target)
    ) {
      resultsBox.classList.remove("active");
    }
  });

  // Reposition results while scrolling
  window.addEventListener(
    "scroll",
    function () {
      if (resultsBox.classList.contains("active")) {
        positionResults();
      }
    },
    true,
  );

  // Reposition results when resizing
  window.addEventListener("resize", function () {
    if (resultsBox.classList.contains("active")) {
      positionResults();
    }
  });
}

// Initialize Global Search
initializeGlobalSearch();
// ==========================================
// LEARNHUB - SMART NOTIFICATION CENTER
// ==========================================

function initializeNotificationCenter() {
  const notificationButton = document.querySelector(".notification-button");

  if (!notificationButton) return;

  if (document.getElementById("notificationPanel")) return;

  const STORAGE_KEY = "learnhub_notifications";
  const DELETED_KEY = "learnhub_deleted_notifications";

  // GET NOTIFICATION PREFERENCES
  function getNotificationPreferences() {
    const settings = loadLearnHubSettings();

    return settings.notifications;
  }

  // GET DELETED NOTIFICATIONS
  function getDeletedNotifications() {
    return JSON.parse(localStorage.getItem(DELETED_KEY) || "[]");
  }

  // GENERATE NOTIFICATIONS
  function generateNotifications() {
    const generated = [];
    const preferences = getNotificationPreferences();

    // STUDENT NOTIFICATIONS
    if (preferences.students) {
      students.forEach((student) => {
        generated.push({
          id: "student-" + student.id,
          title: "Student Registered",
          message: student.name + " is registered in LearnHub.",
          type: "student",
          date: new Date().toISOString(),
        });
      });
    }

    // ASSIGNMENT NOTIFICATIONS
    if (preferences.assignments) {
      assignments
        .slice()
        .reverse()
        .forEach((assignment) => {
          if (assignment.status === "Pending") {
            generated.unshift({
              id: "assignment-" + assignment.id,
              title: "New Pending Assignment",
              message: assignment.title + " is awaiting submission.",
              type: "assignment",
              date: assignment.dueDate,
            });
          }
        });
    }

    // CLASS NOTIFICATIONS
    if (preferences.classes) {
      classes.forEach((classItem) => {
        generated.push({
          id: "class-" + classItem.id,
          title: "Scheduled Class",
          message: classItem.title + " - " + classItem.date,
          type: "class",
          date: classItem.date,
        });
      });
    }

    // ANNOUNCEMENT NOTIFICATIONS
    announcements.forEach((announcement) => {
      generated.push({
        id: "announcement-" + announcement.id,
        title: announcement.title || "New Announcement",
        message: announcement.message,
        type: "announcement",
        date: announcement.date,
      });
    });

    // REMOVE DELETED NOTIFICATIONS
    const deletedIds = getDeletedNotifications();

    return generated.filter(
      (notification) => !deletedIds.includes(notification.id),
    );
  }

  // LOAD NOTIFICATIONS
  function loadNotifications() {
    const generated = generateNotifications();

    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

    return generated.map((notification) => {
      const oldNotification = saved.find((item) => item.id === notification.id);

      return {
        ...notification,
        read: oldNotification ? oldNotification.read : false,
      };
    });
  }

  let notifications = loadNotifications();

  // SAVE NOTIFICATIONS
  function saveNotifications() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
  }

  // CREATE NOTIFICATION PANEL
  const panel = document.createElement("div");

  panel.id = "notificationPanel";
  panel.className = "notification-panel";

  panel.innerHTML = `
    <div class="notification-header">
      <div>
        <h3>Notifications</h3>
        <span id="notificationUnreadText">0 unread</span>
      </div>

      <button id="markAllNotificationsRead">
        Mark all as read
      </button>
    </div>

    <div id="notificationList"></div>
  `;

  document.body.appendChild(panel);

  // CREATE UNREAD BADGE
  let badge = document.getElementById("notificationBadge");

  if (!badge) {
    badge = document.createElement("span");
    badge.id = "notificationBadge";
    badge.className = "notification-badge";
    notificationButton.appendChild(badge);
  }

  // DISPLAY NOTIFICATIONS
  function displayNotifications() {
    const list = document.getElementById("notificationList");

    list.innerHTML = "";

    const unreadCount = notifications.filter(
      (notification) => !notification.read,
    ).length;

    badge.textContent = unreadCount;

    badge.style.display = unreadCount > 0 ? "flex" : "none";

    document.getElementById("notificationUnreadText").textContent =
      unreadCount + " unread";

    if (notifications.length === 0) {
      list.innerHTML = `
        <div class="notification-empty">
          No notifications available.
        </div>
      `;

      return;
    }

    notifications.forEach((notification) => {
      const item = document.createElement("div");

      item.className = "notification-item";

      if (!notification.read) {
        item.classList.add("unread");
      }

      const content = document.createElement("div");
      content.className = "notification-content";

      const title = document.createElement("strong");
      title.textContent = notification.title;

      const message = document.createElement("p");
      message.textContent = notification.message;

      const date = document.createElement("small");
      date.textContent = notification.date;

      content.append(title, message, date);

      const actions = document.createElement("div");
      actions.className = "notification-actions";

      // MARK AS READ
      const readButton = document.createElement("button");

      readButton.textContent = notification.read ? "Read" : "Mark read";

      readButton.addEventListener("click", function () {
        notification.read = true;

        saveNotifications();
        displayNotifications();
      });

      // DELETE NOTIFICATION
      const deleteButton = document.createElement("button");

      deleteButton.textContent = "Delete";

      deleteButton.addEventListener("click", function () {
        const deletedIds = getDeletedNotifications();

        if (!deletedIds.includes(notification.id)) {
          deletedIds.push(notification.id);
        }

        localStorage.setItem(DELETED_KEY, JSON.stringify(deletedIds));

        notifications = notifications.filter(
          (item) => item.id !== notification.id,
        );

        saveNotifications();
        displayNotifications();
      });

      actions.append(readButton, deleteButton);

      item.append(content, actions);

      list.appendChild(item);
    });
  }

  // TOGGLE NOTIFICATION PANEL
  notificationButton.addEventListener("click", function (event) {
    event.stopPropagation();

    panel.classList.toggle("active");
  });

  // CLOSE PANEL OUTSIDE CLICK
  document.addEventListener("click", function (event) {
    if (
      !panel.contains(event.target) &&
      !notificationButton.contains(event.target)
    ) {
      panel.classList.remove("active");
    }
  });

  // MARK ALL AS READ
  document
    .getElementById("markAllNotificationsRead")
    .addEventListener("click", function () {
      notifications.forEach((notification) => {
        notification.read = true;
      });

      saveNotifications();
      displayNotifications();
    });

  // INITIAL DISPLAY
  displayNotifications();
  // ==========================================
  // AUTOMATIC NOTIFICATION UPDATES
  // ==========================================

  let previousNotificationData = JSON.stringify(notifications);
  // REFRESH NOTIFICATIONS WHEN PREFERENCES CHANGE

  window.addEventListener("learnhub:preferences-updated", function () {
    notifications = loadNotifications();

    saveNotifications();

    displayNotifications();

    previousNotificationData = JSON.stringify(notifications);
  });

  setInterval(function () {
    const latestNotifications = generateNotifications();

    // Preserve existing read/unread status
    const updatedNotifications = latestNotifications.map((notification) => {
      const oldNotification = notifications.find(
        (item) => item.id === notification.id,
      );

      return {
        ...notification,
        read: oldNotification ? oldNotification.read : false,
      };
    });

    const currentNotificationData = JSON.stringify(updatedNotifications);

    // Update only when notification data changes
    if (currentNotificationData !== previousNotificationData) {
      notifications = updatedNotifications;

      previousNotificationData = currentNotificationData;

      saveNotifications();
      displayNotifications();
    }
  }, 2000);
}

// INITIALIZE NOTIFICATION CENTER
initializeNotificationCenter();

// =====================================================
// 18. COMPLETE STUDENT MANAGEMENT (CRUD + FILTERS)
// Frontend-only persistence using LocalStorage.
// =====================================================

const LEARNHUB_STUDENTS_KEY = "learnhub_students";

function loadSavedStudents() {
  try {
    const saved = localStorage.getItem(LEARNHUB_STUDENTS_KEY);
    if (!saved) return;
    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed)) {
      students.splice(0, students.length, ...parsed);
    }
  } catch (error) {
    console.error("Unable to load saved students:", error);
  }
}

function saveStudents() {
  try {
    localStorage.setItem(LEARNHUB_STUDENTS_KEY, JSON.stringify(students));
  } catch (error) {
    console.error("Unable to save students:", error);
    alert("Students could not be saved. Check browser storage space/settings.");
  }
}

function ensureStudentManagementControls() {
  const tableBody = document.getElementById("studentTableBody");
  if (!tableBody) return;

  const table = tableBody.closest("table");
  const headerRow = table?.querySelector("thead tr");
  if (
    headerRow &&
    !headerRow.querySelector('[data-student-actions-heading="true"]')
  ) {
    const heading = document.createElement("th");
    heading.textContent = "Actions";
    heading.dataset.studentActionsHeading = "true";
    headerRow.appendChild(heading);
  }

  const search = document.getElementById("studentSearch");
  const controlHost = search?.parentElement || table?.parentElement;
  if (controlHost && !document.getElementById("addStudentButton")) {
    const button = document.createElement("button");
    button.id = "addStudentButton";
    button.type = "button";
    button.className = "add-course-button";
    button.textContent = "+ Add Student";
    button.addEventListener("click", () => {
      const firebaseAddButton = document.getElementById("openAddStudentModal");

      if (firebaseAddButton) {
        firebaseAddButton.click();
      } else {
        alert("Student account form is not connected.");
      }
    });
    controlHost.appendChild(button);
  }

  if (controlHost && !document.getElementById("studentDepartmentFilter")) {
    const filter = document.createElement("select");
    filter.id = "studentDepartmentFilter";
    filter.setAttribute("aria-label", "Filter students by department");
    filter.innerHTML = '<option value="All">All Departments</option>';
    filter.addEventListener("change", filterStudents);
    controlHost.appendChild(filter);
  }
}

function refreshStudentDepartmentFilter() {
  const filter = document.getElementById("studentDepartmentFilter");
  if (!filter) return;
  const current = filter.value || "All";
  const departments = [
    ...new Set(students.map((student) => student.department).filter(Boolean)),
  ].sort();
  filter.innerHTML = '<option value="All">All Departments</option>';
  departments.forEach((department) => {
    const option = document.createElement("option");
    option.value = department;
    option.textContent = department;
    filter.appendChild(option);
  });
  filter.value = departments.includes(current) ? current : "All";
}

// Replaces the earlier table renderer with one that includes reliable IDs and actions.
function displayStudents(studentList = students) {
  const tableBody = document.getElementById("studentTableBody");
  const count = document.getElementById("studentCount");
  if (!tableBody) return;

  if (count) count.textContent = `${studentList.length} Students`;
  tableBody.innerHTML = "";

  if (!studentList.length) {
    tableBody.innerHTML =
      '<tr><td colspan="6" class="no-students">No students found.</td></tr>';
    return;
  }

  studentList.forEach((student) => {
    const row = document.createElement("tr");
    row.dataset.studentId = String(student.id);
    const statusClass =
      student.status === "Active" ? "active-status" : "attention-status";
    const safeAttendance = calculateStudentAttendance(student.id);
    const safeScore = Math.max(
      0,
      Math.min(100, Number(student.averageScore) || 0),
    );
    row.innerHTML = `
      <td><div class="student-name"><div class="student-avatar"></div><div><strong class="student-row-name"></strong><small class="student-row-email"></small></div></div></td>
      <td class="student-row-department"></td>
      <td><div class="student-progress"><div class="student-progress-bar" style="width:${safeAttendance}%"></div></div><small>${safeAttendance}%</small></td>
      <td><strong>${safeScore}%</strong></td>
      <td><span class="student-status ${statusClass}">${student.status || "Active"}</span></td>
      <td class="student-actions">
        <button type="button" class="edit-btn" data-action="edit" data-id="${student.id}">Edit</button>
        <button type="button" class="delete-btn" data-action="delete" data-id="${student.id}">Delete</button>
        <button type="button" class="edit-btn" data-action="toggle" data-id="${student.id}">${student.status === "Active" ? "Deactivate" : "Activate"}</button>
      </td>`;
    row.querySelector(".student-avatar").textContent = String(
      student.name || "?",
    )
      .charAt(0)
      .toUpperCase();
    row.querySelector(".student-row-name").textContent =
      student.name || "Unnamed";
    row.querySelector(".student-row-email").textContent = student.email || "";
    row.querySelector(".student-row-department").textContent =
      student.department || "Not specified";
    tableBody.appendChild(row);
  });
}

function filterStudents() {
  const searchValue = (document.getElementById("studentSearch")?.value || "")
    .toLowerCase()
    .trim();
  const statusValue =
    document.getElementById("studentStatusFilter")?.value || "All";
  const departmentValue =
    document.getElementById("studentDepartmentFilter")?.value || "All";
  const filtered = students.filter((student) => {
    const searchable =
      `${student.name || ""} ${student.email || ""} ${student.department || ""}`.toLowerCase();
    return (
      searchable.includes(searchValue) &&
      (statusValue === "All" || student.status === statusValue) &&
      (departmentValue === "All" || student.department === departmentValue)
    );
  });
  displayStudents(filtered);
}

function createStudentModal() {
  if (document.getElementById("studentFormModal")) return;
  const modal = document.createElement("div");
  modal.id = "studentFormModal";
  modal.className = "course-modal";
  modal.innerHTML = `
    <div class="course-modal-content">
      <div class="course-modal-header"><h2 id="studentFormTitle">Add Student</h2><button type="button" id="closeStudentForm" class="close-modal-button">×</button></div>
      <form id="studentForm">
        <input type="hidden" id="studentFormId">
        <div class="form-group"><label for="studentFormName">Full name</label><input id="studentFormName" type="text" maxlength="80" required></div>
        <div class="form-group"><label for="studentFormEmail">Email</label><input id="studentFormEmail" type="email" maxlength="120" required></div>
        <div class="form-group"><label for="studentFormDepartment">Department</label><input id="studentFormDepartment" type="text" maxlength="80" required></div>
        <div class="form-group"><label for="studentFormScore">Average score (%)</label><input id="studentFormScore" type="number" min="0" max="100" value="0" required></div>
        <div class="form-group"><label for="studentFormStatus">Status</label><select id="studentFormStatus"><option>Active</option><option>Inactive</option></select></div>
        <div class="course-form-actions"><button type="button" id="cancelStudentForm" class="cancel-course-button">Cancel</button><button type="submit" class="save-course-button">Save Student</button></div>
      </form>
    </div>`;
  document.body.appendChild(modal);
  document
    .getElementById("closeStudentForm")
    .addEventListener("click", closeStudentForm);
  document
    .getElementById("cancelStudentForm")
    .addEventListener("click", closeStudentForm);
  document
    .getElementById("studentForm")
    .addEventListener("submit", saveStudentForm);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeStudentForm();
  });
}

function openStudentForm(studentId = null) {
  createStudentModal();

  const form = document.getElementById("studentForm");
  form.reset();

  document.getElementById("studentFormId").value = "";

  document.getElementById("studentFormTitle").textContent =
    studentId === null ? "Add Student" : "Edit Student";

  if (studentId !== null) {
    const student = students.find(
      (item) => String(item.id) === String(studentId),
    );

    if (!student) return;

    document.getElementById("studentFormId").value = student.id;
    document.getElementById("studentFormName").value = student.name || "";
    document.getElementById("studentFormEmail").value = student.email || "";
    document.getElementById("studentFormDepartment").value =
      student.department || "";

    document.getElementById("studentFormScore").value =
      student.averageScore ?? 0;

    document.getElementById("studentFormStatus").value =
      student.status || "Active";
  }

  document.getElementById("studentFormModal").style.display = "flex";
}

function closeStudentForm() {
  const modal = document.getElementById("studentFormModal");
  if (modal) modal.style.display = "none";
}

function saveStudentForm(event) {
  event.preventDefault();

  const idValue = document.getElementById("studentFormId").value;
  const name = document.getElementById("studentFormName").value.trim();
  const email = document
    .getElementById("studentFormEmail")
    .value.trim()
    .toLowerCase();
  const department = document
    .getElementById("studentFormDepartment")
    .value.trim();
  const scoreValue = Number(document.getElementById("studentFormScore").value);
  const status = document.getElementById("studentFormStatus").value;

  if (!name || !email || !department) {
    alert("Please complete all required fields.");
    return;
  }

  if (!Number.isFinite(scoreValue) || scoreValue < 0 || scoreValue > 100) {
    alert("Average score must be between 0 and 100.");
    return;
  }

  const duplicate = students.some(
    (item) =>
      item.email?.toLowerCase() === email && String(item.id) !== idValue,
  );

  if (duplicate) {
    alert("A student with this email already exists.");
    return;
  }

  if (idValue) {
    // UPDATE EXISTING STUDENT
    const existing = students.find((item) => String(item.id) === idValue);

    if (!existing) return;

    Object.assign(existing, {
      name,
      email,
      department,
      averageScore: scoreValue,
      status,
    });
  } else {
    // ADD NEW STUDENT
    const nextId =
      Math.max(200, ...students.map((item) => Number(item.id) || 0)) + 1;

    students.push({
      id: nextId,
      name,
      email,
      department,
      courses: [],
      averageScore: scoreValue,
      status,
    });

    // Create default attendance record
    attendance.push({
      id: Date.now(),
      studentId: nextId,
      courseId: null,
      totalClasses: 0,
      attendedClasses: 0,
    });

    localStorage.setItem("learnhub_attendance", JSON.stringify(attendance));
  }

  // Save and refresh student management
  saveStudents();
  refreshStudentManagement();

  // Refresh attendance management
  displayAttendanceRecords();
  updateAttendanceStatistics();

  // Refresh student performance
  updateStudentPerformance();

  closeStudentForm();
}
function deleteStudent(studentId) {
  const student = students.find(
    (item) => String(item.id) === String(studentId),
  );
  if (!student) return;
  if (
    !confirm(
      `Delete ${student.name}? This also removes the student from the local student list.`,
    )
  )
    return;
  const index = students.findIndex(
    (item) => String(item.id) === String(studentId),
  );
  students.splice(index, 1);
  // Remove matching attendance records so the attendance view does not show orphan rows.
  if (Array.isArray(attendance)) {
    for (let i = attendance.length - 1; i >= 0; i--) {
      if (String(attendance[i].studentId) === String(studentId))
        attendance.splice(i, 1);
    }
    try {
      localStorage.setItem("learnhub_attendance", JSON.stringify(attendance));
    } catch (error) {
      console.warn(error);
    }
  }
  saveStudents();
  refreshStudentManagement();
}

function toggleStudentStatus(studentId) {
  const student = students.find(
    (item) => String(item.id) === String(studentId),
  );
  if (!student) return;
  student.status = student.status === "Active" ? "Inactive" : "Active";
  saveStudents();
  refreshStudentManagement();
}

function refreshStudentManagement() {
  ensureStudentManagementControls();
  refreshStudentDepartmentFilter();
  filterStudents();
  updateDashboardStatistics();
}

// ==========================================
// UPDATE OVERALL STUDENT PERFORMANCE
// ==========================================

function updateStudentPerformance() {
  const scoreElement = document.getElementById("averageScore");
  const progressBar = document.querySelector(".goal-progress-bar");

  if (!scoreElement) return;

  if (students.length === 0) {
    scoreElement.textContent = "0%";

    if (progressBar) {
      progressBar.style.width = "0%";
    }

    return;
  }

  const totalScore = students.reduce((total, student) => {
    return total + (Number(student.averageScore) || 0);
  }, 0);

  const average = totalScore / students.length;
  const percentage = average.toFixed(1);

  scoreElement.textContent = percentage + "%";

  if (progressBar) {
    progressBar.style.width = percentage + "%";
  }
}

function initializeCompleteStudentManagement() {
  loadSavedStudents();
  updateStudentPerformance();
  ensureStudentManagementControls();
  refreshStudentDepartmentFilter();
  displayStudents(students);
  const search = document.getElementById("studentSearch");
  const status = document.getElementById("studentStatusFilter");
  if (search && !search.dataset.studentCrudBound) {
    search.addEventListener("input", filterStudents);
    search.dataset.studentCrudBound = "true";
  }
  if (status && !status.dataset.studentCrudBound) {
    status.addEventListener("change", filterStudents);
    status.dataset.studentCrudBound = "true";
  }
  const tableBody = document.getElementById("studentTableBody");
  if (tableBody && !tableBody.dataset.studentCrudBound) {
    tableBody.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      const { action, id } = button.dataset;
      if (action === "edit") openStudentForm(id);
      if (action === "delete") deleteStudent(id);
      if (action === "toggle") toggleStudentStatus(id);
    });
    tableBody.dataset.studentCrudBound = "true";
  }
  createStudentModal();
  updateDashboardStatistics();
}

// Run after the existing dashboard modules have initialized.
if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeCompleteStudentManagement,
    { once: true },
  );
} else {
  initializeCompleteStudentManagement();
}

// ==========================================
// LEARNHUB - ADMIN HELP CENTRE
// ==========================================

function initializeAdminHelpCentre() {
  const helpButton = document.getElementById("adminHelpButton");

  if (!helpButton) return;

  // Create Help Centre popup
  const helpModal = document.createElement("div");

  helpModal.id = "adminHelpModal";
  helpModal.className = "help-centre-overlay";

  helpModal.innerHTML = `
    <div class="help-centre-card">

      <button class="help-close-btn" id="closeAdminHelp">
        &times;
      </button>

      <div class="help-centre-header">
        <div class="help-icon">ⓘ</div>
        <div>
          <h2>LearnHub Help Centre</h2>
          <p>Everything you need to manage your learning platform.</p>
        </div>
      </div>

      <div class="help-centre-content">

        <div class="help-item">
          <h3>📊 Dashboard Overview</h3>
          <p>View total students, courses, assignments and upcoming classes.
          Click the statistics cards to see more details.</p>
        </div>

        <div class="help-item">
          <h3>👨‍🎓 Student Management</h3>
          <p>Add new students, update student information, search records
          and manage student accounts.</p>
        </div>

        <div class="help-item">
          <h3>📚 Course Management</h3>
          <p>Create courses, edit course details, delete courses
          and filter courses by category.</p>
        </div>

        <div class="help-item">
          <h3>📝 Assignment Management</h3>
          <p>Create assignments, select courses, update assignment details
          and manage existing assignments.</p>
        </div>

        <div class="help-item">
          <h3>📅 Classes & Attendance</h3>
          <p>Schedule classes, manage class information and record
          student attendance.</p>
        </div>

        <div class="help-item">
          <h3>📢 Announcements</h3>
          <p>Publish announcements to share important updates
          with students.</p>
        </div>

        <div class="help-item">
          <h3>⚙️ Settings</h3>
          <p>Update your administrator profile and manage notification
          and dashboard preferences.</p>
        </div>

        <div class="help-item">
          <h3>📈 Analytics</h3>
          <p>Monitor learning activity, student performance
          and overall platform progress.</p>
        </div>

      </div>

      <div class="help-centre-footer">
        <p>LearnHub – Smart Learning Management System</p>
      </div>

    </div>
  `;

  document.body.appendChild(helpModal);

  // Open Help Centre
  helpButton.addEventListener("click", () => {
    helpModal.classList.add("active");
  });

  // Close Help Centre
  document.getElementById("closeAdminHelp").addEventListener("click", () => {
    helpModal.classList.remove("active");
  });

  // Close when clicking outside
  helpModal.addEventListener("click", (event) => {
    if (event.target === helpModal) {
      helpModal.classList.remove("active");
    }
  });

  // Close using Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      helpModal.classList.remove("active");
    }
  });
}

initializeAdminHelpCentre();

// Calculate attendance percentage automatically for each student
function calculateStudentAttendance(studentId) {
  const studentRecords = attendance.filter(
    (record) => String(record.studentId) === String(studentId),
  );

  const totalClasses = studentRecords.reduce(
    (sum, record) => sum + (Number(record.totalClasses) || 0),
    0,
  );

  const attendedClasses = studentRecords.reduce(
    (sum, record) => sum + (Number(record.attendedClasses) || 0),
    0,
  );

  if (totalClasses === 0) return 0;

  return Math.round((attendedClasses / totalClasses) * 100);
}
// EDIT ATTENDANCE RECORD
function editAttendanceRecord(recordId) {
  const record = attendance.find(
    (item) => String(item.id) === String(recordId),
  );

  if (!record) return;

  const totalClasses = prompt("Enter total classes:", record.totalClasses);

  if (totalClasses === null) return;

  const attendedClasses = prompt(
    "Enter attended classes:",
    record.attendedClasses,
  );

  if (attendedClasses === null) return;

  const total = Number(totalClasses);
  const attended = Number(attendedClasses);

  if (
    !Number.isInteger(total) ||
    !Number.isInteger(attended) ||
    total < 0 ||
    attended < 0 ||
    attended > total
  ) {
    alert("Please enter valid attendance numbers.");
    return;
  }

  record.totalClasses = total;
  record.attendedClasses = attended;

  localStorage.setItem("learnhub_attendance", JSON.stringify(attendance));

  displayAttendanceRecords();
  updateAttendanceStatistics();
  displayStudents(students);

  alert("Attendance updated successfully!");
}

// LOAD SAVED ATTENDANCE DATA AND SYNC ALL STUDENTS
function loadAttendanceData() {
  const savedAttendance = localStorage.getItem("learnhub_attendance");

  if (savedAttendance) {
    try {
      const parsedAttendance = JSON.parse(savedAttendance);

      if (Array.isArray(parsedAttendance)) {
        attendance.splice(0, attendance.length, ...parsedAttendance);
      }
    } catch (error) {
      console.error("Unable to load saved attendance:", error);
    }
  }

  // Create an attendance record for every student who does not have one
  students.forEach((student) => {
    const existingRecord = attendance.find(
      (record) => String(record.studentId) === String(student.id),
    );

    if (!existingRecord) {
      attendance.push({
        id: Date.now() + Math.floor(Math.random() * 1000),
        studentId: student.id,
        courseId: null,
        totalClasses: 0,
        attendedClasses: 0,
      });
    }
  });

  // Save the updated attendance records
  localStorage.setItem("learnhub_attendance", JSON.stringify(attendance));
}

// LOAD AND REFRESH ATTENDANCE
loadAttendanceData();

displayAttendanceRecords();
updateAttendanceStatistics();
displayStudents(students);
