"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="flex flex-col items-center justify-center min-h-screen px-6 text-center bg-gradient-to-b from-soft to-white dark:from-darkbg dark:to-black"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-primary dark:text-darktext">
          Empowering Your <span className="text-teal">Digital Growth</span>
        </h1>

        <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 mb-10">
          We help ambitious brands transform their online presence through
          strategy, creativity, and data-driven marketing solutions.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#services"
            className="px-8 py-3 rounded-xl bg-teal text-white font-semibold hover:bg-coral transition"
          >
            Our Services
          </a>
          <a
            href="#contact"
            className="px-8 py-3 rounded-xl border border-teal text-teal font-semibold hover:bg-teal hover:text-white transition"
          >
            Get in Touch
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 1 }}
        className="mt-16 w-full max-w-4xl"
      >
        <img
          src="/dm.jpg"
          alt="Digital Marketing Illustration"
          className="mx-auto w-full max-w-[700px] drop-shadow-lg dark:opacity-90"
        />
      </motion.div>
    </section>
  );
}
