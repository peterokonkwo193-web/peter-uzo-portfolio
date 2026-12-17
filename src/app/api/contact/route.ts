import { NextRequest, NextResponse } from "next/server";
import { EMAIL } from "@/data/portfolio";

interface ContactPayload {
  name?: string;
  email?: string;
  businessName?: string;
  projectType?: string;
  budget?: string;
  description?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const businessName = (body.businessName || "").trim();
    const projectType = (body.projectType || "").trim();
    const budget = (body.budget || "").trim();
    const description = (body.description || "").trim();

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 }
      );
    }

    if (!email || !EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!projectType) {
      return NextResponse.json(
        { error: "Please select a project type." },
        { status: 400 }
      );
    }

    if (!description || description.length < 10) {
      return NextResponse.json(
        {
          error:
            "Please share at least a brief description of your project (10+ characters).",
        },
        { status: 400 }
      );
    }

    const summaryLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      businessName ? `Business: ${businessName}` : null,
      `Project Type: ${projectType}`,
      budget ? `Budget: ${budget}` : null,
      "",
      "Project Details:",
      description,
    ]
      .filter((l): l is string => l !== null)
      .join("\n");

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM_EMAIL ||
            "Peter Studio Portfolio <onboarding@resend.dev>",
          to: [EMAIL],
          reply_to: email,
          subject: `New Project Inquiry: ${projectType} (${name})`,
          text: summaryLines,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error("Resend delivery failed:", errText);
        return NextResponse.json(
          {
            error:
              "Automated email delivery is temporarily unavailable. Please use WhatsApp or direct email below.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        message: "Your inquiry has been delivered directly to Peter Uzo.",
      });
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const whRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          businessName,
          projectType,
          budget,
          description,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!whRes.ok) {
        return NextResponse.json(
          {
            error:
              "Could not forward your message right now. Please send directly via Email or WhatsApp below.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        message: "Your inquiry has been submitted directly to Peter Uzo.",
      });
    }

    // No external mail provider configured in environment: return honest handoff links
    const mailtoSubject = encodeURIComponent(
      `Project Inquiry: ${projectType} — ${name}`
    );
    const mailtoBody = encodeURIComponent(summaryLines);
    const whatsappText = encodeURIComponent(
      `Hi Peter, I'd like to discuss a ${projectType} project.\n\n${summaryLines}`
    );

    return NextResponse.json({
      ok: true,
      delivered: false,
      message:
        "Your project brief is validated and ready. Choose Email or WhatsApp below to send it directly to Peter, or book a 15 minute call.",
      mailtoUrl: `mailto:${EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`,
      whatsappUrl: `https://wa.me/2347060899522?text=${whatsappText}`,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
