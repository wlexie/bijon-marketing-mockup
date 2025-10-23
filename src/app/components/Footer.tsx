"use client";

import { motion } from "framer-motion";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary dark:bg-darkcard text-soft dark:text-darktext py-10 transition-colors duration-500">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6"
      >
        {/* --- Brand --- */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal flex items-center justify-center text-white font-bold text-lg">
            B
          </div>
          <span className="font-semibold">Bijon Marketing</span>
        </div>

        {/* --- Socials --- */}
        <div className="flex items-center gap-4">
          {[
            { Icon: Facebook, href: "#" },
            { Icon: Twitter, href: "#" },
            { Icon: Instagram, href: "#" },
            { Icon: Linkedin, href: "#" },
          ].map(({ Icon, href }, i) => (
            <a
              key={i}
              href={href}
              className="p-2 rounded-lg hover:bg-teal/10 hover:text-teal transition"
              aria-label="Social link"
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </motion.div>

      {/* --- Divider + Bottom Note --- */}
      <div className="mt-8 text-center text-sm text-slate-500 dark:text-darkmuted">
        © {new Date().getFullYear()} Bijon Marketing. All rights reserved.
      </div>
    </footer>
  );
}
