import Image from "next/image";
import Link from "next/link";
import { experience } from "@/lib/data/experience";
import { profile } from "@/lib/data/profile";
import { SectionHeading } from "@/components/ui";
import { AnimatedNumber } from "@/components/animated-number";
import { Disclosure } from "@/components/disclosure";
import { Reveal } from "@/components/reveal";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Experience",
  description: `Professional experience for ${profile.name}, senior software engineer and architect available for remote engagements.`,
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <div>
      <SectionHeading as="h1" title="Experience" />

      <dl className="mb-12 grid grid-cols-2 gap-6 sm:grid-cols-3">
        {profile.stats
          .filter((stat) => /^\d/.test(stat.value))
          .map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-base text-muted">{stat.label}</dt>
              <dd className="text-5xl font-semibold text-foreground sm:text-7xl">
                <AnimatedNumber value={stat.value} />
              </dd>
            </div>
          ))}
      </dl>

      <div className="border-t border-border">
        {experience.map((entry, index) => (
          <Reveal key={`${entry.org}-${entry.period}`}>
            <Disclosure
              open={index === 0}
              summary={
                <span className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-6">
                  <span className="font-mono text-xs text-muted">{entry.period}</span>
                  <span>
                    <span className="block text-xl font-medium sm:text-2xl">{entry.org}</span>
                    <span className="mt-1 block text-base text-muted">{entry.role}</span>
                  </span>
                </span>
              }
            >
              <div className="max-w-3xl sm:pl-46">
                <p className="font-mono text-xs text-muted">{entry.location}</p>
                <ul className="mt-3 flex flex-col gap-2">
                  {entry.highlights.map((point) => (
                    <li key={point} className="text-base leading-relaxed text-muted">
                      <span className="mr-2 text-accent">›</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Disclosure>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14 sm:mt-20">
        <h2 className="text-4xl font-semibold text-foreground sm:text-5xl">Education</h2>
        <div className="mt-8 flex flex-col gap-3">
          {profile.education.map((item) => (
            <div
              key={item.credential}
              className={`border-b border-border ${item.photos ? "pb-8" : "pb-3"}`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-xl font-medium text-foreground sm:text-2xl">{item.credential}</h3>
                  <p className="mt-1 text-base text-muted">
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
                <div className="mt-8 flex gap-3 sm:gap-5">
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
                        sizes="(min-width: 1280px) 790px, 65vw"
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
