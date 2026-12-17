import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MessageCircle, PhoneCall, Share2, UserCheck } from "lucide-react";
import InnerPageHero from "@/components/InnerPageHero";
import { cmsData } from "@/lib/cms";
import { getSiteUrl } from "@/lib/siteUrl";

export async function generateStaticParams() {
  return cmsData.blog.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = cmsData.blog.find((b) => b.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = cmsData.blog.find((b) => b.slug === slug);
  if (!post) notFound();

  const related = cmsData.blog.filter((b) => b.slug !== post.slug).slice(0, 3);
  const shareUrl = encodeURIComponent(`${getSiteUrl()}/knowledge-center/${post.slug}`);
  const shareTitle = encodeURIComponent(post.title);

  return (
    <>
      <InnerPageHero
        title={post.title}
        subtitle={`${post.category} · ${post.publishedAt} · ${post.readTime}`}
        image={post.image}
        imageAlt={post.title}
        breadcrumbs={[
          { label: "Knowledge Center", href: "/knowledge-center" },
          { label: post.category },
        ]}
      />

      <article className="bg-white py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Main Content */}
            <div className="lg:col-span-8 space-y-6">
              <div className="relative h-72 sm:h-96 overflow-hidden rounded-2xl card-shadow">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover photo-grade"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>

              {/* Table of Contents */}
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
                  In This Guide
                </p>
                <ul className="mt-2 space-y-1.5 text-sm font-semibold text-[#0B2545]">
                  <li>• Key Takeaways for Kolar &amp; Bengaluru Borrowers</li>
                  <li>• Practical Lender Evaluation Insights*</li>
                  <li>• Next Steps With CSR Global Alliance</li>
                </ul>
              </div>

              <div className="space-y-5 text-base leading-relaxed text-[#4B5563]">
                <p className="text-lg font-semibold text-[#1A1A2E]">{post.excerpt}</p>
                {post.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Author Box + Share */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] p-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0B2545] text-[#F4A300]">
                    <UserCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-[#0B2545]">{post.author}</p>
                    <p className="text-xs text-[#4B5563]">Kolar Head Office &amp; Bengaluru Branch</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#4B5563] inline-flex items-center gap-1">
                    <Share2 className="h-3.5 w-3.5" /> Share:
                  </span>
                  <a
                    href={`https://wa.me/?text=${shareTitle}%20${shareUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-[#16A34A] px-3 py-1.5 text-xs font-bold text-white"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>

              <Link
                href="/knowledge-center"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#1E5AA8] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" /> Back to Knowledge Center
              </Link>
            </div>

            {/* Sidebar Related Loans CTA */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="rounded-2xl bg-[#0B2545] p-6 text-white card-shadow">
                <p className="text-xs font-bold uppercase tracking-wider text-[#F4A300]">
                  Need Loan Guidance?
                </p>
                <h3 className="mt-1 text-xl font-extrabold">
                  Compare 15+ Banks &amp; NBFCs*
                </h3>
                <p className="mt-2 text-xs text-white/80 leading-relaxed">
                  Speak with our Kolar or Bengaluru advisor before submitting any application. Zero upfront charges.
                </p>
                <div className="mt-5 space-y-2.5">
                  <Link
                    href="/construction-equipment-loans"
                    className="block w-full rounded-xl bg-[#F4A300] py-3 text-center text-sm font-extrabold text-[#0B2545]"
                  >
                    Apply for Equipment Loan
                  </Link>
                  <a
                    href={cmsData.settings.phoneHref}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 py-3 text-sm font-bold text-white"
                  >
                    <PhoneCall className="h-4 w-4 text-[#F4A300]" />
                    Call +91 70191 69994
                  </a>
                  <a
                    href={cmsData.settings.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#16A34A] py-3 text-sm font-bold text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Advisor
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] p-5">
                <h4 className="text-sm font-extrabold text-[#0B2545] mb-3">
                  Related Guides
                </h4>
                <div className="space-y-3">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/knowledge-center/${item.slug}`}
                      className="block rounded-xl bg-white p-3 border border-[#E5E7EB] hover:border-[#F4A300]"
                    >
                      <p className="text-[11px] font-semibold text-[#1E5AA8]">{item.category}</p>
                      <p className="mt-0.5 text-xs font-bold text-[#0B2545]">{item.title}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  );
}
