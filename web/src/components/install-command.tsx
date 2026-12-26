"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function InstallCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard can be blocked (insecure context, permissions). The text stays selectable.
    }
  }

  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-surface py-1.5 pl-4 pr-1.5">
      <code className="min-w-0 flex-1 break-words py-1.5 font-mono text-[11px] text-foreground sm:text-sm">
        <span aria-hidden="true" className="select-none text-accent">$ </span>
        {command}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Copied" : `Copy ${command}`}
        className="shrink-0 rounded-md p-2.5 text-muted transition-colors hover:bg-surface-high hover:text-accent"
      >
        {copied ? <Check className="h-4 w-4 text-positive" /> : <Copy className="h-4 w-4" />}
      </button>
    </div>
  );
}
