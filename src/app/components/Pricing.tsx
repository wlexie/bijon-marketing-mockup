"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "KES 3,900/mo",
    features: [
      "Basic analytics dashboard",
      "Email support",
      "Up to 3 campaigns",
    ],
  },
  {
    name: "Pro",
    price: "KES 10,500/mo",
    features: [
      "Advanced analytics",
      "Priority support",
      "Up to 10 campaigns",
      "Custom branding",
    ],
  },
  {
    name: "Enterprise",
    price: "KES 19,900/mo",
    features: [
      "Full access to all tools",
      "Dedicated success manager",
      "Unlimited campaigns",
      "Custom integrations",
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="py-6 bg-white dark:bg-darkbg transition-colors duration-500"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-semibold text-center mb-12 text-primary dark:text-darktext"
      >
        Pricing Plans
      </motion.h2>

      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 25px rgba(255, 122, 89, 0.25)",
            }}
            transition={{ type: "spring", stiffness: 200, damping: 12 }}
            className="p-8 rounded-2xl bg-slate-50 dark:bg-darkcard shadow-md border border-slate-200 dark:border-darkborder text-center transition-all duration-500"
          >
            <h3 className="text-xl font-semibold text-primary dark:text-darktext mb-3">
              {plan.name}
            </h3>
            <p className="text-3xl font-bold text-teal mb-6">{plan.price}</p>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-darkmuted">
              {plan.features.map((f, j) => (
                <li key={j} className="flex items-center justify-center gap-2">
                  <CheckCircle className="w-4 h-4 text-teal" />
                  {f}
                </li>
              ))}
            </ul>
            <button className="mt-6 px-6 py-2 rounded-xl bg-teal text-white text-sm hover:bg-teal/80 transition-all duration-300">
              Choose Plan
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
