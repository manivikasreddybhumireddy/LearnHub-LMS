// ======================================
// LEARNHUB - INITIAL DATA MANAGEMENT
// ======================================

// 1. COURSES DATA

const courses = [
  {
    id: 101,
    name: "Python Full Stack",
    instructor: "John Anderson",
    category: "Programming",
    duration: 60,
    progress: 75,
    rating: 4.8,
    status: "In Progress",
    image: "PY",
  },

  {
    id: 102,
    name: "JavaScript Mastery",
    instructor: "Sarah Williams",
    category: "Web Development",
    duration: 45,
    progress: 45,
    rating: 4.6,
    status: "In Progress",
    image: "JS",
  },

  {
    id: 103,
    name: "MySQL Database",
    instructor: "Michael Scott",
    category: "Database",
    duration: 30,
    progress: 90,
    rating: 4.9,
    status: "In Progress",
    image: "DB",
  },

  {
    id: 104,
    name: "HTML and CSS",
    instructor: "David Miller",
    category: "Web Development",
    duration: 25,
    progress: 100,
    rating: 4.7,
    status: "Completed",
    image: "HC",
  },

  {
    id: 105,
    name: "Data Structures",
    instructor: "Robert Smith",
    category: "Programming",
    duration: 50,
    progress: 20,
    rating: 4.5,
    status: "In Progress",
    image: "DS",
  },
];

// =========================================
// STUDENTS DATA
// =========================================

const students = [
  {
    id: 201,
    name: "Manivikas",
    email: "manivikas@example.com",
    department: "Computer Science",
    courses: [101, 102, 103],
    attendance: 92,
    averageScore: 88,
    status: "Active",
  },

  {
    id: 202,
    name: "Charan",
    email: "charan@example.com",
    department: "Computer Science",
    courses: [101, 104],
    attendance: 85,
    averageScore: 82,
    status: "Active",
  },

  {
    id: 203,
    name: "Sundhar",
    email: "sundhar@example.com",
    department: "Information Technology",
    courses: [102, 103, 105],
    attendance: 78,
    averageScore: 91,
    status: "Active",
  },

  {
    id: 204,
    name: "Vishnu",
    email: "vishnu@example.com",
    department: "Computer Science",
    courses: [101, 105],
    attendance: 68,
    averageScore: 65,
    status: "Needs Attention",
  },

  {
    id: 205,
    name: "Abhi",
    email: "abhi@example.com",
    department: "Information Technology",
    courses: [102, 104],
    attendance: 89,
    averageScore: 86,
    status: "Active",
  },

  {
    id: 206,
    name: "Ananyu",
    email: "ananyu@example.com",
    department: "Computer Science",
    courses: [101, 103, 105],
    attendance: 95,
    averageScore: 94,
    status: "Active",
  },
];

// 3. ASSIGNMENTS DATA

const assignments = [
  {
    id: 301,
    title: "Python Mini Project",
    courseId: 101,
    dueDate: "2026-12-17",
    priority: "High",
    status: "Pending",
    marks: null,
  },

  {
    id: 302,
    title: "JavaScript DOM Exercises",
    courseId: 102,
    dueDate: "2026-12-19",
    priority: "Medium",
    status: "Pending",
    marks: null,
  },

  {
    id: 303,
    title: "MySQL Database Assignment",
    courseId: 103,
    dueDate: "2026-12-21",
    priority: "Low",
    status: "Submitted",
    marks: null,
  },

  {
    id: 304,
    title: "HTML Portfolio",
    courseId: 104,
    dueDate: "2026-12-10",
    priority: "Medium",
    status: "Completed",
    marks: 95,
  },
];

// 4. ANNOUNCEMENTS DATA

const announcements = [
  {
    id: 401,
    title: "New Python Practice Session",
    message: "A new Python practice session is available.",
    date: "2026-12-15",
    type: "Academic",
  },

  {
    id: 402,
    title: "Assignment Submission Reminder",
    message: "Complete your pending assignments before their deadlines.",
    date: "2026-12-15",
    type: "Reminder",
  },

  {
    id: 403,
    title: "Weekly Assessment",
    message: "Your weekly assessment schedule has been published.",
    date: "2026-12-14",
    type: "Assessment",
  },
];

// 5. UPCOMING CLASSES DATA

const classes = [
  {
    id: 501,
    title: "Python Advanced Concepts",
    courseId: 101,
    date: "2026-12-16",
    startTime: "10:00 AM",
    endTime: "11:30 AM",
    instructor: "John Anderson",
  },

  {
    id: 502,
    title: "JavaScript DOM Manipulation",
    courseId: 102,
    date: "2026-12-17",
    startTime: "02:00 PM",
    endTime: "03:30 PM",
    instructor: "Sarah Williams",
  },

  {
    id: 503,
    title: "MySQL Practice Session",
    courseId: 103,
    date: "2026-12-18",
    startTime: "11:00 AM",
    endTime: "12:00 PM",
    instructor: "Michael Scott",
  },
];

// 6. ATTENDANCE DATA

const attendance = [
  {
    id: 601,
    studentId: 201,
    courseId: 101,
    totalClasses: 20,
    attendedClasses: 19,
  },
  {
    id: 602,
    studentId: 202,
    courseId: 101,
    totalClasses: 20,
    attendedClasses: 17,
  },
  {
    id: 603,
    studentId: 203,
    courseId: 102,
    totalClasses: 20,
    attendedClasses: 16,
  },
  {
    id: 604,
    studentId: 204,
    courseId: 105,
    totalClasses: 20,
    attendedClasses: 13,
  },
  {
    id: 605,
    studentId: 205,
    courseId: 103,
    totalClasses: 20,
    attendedClasses: 18,
  },
  {
    id: 606,
    studentId: 206,
    courseId: 104,
    totalClasses: 20,
    attendedClasses: 15,
  },
];

// 7. NOTIFICATIONS DATA

const notifications = [
  {
    id: 701,
    title: "Assignment Deadline",
    message: "Python Mini Project is due soon.",
    type: "Warning",
    isRead: false,
  },

  {
    id: 702,
    title: "Course Progress",
    message: "You have completed 90% of MySQL Database.",
    type: "Success",
    isRead: false,
  },

  {
    id: 703,
    title: "New Announcement",
    message: "A new weekly assessment has been announced.",
    type: "Information",
    isRead: true,
  },
];

// 8. LEARNING ACTIVITY DATA

const learningActivity = [
  {
    day: "Monday",
    hours: 2,
  },

  {
    day: "Tuesday",
    hours: 3,
  },

  {
    day: "Wednesday",
    hours: 1.5,
  },

  {
    day: "Thursday",
    hours: 4,
  },

  {
    day: "Friday",
    hours: 2.5,
  },

  {
    day: "Saturday",
    hours: 3.5,
  },

  {
    day: "Sunday",
    hours: 1,
  },
];

// ======================================
// END OF INITIAL DATA
// ======================================
