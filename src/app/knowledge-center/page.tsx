import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, MessageCircle } from "lucide-react";
import InnerPageHero from "@/components/InnerPageHero";
import { cmsData } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Knowledge Center & Loan Guides | CSR Global Alliance",
  description:
    "Read practical guides on New vs Used JCB financing, equipment loan documentation, CIBIL improvement, MSME Karnataka schemes, and Loan Against Property.",
};

export default function KnowledgeCenterPage() {
  const [featured] = cmsData.blog;

  return (
    <>
      <InnerPageHero
        title="Knowledge Center"
        subtitle="Practical, jargon-free guides for Karnataka contractors, fleet owners, MSMEs, and homeowners."
        image="/images/blog-finance.webp"
        imageAlt="Notebook and laptop with finance charts"
        breadcrumbs={[{ label: "Knowledge Center" }]}
      />

      <section className="bg-white py-14 md:py-18">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Featured Article */}
          {featured && (
            <Link
              href={`/knowledge-center/${featured.slug}`}
              className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] lg:grid-cols-12 card-shadow card-hover"
            >
              <div className="lg:col-span-6 relative min-h-[260px]">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  className="object-cover photo-grade transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <span className="absolute top-4 left-4 rounded-full bg-[#F4A300] px-3.5 py-1 text-xs font-extrabold text-[#0B2545]">
                  Featured Guide
                </span>
              </div>
              <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
                  {featured.category} · {featured.readTime}
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-[#0B2545] sm:text-3xl group-hover:text-[#1E5AA8]">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                  {featured.excerpt}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#1E5AA8]">
                  Read Full Guide <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          )}

          {/* Grid of 8+ Articles (9 total) */}
          <div>
            <h2 className="text-2xl font-extrabold text-[#1A1A2E] amber-accent mb-8">
              All Financial Guides ({cmsData.blog.length})
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cmsData.blog.map((post) => (
                <Link
                  key={post.slug}
                  href={`/knowledge-center/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white card-shadow card-hover"
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover photo-grade transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 1024px) 50vw, 33vw"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#0B2545]">
                      {post.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[11px] font-semibold text-[#4B5563]">
                      {post.publishedAt} · {post.readTime}
                    </p>
                    <h3 className="mt-2 text-lg font-extrabold text-[#0B2545] group-hover:text-[#1E5AA8]">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 flex-1 text-sm text-[#4B5563]">
                      {post.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#1E5AA8]">
                      Read Article <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* WhatsApp Updates Signup */}
          <div className="rounded-2xl bg-[#0B2545] p-8 text-white flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-[#F4A300] text-xs font-bold uppercase tracking-wider">
                <BookOpen className="h-4 w-4" />
                Karnataka Loan &amp; Rate Alerts
              </div>
              <h3 className="mt-1 text-2xl font-extrabold">
                Get New Guides &amp; Seasonal Finance Updates on WhatsApp
              </h3>
              <p className="mt-2 text-sm text-white/80">
                Message us &ldquo;UPDATES&rdquo; on WhatsApp to receive contractor finance checklists and rate-trend notes. Zero spam.
              </p>
            </div>
            <a
              href="https://wa.me/917019169994?text=Hi%20CSR%20Global%20Alliance%2C%20please%20send%20me%20loan%20guides%20and%20checklist%20updates."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#15803D]"
            >
              <MessageCircle className="h-5 w-5" />
              Join via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
