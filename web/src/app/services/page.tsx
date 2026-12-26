import Link from "next/link";
import { services } from "@/lib/data/services";
import { SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { ServiceList } from "@/components/service-list";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Remote engineering services: AI product engineering, full-stack development, software architecture consulting, and engineering mentoring.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          ...services.map((service) => serviceSchema(service)),
        ]}
      />

      <Reveal>
        <SectionHeading as="h1" title="How we can work together" description="Remote, and a few at a time." />
        <ServiceList headingLevel="h2" />
        <Link
          href="/contact"
          className="mt-12 inline-block rounded-md bg-accent px-6 py-3.5 text-base font-medium text-background transition-transform hover:-translate-y-0.5"
        >
          Tell me about your project
        </Link>
      </Reveal>
    </div>
  );
}
