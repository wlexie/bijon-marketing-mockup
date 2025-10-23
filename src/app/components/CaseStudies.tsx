"use client";

import { motion } from "framer-motion";

const cases = [
  {
    title: "Social Media Growth for E-Commerce",
    image: "/social.jpg",
    summary:
      "Scaled engagement by 300% using targeted influencer campaigns and data analytics.",
  },
  {
    title: "SEO Transformation for Tech Startup",
    image: "/seo.jpg",
    summary:
      "Boosted organic traffic 5X within 6 months through comprehensive SEO audits and optimization.",
  },
  {
    title: "Product Launch Strategy for Fintech",
    image: "/launch.jpg",
    summary:
      "Executed a digital go-to-market strategy that resulted in a successful regional rollout.",
  },
];

export default function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="py-6 bg-slate-50 dark:bg-darkbg transition-colors duration-500"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-semibold text-center mb-12 text-primary dark:text-darktext transition-colors duration-500"
        >
          Case Studies
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases.map((c, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className="rounded-2xl overflow-hidden bg-white dark:bg-darkcard shadow-sm border border-slate-200 dark:border-darkborder transition-all duration-500 hover:shadow-md dark:hover:shadow-dark"
            >
              <div className="h-48 w-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <img
                  src={c.image}
                  alt={c.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-primary dark:text-darktext mb-2 transition-colors duration-500">
                  {c.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-darkmuted transition-colors duration-500">
                  {c.summary}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
