"use client";

import { motion } from "framer-motion";
import { Briefcase, Globe, BarChart3, Rocket } from "lucide-react";

const services = [
  {
    icon: <Briefcase className="w-6 h-6 text-teal" />,
    title: "Brand Strategy",
    description:
      "Crafting tailored branding strategies to position your business for growth and recognition.",
  },
  {
    icon: <Globe className="w-6 h-6 text-teal" />,
    title: "Digital Marketing",
    description:
      "Building campaigns that connect with your audience across social, web, and search platforms.",
  },
  {
    icon: <BarChart3 className="w-6 h-6 text-teal" />,
    title: "SEO Optimization",
    description:
      "Improving visibility and driving quality traffic through modern search optimization techniques.",
  },
  {
    icon: <Rocket className="w-6 h-6 text-teal" />,
    title: "Product Launches",
    description:
      "Helping you design, execute, and scale powerful go-to-market product strategies.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-6 bg-white dark:bg-darkbg text-center transition-colors duration-500"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-semibold mb-12 text-primary dark:text-darktext"
      >
        Our Services
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6 max-w-6xl mx-auto">
        {services.map((service, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-2xl bg-slate-50 dark:bg-darkcard shadow-sm border border-slate-200 dark:border-darkborder transition-colors duration-500"
          >
            <div className="flex justify-center mb-4">{service.icon}</div>
            <h3 className="text-lg font-semibold mb-2 text-primary dark:text-darktext transition-colors duration-500">
              {service.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-darkmuted transition-colors duration-500">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
