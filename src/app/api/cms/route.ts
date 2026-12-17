import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

const ALLOWED_FILES = new Set(["blog", "testimonials", "team", "loans", "settings", "faqs", "referrals"]);

const LIVE_DEMO_READONLY_MSG = "CMS editing is disabled on the live demo. Edit locally and redeploy.";

function isVercelReadOnly(): boolean {
  return process.env.VERCEL === "1";
}

function readOnlyErrorResponse() {
  return NextResponse.json(
    {
      ok: false,
      error: LIVE_DEMO_READONLY_MSG,
    },
    { status: 403 }
  );
}

export async function GET(req: NextRequest) {
  const collection = req.nextUrl.searchParams.get("collection") || "blog";
  if (!ALLOWED_FILES.has(collection)) {
    return NextResponse.json({ ok: false, error: "Invalid CMS collection." }, { status: 400 });
  }
  const filePath = path.resolve("src/data/cms", `${collection}.json`);
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
  return NextResponse.json({
    ok: true,
    collection,
    readOnly: isVercelReadOnly(),
    data,
  });
}

export async function POST(req: NextRequest) {
  if (isVercelReadOnly()) {
    return readOnlyErrorResponse();
  }
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      {
        ok: false,
        error: LIVE_DEMO_READONLY_MSG,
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

export async function PUT() {
  return readOnlyErrorResponse();
}

export async function PATCH() {
  return readOnlyErrorResponse();
}

export async function DELETE() {
  return readOnlyErrorResponse();
}
