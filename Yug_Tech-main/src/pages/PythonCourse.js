import React from "react";
import CoursePageTemplate from "../components/CoursePageTemplate";
import {
  CodeBracketIcon,
  CpuChipIcon,
  ChartBarIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/solid";

const faqItems = [
  {
    question: "Is this Python course beginner friendly?",
    answer: "Yes, we start from Python fundamentals and gradually move to Django and real projects.",
  },
  {
    question: "Do you include live project practice in Python training?",
    answer: "Yes, students work on practical assignments and real-world project modules.",
  },
  {
    question: "Do you provide internship after Python course?",
    answer: "Yes, internship opportunities are available after completing the training program.",
  },
];

const course = {
  title: "Python Development",
  description: "Learn Python programming, Django framework, and build scalable web applications.",
  icon: <CodeBracketIcon className="w-16 h-16" />,
  duration: "3 Months",
  features: [
    "Python Fundamentals",
    "Django Framework",
    "Database Management",
    "API Development",
    "Web Scraping",
    "Data Analysis",
  ],
  syllabus: [
    "Python Basics and Syntax",
    "Object-Oriented Programming",
    "Django Web Framework",
    "Database Integration",
    "REST API Development",
    "Web Scraping with BeautifulSoup",
    "Data Analysis with Pandas",
    "Project Development",
  ],
  prerequisites: "Basic programming knowledge",
  technologies: [
    { name: "Python", icon: "https://cdn.worldvectorlogo.com/logos/python-5.svg", color: "#3776AB" },
    { name: "Django", icon: "https://cdn.worldvectorlogo.com/logos/django.svg", color: "#092E20" },
    { name: "SQLite", icon: "https://cdn.worldvectorlogo.com/logos/sqlite.svg", color: "#003B57" },
    { name: "PostgreSQL", icon: "https://cdn.worldvectorlogo.com/logos/postgresql.svg", color: "#4169E1" },
    { name: "Pandas", icon: "https://pandas.pydata.org/static/img/pandas_mark.svg", color: "#150458" },
    { name: "Numpy", icon: "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/numpy.svg", color: "#5C8FBC" },
  ],
  careerOpportunities: [
    { title: "Python Developer", description: "Develop applications using Python programming language.", icon: <CodeBracketIcon className="w-8 h-8" /> },
    { title: "Django Developer", description: "Build web applications with Django framework.", icon: <GlobeAltIcon className="w-8 h-8" /> },
    { title: "Data Analyst", description: "Analyze data using Python libraries like Pandas.", icon: <ChartBarIcon className="w-8 h-8" /> },
    { title: "Web Scraper", description: "Extract data from websites using Python tools.", icon: <CpuChipIcon className="w-8 h-8" /> },
  ],
  stats: [
    { label: "Duration", value: "3 Months" },
    { label: "Mode", value: "Online / Offline" },
    { label: "Students Enrolled", value: "450+" },
  ],
};

export default function PythonCourse() {
  return (
    <CoursePageTemplate
      course={course}
      subtitle="Master Python Development"
      bgImage="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1600&auto=format&fit=crop"
      faqItems={faqItems}
      faqSchemaId="python-course-faq-schema"
    />
  );
}
