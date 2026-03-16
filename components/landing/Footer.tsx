"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const footerLinks = [
  { label: "Product", href: "#features" },
  { label: "Audit", href: "/audit" },
  { label: "Privacy", href: "#" },
  { label: "Contact", href: "#" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <footer className="border-t bg-muted/30 dark:bg-muted/10">
      <div className="container mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <p className="text-lg font-semibold">AI Finance Tools</p>
            <p className="text-sm text-muted-foreground">
              GEO Agent for SMB lending. Measure Share of Model, get live
              evidence, improve positioning.
            </p>
          </div>
          <div>
            <p className="font-medium mb-4">Links</p>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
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
          <div className="lg:col-span-2">
            <p className="font-medium mb-4">Newsletter</p>
            <p className="text-sm text-muted-foreground mb-4">
              Get GEO tips and product updates.
            </p>
            {submitted ? (
              <p className="text-sm text-primary">
                Thanks for subscribing. We&apos;ll be in touch.
              </p>
            ) : (
              <form
                onSubmit={handleNewsletter}
                className="flex flex-col sm:flex-row gap-2 max-w-md"
              >
                <Input
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1"
                />
                <Button type="submit" variant="secondary">
                  Subscribe
                </Button>
              </form>
            )}
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} GEO Agent.
        </div>
      </div>
    </footer>
  );
}
