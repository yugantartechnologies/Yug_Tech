import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { SectionHeader } from "../ui";

const contactCardClass =
  "flex items-center gap-3.5 p-4 min-h-[44px] rounded-2xl bg-brand-surface border border-brand-border hover:border-brand-cyan hover:bg-primary-50 transition-all duration-300 group";
const contactIconClass =
  "p-2.5 bg-white border border-brand-border rounded-xl text-brand-blue group-hover:bg-brand-blue group-hover:text-white group-hover:border-brand-blue transition-all";

export default function LocationSection({ contact }) {
  if (!contact) return null;

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 sm:gap-12 items-center">
        {/* Left Column: Office Details */}
        <motion.div
          className="lg:col-span-6 space-y-6 text-left"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeader
            align="left"
            eyebrow="LOCATION & CONTACT"
            title={contact.title || "Visit Yugantar Technologies"}
            description={contact.subtitle}
          />

          <div className="space-y-4 pt-2">
            {contact.address && (
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-brand-surface border border-brand-border">
                <div className="p-3 bg-white border border-brand-border rounded-xl text-brand-blue">
                  <MapPin className="w-5 h-5 flex-shrink-0" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-brand-navy text-sm">
                    Location Status
                  </h4>
                  <p className="text-brand-muted text-xs sm:text-sm mt-0.5 leading-relaxed">
                    {contact.address}
                  </p>
                  {contact.mapsUrl ? (
                    <a
                      href={contact.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-brand-blue hover:text-brand-darkorange font-semibold underline inline-flex items-center gap-1 mt-1 min-h-[44px]"
                    >
                      Open Google Maps <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : null}
                </div>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              {contact.phone && (
                <a
                  href={`tel:${contact.phone.replace(/[^0-9+]/g, "")}`}
                  className={contactCardClass}
                >
                  <div className={contactIconClass}>
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-brand-navy text-xs group-hover:text-brand-blue transition-colors">
                      Call Us Directly
                    </h4>
                    <p className="text-brand-text text-xs font-semibold mt-0.5">
                      {contact.phone}
                    </p>
                  </div>
                </a>
              )}

              {contact.email && (
                <a href={`mailto:${contact.email}`} className={contactCardClass}>
                  <div className={contactIconClass}>
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-display font-bold text-brand-navy text-xs group-hover:text-brand-blue transition-colors">
                      Send Email Inquiry
                    </h4>
                    <p className="text-brand-text text-xs font-semibold mt-0.5 truncate">
                      {contact.email}
                    </p>
                  </div>
                </a>
              )}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Office Photo */}
        <motion.div
          className="lg:col-span-6 flex justify-center"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative w-full max-w-lg group">
            <div className="absolute -inset-2 bg-gradient-to-tr from-brand-cyan to-brand-blue rounded-3xl blur-lg opacity-15 group-hover:opacity-30 transition duration-500" />
            <div className="relative bg-brand-surface border border-brand-border rounded-3xl p-3 shadow-brand overflow-hidden">
              <img
                src={contact.image}
                alt={
                  contact.imageAlt ||
                  "Yugantar Technologies Office Memnagar Gurukul Road Ahmedabad"
                }
                className="w-full h-[300px] sm:h-[400px] object-cover rounded-2xl transition-transform duration-700 group-hover:scale-[1.02]"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
