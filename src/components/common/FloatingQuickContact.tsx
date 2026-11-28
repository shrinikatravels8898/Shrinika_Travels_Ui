'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Phone, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FloatingQuickContact: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-6 right-4 sm:right-6 z-40 flex flex-col items-end gap-2.5 pointer-events-auto select-none"
    >
      {/* Speed Dial Expanded Options */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="flex flex-col items-end gap-2.5 mb-1"
          >
            {/* Option 1: Direct Call */}
            <a
              href="tel:+917353837847"
              onClick={() => setIsOpen(false)}
              className="group flex items-center gap-2.5 bg-[#0b2a35] hover:bg-[#134957] text-white border-2 border-[#f5a300] px-4 py-2.5 rounded-full shadow-2xl shadow-black/40 hover:scale-105 active:scale-95 transition-all duration-200"
              title="Call 24/7 Desk: +91 73538 37847"
              aria-label="Call Shrinika Travels at +91 73538 37847"
            >
              <div className="relative flex items-center justify-center">
                <Phone className="w-4 h-4 text-[#f5a300] transition-transform duration-200 group-hover:rotate-12" />
              </div>
              <span className="font-bold text-xs sm:text-sm tracking-wide text-white">
                Call <span className="text-[#f5a300]">+91 73538 37847</span>
              </span>
            </a>

            {/* Option 2: WhatsApp Chat */}
            <a
              href="https://wa.me/917353837847?text=Hello%20Shrinika%20Travels,%20I%20would%20like%20to%20book%20a%20cab%20/%20tour."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="group flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white px-4 py-2.5 rounded-full shadow-2xl shadow-green-950/40 hover:scale-105 active:scale-95 transition-all duration-200"
              title="Chat with us on WhatsApp"
              aria-label="Chat with Shrinika Travels on WhatsApp"
            >
              <svg
                className="w-4 h-4 fill-current transition-transform duration-200 group-hover:scale-110"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12.031 2C6.496 2 2 6.496 2 12.031c0 1.954.557 3.784 1.523 5.334L2.094 22l4.793-1.428a10.007 10.007 0 0 0 5.144 1.46h.004c5.535 0 10.031-4.496 10.031-10.031 0-2.68-1.043-5.2-2.937-7.094A9.96 9.96 0 0 0 12.031 2zm0 18.257c-1.684 0-3.327-.45-4.757-1.302l-.341-.203-2.844.848.86-2.771-.223-.355a8.214 8.214 0 0 1-1.26-4.443c0-4.556 3.708-8.265 8.265-8.265 2.208 0 4.283.86 5.845 2.422a8.216 8.216 0 0 1 2.42 5.845c0 4.558-3.709 8.267-8.265 8.267zm4.53-6.19c-.248-.124-1.47-.725-1.697-.808-.228-.083-.394-.124-.56.124-.166.248-.642.808-.787.974-.145.166-.29.187-.538.062-.248-.124-1.048-.386-1.996-1.232-.738-.658-1.236-1.47-1.381-1.718-.145-.248-.016-.382.108-.506.112-.112.248-.29.373-.435.124-.145.166-.248.248-.415.083-.166.042-.311-.02-.435-.063-.124-.56-1.35-.768-1.85-.202-.486-.407-.42-.56-.428l-.477-.008c-.166 0-.435.062-.663.311-.228.249-.87 0.851-.87 2.075 0 1.224.891 2.407 1.016 2.573.124.166 1.754 2.678 4.249 3.755.594.256 1.058.409 1.42.524.596.19 1.139.163 1.568.099.479-.071 1.47-.601 1.677-1.182.208-.581.208-1.079.145-1.182-.062-.104-.228-.166-.477-.29z" />
              </svg>
              <span className="font-bold text-xs sm:text-sm tracking-wide text-white">
                Chat on WhatsApp
              </span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* The Single Trigger Floating Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close contact options' : 'Open 24/7 contact options'}
        className={`group relative flex items-center justify-center gap-2.5 rounded-full shadow-2xl transition-all duration-300 cursor-pointer active:scale-95 ${
          isOpen
            ? 'w-12 h-12 sm:w-14 sm:h-14 bg-[#08202a] text-white border-2 border-[#f5a300] shadow-black/50'
            : 'h-12 px-4 sm:h-14 sm:px-5 bg-gradient-to-r from-[#0b2a35] via-[#103d4d] to-[#0b2a35] text-white border-2 border-[#f5a300] shadow-xl shadow-black/40 hover:scale-105 hover:border-[#ffb71f]'
        }`}
      >
        {isOpen ? (
          <X className="w-5 h-5 sm:w-6 sm:h-6 text-[#f5a300]" />
        ) : (
          <>
            <div className="relative flex items-center justify-center">
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#f5a300] transition-transform duration-300 group-hover:rotate-12" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#34d399] rounded-full animate-ping opacity-80" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#34d399] rounded-full" />
            </div>
            <span className="font-serif font-black text-xs sm:text-sm tracking-wide text-white whitespace-nowrap">
              Need Help? <span className="text-[#f5a300]">Contact</span>
            </span>
          </>
        )}
      </button>
    </div>
  );
};

export default FloatingQuickContact;
