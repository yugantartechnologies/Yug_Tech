import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CourseCard from "../components/CourseCard";
import EnrollmentModal from "../components/EnrollmentModal";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import FAQSection from "../components/FAQSection";
import useFaqByCategory from "../hooks/useFaqByCategory";
import { FAQ_CATEGORIES } from "../constants/faqDefaults";
import { Button, SectionHeader, Tilt3DCard } from "../components/ui";
import itEducationHeroImg from "../public/it_services_hero.jpg";

export default function Courses() {

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [ref, isVisible] = useScrollAnimation({ threshold: 0.12 });
  const faqItems = useFaqByCategory(FAQ_CATEGORIES.COURSE);

  const handleEnrollClick = (course) => {
    setSelectedCourse(course || { title: "Full Stack Development (MERN)" });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCourse(null);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const courses = [
  {
    title: "Full Stack Development (MERN)",
    description: "Master MongoDB, Express, React, and Node.js to build modern web applications.",
    imageUrl: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=600&auto=format&fit=crop",
    duration: "3 Months",
    popular: true,
    features: [
      "React.js & Redux",
      "Node.js & Express",
      "MongoDB Database",
      "RESTful APIs",
      "Authentication",
      "Deployment"
    ]
  },
   {
    title: "UI/UX Design",
    description: "Learn design principles and tools like Figma to create amazing user interfaces.",
    imageUrl: "https://images.unsplash.com/photo-1586717799252-bd134ad00e26?w=600&auto=format&fit=crop",
    duration: "3 Months",
    popular: true,
    features: [
      "Design Principles",
      "Figma",
      "Wireframing",
      "Prototyping",
      "User Research",
      "Portfolio"
    ]
  },
  {
  title: "Digital Marketing",
  description: "Learn SEO, social media marketing, Google Ads, and strategies to grow businesses online.",
  imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop",
  duration: "3 Months",
  popular: true,
  features: [
    "Search Engine Optimization (SEO)",
    "Social Media Marketing",
    "Google Ads & PPC",
    "Content Marketing",
    "Email Marketing",
    "Analytics & Reporting"
  ]
},
  {
  title: "Python Development",
  description: "Learn Python programming and Django framework to build scalable web apps.",
  imageUrl: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&auto=format&fit=crop",
  duration: "3 Months",
  popular: false,
  features: [
    "Python Fundamentals",
    "Django Framework",
    "Database Management",
    "API Development",
    "Web Scraping",
    "Data Analysis"
  ]
},
  {
    title: "Java Full Stack",
    description: "Comprehensive Java training with Spring Boot and enterprise technologies.",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop",
    duration: "3 Months",
    popular: false,
    features: [
      "Core Java",
      "Spring Boot",
      "Hibernate ORM",
      "Microservices",
      "JSP & Servlets",
      "Enterprise Applications"
    ]
  },
 
  {
    title: "Data Science & Machine Learning",
    description: "Learn data analysis, predictive modeling, and machine learning algorithms with Python.",
    imageUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&auto=format&fit=crop",
    duration: "3 Months",
    popular: true,
    features: [
      "Python for Data Science",
      "Machine Learning",
      "Deep Learning",
      "Data Visualization",
      "NLP",
      "Projects"
    ]
  },
];

  const handleEnroll = (course) => {
    setSelectedCourse(course);
    setIsModalOpen(true);
  };

  return (
    <div className="bg-brand-surface text-brand-text font-sans min-h-screen">

      <Navbar />

      {/* Hero Section */}
      <section className="bg-white pt-20 sm:pt-28 pb-6 sm:pb-8 px-4 sm:px-6">
        <div className="relative overflow-hidden max-w-7xl mx-auto bg-[#E0F1F4] border border-[#CDE2E7] rounded-[18px] sm:rounded-[24px] lg:rounded-[32px] p-5 sm:p-10 lg:p-14 flex flex-col lg:flex-row items-center gap-8 sm:gap-10">

          <div className="lg:w-1/2 w-full text-center lg:text-left relative z-10">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-10 h-px bg-[#8EA4AC]" aria-hidden />
              <span className="text-xs sm:text-sm font-semibold text-[#4E6770]">
                Training &amp; Career Programs
              </span>
            </div>

            <h1 className="font-display text-3xl lg:text-[46px] font-bold mb-4 text-[#024430] leading-[1.14]">
              Our IT Courses
            </h1>

            <p className="text-sm sm:text-base text-[#3D565F] mb-7 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Learn industry-ready technologies and build your IT career with mentor-led training and live software projects.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Button
                size="lg"
                onClick={() => handleEnrollClick(null)}
                className="w-full sm:w-auto"
              >
                Book Free Demo Class
              </Button>

              <a
                href="tel:+919054372690"
                className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 border border-[#024430] bg-white text-[#024430] hover:bg-[#024430] hover:text-[#FFE7BB] rounded-[4px] font-bold transition-colors text-sm"
              >
                Call: +91 9054372690
              </a>
            </div>
          </div>

          <div className="lg:w-1/2 flex justify-center w-full relative z-10">
            <Tilt3DCard maxTilt={4} scale={1.01} className="w-full max-w-xl">
              <div className="w-full bg-white border border-[#CDE2E7] rounded-[12px] p-2.5 shadow-[0_0_30px_rgba(14,41,50,0.08)]">
              <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-[8px]">
                <img
                  src={itEducationHeroImg}
                  alt="Yugantar Technologies IT Education & Software Training"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop";
                  }}
                  className="w-full h-full object-cover object-center"
                  width={1200}
                  height={800}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
            </div>
            </Tilt3DCard>
          </div>

        </div>
      </section>

      {/* Courses Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">

        <SectionHeader
          eyebrow="Our Courses"
          title="Explore Our Courses"
          description="Choose from our industry-focused IT courses designed to help you build real-world skills and start a successful tech career."
          className="mb-8 sm:mb-12"
        />

        <div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10"
        >

          {courses.map((course, index) => (
            <div
              key={index}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(40px)",
                transition: "all 0.6s ease",
                transitionDelay: `${index * 120}ms`,
              }}
              className="transition duration-300"
            >
              <Tilt3DCard maxTilt={6}>
                <CourseCard course={course} onEnroll={handleEnroll} />
              </Tilt3DCard>
            </div>
          ))}

        </div>

      </section>

      {/* CTA Section */}
      <section className="mt-16 site-card border-brand-border rounded-3xl p-12 text-center mx-6 lg:mx-auto max-w-7xl">

        <h3 className="font-display text-3xl font-extrabold text-brand-navy mb-4">
          Ready to Start Your IT Career?
        </h3>

        <p className="text-lg text-brand-muted mb-8">
          Join thousands of students who have built successful careers with YugAntar Technologies.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">

          <Button size="lg" onClick={() => handleEnrollClick(null)}>
            Book Free Demo Class
          </Button>

          <a
            href="tel:+919054372690"
            className="px-6 py-3 border-2 border-brand-orange text-brand-darkorange rounded-xl font-semibold hover:bg-brand-lightorange transition"
          >
            Call: +91 9054372690
          </a>

          <a
            href="tel:+917859982605"
            className="px-6 py-3 border-2 border-brand-blue text-brand-blue rounded-xl font-semibold hover:bg-primary-50 transition"
          >
            Call: +91 7859982605
          </a>

        </div>

      </section>

      {/* Modal */}
      <EnrollmentModal
        course={selectedCourse}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      <FAQSection items={faqItems} schemaId="courses-faq-schema" />

      <Footer />

    </div>
  );
}