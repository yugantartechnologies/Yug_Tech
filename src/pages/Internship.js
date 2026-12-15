import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  GraduationCap,
  Award,
  Rocket,
  Globe,
  Code,
  Megaphone,
  Palette,
  BarChart3,
  Server,
  ArrowRight,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import InternshipModal from "../components/InternshipModal";
import {
  Button,
  PageHero,
  SectionHeader,
  StaggerList,
  StaggerCard,
  Tilt3DCard,
} from "../components/ui";

const internshipPrograms = [
  {
    title: "Web Development Internship",
    duration: "3 Months",
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
    icon: Globe,
    description:
      "Build modern websites and web applications while working on real projects with our development team.",
  },
  {
    title: "Python Development Internship",
    duration: "3 Months",
    skills: ["Python", "Flask", "Django", "APIs", "Databases"],
    icon: Code,
    description:
      "Learn backend development and build scalable applications using modern Python frameworks.",
  },
  {
    title: "Digital Marketing Internship",
    duration: "3 Months",
    skills: ["SEO", "SMM", "Google Ads", "Meta Ads", "Content Marketing"],
    icon: Megaphone,
    description:
      "Master SEO, social media advertising, PPC campaigns, and lead generation strategies on live client projects.",
  },
  {
    title: "UI / UX Design Internship",
    duration: "3 Months",
    skills: ["Figma", "Wireframing", "Prototyping"],
    icon: Palette,
    description:
      "Design modern user interfaces and learn how to create intuitive digital experiences.",
  },
  {
    title: "Data Science Internship",
    duration: "3 Months",
    skills: ["Python", "ML", "Data Analysis", "Visualization"],
    icon: BarChart3,
    description:
      "Work with real datasets and learn machine learning, data analysis, and visualization techniques.",
  },
  {
    title: "Java Development Internship",
    duration: "3 Months",
    skills: ["Java", "Spring Boot", "REST APIs"],
    icon: Server,
    description:
      "Develop enterprise-grade applications using modern Java frameworks and backend architecture.",
  },
];

const benefits = [
  { icon: Briefcase, title: "Live Projects", desc: "Work on real industry and live client tasks." },
  { icon: GraduationCap, title: "Skill-Based Training", desc: "Practical hands-on technical mentorship." },
  { icon: Award, title: "Certification", desc: "Recognized project completion certificate." },
  { icon: Rocket, title: "Career Mentorship", desc: "Resume building and technical interview prep." },
];

const specializedTracks = [
  {
    tag: "Frontend & Full Stack",
    title: "Web Development Internship",
    desc: "Work on React, Node.js, REST APIs, Git workflows, and build production-ready responsive applications.",
    to: "/web-development-internship-ahmedabad",
  },
  {
    tag: "Backend & Automation",
    title: "Python Internship",
    desc: "Build backend web applications, database schemas with Django/Flask, and write clean scalable Python code.",
    to: "/python-internship-ahmedabad",
  },
  {
    tag: "Growth & Analytics",
    title: "Digital Marketing Internship",
    desc: "Execute live Search Engine Optimization audits, Google Search Console tracking, and social media campaigns.",
    to: "/digital-marketing-internship-ahmedabad",
  },
];

const eligibilityPoints = [
  "Students of BCA, MCA, B.Tech, BE, B.Sc (IT), or Diploma in IT/CS",
  "Fresh graduates and tech enthusiasts seeking hands-on skills",
  "Candidates with basic programming interest or marketing curiosity",
];

const programStructure = [
  { label: "Duration", text: "3 Months of practical project-based learning" },
  { label: "Mentorship", text: "1-on-1 code reviews and weekly milestones" },
  { label: "Certification", text: "Verified certificate upon project completion" },
  { label: "Mode", text: "In-person practical training at our Ahmedabad center" },
];

const applicationSteps = [
  { title: "Apply Online", desc: "Select your preferred domain and submit the inquiry form." },
  { title: "Counselling", desc: "Discuss syllabus, expectations, and batch schedules with our mentor." },
  { title: "Project Work", desc: "Build 3+ milestone projects with source control and daily support." },
  { title: "Certification", desc: "Receive project verification, certificate, and interview guidance." },
];

const cardClass =
  "bg-white rounded-3xl border border-brand-border shadow-sm hover:shadow-brand hover:border-brand-cyan transition-all duration-300";

export default function Internship() {
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // InternshipModal renders `internship.icon` as a React node, so pass JSX.
  const openModal = ({ icon: Icon, ...program }) => {
    setSelectedInternship({ ...program, icon: <Icon className="w-8 h-8" /> });
    setIsModalOpen(true);
  };

  return (
    <div className="bg-brand-surface text-brand-text font-sans">
      <Navbar />

      {/* Hero */}
      <PageHero
        title="IT Internship Programs in Ahmedabad"
        subtitle="Yugantar Technologies • Ahmedabad"
        description="Explore practical IT internship opportunities at Yugantar Technologies in Ahmedabad. Discover available domains, project-based learning, 1-on-1 developer mentorship, and program details."
      >
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-4 w-full sm:w-auto">
          <Button size="lg" href="#programs" className="w-full sm:w-auto">
            Explore Internship Domains
            <ArrowRight className="w-5 h-5" />
          </Button>
          <Button
            size="lg"
            href="#eligibility"
            className="w-full sm:w-auto !bg-white/5 !text-white border border-white/25 hover:!bg-white/10 !shadow-none"
          >
            Eligibility & Structure
          </Button>
        </div>
      </PageHero>

      {/* Benefits */}
      <section className="py-12 sm:py-16 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader
            eyebrow="Benefits"
            title="Why Choose Our Internship?"
            className="mb-8 sm:mb-12"
          />

          <StaggerList className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {benefits.map(({ icon: Icon, title, desc }) => (
              <StaggerCard key={title}>
                <Tilt3DCard
                  className={`${cardClass} p-6 sm:p-8 text-center h-full preserve-3d`}
                  maxTilt={7}
                >
                  <div className="mb-4 w-16 h-16 mx-auto rounded-2xl flex items-center justify-center bg-primary-50 border border-primary-100 text-brand-blue pop-3d-sm">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold mb-2 text-brand-navy">
                    {title}
                  </h3>
                  <p className="text-brand-muted text-sm leading-relaxed">{desc}</p>
                </Tilt3DCard>
              </StaggerCard>
            ))}
          </StaggerList>
        </div>
      </section>

      {/* Specialized tracks (links to SEO sub-pages) */}
      <section className="py-14 sm:py-20 max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="Featured Tracks"
          title="Specialized Internship Tracks in Ahmedabad"
          description="Explore our focused practical internship domains. Each track features hands-on projects, modern toolchains, and industry-aligned mentorship."
          className="mb-10"
        />

        <StaggerList className="grid md:grid-cols-3 gap-6">
          {specializedTracks.map(({ tag, title, desc, to }) => (
            <StaggerCard key={to}>
              <Tilt3DCard
                className={`${cardClass} p-6 flex flex-col h-full preserve-3d`}
                maxTilt={7}
              >
                <span className="self-start text-xs uppercase tracking-wider font-bold text-brand-blue bg-primary-50 border border-primary-100 px-2.5 py-1 rounded-md pop-3d-sm">
                  {tag}
                </span>
                <h3 className="font-display text-lg font-bold text-brand-navy mt-3 mb-2">
                  {title}
                </h3>
                <p className="text-sm text-brand-muted mb-4 leading-relaxed flex-grow">
                  {desc}
                </p>
                <Link
                  to={to}
                  className="text-sm font-bold text-brand-orange hover:text-brand-darkorange inline-flex items-center gap-1.5 transition-colors"
                >
                  View Curriculum & Projects <ArrowRight className="w-4 h-4" />
                </Link>
              </Tilt3DCard>
            </StaggerCard>
          ))}
        </StaggerList>
      </section>

      {/* Eligibility & program details */}
      <section
        id="eligibility"
        className="pb-14 sm:pb-20 max-w-4xl mx-auto px-4 sm:px-6 space-y-8 scroll-mt-24"
      >
        <div className="bg-brand-navy text-white p-6 sm:p-10 rounded-3xl shadow-brand">
          <h2 className="font-display text-fluid-2xl sm:text-fluid-3xl font-extrabold mb-4 text-white">
            Internship Program Details & Eligibility
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            Our internship program is designed to bridge the gap between classroom theory and real-world software engineering workflows. You will collaborate with active developers and gain genuine practical experience.
          </p>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-brand-deepnavy/60 p-5 rounded-2xl border border-white/10">
              <h3 className="font-display font-bold text-brand-cyan text-base mb-2">
                Who Can Apply?
              </h3>
              <ul className="space-y-1.5 text-slate-300 text-xs sm:text-sm">
                {eligibilityPoints.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>
            </div>

            <div className="bg-brand-deepnavy/60 p-5 rounded-2xl border border-white/10">
              <h3 className="font-display font-bold text-brand-cyan text-base mb-2">
                Program Structure
              </h3>
              <ul className="space-y-1.5 text-slate-300 text-xs sm:text-sm">
                {programStructure.map(({ label, text }) => (
                  <li key={label}>
                    • <strong className="text-white">{label}:</strong> {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Application process */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-brand-border">
          <h3 className="font-display text-fluid-xl sm:text-fluid-2xl font-extrabold text-brand-navy mb-6">
            How the Internship Application Process Works
          </h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            {applicationSteps.map(({ title, desc }, idx) => (
              <div
                key={title}
                className="p-4 bg-brand-surface rounded-2xl border border-brand-border"
              >
                <div className="w-10 h-10 rounded-full bg-brand-orange text-white font-display font-bold flex items-center justify-center mx-auto mb-3">
                  {idx + 1}
                </div>
                <h4 className="font-display font-bold text-brand-navy text-sm mb-1">
                  {title}
                </h4>
                <p className="text-xs text-brand-muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs */}
      <section
        id="programs"
        className="py-14 sm:py-20 bg-white border-y border-brand-border scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader
            eyebrow="Programs"
            title="Explore Internship Programs"
            className="mb-8 sm:mb-14"
          />

          <StaggerList className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {internshipPrograms.map((program) => {
              const Icon = program.icon;
              return (
                <StaggerCard key={program.title}>
                  <Tilt3DCard
                    className={`${cardClass} p-6 sm:p-8 flex flex-col h-full preserve-3d`}
                    maxTilt={7}
                  >
                    <div className="mb-6 flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-50 border border-primary-100 text-brand-blue pop-3d-sm">
                      <Icon className="w-8 h-8" />
                    </div>

                    <h3 className="font-display text-xl font-bold mb-2 text-brand-navy">
                      {program.title}
                    </h3>

                    <div className="mb-4">
                      <span className="text-xs px-3 py-1 rounded-lg bg-primary-50 text-brand-blue border border-primary-100 font-semibold">
                        {program.duration}
                      </span>
                    </div>

                    <p className="text-brand-muted mb-5 leading-relaxed text-sm flex-grow">
                      {program.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {program.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs px-3 py-1 bg-brand-surface border border-brand-border text-brand-navy rounded-lg font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <Button fullWidth size="lg" onClick={() => openModal(program)}>
                      Apply Now
                    </Button>
                  </Tilt3DCard>
                </StaggerCard>
              );
            })}
          </StaggerList>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-brand-surface text-center">
        <SectionHeader
          title="Ready to Start Your Career?"
          description="Apply now and gain real-world experience with YugAntar Technologies."
          className="mb-6 sm:mb-8"
        />
        <Button size="lg" href="#programs" className="w-full sm:w-auto">
          Apply for Internship
        </Button>
      </section>

      <InternshipModal
        internship={selectedInternship}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <Footer />
    </div>
  );
}
