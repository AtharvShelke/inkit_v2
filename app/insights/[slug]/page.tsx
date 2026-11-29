import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getBlogBySlug, getInsights } from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getInsights().blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) return { title: "Article Not Found" };
  return {
    title: blog.title,
    description: blog.excerpt,
    alternates: {
      canonical: `https://www.inkitsolutions.com.au/insights/${blog.slug}`,
    },
  };
}

export default async function InsightArticlePage({ params }: Props) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blog.title,
    datePublished: blog.publishedDate,
    publisher: {
      "@type": "Organization",
      name: "INK IT Solutions",
    },
  };

  return (
    <main className="relative z-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8EA7C4] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Insights
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <MonoLabel>{blog.category}</MonoLabel>
            <span className="font-mono text-[11px] text-[#7D97B8]">
              {blog.publishedDate}
            </span>
          </div>

          <h1 className="headline-gradient mt-4 text-[clamp(2rem,4.5vw,3.5rem)] font-light leading-[1.08] tracking-[-0.025em]">
            {blog.title}
          </h1>
        </div>
      </section>

      <article className="light-canvas border-t border-[#0B1220]/10 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="space-y-6 text-[16.5px] leading-[1.82] text-[#1E293B]">
            {blog.contentParagraphs.length > 0 ? (
              blog.contentParagraphs.map((para, i) => <p key={i}>{para}</p>)
            ) : (
              <p>{blog.excerpt}</p>
            )}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#0B1220]/12 bg-[#060B15] p-7 text-white sm:flex-row sm:items-center sm:p-9">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5EEAD4]">
                DISCUSS THIS TOPIC
              </p>
              <h2 className="mt-1 text-xl font-light text-white">
                Speak with an INK IT Specialist
              </h2>
            </div>
            <MagneticButton variant="teal" href="/enquiry" cursorLabel="TALK">
              Start a Conversation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>
        </div>
      </article>
    </main>
  );
}
