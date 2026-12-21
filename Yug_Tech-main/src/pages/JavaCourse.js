import React from "react";
import CoursePageTemplate from "../components/CoursePageTemplate";
import {
  CodeBracketIcon,
  CpuChipIcon,
  ComputerDesktopIcon,
  BuildingOfficeIcon,
} from "@heroicons/react/24/solid";

const faqItems = [
  {
    question: "What does the Java Full Stack course cover?",
    answer: "The course covers Core Java, Spring Boot, Hibernate, microservices, and full stack project development.",
  },
  {
    question: "Is Java Full Stack training practical?",
    answer: "Yes, the program includes practical coding exercises and real project-based implementation.",
  },
  {
    question: "Do you provide internship opportunities?",
    answer: "Yes, students can access internship opportunities after course completion.",
  },
];

const course = {
  title: "Java Full Stack",
  description: "Comprehensive Java training with Spring Boot, Hibernate, and modern Java technologies.",
  icon: <CodeBracketIcon className="w-16 h-16" />,
  duration: "3 Months",
  mode: "Online/Offline",
  features: [
    "Core Java & Advanced Java",
    "Spring Boot Framework",
    "Hibernate ORM",
    "Microservices",
    "JSP & Servlets",
    "Enterprise Applications",
  ],
  syllabus: [
    "Core Java Programming",
    "Advanced Java Concepts",
    "Spring Framework",
    "Spring Boot Development",
    "Hibernate ORM",
    "Microservices Architecture",
    "JSP and Servlets",
    "Enterprise Application Development",
  ],
  prerequisites: "Basic programming knowledge",
  technologies: [
    { name: "Java", icon: "https://cdn.worldvectorlogo.com/logos/java-4.svg", color: "#ED8B00" },
    { name: "Spring Boot", icon: "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/springboot.svg", color: "#6DB33F" },
    { name: "Hibernate", icon: "https://cdn.worldvectorlogo.com/logos/hibernate.svg", color: "#59666C" },
    { name: "MySQL", icon: "https://cdn.worldvectorlogo.com/logos/mysql-logo-pure.svg", color: "#4479A1" },
    { name: "JSP", icon: "https://cdn.worldvectorlogo.com/logos/java-4.svg", color: "#007396" },
    { name: "Servlets", icon: "https://cdn.worldvectorlogo.com/logos/java-4.svg", color: "#ED8B00" },
  ],
  careerOpportunities: [
    { title: "Java Developer", description: "Develop applications using Java programming language.", icon: <CodeBracketIcon className="w-8 h-8" /> },
    { title: "Spring Boot Developer", description: "Build enterprise applications with Spring Boot.", icon: <CpuChipIcon className="w-8 h-8" /> },
    { title: "Backend Developer", description: "Focus on server-side development with Java.", icon: <ComputerDesktopIcon className="w-8 h-8" /> },
    { title: "Enterprise Architect", description: "Design and implement enterprise-level solutions.", icon: <BuildingOfficeIcon className="w-8 h-8" /> },
  ],
  stats: [
    { label: "Duration", value: "3 Months" },
    { label: "Mode", value: "Online/Offline" },
    { label: "Students Enrolled", value: "350+" },
  ],
};

export default function JavaCourse() {
  return (
    <CoursePageTemplate
      course={course}
      subtitle="Master Java Full Stack Development"
      bgImage="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1600&auto=format&fit=crop"
      faqItems={faqItems}
      faqSchemaId="java-course-faq-schema"
    />
  );
}
