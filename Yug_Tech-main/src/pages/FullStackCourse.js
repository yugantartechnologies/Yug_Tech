import React from "react";
import CoursePageTemplate from "../components/CoursePageTemplate";
import {
  CodeBracketIcon,
  CpuChipIcon,
  ComputerDesktopIcon,
  DevicePhoneMobileIcon,
} from "@heroicons/react/24/solid";

const faqItems = [
  {
    question: "How long is MERN stack course?",
    answer: "The MERN stack course usually takes 6 months including live projects.",
  },
  {
    question: "What projects are included in MERN stack training?",
    answer:
      "Students build real-world projects like admin panels, authentication systems, APIs, and full stack web apps.",
  },
  {
    question: "Do you provide internship?",
    answer: "Yes, students get internship opportunities with real projects.",
  },
];

const course = {
  title: "Full Stack Development (MERN)",
  description:
    "Master MongoDB, Express, React, and Node.js to build modern web applications from scratch.",
  icon: <CodeBracketIcon className="w-16 h-16" />,
  duration: "3 Months",
  features: [
    "React.js & Redux",
    "Node.js & Express",
    "MongoDB Database",
    "RESTful APIs",
    "Authentication & Authorization",
    "Deployment & DevOps",
  ],
  syllabus: [
    "HTML, CSS, JavaScript Fundamentals",
    "React.js Advanced Concepts",
    "Node.js and Express Framework",
    "MongoDB Database Design",
    "API Development and Integration",
    "Authentication and Security",
    "Deployment with AWS / Vercel",
    "Project Work and Portfolio",
  ],
  prerequisites: "Basic knowledge of programming and HTML/CSS",
  technologies: [
    { name: "HTML5", icon: "https://cdn.worldvectorlogo.com/logos/html-1.svg" },
    { name: "CSS3", icon: "https://cdn.worldvectorlogo.com/logos/css-3.svg" },
    { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "React", icon: "https://cdn.worldvectorlogo.com/logos/react-2.svg" },
    { name: "Node.js", icon: "https://cdn.worldvectorlogo.com/logos/nodejs-icon.svg" },
    { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
    { name: "MongoDB", icon: "https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg" },
  ],
  careerOpportunities: [
    {
      title: "Full Stack Developer",
      description: "Build complete web applications from frontend to backend.",
      icon: <CodeBracketIcon className="w-8 h-8" />,
    },
    {
      title: "MERN Stack Developer",
      description: "Specialize in MongoDB, Express, React, and Node.js stack.",
      icon: <CpuChipIcon className="w-8 h-8" />,
    },
    {
      title: "Web Application Developer",
      description: "Create dynamic and responsive web applications.",
      icon: <ComputerDesktopIcon className="w-8 h-8" />,
    },
    {
      title: "Backend Developer",
      description: "Focus on server-side development and APIs.",
      icon: <DevicePhoneMobileIcon className="w-8 h-8" />,
    },
  ],
  stats: [
    { label: "Duration", value: "3 Months" },
    { label: "Mode", value: "Online / Offline" },
    { label: "Students Enrolled", value: "500+" },
  ],
};

export default function FullStackCourse() {
  return (
    <CoursePageTemplate
      course={course}
      subtitle="Master Full Stack Development"
      bgImage="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1600&auto=format&fit=crop"
      faqItems={faqItems}
      faqSchemaId="mern-course-faq-schema"
    />
  );
}
