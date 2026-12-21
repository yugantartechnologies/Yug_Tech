import React from "react";
import CoursePageTemplate from "../components/CoursePageTemplate";
import {
  PencilIcon,
  CpuChipIcon,
  EyeIcon,
  UserGroupIcon,
} from "@heroicons/react/24/solid";

const faqItems = [
  {
    question: "Is this UI/UX design course suitable for beginners?",
    answer: "Yes, the course is beginner friendly and starts from design fundamentals.",
  },
  {
    question: "Which design tools are included in training?",
    answer: "You will learn tools like Figma and Adobe XD with practical portfolio-based assignments.",
  },
  {
    question: "Do students get internship support after UI/UX training?",
    answer: "Yes, internship opportunities are provided after successful course completion.",
  },
];

const course = {
  title: "UI/UX Design",
  description:
    "Master design principles, tools like Figma, and create stunning user interfaces.",
  icon: <PencilIcon className="w-16 h-16" />,
  duration: "3 Months",
  mode: "Online/Offline",
  features: [
    "Design Principles",
    "Figma & Adobe XD",
    "Prototyping",
    "User Research",
    "Wireframing",
    "Portfolio Development",
  ],
  syllabus: [
    "Design Fundamentals",
    "Color Theory and Typography",
    "User Research and Personas",
    "Wireframing and Prototyping",
    "Figma and Adobe XD Tools",
    "UI Design Principles",
    "UX Design Process",
    "Portfolio Creation",
  ],
  prerequisites: "No prior experience required",
  technologies: [
    { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg", color: "#F24E1E" },
    { name: "Adobe XD", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-plain.svg", color: "#FF61F6" },
    { name: "Sketch", icon: "https://cdn.worldvectorlogo.com/logos/sketch.svg", color: "#F7B500" },
    { name: "Photoshop", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg", color: "#31A8FF" },
    { name: "Illustrator", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg", color: "#FF9A00" },
    { name: "InVision", icon: "https://cdn.worldvectorlogo.com/logos/invision.svg", color: "#FF3366" },
  ],
  careerOpportunities: [
    {
      title: "UI/UX Designer",
      description: "Design user interfaces and experiences for digital products.",
      icon: <PencilIcon className="w-8 h-8" />,
    },
    {
      title: "Product Designer",
      description: "Work on product design and user experience.",
      icon: <CpuChipIcon className="w-8 h-8" />,
    },
    {
      title: "UX Researcher",
      description: "Conduct user research and usability testing.",
      icon: <EyeIcon className="w-8 h-8" />,
    },
    {
      title: "Design Consultant",
      description: "Provide design consulting services to businesses.",
      icon: <UserGroupIcon className="w-8 h-8" />,
    },
  ],
  stats: [
    { label: "Duration", value: "3 Months" },
    { label: "Mode", value: "Online/Offline" },
    { label: "Students Enrolled", value: "250+" },
  ],
};

export default function UiUxCourse() {
  return (
    <CoursePageTemplate
      course={course}
      subtitle="Master UI/UX Design"
      bgImage="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=1600&auto=format&fit=crop"
      faqItems={faqItems}
      faqSchemaId="uiux-course-faq-schema"
      technologiesHeading="Tools You'll Learn"
    />
  );
}
