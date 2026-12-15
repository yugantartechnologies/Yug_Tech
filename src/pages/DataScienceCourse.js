import React from "react";
import CoursePageTemplate from "../components/CoursePageTemplate";
import {
  ChartBarIcon,
  CpuChipIcon,
  EyeIcon,
  PresentationChartLineIcon,
} from "@heroicons/react/24/solid";

const faqItems = [
  {
    question: "What is included in the Data Science & Machine Learning course?",
    answer: "The course includes Python, machine learning, data visualization, statistical modeling, and real-world project practice.",
  },
  {
    question: "Do I need advanced coding knowledge before joining?",
    answer: "Basic Python knowledge is recommended, and our trainers guide students step by step.",
  },
  {
    question: "Do you provide internship opportunities?",
    answer: "Yes, internship opportunities are available after completion of training.",
  },
];

const course = {
  title: "Data Science & AI/ML",
  description:
    "Learn data analysis, machine learning, and artificial intelligence with Python.",
  icon: <ChartBarIcon className="w-16 h-16" />,
  duration: "3 Months",
  mode: "Online/Offline",
  features: [
    "Python for Data Science",
    "Machine Learning",
    "Deep Learning",
    "Data Visualization",
    "NLP & Computer Vision",
    "Real-world Projects",
  ],
  syllabus: [
    "Python for Data Science",
    "Statistics and Probability",
    "Machine Learning Algorithms",
    "Deep Learning with TensorFlow",
    "Data Visualization",
    "Natural Language Processing",
    "Computer Vision",
    "Capstone Projects",
  ],
  prerequisites: "Basic Python knowledge recommended",
  technologies: [
    { name: "Python", icon: "https://cdn.worldvectorlogo.com/logos/python-5.svg", color: "#3776AB" },
    { name: "TensorFlow", icon: "https://cdn.worldvectorlogo.com/logos/tensorflow-2.svg", color: "#FF6F00" },
    { name: "Pandas", icon: "https://pandas.pydata.org/static/img/pandas_mark.svg", color: "#150458" },
    { name: "NumPy", icon: "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/numpy.svg", color: "#013243" },
    { name: "Scikit-learn", icon: "https://scikit-learn.org/stable/_static/scikit-learn-logo-small.png", color: "#F7931E" },
    { name: "Jupyter", icon: "https://logo.svgcdn.com/devicon/jupyter-original.svg", color: "#F37626" },
  ],
  careerOpportunities: [
    { title: "Data Scientist", description: "Analyze complex data sets and extract insights.", icon: <ChartBarIcon className="w-8 h-8" /> },
    { title: "Machine Learning Engineer", description: "Build and deploy ML models in production.", icon: <CpuChipIcon className="w-8 h-8" /> },
    { title: "Business Intelligence Analyst", description: "Develop data analytics & reporting dashboards.", icon: <EyeIcon className="w-8 h-8" /> },
    { title: "Data Analyst", description: "Interpret data and create reports for decision making.", icon: <PresentationChartLineIcon className="w-8 h-8" /> },
  ],
  stats: [
    { label: "Duration", value: "3 Months" },
    { label: "Mode", value: "Online/Offline" },
    { label: "Students Enrolled", value: "400+" },
  ],
};

export default function DataScienceCourse() {
  return (
    <CoursePageTemplate
      course={course}
      subtitle="Master Data Science & Predictive Analytics"
      bgImage="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&auto=format&fit=crop"
      faqItems={faqItems}
      faqSchemaId="datascience-course-faq-schema"
    />
  );
}
