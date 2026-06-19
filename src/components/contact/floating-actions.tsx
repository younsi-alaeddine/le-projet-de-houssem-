"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "@/components/animations/magnetic-button";
import { SITE } from "@/lib/constants";

export function FloatingActions() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              transition={{ delay: 0.05 }}
            >
              <MagneticButton>
                <Link
                  href="/booking"
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-surface-container px-5 py-3 text-sm font-medium backdrop-blur-xl transition-colors hover:border-gold/40"
                  data-cursor
                >
                  <Calendar className="h-4 w-4 text-gold" />
                  Book Session
                </Link>
              </MagneticButton>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
            >
              <MagneticButton>
                <a
                  href={`https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-surface-container px-5 py-3 text-sm font-medium backdrop-blur-xl transition-colors hover:border-gold/40"
                  data-cursor
                >
                  <MessageCircle className="h-4 w-4 text-gold" />
                  WhatsApp
                </a>
              </MagneticButton>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <MagneticButton>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-black shadow-lg shadow-gold/30 transition-transform hover:scale-105"
          aria-label="Quick actions"
          data-cursor
        >
          <motion.span animate={{ rotate: open ? 45 : 0 }}>+</motion.span>
        </button>
      </MagneticButton>
    </div>
  );
}
