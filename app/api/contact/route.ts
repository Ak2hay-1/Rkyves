import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  contactInfo,
  getServiceInterestLabel,
  siteConfig,
} from "@/lib/constants";
import { contactFormSchema, type ContactFormData } from "@/lib/validations";

const reachUs = `Please email ${contactInfo.email} or use WhatsApp instead.`;

/** Keeps the enquiry as a lead in Rkyves OS, so it survives an e-mail failure. */
async function saveLead(data: ContactFormData): Promise<boolean> {
  if (!process.env.DATABASE_URL) return false;

  try {
    const { getDb, schema } = await import("@/lib/db");
    await getDb()
      .insert(schema.leads)
      .values({
        name: data.name,
        email: data.email,
        phone: data.phone || undefined,
        source: "Website Contact Form",
        stage: "lead",
        requirement: data.message,
        notes: `Service interest: ${getServiceInterestLabel(data.serviceInterest)}`,
      });
    return true;
  } catch (error) {
    console.error("Contact form: could not save the lead:", error);
    return false;
  }
}

async function sendNotice(data: ContactFormData): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set, so no e-mail was sent.");
    return false;
  }

  const from = process.env.RESEND_FROM_EMAIL;
  if (!from) {
    // Resend's shared test sender only delivers to the Resend account's own address.
    console.warn(
      "Contact form: RESEND_FROM_EMAIL is not set. Verify the domain in Resend and set it, or notices may not arrive."
    );
  }

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: from ?? "Rkyves Website <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL ?? contactInfo.email,
      replyTo: data.email,
      subject: `New inquiry from ${data.name.replace(/\s+/g, " ")} (${siteConfig.name} website)`,
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone || "Not provided"}`,
        `Service interest: ${getServiceInterestLabel(data.serviceInterest)}`,
        "",
        "Message:",
        data.message,
      ].join("\n"),
    });
    if (error) console.error("Contact form: Resend refused the e-mail:", error);
    return !error;
  } catch (error) {
    console.error("Contact form: could not reach Resend:", error);
    return false;
  }
}

export async function POST(request: Request) {
  const result = contactFormSchema.safeParse(await request.json().catch(() => null));

  if (!result.success) {
    return NextResponse.json(
      { error: "Some details are missing or not valid. Please check the form." },
      { status: 400 }
    );
  }

  // People never see this field, so only automated senders fill it in.
  // Answer with an error, not a false "sent", in case a browser ever filled it.
  if (result.data.leaveEmpty) {
    return NextResponse.json(
      { error: `This looked like an automated message, so it was not sent. ${reachUs}` },
      { status: 400 }
    );
  }

  const saved = await saveLead(result.data);
  const emailed = await sendNotice(result.data);

  if (!saved && !emailed) {
    return NextResponse.json(
      { error: `Your message could not be sent. ${reachUs}` },
      { status: 502 }
    );
  }

  return NextResponse.json({
    message: `Thank you, we have received your message. ${contactInfo.replyTime}`,
  });
}
