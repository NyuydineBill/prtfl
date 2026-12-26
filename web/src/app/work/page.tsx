import Link from "next/link";
import { projects } from "@/lib/data/projects";
import { SectionHeading } from "@/components/ui";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { ProjectUpvote } from "@/components/project-upvote";
import { ProjectVisual } from "@/components/showcase/project-art";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Work",
  description:
    "Projects taken from architecture through to deployment: ResolveMeQ, Deligon, JotEcho, and other production systems and open-source work.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <div>
      <Reveal>
        <SectionHeading as="h1" title="Work" description="Products, client sites, research and open source." />
      </Reveal>
      <RevealGroup className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-6" stagger={0.06}>
        {projects.map((project, i) => {
          // First row runs two large tiles, the rest settle into threes.
          const large = i < 2 || projects.length - i <= (projects.length - 2) % 3;
          return (
            <RevealItem key={project.slug} className={large ? "lg:col-span-3" : "lg:col-span-2"}>
              <article className="group relative">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface transition-colors duration-300 group-hover:border-accent/60">
                  <ProjectVisual
                    project={project}
                    sizes={`(min-width: 1024px) ${large ? "600px" : "400px"}, (min-width: 640px) 50vw, 100vw`}
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <h2 className="text-xl font-medium text-foreground group-hover:text-accent">
                    {/* Stretched link keeps the upvote button outside the anchor. */}
                    <Link href={`/work/${project.slug}`} className="after:absolute after:inset-0">
                      {project.name}
                    </Link>
                  </h2>
                  <ProjectUpvote slug={project.slug} className="relative z-10 shrink-0" />
                </div>
                <p className="mt-1 text-base text-muted">{project.tagline}</p>
              </article>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </div>
  );
}
