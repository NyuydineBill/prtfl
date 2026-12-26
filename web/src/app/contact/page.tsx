import Image from "next/image";
import { profile } from "@/lib/data/profile";
import { SectionHeading } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Contact ${profile.name} for remote AI product engineering, full-stack development, architecture consulting, or mentoring.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div>
      <Reveal>
        <SectionHeading
          as="h1"
          title="Let's talk"
          description="Tell me what you're building. A few lines is enough to start."
        />

        <div className="mb-10 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            {profile.email}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            LinkedIn
          </a>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <ContactForm />
          <Image
            src="/hero-photo.jpg"
            alt={`${profile.name} at a desk with a laptop`}
            width={480}
            height={600}
            sizes="(min-width: 1024px) 20rem, (min-width: 640px) 24rem, 100vw"
            className="aspect-[4/5] w-full rounded-2xl border border-border object-cover sm:max-w-sm"
          />
        </div>
      </Reveal>
    </div>
  );
}
