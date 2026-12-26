import { Plus } from "lucide-react";

// Native <details>: works without JS, keeps the text searchable and indexable.
export function Disclosure({
  summary,
  children,
  open,
}: {
  summary: React.ReactNode;
  children: React.ReactNode;
  open?: boolean;
}) {
  return (
    <details open={open} className="group border-b border-border">
      <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-foreground transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1">{summary}</span>
        <Plus
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45"
        />
      </summary>
      <div className="pb-7">{children}</div>
    </details>
  );
}
