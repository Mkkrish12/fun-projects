"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Finally we can see how often our brand shows up in AI answers. Game changer for our GEO strategy.",
    author: "Sarah Chen",
    role: "Head of Growth, FinTech Startup",
  },
  {
    quote:
      "The multi-model comparison and live citations gave us exactly what we needed for the board.",
    author: "Marcus Johnson",
    role: "CMO, SMB Lending Co",
  },
  {
    quote:
      "Actionable recommendations and priority matrix—no fluff. We shipped changes in a week.",
    author: "Elena Rodriguez",
    role: "Content Lead",
  },
  {
    quote:
      "First tool we found that actually queries real AI systems. Judges loved the live demo.",
    author: "David Park",
    role: "Product Marketing",
  },
  {
    quote:
      "SoM score and competitor breakdown made our GEO audit credible with leadership.",
    author: "Jennifer Walsh",
    role: "Director of Digital",
  },
  {
    quote:
      "Wikipedia draft and comparison outline were spot-on. Saved us dozens of hours.",
    author: "Alex Kim",
    role: "SEO & GEO Lead",
  },
];

function MarqueeRow({
  items,
  direction,
}: {
  items: typeof testimonials;
  direction: "left" | "right";
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const width = scroller.scrollWidth / 2;
    let position = 0;
    let raf: number;

    const animate = () => {
      position += direction === "left" ? -0.5 : 0.5;
      if (Math.abs(position) >= width) position = 0;
      scroller.style.transform = `translateX(${position}px)`;
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [direction]);

  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
      <div
        ref={scrollerRef}
        className="flex gap-6 shrink-0 py-4 will-change-transform"
        style={{ width: "max-content" }}
      >
        {[...items, ...items].map((t, i) => (
          <Card
            key={`${t.author}-${i}`}
            className="w-[320px] shrink-0"
          >
            <CardHeader className="pb-2">
              <Quote className="h-8 w-8 text-primary/60" />
            </CardHeader>
            <CardContent className="pb-2">
              <p className="text-sm text-muted-foreground">&ldquo;{t.quote}&rdquo;</p>
            </CardContent>
            <CardFooter className="pt-2 text-sm">
              <span className="font-medium">{t.author}</span>
              <span className="text-muted-foreground"> — {t.role}</span>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function TestimonialsCarousel() {
  const row1 = testimonials.slice(0, 3);
  const row2 = testimonials.slice(3, 6);

  return (
    <section className="py-24 px-4 overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            What teams are saying
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            GEO Agent is built for live audits and real evidence.
          </p>
        </motion.div>
        <div className="space-y-6">
          <MarqueeRow items={row1} direction="left" />
          <MarqueeRow items={row2} direction="right" />
        </div>
      </div>
    </section>
  );
}
