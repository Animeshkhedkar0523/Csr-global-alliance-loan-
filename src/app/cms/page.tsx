"use client";

import React, { useEffect, useState } from "react";
import { Download, FileJson, Save, CheckCircle2, AlertCircle, Lock } from "lucide-react";
import InnerPageHero from "@/components/InnerPageHero";

const COLLECTIONS = [
  { id: "blog", label: "Knowledge Center (Blog)" },
  { id: "testimonials", label: "Customer Testimonials" },
  { id: "team", label: "Team & Founder" },
  { id: "loans", label: "Loan Products" },
  { id: "faqs", label: "FAQs" },
  { id: "referrals", label: "Referral Slabs & T&Cs" },
  { id: "settings", label: "Branches, Stats & Settings" },
] as const;

export default function CmsStudioPage() {
  const [active, setActive] = useState<(typeof COLLECTIONS)[number]["id"]>("blog");
  const [jsonText, setJsonText] = useState("");
  const [readOnly, setReadOnly] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; msg: string } | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setStatus(null);
    fetch(`/api/cms?collection=${active}`)
      .then((r) => r.json())
      .then((res) => {
        if (res.ok) {
          setJsonText(JSON.stringify(res.data, null, 2));
          setReadOnly(Boolean(res.readOnly));
        }
      })
      .catch(() => setStatus({ type: "err", msg: "Could not load collection." }))
      .finally(() => setLoading(false));
  }, [active]);

  const handleSave = async () => {
    if (readOnly) {
      setStatus({
        type: "err",
        msg: "CMS editing is disabled on the live demo. Edit locally and redeploy.",
      });
      return;
    }
    setStatus(null);
    try {
      const parsed = JSON.parse(jsonText);
      const res = await fetch("/api/cms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ collection: active, data: parsed }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({ type: "err", msg: data.error || "Save failed." });
      } else {
        setStatus({
          type: "ok",
          msg: `Saved src/data/cms/${active}.json successfully! Refresh pages to see updates.`,
        });
      }
    } catch {
      setStatus({ type: "err", msg: "Invalid JSON syntax. Please check commas, quotes, and brackets." });
    }
  };

  const handleDownload = () => {
    const blob = new Blob([jsonText], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${active}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <InnerPageHero
        title="Content Studio (Editable CMS)"
        subtitle="Update blog posts, customer testimonials, team portraits/names, loan products, branch addresses, and referral slabs."
        image="/images/blog-finance.webp"
        imageAlt="Content Management Studio"
        breadcrumbs={[{ label: "CMS Studio" }]}
      />

      <section className="bg-white py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {readOnly && (
            <div className="mb-6 flex items-start gap-3 rounded-2xl border border-[#F4A300] bg-[#F4A300]/15 p-4 text-sm text-[#0B2545]">
              <Lock className="h-5 w-5 shrink-0 text-[#0B2545] mt-0.5" />
              <div>
                <p className="font-extrabold">Read-Only Live Demo Mode</p>
                <p className="mt-0.5 text-xs sm:text-sm text-[#1A1A2E]">
                  CMS editing is disabled on the live demo. Edit locally and redeploy (or use Export JSON below to download an updated copy).
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <aside className="lg:col-span-3 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1E5AA8] mb-3">
                CMS Collections
              </p>
              {COLLECTIONS.map((col) => (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => setActive(col.id)}
                  className={`flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left text-xs font-bold transition cursor-pointer ${
                    active === col.id
                      ? "bg-[#0B2545] text-[#F4A300] shadow"
                      : "border border-[#E5E7EB] bg-[#F7F9FC] text-[#1A1A2E] hover:border-[#F4A300]"
                  }`}
                >
                  <FileJson className="h-4 w-4 shrink-0" />
                  {col.label}
                </button>
              ))}
            </aside>

            <div className="lg:col-span-9 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-xl font-extrabold text-[#0B2545]">
                    {readOnly ? "Viewing" : "Editing"}:{" "}
                    <code className="text-[#1E5AA8]">src/data/cms/{active}.json</code>
                  </h2>
                  <p className="text-xs text-[#4B5563]">
                    Direct saves work in local development (<code className="font-mono">npm run dev</code>). On Vercel, export JSON and commit to your repository before redeploying.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#0B2545]/20 px-4 py-2.5 text-xs font-bold text-[#0B2545] hover:bg-[#F7F9FC] cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    Export JSON
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={readOnly}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#F4A300] px-5 py-2.5 text-xs font-extrabold text-[#0B2545] shadow hover:bg-[#DC9100] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                  >
                    <Save className="h-4 w-4" />
                    Save Changes
                  </button>
                </div>
              </div>

              {status && (
                <div
                  className={`flex items-center gap-2 rounded-xl border p-3.5 text-xs font-semibold ${
                    status.type === "ok"
                      ? "border-[#16A34A]/30 bg-[#16A34A]/10 text-[#16A34A]"
                      : "border-red-300 bg-red-50 text-red-700"
                  }`}
                >
                  {status.type === "ok" ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="h-4 w-4 shrink-0" />
                  )}
                  {status.msg}
                </div>
              )}

              <textarea
                value={loading ? "Loading collection..." : jsonText}
                onChange={(e) => setJsonText(e.target.value)}
                readOnly={readOnly}
                rows={22}
                spellCheck={false}
                className="w-full rounded-2xl border border-[#E5E7EB] bg-[#0B2545] p-5 font-mono text-xs leading-relaxed text-[#F8FAFC] outline-none focus:border-[#F4A300]"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
