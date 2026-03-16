"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Search,
  FileCheck,
  Lightbulb,
  Zap,
  Shield,
} from "lucide-react";

const features = [
  {
    title: "Share of Model Score",
    description:
      "See exactly how often AI systems recommend your brand vs. competitors in real user queries.",
    icon: BarChart3,
  },
  {
    title: "Multi-Model Analysis",
    description:
      "Query Tavily and Groq live for comprehensive coverage across different AI architectures.",
    icon: Search,
  },
  {
    title: "Verified Evidence",
    description:
      "Every finding links to real URLs and raw API responses you can independently verify.",
    icon: FileCheck,
  },
  {
    title: "GEO Recommendations",
    description:
      "Get prioritized content strategies, comparison outlines, and schema markup suggestions.",
    icon: Lightbulb,
  },
  {
    title: "Real-Time Data",
    description:
      "No cached or synthetic data. Every audit queries live AI systems for current results.",
    icon: Zap,
  },
  {
    title: "Privacy First",
    description:
      "Your brand data stays secure. We never share competitive insights across clients.",
    icon: Shield,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function Features() {
  return (
    <section id="features" className="py-24 lg:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-medium text-brand mb-3">Features</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground text-balance">
            Everything you need for GEO audits
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Built for marketing teams who need credible, actionable insights
            into their AI search visibility.
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group relative p-6 rounded-2xl border border-border bg-card transition-all duration-300 hover:border-brand/30 hover:shadow-lg hover:shadow-brand/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-foreground mb-4 group-hover:bg-brand/10 group-hover:text-brand transition-colors">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl border border-border bg-muted/30">
            <p className="text-foreground font-medium">
              Ready to see your AI visibility score?
            </p>
            <a
              href="/audit"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Run your first audit
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
