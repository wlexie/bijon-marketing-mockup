"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-6 px-6 bg-white dark:bg-darkbg text-center md:text-left"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Image Side */}
        <motion.img
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          src="/about.svg"
          alt="About Bijon Marketing"
          className="rounded-2xl w-full max-w-md mx-auto shadow-md dark:shadow-none"
        />

        {/* Text Side */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary dark:text-darktext">
            About <span className="text-teal">Bijon Marketing</span>
          </h2>

          <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
            Bijon Marketing is a digital growth agency focused on helping
            businesses expand their online footprint through innovative
            marketing strategies, data-driven campaigns, and creative design
            solutions. We empower brands to connect authentically with their
            audiences and achieve measurable results.
          </p>

          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            Our mission is to deliver cutting-edge marketing services with a
            personal touch. From startups to established enterprises, we bring
            ideas to life and drive lasting success.
          </p>

          <a
            href="#portfolio"
            className="inline-block mt-8 px-6 py-3 bg-teal text-white rounded-xl font-semibold hover:bg-coral transition"
          >
            View Our Work
          </a>
        </motion.div>
      </div>
    </section>
  );
}
