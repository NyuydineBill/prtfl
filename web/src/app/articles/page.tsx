import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import type { Post } from "@/lib/posts";
import { SectionHeading } from "@/components/ui";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { SubscribeForm } from "@/components/subscribe-form";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Articles",
  description: "Notes on software architecture, AI systems, and building production software.",
  path: "/articles",
});

export default async function ArticlesPage() {
  const supabase = await createClient();
  const now = new Date().toISOString();
  const { data: posts } = supabase
    ? await supabase
        .from("posts")
        .select("*")
        .eq("status", "published")
        .not("published_at", "is", null)
        .lte("published_at", now)
        .order("published_at", { ascending: false })
    : { data: null as Post[] | null };

  return (
    <div>
      <Reveal>
        <SectionHeading
          as="h1"
          title="Articles"
          description="Notes on software architecture, AI systems, and building production software."
        />
      </Reveal>

      <Reveal className="mb-8 sm:mb-12" delay={0.05}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SubscribeForm />
          <Link href="/feed.xml" className="text-sm text-accent hover:underline">
            RSS feed →
          </Link>
        </div>
      </Reveal>

      {!posts || posts.length === 0 ? (
        <p className="text-base text-muted">No articles published yet. Check back soon.</p>
      ) : (
        <RevealGroup className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {(posts as Post[]).map((post, index) => {
            const lead = index === 0;
            return (
              <RevealItem key={post.id} className={lead ? "sm:col-span-2 lg:col-span-3" : ""}>
                <Link
                  href={`/articles/${post.slug}`}
                  className={`group block ${lead ? "lg:grid lg:grid-cols-[1.5fr_1fr] lg:items-center lg:gap-10" : ""}`}
                >
                  {post.cover_image && (
                    <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-border">
                      <Image
                        src={post.cover_image}
                        alt=""
                        fill
                        sizes={lead ? "(min-width: 1024px) 720px, 100vw" : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"}
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none"
                        priority={lead}
                      />
                    </div>
                  )}
                  <div className="mt-4">
                    {post.published_at && (
                      <span className="font-mono text-xs text-muted">
                        {new Date(post.published_at).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    )}
                    <h2
                      className={`mt-2 font-medium text-foreground group-hover:text-accent ${lead ? "text-3xl leading-tight sm:text-4xl" : "text-xl"}`}
                    >
                      {post.title}
                    </h2>
                    {lead && post.excerpt && (
                      <p className="mt-3 text-lg leading-relaxed text-muted">{post.excerpt}</p>
                    )}
                  </div>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      )}
    </div>
  );
}
