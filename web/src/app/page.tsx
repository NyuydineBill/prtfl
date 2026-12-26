import Link from "next/link";
import Image from "next/image";
import { GraduationCap, ArrowRight } from "lucide-react";
import { profile } from "@/lib/data/profile";
import { projects, type Project } from "@/lib/data/projects";
import { experience } from "@/lib/data/experience";
import { Eyebrow } from "@/components/ui";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { HeroHeadline } from "@/components/hero-headline";
import { TiltCard } from "@/components/tilt-card";
import { AmbientGlow } from "@/components/ambient-glow";
import { PipelineScene } from "@/components/showcase/pipeline-scene";
import { ProductFrame } from "@/components/showcase/product-frame";
import { InstallCommand } from "@/components/install-command";
import { ServiceList } from "@/components/service-list";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: `${profile.name} · ${profile.role}`,
  description:
    "Senior software engineer and architect available for remote engagements across AI products, full-stack development, architecture consulting, and mentoring.",
  path: "/",
  absoluteTitle: true,
});

// Published on PyPI, listed under the name people install.
const packages = [
  { slug: "data2csv", name: "django-admin-data-export" },
  { slug: "self-healing-cicd", name: "self-healing-cicd" },
];

const channels = [
  "LinkedIn", "X", "Threads", "Facebook", "Newsletter", "TikTok",
  "Instagram", "Blog", "Email", "YouTube", "Pinterest", "Substack",
];

function ProjectIntro({ project, title }: { project: Project; title?: string }) {
  return (
    <>
      <Eyebrow>{project.status.split(" · ")[0]}</Eyebrow>
      <h2 className="mt-3 text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
        {title ?? project.name}
      </h2>
      <p className="mt-4 max-w-md text-lg leading-relaxed text-muted sm:text-xl">{project.tagline}</p>
      <Link
        href={`/work/${project.slug}`}
        className="group mt-6 inline-flex items-center gap-2 text-base text-accent"
      >
        See how it works
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </>
  );
}

export default function HomePage() {
  const currentRole = experience[0];
  const degree = profile.education[0];
  const research = projects.find((p) => p.slug === "self-healing-cicd");
  const products = projects.filter((p) => p.featured && p.screenshot);

  return (
    <div>
      {/* Hero */}
      <section className="grid gap-12 pb-6 lg:grid-cols-[1.45fr_0.75fr] lg:items-center lg:gap-16 lg:py-10">
        <div>
          <HeroHeadline
            text={profile.headline}
            className="text-[min(10vw,4rem)] font-semibold leading-[1.08] tracking-tight text-foreground md:text-7xl md:leading-[1.02] xl:text-[5rem]"
          />
          <Reveal delay={0.25}>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/work"
                className="rounded-md bg-accent px-6 py-3.5 text-base font-medium text-background transition-transform hover:-translate-y-0.5"
              >
                See my work
              </Link>
              <Link
                href="/contact"
                className="rounded-md border border-border px-6 py-3.5 text-base font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Get in touch
              </Link>
            </div>
            <p className="mt-6 text-base text-muted">
              Available for select engagements, working remotely from {profile.location}.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative mx-auto w-full max-w-sm" style={{ perspective: 1000 }}>
            <AmbientGlow className="absolute -inset-6 -z-20 rounded-[2.5rem] bg-[conic-gradient(from_0deg,rgba(95,208,232,0.16),transparent_30%,rgba(232,184,114,0.14),transparent_70%,rgba(95,208,232,0.16))] blur-xl" />
            <div className="absolute -inset-3 -z-10 rotate-2 rounded-[2rem] border border-accent/30" />
            <TiltCard className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-surface shadow-2xl">
              <Image
                src="/portrait.jpg"
                alt={profile.name}
                width={480}
                height={600}
                className="h-full w-full object-cover"
                priority
              />
            </TiltCard>
            <div className="absolute -bottom-5 left-3 flex items-center gap-2.5 rounded-xl border border-border bg-surface/90 px-3.5 py-2.5 shadow-xl backdrop-blur-sm lg:-left-5">
              <GraduationCap className="h-4 w-4 shrink-0 text-accent" />
              <div className="leading-tight">
                <p className="text-xs font-medium text-foreground">{degree.credential}</p>
                <p className="font-mono text-[11px] text-muted">
                  {degree.honours} · {degree.graduated}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Research, told by scrolling */}
      {research && (
        <section className="mt-14 sm:mt-20">
          <PipelineScene>
            <ProjectIntro project={research} title="Pipelines that heal themselves" />
          </PipelineScene>
        </section>
      )}

      {/* Products */}
      <div className="mt-16 flex flex-col gap-16 sm:mt-24 sm:gap-24">
        {products.map((project, i) => {
          const [width, height] = project.screenshotSize ?? [1440, 900];
          const flip = i % 2 === 1;
          return (
            <section
              key={project.slug}
              className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-14"
            >
              <Reveal className={`lg:col-span-4 ${flip ? "lg:order-2" : ""}`}>
                <ProjectIntro project={project} />
                {project.slug === "jotecho" && (
                  <RevealGroup className="mt-8 flex max-w-md flex-wrap gap-2" stagger={0.09}>
                    {channels.map((channel) => (
                      <RevealItem key={channel}>
                        <span className="block rounded-full border border-border px-3 py-1 text-sm text-muted">
                          {channel}
                        </span>
                      </RevealItem>
                    ))}
                  </RevealGroup>
                )}
              </Reveal>
              <div className="lg:col-span-8">
                <ProductFrame
                  src={project.screenshot!}
                  alt={`${project.name} screenshot`}
                  width={width}
                  height={height}
                  sizes="(min-width: 1280px) 800px, (min-width: 1024px) 64vw, 100vw"
                />
              </div>
            </section>
          );
        })}
      </div>

      <Reveal className="mt-12 text-center">
        <Link
          href="/work"
          className="inline-block rounded-md border border-border px-6 py-3.5 text-base text-foreground transition-colors hover:border-accent hover:text-accent"
        >
          See all {projects.length} projects
        </Link>
      </Reveal>

      {/* Open source */}
      <section className="mt-14 border-y border-border py-8 sm:mt-20 sm:py-10">
        <Reveal className="grid gap-8 lg:grid-cols-[0.6fr_1.2fr_1fr] lg:gap-10">
          <h2 className="text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            Open source, on PyPI
          </h2>
          {packages.map(({ slug, name }) => (
            <div key={slug} className="min-w-0">
              <InstallCommand command={`pip install ${name}`} />
              <p className="mt-3 text-base text-muted">
                {projects.find((p) => p.slug === slug)?.tagline}{" "}
                <Link href={`/work/${slug}`} className="text-accent hover:underline">
                  Details
                </Link>
              </p>
            </div>
          ))}
          <p className="text-base text-muted lg:col-span-3">
            I&apos;ve also contributed to <span className="text-foreground">Fedora OS</span> through
            Outreachy, and to <span className="text-foreground">Daytona</span>.{" "}
            <Link href="/experience" className="text-accent hover:underline">
              See what I worked on
            </Link>
          </p>
        </Reveal>
      </section>

      {/* About */}
      <section className="mt-14 grid gap-8 sm:mt-20 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal>
          <Image
            src="/graduation/portrait.jpg"
            alt={`${profile.name} in University of Bamenda graduation cap and gown`}
            width={1200}
            height={1500}
            sizes="(min-width: 1280px) 570px, (min-width: 1024px) 46vw, 100vw"
            className="h-auto w-full rounded-2xl border border-border"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <Eyebrow>About</Eyebrow>
          <h2 className="mt-3 text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
            I think in systems first
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl">
            I spend more time on the design than on any single line of code, then ship it end to
            end: web, mobile, AI and cloud.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted sm:text-xl">
            In {degree.graduated} I graduated from the {degree.institution} with{" "}
            <span className="text-gold">{degree.honours}</span> in Computer Engineering.
          </p>
          <p className="mt-8 border-t border-border pt-6 text-base text-muted">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-positive align-middle" />
            Now: {currentRole.role} at {currentRole.org.split(" (")[0]}.{" "}
            <Link href="/experience" className="text-accent hover:underline">
              Experience
            </Link>
            {" / "}
            <Link href="/community" className="text-accent hover:underline">
              Teaching
            </Link>
          </p>
        </Reveal>
      </section>

      {/* Services */}
      <section className="mt-14 sm:mt-20">
        <Reveal>
          <h2 className="mb-6 text-4xl sm:mb-8 font-semibold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
            Work with me
          </h2>
          <ServiceList />
        </Reveal>
      </section>
    </div>
  );
}
