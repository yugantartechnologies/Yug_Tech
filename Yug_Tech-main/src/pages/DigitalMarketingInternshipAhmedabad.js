import React from "react";
import {
  Megaphone,
  Search,
  BarChart3,
  Clock,
  Award,
  Users,
  Share2,
} from "lucide-react";
import InternshipPageTemplate from "../components/InternshipPageTemplate";

const selectedProgram = {
  title: "Digital Marketing Internship",
  duration: "3 Months",
  skills: ["SEO (Technical & On-Page)", "Keyword Research", "Google Search Console", "Social Media Strategy", "Content Planning", "Analytics & Reporting"],
};

const specs = [
  { label: "Duration", value: "3 Months Practical", icon: Clock },
  { label: "Core Focus", value: "SEO & Social Media", icon: Search },
  { label: "Guidance", value: "Campaign Mentors", icon: Users },
  { label: "Credentials", value: "Verified Certificate", icon: Award },
];

const modules = [
  {
    title: "Module 1: Search Engine Optimization (SEO) Foundations",
    desc: "Understanding search intent, conducting keyword research with real tools, title tags, meta descriptions, heading structure, and on-page optimization principles.",
  },
  {
    title: "Module 2: Technical SEO & Website Audits",
    desc: "Analyzing crawl errors, XML sitemaps, robots.txt, schema markup, Core Web Vitals basics, and site audit checklists.",
  },
  {
    title: "Module 3: Social Media Marketing & Content Planning",
    desc: "Platform-specific marketing strategies (Instagram, LinkedIn, Facebook), editorial calendar creation, graphic copywriting, and audience engagement techniques.",
  },
  {
    title: "Module 4: Search Console, Analytics & Performance Reporting",
    desc: "Monitoring search traffic, impressions, click-through rates (CTR) on Google Search Console, tracking conversions, and preparing executive client reports.",
  },
];

const projects = [
  {
    title: "Live SEO Audits",
    desc: "Run complete on-page and technical website audits, identify indexing gaps, and write optimized metadata.",
    icon: Search,
  },
  {
    title: "Content Strategy",
    desc: "Plan weekly content calendars, write value-driven captions, and understand audience targeting nuances.",
    icon: Share2,
  },
  {
    title: "Analytics & Performance",
    desc: "Interpret Search Console queries, measure organic keyword movements, and synthesize findings into client reports.",
    icon: BarChart3,
  },
];

const eligibilityItems = [
  {
    label: "Eligible Applicants",
    text: "Students or graduates in BBA, B.Com, BCA, MBA, Mass Communication, B.Tech, or anyone with strong interest in digital media and brand growth.",
  },
  {
    label: "Skills Required",
    text: "Good written communication, creative mindset, and eagerness to learn analytics tools. No prior coding experience required.",
  },
];

const crossLinks = [
  { label: "Web Development Internship", to: "/web-development-internship-ahmedabad" },
  { label: "Python Internship", to: "/python-internship-ahmedabad" },
  { label: "All IT Internships", to: "/it-internship-ahmedabad" },
  { label: "Digital Marketing Services (for Businesses)", to: "/digital-marketing-ahmedabad" },
];

export default function DigitalMarketingInternshipAhmedabad() {
  return (
    <InternshipPageTemplate
      title="Digital Marketing Internship in Ahmedabad"
      subtitle="3-Month Practical Program • Ahmedabad"
      heroIcon={<Megaphone className="w-4 h-4" />}
      description="Learn real-world digital growth strategies at Yugantar Technologies in Memnagar, Ahmedabad. Gain practical project experience in Search Engine Optimization (SEO), social media content marketing, Google Search Console analysis, and campaign reporting."
      specs={specs}
      modules={modules}
      curriculumTitle="What You Practice During the Internship"
      curriculumDescription="Practical activities designed around real market dynamics and organic visibility techniques."
      projectsTitle="Hands-On Marketing Experience on Live Case Studies"
      projectsDescription="You will produce actionable marketing collateral rather than just memorizing definitions."
      projects={projects}
      eligibilityTitle="Eligibility & Application Guidelines"
      eligibilityItems={eligibilityItems}
      locationLabel="Office Location"
      locationIntro="In-person at our Memnagar center:"
      helplineLabel="Have Questions?"
      selectedProgram={selectedProgram}
      applyLabel="Apply for Marketing Internship"
      syllabusLabel="View Practical Modules"
      crossLinks={crossLinks}
    />
  );
}
