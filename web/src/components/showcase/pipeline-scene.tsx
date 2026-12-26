"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { Check, X, Loader } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const nodes = ["Commit", "Build", "Test", "Deploy"];

const stages = [
  { status: "Running", log: "› running tests" },
  { status: "Failed", log: "✕ tests failed" },
  { status: "Diagnosing", log: "› reading build logs" },
  { status: "Diagnosing", log: "› root cause: dependency conflict" },
  { status: "Recovering", log: "› applying fix, running again" },
  { status: "Healthy", log: "✓ tests passed, deployed" },
];
const LAST = stages.length - 1;

type NodeState = "idle" | "active" | "failed" | "done";

function nodeState(node: number, stage: number): NodeState {
  if (stage === LAST || node < 2) return "done";
  if (node === 3) return "idle";
  if (stage === 0 || stage === 4) return "active";
  return "failed";
}

const nodeStyles: Record<NodeState, string> = {
  idle: "border-border text-muted",
  active: "border-accent text-accent",
  failed: "border-red-400 bg-red-400/10 text-red-400",
  done: "border-positive bg-positive/10 text-positive",
};

/** The pipeline itself, drawn at a given stage of the failure and recovery. */
export function PipelinePanel({ stage = LAST }: { stage?: number }) {
  const { status } = stages[stage];
  const statusColor =
    status === "Failed" ? "text-red-400" : status === "Healthy" ? "text-positive" : "text-accent";

  return (
    <div
      role="img"
      aria-label="Illustration: a CI/CD pipeline fails at the test step, finds the cause in its logs, applies a fix and turns healthy again."
      className="rounded-xl border border-border bg-surface p-5 shadow-2xl shadow-black/40 sm:p-8"
    >
      <div className="flex items-center justify-between font-mono text-xs">
        <span className="text-muted">pipeline / main</span>
        <span className={`transition-colors duration-300 ${statusColor}`}>{status}</span>
      </div>

      <div className="mt-6 flex items-start sm:mt-10">
        {nodes.map((label, i) => {
          const state = nodeState(i, stage);
          return (
            <div key={label} className={`flex items-start ${i > 0 ? "flex-1" : ""}`}>
              {i > 0 && (
                <span className="mt-5 h-px flex-1 bg-border sm:mt-7">
                  <span
                    className={`block h-px origin-left bg-positive transition-transform duration-700 ${
                      state === "idle" ? "scale-x-0" : "scale-x-100"
                    }`}
                  />
                </span>
              )}
              <span className="flex w-12 flex-col items-center gap-3 sm:w-20">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-500 sm:h-14 sm:w-14 ${nodeStyles[state]}`}
                >
                  {state === "done" && <Check className="h-4 w-4 sm:h-5 sm:w-5" />}
                  {state === "failed" && <X className="h-4 w-4 sm:h-5 sm:w-5" />}
                  {state === "active" && (
                    <Loader className="h-4 w-4 motion-safe:animate-spin sm:h-5 sm:w-5" />
                  )}
                </span>
                <span className="font-mono text-[11px] text-muted sm:text-xs">{label}</span>
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-6 border-t border-border pt-4 font-mono text-xs leading-6 sm:mt-10 sm:text-sm sm:leading-7">
        {stages.map((s, i) => (
          <p
            key={s.log}
            className={`transition-all duration-300 ${i <= stage ? "opacity-100" : "translate-y-1 opacity-0"} ${
              i === 1 ? "text-red-400" : i === LAST ? "text-positive" : "text-muted"
            }`}
          >
            {s.log}
          </p>
        ))}
      </div>
    </div>
  );
}

/** Pins to the viewport while scrolling walks the pipeline from failure to recovery. */
export function PipelineScene({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [scrolled, setScrolled] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    // Finish at 85% so the healed state holds for a moment before release.
    setScrolled(Math.min(LAST, Math.floor((v / 0.85) * LAST + 0.001)));
  });

  return (
    <div ref={ref} className="h-[185vh] motion-reduce:h-auto">
      <div className="sticky top-18 motion-reduce:static lg:top-[max(5rem,calc(50vh-14rem))]">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div>{children}</div>
          <PipelinePanel stage={reduced ? LAST : scrolled} />
        </div>
      </div>
    </div>
  );
}
