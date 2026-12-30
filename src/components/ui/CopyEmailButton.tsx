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
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(textarea);
    }

    if (ok) {
      setCopied(true);
      showToast("Email address copied");
      window.setTimeout(() => setCopied(false), 2400);
    } else {
      showToast("Could not copy automatically — please copy email manually");
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="btn-press inline-flex min-h-[48px] items-center gap-2.5 rounded-[8px] border border-[oklch(1_0_0/0.14)] bg-[#101216] ps-[18px] pe-5 py-2 text-sm font-medium text-[#f5f5f3] hover:border-[oklch(1_0_0/0.28)] hover:bg-[#f5f5f3] hover:text-[#08090a]"
      aria-label={copied ? "Email copied to clipboard" : `Copy email ${email}`}
    >
      <span className="icon-swap-slot" aria-hidden="true">
        <Copy
          className={`h-4 w-4 icon-swap-layer ${
            copied ? "icon-swap-inactive" : "icon-swap-active"
          }`}
          strokeWidth={1.75}
          absoluteStrokeWidth
        />
        <Check
          className={`h-4 w-4 icon-swap-layer text-[#c8cdd4] ${
            copied ? "icon-swap-active" : "icon-swap-inactive"
          }`}
          strokeWidth={1.75}
          absoluteStrokeWidth
        />
      </span>
      <span>{copied ? "Copied email" : "Copy email"}</span>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Email address copied to clipboard." : ""}
      </span>
    </button>
  );
}
