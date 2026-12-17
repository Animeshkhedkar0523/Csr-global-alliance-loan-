import type { Metadata } from "next";
import Image from "next/image";
import { AlertTriangle, ExternalLink, Mail, MapPin, MessageCircle, PhoneCall, ShieldCheck } from "lucide-react";
import InnerPageHero from "@/components/InnerPageHero";
import LeadForm from "@/components/LeadForm";
import { cmsData } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Contact Us | Kolar Head Office & Bengaluru Branch",
  description:
    "Contact CSR Global Alliance in Kolar or Bengaluru for Construction Equipment, Commercial Vehicle, Business, Tractor, LAP & Home Loans. Call +91 70191 69994.",
};

export default function ContactPage() {
  return (
    <>
      <InnerPageHero
        title="Contact CSR Global Alliance"
        subtitle="Visit our Kolar Head Office or Bengaluru Branch, or request a doorstep advisor callback anywhere across our service corridor."
        image="/images/office-reception.webp"
        imageAlt="CSR Global Alliance corporate reception desk"
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      {/* 3 Contact Cards */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <a
              href={cmsData.settings.phoneHref}
              className="group rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] p-6 card-shadow card-hover"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2545] text-[#F4A300] group-hover:bg-[#F4A300] group-hover:text-[#0B2545] transition">
                <PhoneCall className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-extrabold text-[#0B2545]">Call Us Directly</h2>
              <p className="mt-1 text-base font-bold text-[#1E5AA8]">{cmsData.settings.phoneDisplay}</p>
              <p className="mt-1 text-xs text-[#4B5563]">{cmsData.settings.workingHours}</p>
            </a>

            <a
              href={cmsData.settings.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] p-6 card-shadow card-hover"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#16A34A] text-white">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-extrabold text-[#0B2545]">WhatsApp Advisory</h2>
              <p className="mt-1 text-base font-bold text-[#16A34A]">Instant Document &amp; Quote Help</p>
              <p className="mt-1 text-xs text-[#4B5563]">Send proforma invoice or ask in Kannada / English</p>
            </a>

            <a
              href={`mailto:${cmsData.settings.email}`}
              className="group rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] p-6 card-shadow card-hover"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1E5AA8] text-white">
                <Mail className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-extrabold text-[#0B2545]">Email Desk</h2>
              <p className="mt-1 text-base font-bold text-[#1E5AA8]">{cmsData.settings.email}</p>
              <p className="mt-1 text-xs text-[#4B5563]">For corporate, dealer &amp; Sub-DSA enquiries</p>
            </a>
          </div>

          {/* Detailed Enquiry Form + 2 Branches with Embedded Maps */}
          <div id="apply-form" className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
                Request Callback
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-3xl amber-accent mb-6">
                Detailed Loan Enquiry Form
              </h2>
              <LeadForm variant="detailed" sourceLabel="contact-page-detailed" enableOtp />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8]">
                Our Offices
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#1A1A2E] sm:text-3xl amber-accent">
                Kolar &amp; Bengaluru Branches
              </h2>
              {cmsData.settings.branches.map((branch) => (
                <div
                  key={branch.id}
                  className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] card-shadow"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12">
                    <div className="sm:col-span-5 relative min-h-[180px]">
                      <Image
                        src={branch.image}
                        alt={branch.name}
                        fill
                        className="object-cover photo-grade"
                        sizes="280px"
                      />
                    </div>
                    <div className="sm:col-span-7 p-5">
                      <span className="rounded-full bg-[#0B2545] px-2.5 py-0.5 text-[10px] font-bold text-[#F4A300]">
                        {branch.badge}
                      </span>
                      <h3 className="mt-2 text-lg font-extrabold text-[#0B2545] flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-[#F4A300]" />
                        {branch.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#4B5563] leading-relaxed">{branch.address}</p>
                      <p className="mt-2 text-xs font-semibold text-[#1E5AA8]">{branch.timings}</p>
                      <a
                        href={branch.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[#0B2545] px-4 py-2 text-xs font-bold text-white hover:bg-[#1E5AA8]"
                      >
                        Get Directions <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                  <div className="h-44 w-full border-t border-[#E5E7EB]">
                    <iframe
                      title={`${branch.name} Google Map`}
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(branch.mapQuery)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                      className="h-full w-full border-0"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Grievance & Fraud Box + Areas Served */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#0B2545]">
                <ShieldCheck className="h-5 w-5 text-[#1E5AA8]" />
                <h3 className="text-lg font-extrabold">Grievance Redressal</h3>
              </div>
              <p className="text-sm text-[#4B5563]">
                <strong>Grievance Officer:</strong> {cmsData.settings.grievanceOfficer}
                <br />
                <strong>Email:</strong> {cmsData.settings.grievanceEmail}
                <br />
                <strong>Response SLA:</strong> Acknowledgement within 24 hours; resolution target within 7 working days.
              </p>
              <div className="rounded-xl border border-[#F4A300]/50 bg-white p-3.5 flex items-start gap-2.5 text-xs text-[#1A1A2E]">
                <AlertTriangle className="h-4 w-4 shrink-0 text-[#F4A300] mt-0.5" />
                <span>{cmsData.settings.fraudWarning}</span>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F7F9FC] p-6">
              <h3 className="text-lg font-extrabold text-[#0B2545]">
                Areas Served (Kolar &amp; Bengaluru Corridor)
              </h3>
              <p className="mt-1 text-xs text-[#4B5563]">
                Doorstep document pickup and site inspection support available across:
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {cmsData.settings.areasServed.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B2545]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
