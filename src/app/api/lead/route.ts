// import { NextRequest, NextResponse } from "next/server";

// export async function POST(request: NextRequest) {
//   try {
//     const body = await request.json();
//     const { name, email, phone, message } = body;

//     // Validate required fields
//     if (!name?.trim() || !email?.trim() || !message?.trim()) {
//       return NextResponse.json(
//         { error: "Name, email, and message are required." },
//         { status: 400 }
//       );
//     }

//     // 1. Get a fresh Zoho access token
//     const tokenResponse = await fetch(
//       "https://accounts.zoho.in/oauth/v2/token",
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/x-www-form-urlencoded",
//         },
//         body: new URLSearchParams({
//           refresh_token: process.env.ZOHO_REFRESH_TOKEN!,
//           client_id: process.env.ZOHO_CLIENT_ID!,
//           client_secret: process.env.ZOHO_CLIENT_SECRET!,
//           grant_type: "refresh_token",
//         }),
//       }
//     );

//     const tokenData = await tokenResponse.json();

//     if (!tokenResponse.ok || !tokenData.access_token) {
//       console.error("Zoho token error:", tokenData);

//       return NextResponse.json(
//         { error: "Unable to connect to CRM." },
//         { status: 500 }
//       );
//     }

//     // 2. Create Lead in Zoho CRM
//     const zohoResponse = await fetch(
//       "https://www.zohoapis.in/crm/v8/Leads",
//       {
//         method: "POST",
//         headers: {
//           Authorization: `Zoho-oauthtoken ${tokenData.access_token}`,
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           data: [
//             {
//               Last_Name: name.trim(),
//               Email: email.trim(),
//               Phone: phone?.trim() || "",
//               Description: message.trim(),
//               Lead_Source: "Website",
//             },
//           ],
//         }),
//       }
//     );

//     const zohoData = await zohoResponse.json();

//     console.log("Zoho response:", zohoData);

//     if (!zohoResponse.ok || zohoData.data?.[0]?.status !== "success") {
//       console.error("Zoho Lead creation error:", zohoData);

//       return NextResponse.json(
//         { error: "Unable to save your enquiry. Please try again." },
//         { status: 500 }
//       );
//     }

//     // 3. Success
//     return NextResponse.json({ success: true });
//   } catch (error) {
//     console.error("Lead submission error:", error);

//     return NextResponse.json(
//       { error: "Unable to process your request." },
//       { status: 500 }
//     );
//   }
// }

import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, message } = body;

    // Validate required fields
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // ─────────────────────────────────────────
    // 1. Get Zoho access token
    // ─────────────────────────────────────────

    const tokenResponse = await fetch(
      "https://accounts.zoho.in/oauth/v2/token",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          refresh_token: process.env.ZOHO_REFRESH_TOKEN!,
          client_id: process.env.ZOHO_CLIENT_ID!,
          client_secret: process.env.ZOHO_CLIENT_SECRET!,
          grant_type: "refresh_token",
        }),
      }
    );

    const tokenData = await tokenResponse.json();

    if (!tokenResponse.ok || !tokenData.access_token) {
      console.error("Zoho token error:", tokenData);

      return NextResponse.json(
        { error: "Unable to connect to CRM." },
        { status: 500 }
      );
    }

    // ─────────────────────────────────────────
    // 2. Create Lead in Zoho CRM
    // ─────────────────────────────────────────

    const zohoResponse = await fetch(
      "https://www.zohoapis.in/crm/v8/Leads",
      {
        method: "POST",
        headers: {
          Authorization: `Zoho-oauthtoken ${tokenData.access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: [
            {
              Last_Name: name.trim(),
              Email: email.trim(),
              Phone: phone?.trim() || "",
              Description: message.trim(),
              Lead_Source: "Website",
            },
          ],
        }),
      }
    );

    const zohoData = await zohoResponse.json();

    if (
      !zohoResponse.ok ||
      zohoData.data?.[0]?.status !== "success"
    ) {
      console.error("Zoho Lead creation error:", zohoData);

      return NextResponse.json(
        { error: "Unable to save your enquiry. Please try again." },
        { status: 500 }
      );
    }

    // ─────────────────────────────────────────
    // 3. Send email notification
    // ─────────────────────────────────────────

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Website Enquiries" <${process.env.SMTP_USER}>`,
      to: process.env.CLIENT_EMAIL,
      replyTo: email.trim(),
      subject: `New Website Enquiry — ${name.trim()}`,

      text: `
New website enquiry

CONTACT DETAILS
----------------
Name: ${name.trim()}
Email: ${email.trim()}
Phone: ${phone?.trim() || "Not provided"}

MESSAGE
----------------
${message.trim()}
      `,

      html: `
        <div style="margin:0;padding:40px 20px;background:#f4f4f4;font-family:Arial,sans-serif;">
          <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e5e5e5;">

            <div style="padding:28px 32px;border-bottom:1px solid #e5e5e5;">
              <h1 style="margin:0;font-size:24px;color:#111111;">
                New Website Enquiry
              </h1>
              <p style="margin:8px 0 0;color:#666666;font-size:14px;">
                A new enquiry has been submitted through your website.
              </p>
            </div>

            <div style="padding:28px 32px;">

              <h2 style="margin:0 0 18px;font-size:16px;color:#111111;">
                Contact Details
              </h2>

              <table style="width:100%;border-collapse:collapse;font-size:14px;">
                <tr>
                  <td style="padding:10px 0;color:#777777;width:100px;">Name</td>
                  <td style="padding:10px 0;color:#111111;font-weight:600;">
                    ${name.trim()}
                  </td>
                </tr>

                <tr>
                  <td style="padding:10px 0;color:#777777;">Email</td>
                  <td style="padding:10px 0;">
                    <a
                      href="mailto:${email.trim()}"
                      style="color:#111111;"
                    >
                      ${email.trim()}
                    </a>
                  </td>
                </tr>

                <tr>
                  <td style="padding:10px 0;color:#777777;">Phone</td>
                  <td style="padding:10px 0;color:#111111;">
                    ${phone?.trim() || "Not provided"}
                  </td>
                </tr>
              </table>

              <div style="margin-top:28px;">
                <h2 style="margin:0 0 12px;font-size:16px;color:#111111;">
                  Message
                </h2>

                <div style="padding:18px;background:#f7f7f7;border-left:3px solid #111111;color:#333333;font-size:14px;line-height:1.6;">
                  ${message.trim().replace(/\n/g, "<br />")}
                </div>
              </div>

              <div style="margin-top:28px;">
                <a
                  href="mailto:${email.trim()}"
                  style="display:inline-block;padding:12px 20px;background:#111111;color:#ffffff;text-decoration:none;font-size:14px;"
                >
                  Reply to Enquiry
                </a>
              </div>

            </div>

            <div style="padding:18px 32px;border-top:1px solid #e5e5e5;color:#999999;font-size:12px;">
              This enquiry was submitted through the website.
            </div>

          </div>
        </div>
      `,
    });

    // ─────────────────────────────────────────
    // 4. Everything succeeded
    // ─────────────────────────────────────────

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("Lead submission error:", error);

    return NextResponse.json(
      { error: "Unable to process your request." },
      { status: 500 }
    );
  }
}