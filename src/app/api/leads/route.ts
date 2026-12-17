import { NextRequest, NextResponse } from "next/server";
import { isValidIndianMobile } from "@/lib/finance";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      mobile,
      loanType,
      city,
      email,
      amount,
      message,
      preferredTime,
      consent,
      honeypot,
      source = "website",
      refereeName,
      refereeMobile,
    } = body;

    // Spam honeypot check
    if (honeypot) {
      return NextResponse.json({ ok: true, message: "Received" });
    }

    if (!name || String(name).trim().length < 2) {
      return NextResponse.json({ ok: false, error: "Please enter a valid full name." }, { status: 400 });
    }

    if (!mobile || !isValidIndianMobile(String(mobile))) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid 10-digit Indian mobile number starting with 6–9." },
        { status: 400 }
      );
    }

    if (!consent) {
      return NextResponse.json(
        { ok: false, error: "Please accept the contact authorisation checkbox." },
        { status: 400 }
      );
    }

    const leadId = `CSR-${Date.now().toString().slice(-6)}`;
    const payload = {
      leadId,
      timestamp: new Date().toISOString(),
      source,
      name: String(name).trim(),
      mobile: String(mobile).replace(/\D/g, ""),
      loanType: loanType || "Construction Equipment Loan",
      city: city || "Kolar",
      email: email || "",
      amount: amount || "",
      message: message || "",
      preferredTime: preferredTime || "",
      refereeName: refereeName || "",
      refereeMobile: refereeMobile || "",
    };

    // Optional Google Sheets / CRM Webhook integration via env var
    const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL?.trim();
    const emailWebhookUrl = process.env.EMAIL_NOTIFICATION_WEBHOOK_URL?.trim();

    if (!webhookUrl && !emailWebhookUrl) {
      console.warn(
        `[leads] No lead webhook configured — lead not forwarded (leadId=${leadId}, loanType=${payload.loanType}, city=${payload.city})`
      );
    }

    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch((err) => console.error("Webhook forward failed:", err));
    }

    // Optional Email notification webhook (e.g., Resend / Formspree / SMTP relay)
    if (emailWebhookUrl) {
      await fetch(emailWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch((err) => console.error("Email webhook forward failed:", err));
    }

    return NextResponse.json({
      ok: true,
      leadId,
      message: "Enquiry received successfully.",
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }
}
