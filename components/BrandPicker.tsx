"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

const SMB_LENDERS = [
  "Bluevine",
  "Fundbox",
  "OnDeck",
  "Kabbage",
  "Lendio",
  "Funding Circle",
  "Credibly",
  "Rapid Finance",
];

export interface BrandPickerProps {
  value: string;
  onChange: (brand: string) => void;
  className?: string;
}

export function BrandPicker({ value, onChange, className }: BrandPickerProps) {
  const [other, setOther] = useState("");
  const isOther =
    value === "__other__" || (value !== "" && !SMB_LENDERS.includes(value));

  useEffect(() => {
    if (value && !SMB_LENDERS.includes(value) && value !== "__other__") {
      setOther(value);
    }
  }, [value]);

  return (
    <div className={cn("space-y-3", className)}>
      <div>
        <label className="text-sm font-medium text-foreground">
          Brand
        </label>
        <p className="mt-1 text-sm text-muted-foreground">
          Select an SMB lending brand (USA market) to audit
        </p>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <select
            className="flex h-10 w-full appearance-none rounded-lg border border-border bg-background px-3 py-2 pr-10 text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            value={isOther ? "__other__" : value || ""}
            onChange={(e) => {
              const v = e.target.value;
              if (v === "__other__") {
                onChange("__other__");
              } else {
                onChange(v);
              }
            }}
          >
            <option value="">Select a brand...</option>
            {SMB_LENDERS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
            <option value="__other__">Other (enter custom)</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
        </div>
        
        {isOther && (
          <Input
            placeholder="Enter brand name"
            value={value !== "__other__" ? value : other}
            onChange={(e) => {
              const v = e.target.value;
              setOther(v);
              onChange(v);
            }}
            className="sm:max-w-[200px]"
          />
        )}
      </div>
    </div>
  );
}
