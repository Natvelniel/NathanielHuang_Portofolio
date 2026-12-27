"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

import { useToast } from "@/components/ui/ToastProvider";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    showToast("Email address copied");
    window.setTimeout(() => setCopied(false), 2400);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      data-cursor="Copy"
      className="btn-press inline-flex min-h-[48px] items-center gap-2.5 rounded-[9px] border border-[rgba(238,240,236,0.24)] px-5 py-2 text-sm font-medium text-[#eef0ec] hover:bg-[#eef0ec] hover:text-[#101312]"
      aria-label={copied ? "Email copied to clipboard" : `Copy email ${email}`}
    >
      <span className="icon-swap-slot" aria-hidden="true">
        <Copy
          className={`h-4 w-4 icon-swap-layer ${
            copied ? "icon-swap-inactive" : "icon-swap-active"
          }`}
        />
        <Check
          className={`h-4 w-4 icon-swap-layer text-[#8ad4bc] ${
            copied ? "icon-swap-active" : "icon-swap-inactive"
          }`}
        />
      </span>
      <span>{copied ? "Copied email" : "Copy email"}</span>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Email address copied to clipboard." : ""}
      </span>
    </button>
  );
}
