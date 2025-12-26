import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/**
 * Sends a styled HTML email containing the OTP
 */
export const sendOTPEmail = async (userEmail, otp) => {
  const mailOptions = {
    from: `"Serenity Journal" <${process.env.EMAIL_USER}>`,
    to: userEmail,
    subject: "Your Serenity Journal Login Code",
    html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden;">
            <div style="background-color: #134e4a; padding: 30px; text-align: center;">
                <h1 style="color: #ffffff; margin: 0; font-size: 24px;">Serenity Journal</h1>
            </div>
            <div style="padding: 40px; background-color: #ffffff;">
                <h2 style="color: #1e293b; margin-top: 0;">Login Verification</h2>
                <p style="color: #64748b; line-height: 1.6;">Hello,</p>
                <p style="color: #64748b; line-height: 1.6;">Use the verification code below to sign in to your journal. This code will expire soon.</p>
                
                <div style="margin: 30px 0; text-align: center;">
                    <div style="display: inline-block; padding: 15px 40px; background-color: #f0fdfa; border: 2px dashed #0d9488; border-radius: 12px;">
                        <span style="font-size: 32px; font-weight: bold; color: #0f172a; letter-spacing: 5px;">${otp}</span>
                    </div>
                </div>
                
                <p style="color: #94a3b8; font-size: 14px; line-height: 1.6;">If you didn't request this code, you can safely ignore this email.</p>
            </div>
            <div style="background-color: #f8fafc; padding: 20px; text-align: center; border-top: 1px solid #e2e8f0;">
                <p style="color: #94a3b8; font-size: 12px; margin: 0;">🌿 Stay mindful. Stay peaceful.</p>
            </div>
        </div>
        `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ OTP Email sent to ${userEmail}`);
  } catch (error) {
    console.error("❌ Mailer Error:", error);
    throw new Error("Failed to send OTP email");
  }
};
