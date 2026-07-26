import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// In-memory rate limiting: IP -> Array of timestamps (ms)
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000; // 15 minutes
  const maxRequests = 5; // max 5 submissions per 15 mins per IP

  const timestamps = rateLimitMap.get(ip) || [];
  const validTimestamps = timestamps.filter((ts) => now - ts < windowMs);

  if (validTimestamps.length >= maxRequests) {
    return true;
  }

  validTimestamps.push(now);
  rateLimitMap.set(ip, validTimestamps);
  return false;
}

export async function POST(request: Request) {
  try {
    // Get client IP for basic rate limiting
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0] ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (ip !== "unknown" && isRateLimited(ip)) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Too many application requests submitted from your IP address. Please wait a few minutes or submit via WhatsApp.",
        },
        { status: 429 }
      );
    }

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
      website_url, // Honeypot field
    } = body;

    // Honeypot spam check
    if (website_url) {
      // Spam bot detected, return simulated success without sending email
      return NextResponse.json(
        { success: true, message: "Thank you. Your application has been received." },
        { status: 200 }
      );
    }

    // Server-side validation of mandatory fields
    if (
      !fullName ||
      !fullName.trim() ||
      !age ||
      !whatsapp ||
      !whatsapp.trim() ||
      !city ||
      !city.trim() ||
      !educationLevel ||
      !institution ||
      !institution.trim() ||
      !japaneseLevel ||
      !mainGoal ||
      !preferredTiming ||
      !expectedStartDate ||
      !discoverySource
    ) {
      return NextResponse.json(
        { success: false, error: "Please fill in all required fields accurately." },
        { status: 400 }
      );
    }

    // Basic email format validation if provided
    if (email && email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.trim())) {
        return NextResponse.json(
          { success: false, error: "Please enter a valid email address." },
          { status: 400 }
        );
      }
    }

    // SMTP configuration from server-side environment variables
    const recipientEmail = process.env.CONTACT_EMAIL || "your-gmail-address";
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT) || 465;
    const smtpSecure = process.env.SMTP_SECURE === "true" || smtpPort === 465;
    const smtpUser = process.env.SMTP_USER;
    const smtpPassword = process.env.SMTP_PASSWORD || process.env.SMTP_PASS;

    // Check if SMTP credentials are placeheld or missing
    if (
      !smtpUser ||
      !smtpPassword ||
      smtpUser === "your-gmail-address" ||
      smtpPassword === "your-gmail-app-password"
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            "We could not submit your application by email. Please try again or use WhatsApp instead.",
          unconfigured: true,
        },
        { status: 503 }
      );
    }

    // Create Nodemailer transporter
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPassword,
      },
    });

    const mailOptions = {
      from: `"Tokyo Institute Applications" <${smtpUser}>`,
      to: recipientEmail,
      replyTo: email && email.trim() ? email.trim() : undefined,
      subject: "New Student Application - Tokyo Japanese Language & Culture Institute",
      html: `
        <div style="font-family: Arial, sans-serif; color: #0B2A52; max-width: 650px; margin: 0 auto; border: 1px solid #E5E7EB; border-radius: 12px; padding: 28px; background-color: #FFFFFF;">
          <div style="text-align: center; border-bottom: 2px solid #D71920; padding-bottom: 16px; margin-bottom: 20px;">
            <h2 style="color: #0B2A52; margin: 0; font-size: 22px;">Tokyo Japanese Language & Culture Institute</h2>
            <p style="color: #D71920; margin: 4px 0 0 0; font-weight: bold; font-size: 16px;">New Student Application Received</p>
          </div>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 14px;">
            <tr><td style="padding: 10px; font-weight: bold; width: 40%; color: #0B2A52; border-bottom: 1px solid #F4F7FB;">Full Name:</td><td style="padding: 10px; border-bottom: 1px solid #F4F7FB; color: #111;">${fullName.trim()}</td></tr>
            <tr><td style="padding: 10px; font-weight: bold; color: #0B2A52; border-bottom: 1px solid #F4F7FB;">Age:</td><td style="padding: 10px; border-bottom: 1px solid #F4F7FB; color: #111;">${age}</td></tr>
            <tr><td style="padding: 10px; font-weight: bold; color: #0B2A52; border-bottom: 1px solid #F4F7FB;">Gender:</td><td style="padding: 10px; border-bottom: 1px solid #F4F7FB; color: #111;">${gender || "Not specified"}</td></tr>
            <tr><td style="padding: 10px; font-weight: bold; color: #0B2A52; border-bottom: 1px solid #F4F7FB;">WhatsApp Number:</td><td style="padding: 10px; border-bottom: 1px solid #F4F7FB; color: #111; font-weight: bold;">${whatsapp.trim()}</td></tr>
            <tr><td style="padding: 10px; font-weight: bold; color: #0B2A52; border-bottom: 1px solid #F4F7FB;">Email Address:</td><td style="padding: 10px; border-bottom: 1px solid #F4F7FB; color: #111;">${email ? email.trim() : "Not specified"}</td></tr>
            <tr><td style="padding: 10px; font-weight: bold; color: #0B2A52; border-bottom: 1px solid #F4F7FB;">Current City:</td><td style="padding: 10px; border-bottom: 1px solid #F4F7FB; color: #111;">${city.trim()}</td></tr>
            <tr><td style="padding: 10px; font-weight: bold; color: #0B2A52; border-bottom: 1px solid #F4F7FB;">Highest Education:</td><td style="padding: 10px; border-bottom: 1px solid #F4F7FB; color: #111;">${educationLevel}</td></tr>
            <tr><td style="padding: 10px; font-weight: bold; color: #0B2A52; border-bottom: 1px solid #F4F7FB;">School/College/Univ:</td><td style="padding: 10px; border-bottom: 1px solid #F4F7FB; color: #111;">${institution.trim()}</td></tr>
            <tr><td style="padding: 10px; font-weight: bold; color: #0B2A52; border-bottom: 1px solid #F4F7FB;">Occupation:</td><td style="padding: 10px; border-bottom: 1px solid #F4F7FB; color: #111;">${occupation ? occupation.trim() : "Not specified"}</td></tr>
            <tr><td style="padding: 10px; font-weight: bold; color: #0B2A52; border-bottom: 1px solid #F4F7FB;">Japanese Level:</td><td style="padding: 10px; border-bottom: 1px solid #F4F7FB; color: #111;">${japaneseLevel}</td></tr>
            <tr><td style="padding: 10px; font-weight: bold; color: #0B2A52; border-bottom: 1px solid #F4F7FB;">Main Goal:</td><td style="padding: 10px; border-bottom: 1px solid #F4F7FB; color: #111;">${mainGoal}</td></tr>
            <tr><td style="padding: 10px; font-weight: bold; color: #0B2A52; border-bottom: 1px solid #F4F7FB;">Preferred Timing:</td><td style="padding: 10px; border-bottom: 1px solid #F4F7FB; color: #111;">${preferredTiming}</td></tr>
            <tr><td style="padding: 10px; font-weight: bold; color: #0B2A52; border-bottom: 1px solid #F4F7FB;">Expected Start Date:</td><td style="padding: 10px; border-bottom: 1px solid #F4F7FB; color: #111;">${expectedStartDate}</td></tr>
            <tr><td style="padding: 10px; font-weight: bold; color: #0B2A52; border-bottom: 1px solid #F4F7FB;">How Heard About Us:</td><td style="padding: 10px; border-bottom: 1px solid #F4F7FB; color: #111;">${discoverySource}</td></tr>
          </table>
          
          <div style="margin-top: 24px; font-size: 12px; color: #6B7280; text-align: center; border-top: 1px solid #E5E7EB; padding-top: 16px;">
            Submitted securely via Tokyo Japanese Language & Culture Institute Admission Portal
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you. Your application has been received. Our team will contact you shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending application email:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          "We could not submit your application by email. Please try again or use WhatsApp instead.",
      },
      { status: 500 }
    );
  }
}
