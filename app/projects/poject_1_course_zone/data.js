"use client"
import {
  FaJava,
  FaCode,
  FaPython,
  FaReact,
  FaPhp,
  FaCloudDownloadAlt,
  FaServer,
  FaDatabase,
  FaMobileAlt,
  FaAws,
} from 'react-icons/fa';

// 1. Courses Array
 export const courses = [
  {
    id: "java",
    title: "Java Full Stack",
    icon: <FaJava color="#197316" />,
    duration: "6 months",
    level: "Advanced",
  },
  {
    id: "dsa",
    title: "Advanced Data Structure - DSA",
    icon: <FaCode color="#facc15" />,
    duration: "4 months",
    level: "Intermediate",
  },
  {
    id: "python",
    title: "Python Full Stack",
    icon: <FaPython color="#38bdf8" />,
    duration: "5 months",
    level: "Advanced",
  },
  {
    id: "mern",
    title: "MERN Full Stack",
    icon: <FaReact color="#22c55e" />,
    duration: "6 months",
    level: "Advanced",
  },
  {
    id: "php",
    title: "PHP Full Stack",
    icon: <FaPhp color="#3855f7" />,
    duration: "4 months",
    level: "Intermediate",
  },
  {
    id: "client-fetch",
    title: "Fetch Data (Client-side)",
    icon: <FaCloudDownloadAlt color="#eab308" />,
    duration: "2 weeks",
    level: "Beginner",
  },
  {
    id: "server-fetch",
    title: "Fetch Data (Server-side)",
    icon: <FaServer color="#ec4899" />,
    duration: "2 weeks",
    level: "Beginner",
  },
  {
    id: "sql",
    title: "SQL & Database Systems",
    icon: <FaDatabase color="#6b7280" />,
    duration: "3 months",
    level: "Intermediate",
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    icon: <FaMobileAlt color="#4ade80" />,
    duration: "4 months",
    level: "Advanced",
  },
  {
    id: "cloud",
    title: "Cloud Computing with AWS",
    icon: <FaAws color="#f97316" />,
    duration: "3 months",
    level: "Advanced",
  },
];

// 2. Projects Array (linked by courseId)
export const courseDetails = [
  // Java Projects
  { id: 101, courseId: "java", title: "E-Commerce Website", duration: "4 weeks", difficulty: "Intermediate" },
  { id: 102, courseId: "java", title: "Online Banking System", duration: "5 weeks", difficulty: "Advanced" },
  { id: 103, courseId: "java", title: "Job Portal", duration: "3 weeks", difficulty: "Intermediate" },

  // DSA Projects
  { id: 201, courseId: "dsa", title: "File Compression Tool", duration: "2 weeks", difficulty: "Advanced" },
  { id: 202, courseId: "dsa", title: "Data Caching System", duration: "2.5 weeks", difficulty: "Intermediate" },
  { id: 203, courseId: "dsa", title: "Memory Management Simulator", duration: "3 weeks", difficulty: "Advanced" },

  // Python Projects
  { id: 301, courseId: "python", title: "AI Chatbot", duration: "4 weeks", difficulty: "Advanced" },
  { id: 302, courseId: "python", title: "Blog Website with Django", duration: "3 weeks", difficulty: "Intermediate" },

  // MERN Projects
  { id: 401, courseId: "mern", title: "Social Media App", duration: "5 weeks", difficulty: "Advanced" },
  { id: 402, courseId: "mern", title: "Project Management Tool", duration: "4 weeks", difficulty: "Intermediate" },

  // PHP Projects
  { id: 501, courseId: "php", title: "Hospital Management System", duration: "3.5 weeks", difficulty: "Intermediate" },
  { id: 502, courseId: "php", title: "Inventory Management", duration: "3 weeks", difficulty: "Beginner" },

  // Client Fetch
  { id: 601, courseId: "client-fetch", title: "Public API Weather App", duration: "1.5 weeks", difficulty: "Beginner" },

  // Server Fetch
  { id: 701, courseId: "server-fetch", title: "Server-side Data Sync App", duration: "2.5 weeks", difficulty: "Intermediate" },

  // SQL
  { id: 801, courseId: "sql", title: "Database Design for CRM", duration: "2 weeks", difficulty: "Intermediate" },
  { id: 802, courseId: "sql", title: "Data Analytics Dashboard", duration: "3 weeks", difficulty: "Advanced" },

  // Mobile
  { id: 901, courseId: "mobile", title: "Food Delivery App", duration: "4 weeks", difficulty: "Advanced" },
  { id: 902, courseId: "mobile", title: "Fitness Tracker App", duration: "3 weeks", difficulty: "Intermediate" },

  // Cloud
  { id: 1001, courseId: "cloud", title: "AWS EC2 Deployment Project", duration: "2 weeks", difficulty: "Intermediate" },
  { id: 1002, courseId: "cloud", title: "S3 File Storage System", duration: "1.5 weeks", difficulty: "Beginner" },
];
