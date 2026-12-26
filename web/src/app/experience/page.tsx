import Image from "next/image";
import Link from "next/link";
import { Briefcase, Globe, Smartphone, GitBranch, type LucideIcon } from "lucide-react";
import { experience } from "@/lib/data/experience";
import { profile } from "@/lib/data/profile";
import { SectionHeading } from "@/components/ui";
import { Timeline, TimelineItem } from "@/components/timeline";
import { Reveal } from "@/components/reveal";
import { pageMetadata } from "@/lib/site";

const iconFor: Record<string, LucideIcon> = {
  "Various US Clients": Globe,
  LandlordNde24: Smartphone,
  "Daytona & Outreachy (Fedora)": GitBranch,
};

export const metadata = pageMetadata({
  title: "Experience",
  description: `Professional experience for ${profile.name}, senior software engineer and architect available for remote engagements.`,
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <div>
      <SectionHeading
        as="h1"
        index={1}
        eyebrow="Work history"
        title="Experience"
        description="A chronological record of roles, projects, and production systems I've worked on. For engagement options, see services."
      />

      <Timeline>
        {experience.map((entry, index) => {
          const Icon = iconFor[entry.org] ?? Briefcase;
          return (
            <TimelineItem key={`${entry.org}-${entry.period}`} icon={Icon} delay={index * 0.05}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-medium text-foreground">
                  {entry.role} · {entry.org}
                </h3>
                <span className="font-mono text-xs text-muted">{entry.period}</span>
              </div>
              <p className="text-sm text-muted">{entry.location}</p>
              {entry.summary && (
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
                  {entry.summary}
                </p>
              )}
              <ul className="mt-3 flex max-w-2xl flex-col gap-2">
                {entry.highlights.map((point) => (
                  <li key={point} className="text-base leading-relaxed text-muted">
                    <span className="mr-2 text-accent">›</span>
                    {point}
                  </li>
                ))}
              </ul>
            </TimelineItem>
          );
        })}
      </Timeline>

      <Reveal className="mt-10 sm:mt-16" delay={0.1}>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-surface p-6">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
              Beyond the code
            </h2>
            <p className="mt-2 max-w-md text-base text-muted">
              Teaching, mentoring, community leadership, and certifications live on their own page.
              Mentoring engagements are described under services.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/community"
              className="shrink-0 rounded-md border border-border px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent"
            >
              View community & teaching →
            </Link>
            <Link
              href="/services"
              className="shrink-0 rounded-md border border-border px-4 py-2 text-sm text-foreground hover:border-accent hover:text-accent"
            >
              View services →
            </Link>
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-10" delay={0.15}>
        <h2 className="font-mono text-xs uppercase tracking-wider text-accent">Education</h2>
        <div className="mt-4 flex flex-col gap-3">
          {profile.education.map((item) => (
            <div
              key={item.credential}
              className={`border-b border-border ${item.photos ? "pb-8" : "pb-3"}`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-medium text-foreground">{item.credential}</h3>
                  <p className="text-sm text-muted">
                    {item.honours && <span className="text-gold">{item.honours} · </span>}
                    {item.institution}
                  </p>
                </div>
                <span className="font-mono text-xs text-muted">{item.period}</span>
              </div>
              {item.summary && (
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">{item.summary}</p>
              )}
              {item.project && (
                <Link
                  href={item.project.href}
                  className="mt-3 inline-block text-sm text-accent hover:underline"
                >
                  {item.project.label} →
                </Link>
              )}
              {item.photos && (
                // Flex-grow by aspect ratio keeps mixed crops at one shared height.
                <div className="mt-6 flex max-w-2xl gap-3">
                  {item.photos.map((photo) => (
                    <div
                      key={photo.src}
                      className="relative min-w-0 basis-0 overflow-hidden rounded-lg border border-border"
                      style={{
                        flexGrow: photo.width / photo.height,
                        aspectRatio: `${photo.width} / ${photo.height}`,
                      }}
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(min-width: 720px) 430px, 62vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
