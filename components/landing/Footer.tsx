"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, ArrowRight } from "lucide-react";

const footerLinks = {
  product: [
    { label: "Features", href: "#features" },
    { label: "Audit", href: "/audit" },
    { label: "Pricing", href: "#" },
  ],
  company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
  ],
  legal: [
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
  ],
};

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <footer className="border-t border-border bg-background">
      {/* CTA Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 lg:py-20">
        <div className="relative overflow-hidden rounded-3xl bg-foreground p-8 lg:p-12">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-xl">
              <h3 className="text-2xl lg:text-3xl font-bold text-background">
                Ready to measure your AI visibility?
              </h3>
              <p className="mt-3 text-background/70">
                Run your first GEO audit in minutes. No credit card required.
              </p>
            </div>
            <Link
              href="/audit"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-background px-6 text-base font-medium text-foreground transition-all hover:gap-3 shrink-0"
            >
              Start Free Audit
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand/10 rounded-full blur-3xl" />
        </div>
      </div>

      {/* Main footer */}
      <div className="border-t border-border">
        <div className="max-w-6xl mx-auto px-6 py-12 lg:py-16">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Left side - Brand + Newsletter */}
            <div className="space-y-8">
              <div>
                <Link href="/" className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground">
                    <Sparkles className="h-4 w-4 text-background" />
                  </div>
                  <span className="text-lg font-semibold text-foreground">GEO Agent</span>
                </Link>
                <p className="mt-4 text-muted-foreground max-w-sm leading-relaxed">
                  Measure your brand&apos;s Share of Model in AI search. Get live
                  evidence and actionable GEO recommendations.
                </p>
              </div>

              {/* Newsletter */}
              <div>
                <p className="font-medium text-foreground mb-3">Stay updated</p>
                {submitted ? (
                  <p className="text-sm text-brand">
                    Thanks for subscribing! We&apos;ll keep you posted.
                  </p>
                ) : (
                  <form
                    onSubmit={handleNewsletter}
                    className="flex gap-2 max-w-sm"
                  >
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex-1 h-10 bg-muted border-border"
                      required
                    />
                    <Button
                      type="submit"
                      className="h-10 bg-foreground text-background hover:bg-foreground/90"
                    >
                      Subscribe
                    </Button>
                  </form>
                )}
              </div>
            </div>

            {/* Right side - Links */}
            <div className="grid grid-cols-3 gap-8">
              <div>
                <p className="font-medium text-foreground mb-4">Product</p>
                <ul className="space-y-3">
                  {footerLinks.product.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-medium text-foreground mb-4">Company</p>
                <ul className="space-y-3">
                  {footerLinks.company.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-medium text-foreground mb-4">Legal</p>
                <ul className="space-y-3">
                  {footerLinks.legal.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              {new Date().getFullYear()} GEO Agent. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Twitter
              </Link>
              <Link
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                LinkedIn
              </Link>
              <Link
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                GitHub
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
