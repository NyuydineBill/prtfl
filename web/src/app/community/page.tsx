import Image from "next/image";
import { GraduationCap, Users, Award, Sparkles } from "lucide-react";
import { teaching } from "@/lib/data/teaching";
import { leadership } from "@/lib/data/leadership";
import { certifications } from "@/lib/data/certifications";
import { SectionHeading } from "@/components/ui";
import { Timeline, TimelineItem } from "@/components/timeline";
import { OrgBadge } from "@/components/org-badge";
import { Gallery } from "@/components/gallery";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Community",
  description:
    "Teaching, mentorship, and leadership work: IT instruction, tutoring, and past leadership of the Microsoft Learn Student Ambassadors chapter at the University of Bamenda.",
  path: "/community",
});

export default function CommunityPage() {
  const featuredCert = certifications.find((c) => c.featured);
  const otherCerts = certifications.filter((c) => !c.featured);

  return (
    <div className="flex flex-col gap-12 sm:gap-16">
      <SectionHeading as="h1" title="Teaching & community" description="I tutor, I train people in person, and I've led a student tech community." />

      {/* Teaching */}
      <section>
        <div className="mb-8 flex items-center gap-2">
          <GraduationCap className="h-4 w-4 text-accent" />
          <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
            Teaching experience
          </h2>
        </div>
        <Timeline>
          {teaching.map((entry, index) => (
            <TimelineItem key={entry.role + entry.org} icon={GraduationCap} delay={index * 0.05}>
              <div className="flex items-start gap-3">
                <OrgBadge name={entry.org} logoSrc={entry.logo} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-medium text-foreground">
                      {entry.role} · {entry.org}
                    </h3>
                    {entry.period && (
                      <span className="font-mono text-xs text-muted">{entry.period}</span>
                    )}
                  </div>
                  <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
                    {entry.summary}
                  </p>
                  <Gallery photos={entry.photos} alt={`${entry.role} at ${entry.org}`} />
                </div>
              </div>
            </TimelineItem>
          ))}
        </Timeline>
      </section>

      {/* Leadership */}
      <section>
        <div className="mb-8 flex items-center gap-2">
          <Users className="h-4 w-4 text-accent" />
          <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
            Leadership & community
          </h2>
        </div>
        <RevealGroup className="flex flex-col gap-4">
          {leadership.map((entry) => (
            <RevealItem key={entry.role}>
              <div className="flex items-start gap-3 rounded-lg border border-border bg-surface p-6">
                <OrgBadge name={entry.org} logoSrc={entry.logo} />
                <div className="min-w-0 flex-1">
                  <h3 className="font-medium text-foreground">{entry.role}</h3>
                  <p className="text-sm text-muted">
                    {entry.org} · {entry.institution}
                  </p>
                  <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
                    {entry.summary}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      {/* Certifications */}
      <section>
        <div className="mb-8 flex items-center gap-2">
          <Award className="h-4 w-4 text-accent" />
          <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
            Certifications & professional development
          </h2>
        </div>

        {featuredCert && (
          <Reveal>
            <div className="relative overflow-hidden rounded-lg border border-gold/40 bg-surface p-6">
              <div className="mb-3 inline-flex items-center gap-1.5 rounded-md border border-gold/40 bg-gold/10 px-2.5 py-1 font-mono text-xs text-gold">
                <Sparkles className="h-3 w-3" />
                Featured certification
              </div>
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-medium text-foreground">{featuredCert.name}</h3>
                  <p className="text-sm text-muted">
                    {featuredCert.org} · {featuredCert.period}
                  </p>
                  {featuredCert.summary && (
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
                      {featuredCert.summary}
                    </p>
                  )}
                </div>
                {featuredCert.certificateImage && (
                  <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-md border border-border sm:w-56">
                    <Image
                      src={featuredCert.certificateImage}
                      alt={`${featuredCert.name} certificate`}
                      fill
                      sizes="(min-width: 640px) 224px, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        )}

        {otherCerts.length > 0 && (
          <RevealGroup className="mt-4 grid gap-4 sm:grid-cols-2" stagger={0.06}>
            {otherCerts.map((cert) => (
              <RevealItem key={cert.name}>
                <div className="flex items-start gap-3 rounded-lg border border-border bg-surface p-5">
                  <OrgBadge name={cert.org} />
                  <div>
                    <h3 className="font-medium text-foreground">{cert.name}</h3>
                    <p className="text-sm text-muted">
                      {cert.org} · {cert.period}
                    </p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </section>
    </div>
  );
}
