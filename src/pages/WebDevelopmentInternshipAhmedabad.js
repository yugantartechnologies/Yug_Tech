import React from "react";
import {
  Globe,
  CheckCircle,
  Clock,
  Award,
  Users,
  Laptop,
  Layers,
  GitBranch,
} from "lucide-react";
import InternshipPageTemplate from "../components/InternshipPageTemplate";

const selectedProgram = {
  title: "Web Development Internship",
  duration: "3 Months",
  skills: ["HTML5", "CSS3 / Tailwind", "JavaScript (ES6+)", "React.js", "Node.js & Express", "MongoDB", "Git & GitHub"],
};

const specs = [
  { label: "Duration", value: "3 Months Practical", icon: Clock },
  { label: "Focus", value: "Frontend + Full Stack", icon: Laptop },
  { label: "Mentorship", value: "1-on-1 Code Reviews", icon: Users },
  { label: "Outcome", value: "Verified Certificate", icon: Award },
];

const modules = [
  {
    title: "Module 1: Modern Frontend Foundations",
    desc: "Semantic HTML5, CSS Grid/Flexbox, responsive UI design, modern JavaScript (ES6+), DOM manipulation, and asynchronous programming.",
  },
  {
    title: "Module 2: React.js Component Architecture",
    desc: "React hooks (useState, useEffect, useMemo), state management, routing with React Router, component lifecycle, and interactive UI patterns.",
  },
  {
    title: "Module 3: Backend & REST APIs",
    desc: "Node.js runtime, Express server setup, RESTful API architecture, JSON handling, CRUD operations, and middleware.",
  },
  {
    title: "Module 4: Database Integration & Deployment",
    desc: "MongoDB data modeling, Mongoose ODM, authentication fundamentals, Git version control, GitHub collaboration, and live server deployment.",
  },
];

const projects = [
  {
    title: "Git & Version Control",
    desc: "Work with feature branches, pull requests, resolving merge conflicts, and publishing clean repositories on GitHub.",
    icon: GitBranch,
  },
  {
    title: "Live Application Tasks",
    desc: "Build responsive landing pages, CRUD dashboards, and dynamic client inquiry systems with real form validations.",
    icon: Layers,
  },
  {
    title: "Technical Interview Prep",
    desc: "Prepare your project portfolio, optimize your technical resume, and practice JavaScript / React coding questions.",
    icon: CheckCircle,
  },
];

const eligibilityItems = [
  {
    label: "Eligible Candidates",
    text: "Students pursuing or holding BCA, MCA, B.Tech / BE (Computer Science / IT), B.Sc (IT), or Diploma in Engineering. Freshers seeking practical hands-on experience are welcome.",
  },
  {
    label: "Prerequisites",
    text: "Basic understanding of computers and programming logic. Familiarity with HTML/CSS is helpful but fundamental concepts will be reinforced during training.",
  },
];

const crossLinks = [
  { label: "Python Internship", to: "/python-internship-ahmedabad" },
  { label: "Digital Marketing Internship", to: "/digital-marketing-internship-ahmedabad" },
  { label: "All IT Internships", to: "/it-internship-ahmedabad" },
  { label: "Web Development Services (for Businesses)", to: "/website-development-ahmedabad" },
];

export default function WebDevelopmentInternshipAhmedabad() {
  return (
    <InternshipPageTemplate
      title="Web Development Internship in Ahmedabad"
      subtitle="3-Month Practical Program • Ahmedabad"
      heroIcon={<Globe className="w-4 h-4" />}
      description="Gain hands-on web development experience at Yugantar Technologies in Memnagar, Ahmedabad. Work on real production code, build modern responsive web applications using React and Node.js, and learn under experienced software mentors."
      specs={specs}
      modules={modules}
      curriculumTitle="What You Learn & Build During the Internship"
      curriculumDescription="Our curriculum focuses on the skills tech companies actively recruit for in Ahmedabad."
      projectsTitle="Real Project Experience, Not Just Classroom Theory"
      projectsDescription="Every intern works through the software development life cycle (SDLC) using professional workflows."
      projects={projects}
      eligibilityTitle="Eligibility & Application Instructions"
      eligibilityItems={eligibilityItems}
      locationLabel="Location"
      locationIntro="In-person at our Memnagar office:"
      helplineLabel="Have Questions?"
      selectedProgram={selectedProgram}
      applyLabel="Apply for Web Dev Internship"
      syllabusLabel="View Learning Syllabus"
      submitLabel="Submit Internship Inquiry"
      crossLinks={crossLinks}
    />
  );
}
