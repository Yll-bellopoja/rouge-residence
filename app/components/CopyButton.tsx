"use client";

import { useState } from "react";

export default function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied ✓",
  className = "",
}: {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard not available: the value stays visible to copy by hand.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`rounded-full border px-4 py-2 text-xs font-medium transition ${className}`}
    >
      {copied ? copiedLabel : label}
    </button>
  );
}
