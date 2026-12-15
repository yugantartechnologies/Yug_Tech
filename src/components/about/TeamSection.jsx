import React, { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { SectionHeader } from "../ui";

function TeamCard3D({ member, index }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate 3D tilt angles
    const rotateX = -((y - rect.height / 2) / (rect.height / 2)) * 10;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 10;

    setRotate({ x: rotateX, y: rotateY });
    setSpotlight({ x, y, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setSpotlight({ x: 0, y: 0, opacity: 0 });
  };

  return (
    <motion.div
      className="perspective-1000"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          transition: rotate.x === 0 && rotate.y === 0 ? "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)" : "none",
        }}
        className="group relative bg-white border border-[#CDE2E7] hover:border-[#AFEAE4] rounded-[8px] p-7 text-center hover:shadow-[0_0_30px_rgba(14,41,50,0.08)] transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer transform-gpu select-text"
      >
        {/* Card Main Content */}
        <div className="relative z-10 flex flex-col items-center">
          
          {/* Avatar Container */}
          <div className="relative mx-auto w-32 h-32 mb-5">
            <div className="relative w-full h-full rounded-full p-1 bg-[#E0F1F4] border border-[#CDE2E7] overflow-hidden">
              <img
                src={member.image || "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=800"}
                alt={member.name}
                className="w-full h-full object-cover rounded-full bg-brand-surface group-hover:scale-105 transition-transform duration-500"
                width={144}
                height={144}
                loading="lazy"
                decoding="async"
              />
            </div>

            <span className="absolute bottom-1 right-1 w-8 h-8 rounded-full bg-brand-blue border-2 border-white text-white flex items-center justify-center shadow-md group-hover:bg-brand-orange transition-colors">
              <ShieldCheck className="w-4 h-4" />
            </span>
          </div>

          {/* Member Name */}
          <h3 className="font-display text-2xl font-extrabold text-brand-navy group-hover:text-brand-blue transition-colors tracking-tight mb-2">
            {member.name}
          </h3>

          {/* Designation Pill */}
          <div className="mb-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider text-[#024430] bg-[#AFEAE4]">
              {member.designation}
            </span>
          </div>

          {/* Detailed Description - High Contrast Dark Slate Text */}
          {member.description && (
            <p className="text-brand-muted text-sm leading-relaxed font-normal mb-6 text-center">
              {member.description}
            </p>
          )}
        </div>

        {/* Action Button */}
        {member.linkedin && (
          <div className="pt-5 border-t border-brand-border mt-auto relative z-10 w-full">
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 text-xs font-bold text-brand-navy hover:text-white bg-brand-surface hover:bg-brand-blue border border-brand-border hover:border-transparent px-5 py-3 min-h-[44px] rounded-2xl transition-all duration-300 hover:shadow-brand group/btn"
              aria-label={`LinkedIn profile for ${member.name}`}
            >
              <FaLinkedin className="w-4 h-4 text-brand-blue group-hover/btn:text-white transition-colors" />
              <span>Connect on LinkedIn</span>
              <ArrowRight className="w-4 h-4 opacity-0 group-hover/btn:opacity-100 -translate-x-1 group-hover/btn:translate-x-0 transition-all text-white" />
            </a>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function TeamSection({ team }) {
  if (!team || !team.length) return null;

  return (
    <section className="py-24 px-6 bg-brand-surface border-b border-brand-border">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <SectionHeader
          className="mb-16"
          eyebrow="OUR LEADERSHIP"
          title="Meet Our Leadership & Executive Team"
          description="Driven technology leaders, strategy managers, and execution heads shaping digital transformation in Ahmedabad."
        />

        {/* 3-Column Equal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <TeamCard3D key={member.id || index} member={member} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
