"use client";

import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  BarChart3,
  Search,
  FileCheck,
  Lightbulb,
} from "lucide-react";

const features = [
  {
    title: "SoM measurement",
    description:
      "See what share of AI answers mention your brand vs. competitors across multiple models.",
    icon: BarChart3,
  },
  {
    title: "Multi-model comparison",
    description:
      "Query Tavily and Groq live—no cached or fake data.",
    icon: Search,
  },
  {
    title: "Live evidence",
    description:
      "Every finding links to real URLs and raw responses so you can verify and cite.",
    icon: FileCheck,
  },
  {
    title: "Actionable recommendations",
    description:
      "Get prioritized GEO content strategy, comparison outlines, and schema suggestions.",
    icon: Lightbulb,
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="py-24 px-4 bg-muted/30 dark:bg-muted/10"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Why GEO Agent
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Live data only.
          </p>
        </motion.div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="h-full transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <feature.icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0" />
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
