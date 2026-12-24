import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Globe } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { buildWhatsAppLink } from '../lib/api';
import { SeoHead } from '../components/SeoHead';
import { InquiryForm } from '../components/InquiryForm';

export const ContactPage: React.FC = () => {
  const { data } = useSite();
  const contact = data?.settings?.contact;

  const address =
    contact?.address ||
    'A-604, Sanskrit Galleria, Near Rangoli Ice Cream, Gurukul Road, Memnagar, Ahmedabad, Gujarat, India.';
  const phones = contact?.phones || ['9054372690', '7859982605'];
  const email = contact?.email || 'info@yugantartechnologies.com';
  const website = contact?.website || 'https://www.yugantartechnologies.com/';
  const hours = contact?.officeHours || '';
  const mapUrl =
    contact?.mapEmbedUrl ||
    'https://maps.google.com/maps?q=Sanskrit%20Galleria,%20Gurukul%20Road,%20Memnagar,%20Ahmedabad,%20Gujarat&t=&z=15&ie=UTF8&iwloc=&output=embed';
  const waLink = buildWhatsAppLink(contact?.whatsappNumber || '919054372690', contact?.whatsappMessage);

  return (
    <>
      <SeoHead routePath="/contact" />

      <section className="relative bg-white text-[#032249] pt-28 pb-14 sm:pt-36 sm:pb-20 md:pt-44 md:pb-24 border-b border-[#032249]/[0.08] overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 -top-16 -translate-x-1/2 w-[700px] h-[350px] rounded-full bg-[#0679CE]/[0.14] blur-[140px]" />
        <div className="site-container relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#0679CE] mb-6">
              <span className="h-[2px] w-7 bg-[#F29619]" />
              Contact Us
            </span>
            <h1 className="font-display text-[32px] sm:text-5xl md:text-[60px] font-semibold tracking-[-0.04em] sm:tracking-[-0.045em] leading-[1.06] sm:leading-[1.03]">
              Let&apos;s Discuss Your Project.
            </h1>
            <p className="mt-6 text-lg text-[#4A6280] leading-relaxed">
              Visit our office in Memnagar, Ahmedabad, call us directly, message us on WhatsApp, or share your project inquiry below.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ice-grid py-12 sm:py-20 md:py-24">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#032249]/10 p-6 sm:p-8 md:p-10">
            <InquiryForm
              type="contact"
              sourcePage="/contact"
              showServiceSelect
              title="Send Us a Message"
              subtitle="Share your contact details and project goals. Every inquiry goes directly to our team in Ahmedabad."
              submitLabel="Submit Inquiry"
              dark={false}
            />
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-navy-grid text-white p-8 md:p-9 space-y-6">
              <h2 className="font-display text-2xl font-medium">Yugantar Technologies</h2>

              <div className="space-y-5 text-sm font-light">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#F29619] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/65 mb-1">Office Address</p>
                    <p className="text-white/90 leading-relaxed">{address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#F29619] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/65 mb-1">Phone</p>
                    <div className="space-y-1">
                      {phones.map((p) => (
                        <p key={p}>
                          <a href={`tel:${p}`} className="text-white hover:text-[#F29619] font-medium">+91 {p}</a>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#F29619] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/65 mb-1">Email</p>
                    <a href={`mailto:${email}`} className="text-white/90 hover:text-[#F29619] break-all">{email}</a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Globe className="w-5 h-5 text-[#F29619] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/65 mb-1">Website</p>
                    <a href={website} target="_blank" rel="noreferrer" className="text-white/90 hover:text-[#F29619] break-all">{website}</a>
                  </div>
                </div>

                {hours && (
                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#F29619] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/65 mb-1">Working Hours</p>
                      <p className="text-white/90">{hours}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-white/15">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full rounded-md inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#F29619] text-[#02162E] text-sm font-bold hover:bg-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="site-container mt-12">
          <div className="rounded-2xl overflow-hidden border border-[#032249]/12 bg-white p-2">
            <div className="aspect-[16/6.5] min-h-[300px] w-full rounded-xl overflow-hidden bg-white">
              <iframe
                title="Yugantar Technologies Office Location - Memnagar, Ahmedabad"
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
