"use client";

import { useEffect, useState } from "react";
import { Check, Link2 } from "lucide-react";
import { useToast } from "@/components/ui/ToastProvider";

export function LiveWibClock() {
  const [time, setTime] = useState<string>("--:-- WIB");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    function tick() {
      setTime(`${formatter.format(new Date())} WIB`);
    }

    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-[11.5px] tabular-nums text-[#b2b8b3]">
      {time}
    </span>
  );
}

export function CopyLinkButton() {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  async function handleCopyLink() {
    const url = window.location.origin + "/";
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = url;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    showToast("Portfolio link copied");
    window.setTimeout(() => setCopied(false), 2400);
  }

  return (
    <button
      type="button"
      onClick={handleCopyLink}
      data-cursor="Copy"
      className="btn-press inline-flex min-h-[44px] items-center justify-between gap-3 rounded-[9px] border border-[rgba(238,240,236,0.12)] bg-[#101312]/60 px-4 text-[14px] font-medium text-[#eef0ec] hover:border-[#8ad4bc] hover:text-[#8ad4bc]"
    >
      <span>{copied ? "Link copied" : "Copy portfolio link"}</span>
      <span className="icon-swap-slot" aria-hidden="true">
        <Link2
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
    </button>
  );
}
