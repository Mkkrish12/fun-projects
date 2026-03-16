"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Finally we can see how often our brand shows up in AI answers. Game changer for our GEO strategy.",
    author: "Sarah Chen",
    role: "Head of Growth",
    company: "FinTech Startup",
  },
  {
    quote:
      "The multi-model comparison and live citations gave us exactly what we needed for the board.",
    author: "Marcus Johnson",
    role: "CMO",
    company: "SMB Lending Co",
  },
  {
    quote:
      "Actionable recommendations and priority matrix - no fluff. We shipped changes in a week.",
    author: "Elena Rodriguez",
    role: "Content Lead",
    company: "Growth Agency",
  },
  {
    quote:
      "First tool we found that actually queries real AI systems. The live demo impressed everyone.",
    author: "David Park",
    role: "Product Marketing",
    company: "Series B Startup",
  },
  {
    quote:
      "SoM score and competitor breakdown made our GEO audit credible with leadership.",
    author: "Jennifer Walsh",
    role: "Director of Digital",
    company: "Finance Corp",
  },
  {
    quote:
      "The comparison outline and content gaps saved us dozens of hours of manual research.",
    author: "Alex Kim",
    role: "SEO & GEO Lead",
    company: "Marketing Agency",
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
      position += direction === "left" ? -0.4 : 0.4;
      if (Math.abs(position) >= width) position = 0;
      scroller.style.transform = `translateX(${position}px)`;
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [direction]);

  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div
        ref={scrollerRef}
        className="flex gap-4 shrink-0 py-4 will-change-transform"
        style={{ width: "max-content" }}
      >
        {[...items, ...items].map((t, i) => (
          <div
            key={`${t.author}-${i}`}
            className="w-[340px] shrink-0 p-6 rounded-2xl border border-border bg-card"
          >
            <p className="text-foreground leading-relaxed">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="mt-4 pt-4 border-t border-border flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                <span className="text-sm font-medium text-foreground">
                  {t.author.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{t.author}</p>
                <p className="text-xs text-muted-foreground">
                  {t.role}, {t.company}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TestimonialsCarousel() {
  const row1 = testimonials.slice(0, 3);
  const row2 = testimonials.slice(3, 6);

  return (
    <section id="testimonials" className="py-24 lg:py-32 overflow-hidden bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-medium text-brand mb-3">Testimonials</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground text-balance">
            Trusted by growth teams
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Marketing leaders use GEO Agent to measure and improve their AI
            search visibility.
          </p>
        </motion.div>
      </div>
      <div className="space-y-4">
        <MarqueeRow items={row1} direction="left" />
        <MarqueeRow items={row2} direction="right" />
      </div>
    </section>
  );
}
