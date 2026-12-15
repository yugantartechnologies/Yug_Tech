import React from "react";
import CoursePageTemplate from "../components/CoursePageTemplate";
import {
  CodeBracketIcon,
  MegaphoneIcon,
  ChartBarIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/solid";
import {
  SiGoogleanalytics,
  SiGoogleads,
  SiFacebook,
  SiInstagram,
  SiX,
  SiMailchimp,
} from "react-icons/si";

const faqItems = [
  {
    question: "What is the best digital marketing course in Ahmedabad?",
    answer:
      "YugAntar Technologies provides a professional digital marketing course with practical training and internship.",
  },
  {
    question: "Do you cover SEO, Google Ads and social media marketing?",
    answer:
      "Yes, our digital marketing course includes SEO, Google Ads, social media marketing, and analytics.",
  },
  {
    question: "Do you provide internship?",
    answer: "Yes, students get internship opportunities with real projects.",
  },
];

const course = {
  title: "Digital Marketing",
  description:
    "Master digital marketing strategies, SEO, social media marketing, and analytics to grow businesses online.",
  icon: <ChartBarIcon className="w-16 h-16" />,
  duration: "3 Months",
  features: [
    "SEO & SEM",
    "Social Media Marketing",
    "Content Marketing",
    "Google Analytics",
    "Email Marketing",
    "PPC Advertising",
  ],
  syllabus: [
    "Digital Marketing Fundamentals",
    "Search Engine Optimization (SEO)",
    "Search Engine Marketing (SEM)",
    "Social Media Marketing",
    "Content Marketing & Copywriting",
    "Email Marketing & Automation",
    "Google Analytics & Data Analysis",
    "PPC Advertising (Google Ads)",
    "Conversion Rate Optimization",
    "Digital Marketing Strategy",
  ],
  prerequisites: "Basic computer skills and internet knowledge",
  technologies: [
    { name: "Google Analytics", icon: <SiGoogleanalytics className="w-12 h-12" />, color: "#FF6F00" },
    { name: "Google Ads", icon: <SiGoogleads className="w-12 h-12" />, color: "#34A853" },
    { name: "Facebook", icon: <SiFacebook className="w-12 h-12" />, color: "#1877F2" },
    { name: "Instagram", icon: <SiInstagram className="w-12 h-12" />, color: "#C13584" },
    // Original was white (#FFFFFF) for a dark card; template cards are light, so use X's black.
    { name: "Twitter (X)", icon: <SiX className="w-12 h-12" />, color: "#000000" },
    { name: "Mailchimp", icon: <SiMailchimp className="w-12 h-12" />, color: "#FFD700" },
  ],
  careerOpportunities: [
    {
      title: "Digital Marketing Manager",
      description: "Lead digital marketing campaigns and strategies.",
      icon: <ChartBarIcon className="w-8 h-8" />,
    },
    {
      title: "SEO Specialist",
      description: "Optimize websites and improve search rankings.",
      icon: <GlobeAltIcon className="w-8 h-8" />,
    },
    {
      title: "Social Media Manager",
      description: "Handle social media growth and engagement.",
      icon: <MegaphoneIcon className="w-8 h-8" />,
    },
    {
      title: "PPC Specialist",
      description: "Run paid ad campaigns on Google & Meta.",
      icon: <CodeBracketIcon className="w-8 h-8" />,
    },
  ],
  stats: [
    { label: "Duration", value: "3 Months" },
    { label: "Mode", value: "Online / Offline" },
    { label: "Students Enrolled", value: "320+" },
  ],
};

export default function DigitalMarketingCourse() {
  return (
    <CoursePageTemplate
      course={course}
      subtitle="Master Digital Marketing"
      bgImage="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&auto=format&fit=crop"
      faqItems={faqItems}
      faqSchemaId="digital-marketing-course-faq-schema"
      technologiesHeading="Tools & Platforms You'll Learn"
    />
  );
}
