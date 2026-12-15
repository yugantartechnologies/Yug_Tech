import React from "react";
import {
  Terminal,
  Database,
  Clock,
  Award,
  Users,
  Server,
  Cpu,
  GitBranch,
} from "lucide-react";
import InternshipPageTemplate from "../components/InternshipPageTemplate";

const selectedProgram = {
  title: "Python Development Internship",
  duration: "3 Months",
  skills: ["Python (Core & Advanced)", "Object-Oriented Programming", "Django / Flask", "RESTful APIs", "PostgreSQL / SQLite", "Git & GitHub"],
};

const specs = [
  { label: "Duration", value: "3 Months Practical", icon: Clock },
  { label: "Specialization", value: "Backend & API Systems", icon: Cpu },
  { label: "Format", value: "1-on-1 Mentorship", icon: Users },
  { label: "Outcome", value: "Recognized Certificate", icon: Award },
];

const modules = [
  {
    title: "Module 1: Python Core & Data Structures",
    desc: "Python syntax, lists, dictionaries, tuples, sets, file I/O operations, error handling, modules, and Object-Oriented Programming (OOP) paradigms.",
  },
  {
    title: "Module 2: Web Frameworks with Flask & Django",
    desc: "Setting up virtual environments, URL routing, views, templates, models, ORM queries, form handling, and administrative dashboards.",
  },
  {
    title: "Module 3: REST API Development & Integration",
    desc: "Building clean RESTful APIs using Django REST Framework / Flask-RESTful, JSON serializers, authentication tokens, and testing with Postman.",
  },
  {
    title: "Module 4: Databases, Automation & Deployment",
    desc: "Database modeling with SQLite and PostgreSQL, writing automation scripts, Git version control, and deploying backend applications.",
  },
];

const projects = [
  {
    title: "Backend REST APIs",
    desc: "Design endpoints for user authentication, CRUD data processing, and validation error responses.",
    icon: Server,
  },
  {
    title: "Database Architecture",
    desc: "Create normalized relational schemas, write raw SQL queries, and leverage Django ORM migrations.",
    icon: Database,
  },
  {
    title: "Clean Code & Git",
    desc: "Follow PEP 8 style standards, write modular code, and manage version control with GitHub commits.",
    icon: GitBranch,
  },
];

const eligibilityItems = [
  {
    label: "Target Audience",
    text: "Students or graduates with backgrounds in BCA, MCA, B.Tech/BE (CSE, IT, EC), B.Sc (Computer Science / IT), or Diploma in IT.",
  },
  {
    label: "Prior Experience",
    text: "Basic knowledge of programming logic (variables, loops, conditions) in any language. We start from core Python and progress toward advanced architectures.",
  },
];

const crossLinks = [
  { label: "Web Development Internship", to: "/web-development-internship-ahmedabad" },
  { label: "Digital Marketing Internship", to: "/digital-marketing-internship-ahmedabad" },
  { label: "All IT Internships", to: "/it-internship-ahmedabad" },
  { label: "Contact Office", to: "/contact" },
];

export default function PythonInternshipAhmedabad() {
  return (
    <InternshipPageTemplate
      title="Python Development Internship in Ahmedabad"
      subtitle="3-Month Practical Program • Ahmedabad"
      heroIcon={<Terminal className="w-4 h-4" />}
      description="Build strong backend engineering skills with practical Python training and real-world project tasks at Yugantar Technologies in Memnagar, Ahmedabad. Master Python, Django, REST APIs, and database design with 1-on-1 mentor guidance."
      specs={specs}
      modules={modules}
      curriculumTitle="What You Learn & Practice in Python"
      curriculumDescription="Practical skills in Python scripting, backend web development, relational databases, and enterprise code quality."
      projectsTitle="Hands-On Projects That Prepare You For IT Roles"
      projectsDescription="Build functional backend systems rather than solving only abstract exercises."
      projects={projects}
      eligibilityTitle="Eligibility & Application Details"
      eligibilityItems={eligibilityItems}
      locationLabel="Office Location"
      locationIntro="In-person practical training at our center:"
      helplineLabel="Direct Mentor Helpline"
      selectedProgram={selectedProgram}
      applyLabel="Apply for Python Internship"
      syllabusLabel="View Python Syllabus"
      submitLabel="Apply for Python Program"
      crossLinksLabel="Explore Related Programs"
      crossLinks={crossLinks}
    />
  );
}
