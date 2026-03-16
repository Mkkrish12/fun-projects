"use client";

import { useState, useEffect } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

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
    <div className={cn("space-y-4", className)}>
      <Label>Brand (SMB Lending, USA)</Label>
      <div className="flex flex-col sm:flex-row gap-2">
        <select
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
          <option value="">Select a brand</option>
          {SMB_LENDERS.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
          <option value="__other__">Other (type below)</option>
        </select>
        {isOther && (
          <Input
            placeholder="Brand name"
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
      <p className="text-xs text-muted-foreground">
        Industry: SMB Lending (USA). Pick one brand to audit.
      </p>
    </div>
  );
}
