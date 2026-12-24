import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useSite } from '../context/SiteContext';
import { buildWhatsAppLink } from '../lib/api';

export const FloatingWhatsApp: React.FC = () => {
  const { data } = useSite();
  const contact = data?.settings?.contact;
  const waLink = buildWhatsAppLink(contact?.whatsappNumber || '919054372690', contact?.whatsappMessage);

  return (
    <motion.a
      href={waLink}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Yugantar Technologies on WhatsApp"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group flex h-[54px] w-[54px] sm:h-auto sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#032249] text-white sm:pl-3.5 sm:pr-4 sm:py-3 shadow-[0_14px_34px_-8px_rgba(3,34,73,0.5)] border border-white/15 hover:bg-[#0679CE] transition-colors"
    >
      <span className="relative flex h-8 w-8 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-emerald-500 text-white shrink-0">
        <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
        <MessageCircle className="w-4 h-4 relative z-10" />
      </span>
      <span className="hidden sm:inline text-xs font-semibold tracking-wide pr-0.5">
        WhatsApp Us
      </span>
    </motion.a>
  );
};
