import { skillGroups } from "@/lib/data/skills";
import { SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Stack",
  description:
    "Languages, frameworks, cloud infrastructure, and tools used across production systems: Python, TypeScript, Django, React, PostgreSQL, Docker, Azure, AWS, and more.",
  path: "/stack",
});

export default function StackPage() {
  return (
    <div>
      <Reveal>
        <SectionHeading as="h1" title="Tools I work with" />
      </Reveal>
      <dl className="border-t border-border">
        {skillGroups.map((group) => (
          <Reveal key={group.category}>
            <div className="group grid gap-3 border-b border-border py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
              <dt className="pt-1 text-base text-muted transition-colors group-hover:text-accent">
                {group.category}
              </dt>
              <dd className="flex flex-wrap gap-x-6 gap-y-1.5 text-xl font-medium text-foreground sm:text-2xl">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </div>
  );
}
