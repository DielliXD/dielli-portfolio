"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { copyToClipboard, cn } from "@/lib/utils";
import { CheckIcon, CopyIcon } from "./icons";
import { useToast } from "./toast";

export function CopyEmailButton({ className }: { className?: string }) {
  const toast = useToast();
  const [copied, setCopied] = useState(false);

  async function onClick() {
    if (await copyToClipboard(profile.email)) {
      toast("copied!");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Copy email address"
      className={cn(
        "border-border bg-surface text-muted hover:border-accent hover:text-accent inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-xs transition-colors",
        className,
      )}
    >
      {copied ? <CheckIcon width={14} height={14} /> : <CopyIcon width={14} height={14} />}
      {copied ? "copied" : "copy"}
    </button>
  );
}
