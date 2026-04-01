"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import GlassCard from "./GlassCard";

type Faq = {
  question: string;
  answer: string;
};

const faqs: Faq[] = [
  {
    question: "How fast will I see results?",
    answer: "Most clients notice better energy and sleep within 2 weeks. Visible body composition changes typically show between weeks 4-6 when nutrition, training, and sleep are followed.",
  },
  {
    question: "Do I need a gym membership?",
    answer: "No. We can design home-only programs with minimal equipment. If you have a gym, we'll leverage it. Plans are tailored to what you actually have access to.",
  },
  {
    question: "What happens during weekly check-ins?",
    answer: "We review weight trends, measurements, training logs, sleep, and stress. Based on the data we adjust macros, training volume, and recovery so progress never stalls.",
  },
  {
    question: "Is nutrition guidance vegetarian/vegan friendly?",
    answer: "Yes. Meal frameworks can be vegetarian, vegan, or mixed. We keep staples you already enjoy and add options that hit your protein and micronutrient targets.",
  },
];

function FaqItem({ faq }: { faq: Faq }) {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setOpen((prev) => !prev)}
      className="w-full text-left focus:outline-none"
    >
      <GlassCard className="w-full">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-lg font-semibold mb-2">{faq.question}</p>
            <motion.p
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
              transition={{ duration: 0.2 }}
              className="text-slate-600 dark:text-neutral-400 text-sm leading-relaxed overflow-hidden"
            >
              {faq.answer}
            </motion.p>
          </div>
          <span className={`p-2 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 transition-transform ${open ? "rotate-180" : ""}`}>
            <ChevronDown className="w-5 h-5" />
          </span>
        </div>
      </GlassCard>
    </button>
  );
}

export default function FAQSection() {
  return (
    <section id="faq" className="py-32 px-6 relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 80 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass backdrop-blur-xl text-indigo-600 dark:text-indigo-300 text-xs font-medium uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            FAQ
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Answers before you start</h2>
          <p className="text-lg text-slate-600 dark:text-neutral-400 max-w-3xl mx-auto">
            Quick clarity on the most common questions clients ask in the first call.
          </p>
        </motion.div>

        <div className="grid gap-4">
          {faqs.map((faq) => (
            <FaqItem key={faq.question} faq={faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
