"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-6 bg-soft dark:bg-darkbg transition-colors duration-500"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-semibold text-center mb-12 text-primary dark:text-darktext"
      >
        Get in Touch
      </motion.h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 px-6">
        {/* --- Contact Info --- */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 text-slate-700 dark:text-darkmuted"
        >
          <p className="text-lg dark:text-darktext">
            Let’s collaborate to elevate your brand and digital presence. Reach
            out today for a free consultation or project estimate.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-teal" />
              <a
                href="mailto:info@bijonmarketing.co.ke"
                className="hover:text-teal"
              >
                info@bijonmarketing.co.ke
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-teal" />
              <a href="tel:+254700123456" className="hover:text-teal">
                +254 700 123 456
              </a>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-teal" />
              <span>Nairobi, Kenya</span>
            </div>
          </div>
        </motion.div>

        {/* --- Contact Form --- */}
        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-darkcard rounded-2xl shadow-md p-8 border border-slate-200 dark:border-darkborder"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-darkbg border border-slate-300 dark:border-darkborder text-sm text-primary dark:text-darktext focus:ring-2 focus:ring-teal outline-none transition"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-darkbg border border-slate-300 dark:border-darkborder text-sm text-primary dark:text-darktext focus:ring-2 focus:ring-teal outline-none transition"
            />
          </div>
          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full mt-4 px-4 py-3 rounded-xl bg-slate-50 dark:bg-darkbg border border-slate-300 dark:border-darkborder text-sm text-primary dark:text-darktext focus:ring-2 focus:ring-teal outline-none transition"
          ></textarea>
          <button
            type="submit"
            className="mt-6 w-full px-6 py-3 rounded-xl bg-teal text-white text-sm font-semibold hover:bg-teal/80 transition"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}
