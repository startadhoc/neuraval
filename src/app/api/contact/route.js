import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, message } = body;

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO,
      subject: `New Contact Form Message from ${name}`,
      text: `
📩 New Contact Form Submission:

Name: ${name}
Email: ${email}
Message: ${message}
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { success: true, msg: "Message sent to email successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ Email sending error:", error);
    return NextResponse.json(
      { success: false, msg: "Failed to send message", error },
      { status: 500 }
    );
  }
}
