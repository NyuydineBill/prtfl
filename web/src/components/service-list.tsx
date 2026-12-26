import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/data/services";

// Hovering one row dims the others, so the eye lands on a single choice.
export function ServiceList({ headingLevel: Heading = "h3" }: { headingLevel?: "h2" | "h3" }) {
  return (
    <ul className="group/list border-t border-border">
      {services.map((service) => (
        <li
          key={service.slug}
          className="border-b border-border transition-opacity duration-300 lg:group-hover/list:opacity-40 lg:hover:!opacity-100"
        >
          <Link
            href={`/services/${service.slug}`}
            className="group flex items-center justify-between gap-6 py-6 sm:py-8"
          >
            <div className="min-w-0">
              <Heading className="text-2xl font-semibold text-foreground transition-transform duration-300 group-hover:translate-x-2 group-hover:text-accent sm:text-4xl">
                {service.name}
              </Heading>
              <p className="mt-2 text-base text-muted">{service.headline}</p>
            </div>
            <ArrowRight className="h-6 w-6 shrink-0 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
