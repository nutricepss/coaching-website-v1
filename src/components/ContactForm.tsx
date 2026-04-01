"use client";

import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import GlassCard from "./GlassCard";

const inputClass =
  "w-full bg-white/50 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl p-4 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 backdrop-blur-sm transition-all";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    confirmEmail: "",
    goal: "Fat Loss & Aesthetics",
    story: "",
    botField: "", // honeypot
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { name, email, confirmEmail, goal, story, botField } = formData;
    if (!name || !email || !confirmEmail || !goal || !story) {
      setError("Please fill in every field so I can tailor the first call to you.");
      return;
    }
    if (email !== confirmEmail) {
      setError("Emails do not match. Please double-check.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Enter a valid email address.");
      return;
    }

    setLoading(true);
    setError("");
    setSubmitted(false);

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, goal, story, botField }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Something went wrong. Try again.");
      }

      setSubmitted(true);
      setFormData({ name: "", email: "", confirmEmail: "", goal: "Fat Loss & Aesthetics", story: "", botField: "" });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to submit right now.");
    } finally {
      setLoading(false);
    }
  };

  const updateField = (key: keyof typeof formData) => (value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setSubmitted(false);
  };

  return (
    <section id="apply" className="py-32 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/[0.03] to-transparent pointer-events-none" />

      <div className="max-w-2xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 80 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Begin.</h2>
          <p className="text-slate-600 dark:text-neutral-400">Start your transformation journey today.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 80, delay: 0.1 }}
        >
          <GlassCard hover={false} className="backdrop-blur-2xl p-8 md:p-12">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-500 dark:text-neutral-500 tracking-wider">Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => updateField("name")(e.target.value)}
                    className={inputClass}
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-500 dark:text-neutral-500 tracking-wider">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => updateField("email")(e.target.value)}
                    className={inputClass}
                    placeholder="john@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-500 dark:text-neutral-500 tracking-wider">Confirm Email</label>
                  <input
                    type="email"
                    required
                    value={formData.confirmEmail}
                    onChange={(e) => updateField("confirmEmail")(e.target.value)}
                    className={inputClass}
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-500 dark:text-neutral-500 tracking-wider">Goal</label>
                <select
                  required
                  value={formData.goal}
                  onChange={(e) => updateField("goal")(e.target.value)}
                  className={`${inputClass} appearance-none`}
                >
                  <option value="Fat Loss & Aesthetics">Fat Loss & Aesthetics</option>
                  <option value="Muscle & Strength">Muscle & Strength</option>
                  <option value="Lifestyle Optimization">Lifestyle Optimization</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-500 dark:text-neutral-500 tracking-wider">Your Story</label>
                <textarea
                  rows={4}
                  required
                  value={formData.story}
                  onChange={(e) => updateField("story")(e.target.value)}
                  className={inputClass}
                  placeholder="What have you tried before?"
                />
              </div>
              <input
                type="text"
                value={formData.botField}
                onChange={(e) => updateField("botField")(e.target.value)}
                className="hidden"
                aria-hidden
                tabIndex={-1}
                autoComplete="off"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full py-5 rounded-xl bg-indigo-600 text-white font-bold text-lg hover:bg-indigo-500 transition-all hover:shadow-[0_0_40px_-10px_rgba(79,70,229,0.5)] hover:scale-[1.02] disabled:opacity-60 disabled:hover:scale-100"
              >
                {loading ? "Submitting..." : "Submit Application"}
              </button>
              {error && <p className="text-sm text-rose-500 text-center">{error}</p>}
              {submitted && !error && (
                <p className="text-sm text-emerald-600 dark:text-emerald-400 text-center font-medium">
                  Application received. I’ll reply with next steps within one working day.
                </p>
              )}
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
