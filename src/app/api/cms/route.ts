import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

const ALLOWED_FILES = new Set(["blog", "testimonials", "team", "loans", "settings", "faqs", "referrals"]);

export async function GET(req: NextRequest) {
  const collection = req.nextUrl.searchParams.get("collection") || "blog";
  if (!ALLOWED_FILES.has(collection)) {
    return NextResponse.json({ ok: false, error: "Invalid CMS collection." }, { status: 400 });
  }
  const filePath = path.resolve("src/data/cms", `${collection}.json`);
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
  return NextResponse.json({ ok: true, collection, data });
}

export async function POST(req: NextRequest) {
  // File-system writes are permitted only in local development mode for safety
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Live file writes are disabled in production builds. Export JSON from CMS Studio and commit to src/data/cms/.",
      },
      { status: 403 }
    );
  }
  try {
    const { collection, data } = await req.json();
    if (!ALLOWED_FILES.has(collection)) {
      return NextResponse.json({ ok: false, error: "Invalid CMS collection." }, { status: 400 });
    }
    const filePath = path.resolve("src/data/cms", `${collection}.json`);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
    return NextResponse.json({ ok: true, message: `Saved ${collection}.json` });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to save CMS file." },
      { status: 400 }
    );
  }
}
