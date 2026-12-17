import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Home } from "lucide-react";
import { getSiteUrl } from "@/lib/siteUrl";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface InnerPageHeroProps {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  breadcrumbs: BreadcrumbItem[];
  cta?: React.ReactNode;
}

export default function InnerPageHero({
  title,
  subtitle,
  image,
  imageAlt,
  breadcrumbs,
  cta,
}: InnerPageHeroProps) {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      ...breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: b.label,
        ...(b.href ? { item: `${siteUrl}${b.href}` } : {}),
      })),
    ],
  };

  return (
    <section className="relative overflow-hidden bg-[#0B2545] py-16 md:py-22">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        className="object-cover object-center opacity-40 photo-grade"
        sizes="100vw"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(95deg, rgba(11,37,69,0.95) 0%, rgba(11,37,69,0.82) 55%, rgba(11,37,69,0.55) 100%)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/80">
          <Link href="/" className="inline-flex items-center gap-1 hover:text-[#F4A300] transition">
            <Home className="h-3.5 w-3.5" />
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              <ChevronRight className="h-3.5 w-3.5 text-white/50" />
              {crumb.href ? (
                <Link href={crumb.href} className="hover:text-[#F4A300] transition">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-[#F4A300] font-semibold">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-white/90 sm:text-lg leading-relaxed">
          {subtitle}
        </p>
        {cta && <div className="mt-6 flex flex-wrap gap-3">{cta}</div>}
      </div>
    </section>
  );
}
