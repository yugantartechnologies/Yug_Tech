import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { GraduationCap } from "lucide-react";
import EnrollmentModal from "./EnrollmentModal";

export default function FloatingEnrollButton() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();

  const isTrainingRoute =
    location.pathname.startsWith("/courses") ||
    location.pathname.includes("course-ahmedabad") ||
    location.pathname.includes("internship");

  // Only show quick course enrollment on training and internship routes, positioned clear above WhatsApp
  if (!isTrainingRoute) return null;

  const defaultCourse = {
    title: "Full Stack Development (MERN)",
    duration: "6 Months",
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        aria-label="Quick Course Enrollment"
        className="fixed bottom-20 right-4 md:bottom-24 md:right-6 z-40 bg-[#024430] hover:bg-[#066A4C] text-[#FFE7BB] rounded-full shadow-lg border border-[#066A4C] transition-colors duration-200 inline-flex items-center justify-center gap-2 h-11 px-4 text-xs sm:text-sm font-bold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#024430] focus-visible:ring-offset-2"
      >
        <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Enroll Now</span>
      </button>

      <EnrollmentModal
        course={defaultCourse}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
