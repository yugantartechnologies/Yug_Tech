import React from "react";
import CoursePageTemplate from "../components/CoursePageTemplate";
import {
  DevicePhoneMobileIcon,
  CpuChipIcon,
  ComputerDesktopIcon,
  ShoppingBagIcon,
} from "@heroicons/react/24/solid";

const faqItems = [
  {
    question: "What technologies are covered in mobile app development course?",
    answer: "The course covers React Native, Flutter, app architecture, APIs, and deployment process.",
  },
  {
    question: "Will I build real mobile apps during training?",
    answer: "Yes, students build practical app modules and live project components.",
  },
  {
    question: "Do you provide internship after mobile app training?",
    answer: "Yes, students can apply for internship opportunities after completing the program.",
  },
];

const course = {
  title: "Mobile App Development",
  description: "Build native and cross-platform mobile applications using React Native and Flutter.",
  icon: <DevicePhoneMobileIcon className="w-16 h-16" />,
  duration: "5 Months",
  mode: "Online/Offline",
  features: [
    "React Native",
    "Flutter Development",
    "App Architecture",
    "State Management",
    "API Integration",
    "App Store Deployment",
  ],
  syllabus: [
    "Mobile App Fundamentals",
    "React Native Development",
    "Flutter Framework",
    "State Management",
    "API Integration",
    "Database Integration",
    "App Testing and Debugging",
    "App Store Deployment",
  ],
  prerequisites: "Basic programming knowledge",
  technologies: [
    { name: "React Native", icon: "https://cdn.worldvectorlogo.com/logos/react-2.svg", color: "#61DAFB" },
    { name: "Flutter", icon: "https://cdn.worldvectorlogo.com/logos/flutter.svg", color: "#02569B" },
    { name: "Dart", icon: "https://cdn.worldvectorlogo.com/logos/dart.svg", color: "#00B4AB" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", color: "#F7DF1E" },
    { name: "Firebase", icon: "https://cdn.worldvectorlogo.com/logos/firebase-1.svg", color: "#FFCA28" },
    { name: "SQLite", icon: "https://cdn.worldvectorlogo.com/logos/sqlite.svg", color: "#003B57" },
  ],
  careerOpportunities: [
    { title: "Mobile App Developer", description: "Develop mobile applications for iOS and Android.", icon: <DevicePhoneMobileIcon className="w-8 h-8" /> },
    { title: "React Native Developer", description: "Build cross-platform apps with React Native.", icon: <CpuChipIcon className="w-8 h-8" /> },
    { title: "Flutter Developer", description: "Create beautiful apps with Flutter framework.", icon: <ComputerDesktopIcon className="w-8 h-8" /> },
    { title: "App Store Specialist", description: "Manage app deployment and store optimization.", icon: <ShoppingBagIcon className="w-8 h-8" /> },
  ],
  stats: [
    { label: "Duration", value: "5 Months" },
    { label: "Mode", value: "Online/Offline" },
    { label: "Students Enrolled", value: "300+" },
  ],
};

export default function MobileAppCourse() {
  return (
    <CoursePageTemplate
      course={course}
      subtitle="Master Mobile App Development"
      bgImage="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1600&auto=format&fit=crop"
      faqItems={faqItems}
      faqSchemaId="mobile-course-faq-schema"
    />
  );
}
