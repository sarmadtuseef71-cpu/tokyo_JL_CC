import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      fullName,
      age,
      gender,
      whatsapp,
      email,
      city,
      educationLevel,
      institution,
      occupation,
      japaneseLevel,
      mainGoal,
      preferredTiming,
      expectedStartDate,
      discoverySource,
    } = body;

    // Validate mandatory fields
    if (!fullName || !whatsapp || !city || !educationLevel || !institution) {
      return NextResponse.json(
        { success: false, error: "Missing required fields." },
        { status: 400 }
      );
    }

    const recipientEmail = process.env.CONTACT_EMAIL || "zeshanhaider4477660@gmail.com";
    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpPort = Number(process.env.SMTP_PORT) || 587;

    // Check if SMTP is configured
    if (!smtpHost || !smtpUser || !smtpPass) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Server email service is not configured with SMTP credentials. Please configure SMTP settings in environment variables or send your inquiry directly via WhatsApp.",
          unconfigured: true,
        },
        { status: 503 }
      );
    }

    // Create Nodemailer transport
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const mailOptions = {
      from: `"Tokyo Institute Web Form" <${smtpUser}>`,
      to: recipientEmail,
      subject: `New Student Inquiry: ${fullName} (${city})`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #0B2A52; max-width: 600px; margin: 0 auto; border: 1px solid #F4F7FB; border-radius: 12px; padding: 24px;">
          <h2 style="color: #D71920; border-bottom: 2px solid #D71920; padding-bottom: 8px;">New Student Application Inquiry</h2>
          <p><strong>Institute:</strong> Tokyo Japanese Language & Culture Institute, Sialkot</p>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
            <tr><td style="padding: 8px; font-weight: bold; width: 40%;">Full Name:</td><td style="padding: 8px;">${fullName}</td></tr>
            <tr style="background-color: #F4F7FB;"><td style="padding: 8px; font-weight: bold;">Age:</td><td style="padding: 8px;">${age || "N/A"}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Gender:</td><td style="padding: 8px;">${gender || "N/A"}</td></tr>
            <tr style="background-color: #F4F7FB;"><td style="padding: 8px; font-weight: bold;">WhatsApp Number:</td><td style="padding: 8px;">${whatsapp}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Email:</td><td style="padding: 8px;">${email || "N/A"}</td></tr>
            <tr style="background-color: #F4F7FB;"><td style="padding: 8px; font-weight: bold;">Current City:</td><td style="padding: 8px;">${city}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Highest Education:</td><td style="padding: 8px;">${educationLevel}</td></tr>
            <tr style="background-color: #F4F7FB;"><td style="padding: 8px; font-weight: bold;">Institution:</td><td style="padding: 8px;">${institution}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Occupation:</td><td style="padding: 8px;">${occupation || "N/A"}</td></tr>
            <tr style="background-color: #F4F7FB;"><td style="padding: 8px; font-weight: bold;">Japanese Level:</td><td style="padding: 8px;">${japaneseLevel}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Main Goal:</td><td style="padding: 8px;">${mainGoal}</td></tr>
            <tr style="background-color: #F4F7FB;"><td style="padding: 8px; font-weight: bold;">Preferred Timing:</td><td style="padding: 8px;">${preferredTiming}</td></tr>
            <tr><td style="padding: 8px; font-weight: bold;">Expected Start Date:</td><td style="padding: 8px;">${expectedStartDate}</td></tr>
            <tr style="background-color: #F4F7FB;"><td style="padding: 8px; font-weight: bold;">Discovery Source:</td><td style="padding: 8px;">${discoverySource}</td></tr>
          </table>
          
          <p style="margin-top: 24px; font-size: 12px; color: #666; border-top: 1px solid #ddd; padding-top: 12px;">
            Submitted via Tokyo Japanese Language & Culture Institute Website Form
          </p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { success: true, message: "Your application inquiry has been delivered successfully." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing inquiry form:", error);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred while delivering your inquiry. Please try again or contact us on WhatsApp." },
      { status: 500 }
    );
  }
}
