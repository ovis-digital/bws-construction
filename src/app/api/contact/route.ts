import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY || "re_placeholder");
  const body = await request.json();
  const { name, email, phone, address, service, message, website } = body;

  // Honeypot check — real users never fill this field
  if (website) {
    return NextResponse.json({ success: true });
  }

  // Basic validation
  if (!name || !email || !phone) {
    return NextResponse.json(
      { error: "Please fill in all required fields." },
      { status: 400 }
    );
  }

  const serviceName = service || "Not specified";

  try {
    await resend.emails.send({
      from: "BW's Construction <bwsconstruction@autonotifications.email>",
      to: "bwsconstruction222@outlook.com",
      subject: `New Quote Request from ${name}`,
      replyTo: email,
      html: `
        <h2>New Quote Request</h2>
        <table style="border-collapse: collapse; width: 100%; max-width: 500px;">
          <tr>
            <td style="padding: 8px 12px; font-weight: bold; border-bottom: 1px solid #eee;">Name</td>
            <td style="padding: 8px 12px; border-bottom: 1px solid #eee;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; font-weight: bold; border-bottom: 1px solid #eee;">Email</td>
            <td style="padding: 8px 12px; border-bottom: 1px solid #eee;"><a href="mailto:${email}">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; font-weight: bold; border-bottom: 1px solid #eee;">Phone</td>
            <td style="padding: 8px 12px; border-bottom: 1px solid #eee;"><a href="tel:${phone}">${phone}</a></td>
          </tr>
          ${address ? `
          <tr>
            <td style="padding: 8px 12px; font-weight: bold; border-bottom: 1px solid #eee;">Property Address</td>
            <td style="padding: 8px 12px; border-bottom: 1px solid #eee;">${address}</td>
          </tr>
          ` : ""}
          <tr>
            <td style="padding: 8px 12px; font-weight: bold; border-bottom: 1px solid #eee;">Service</td>
            <td style="padding: 8px 12px; border-bottom: 1px solid #eee;">${serviceName}</td>
          </tr>
          ${message ? `
          <tr>
            <td style="padding: 8px 12px; font-weight: bold; border-bottom: 1px solid #eee;">Message</td>
            <td style="padding: 8px 12px; border-bottom: 1px solid #eee;">${message}</td>
          </tr>
          ` : ""}
        </table>
      `,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to send your request. Please try again or call us directly." },
      { status: 500 }
    );
  }
}
