import transporter from "../configs/nodemailer.js";
import { successResponse, errorResponse } from "../utils/responses.js";
import { logger } from "../utils/logger.js";

// Common Email Template Wrapper
const getEmailTemplate = (title, content) => `
<div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px; border: 1px solid #f0f0f0; border-radius: 20px;">
    <div style="text-align: center; margin-bottom: 40px;">
        <h1 style="color: #4f46e5; margin: 0; font-size: 28px; letter-spacing: -1px;">QuickStay</h1>
        <p style="color: #9ca3af; text-transform: uppercase; font-size: 10px; font-weight: 900; letter-spacing: 2px; margin-top: 5px;">Premium Indian Stays</p>
    </div>
    <div style="background-color: #f9fafb; padding: 30px; border-radius: 15px; margin-bottom: 30px;">
        <h2 style="color: #111827; margin-top: 0;">${title}</h2>
        <div style="color: #4b5563; line-height: 1.6; font-size: 15px;">
            ${content}
        </div>
    </div>
    <div style="text-align: center; color: #9ca3af; font-size: 12px;">
        <p>© 2026 QuickStay. All rights reserved.</p>
        <p>123 Tech Hub, MG Road, Gurgaon, India</p>
    </div>
</div>
`;

// Newsletter Subscription
export const subscribeNewsletter = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) return errorResponse(res, "Email is required", 400);

        const html = getEmailTemplate(
            "Welcome to the Community!",
            `
            <p>Thank you for subscribing to the QuickStay newsletter. You're now part of an exclusive community of travelers.</p>
            <p>What's next?</p>
            <ul>
                <li>Get early access to hotel deals.</li>
                <li>Discover hidden gems across India.</li>
                <li>Member-only discounts on luxury stays.</li>
            </ul>
            <p>Stay inspired, <br>Team QuickStay</p>
            `
        );

        await transporter.sendMail({
            from: `"QuickStay" <${process.env.SENDER_EMAIL || 'no-reply@quickstay.com'}>`,
            to: email,
            subject: "🎉 Welcome to QuickStay!",
            html
        });

        logger.info(`Newsletter subscription email sent to ${email}`);
        return successResponse(res, {}, "Subscription successful! Check your email.");
    } catch (error) {
        logger.error("Newsletter error:", error);
        return errorResponse(res, "Failed to subscribe. Please try again later.", 500);
    }
};

// Contact Form Submission
export const submitContactForm = async (req, res) => {
    try {
        const { name, email, message } = req.body;
        if (!name || !email || !message) return errorResponse(res, "All fields are required", 400);

        const html = getEmailTemplate(
            "We've Received Your Message",
            `
            <p>Hi ${name},</p>
            <p>Thank you for reaching out to QuickStay. We have received your message regarding:</p>
            <blockquote style="border-left: 4px solid #4f46e5; padding-left: 15px; font-style: italic; color: #6b7280; margin: 20px 0;">
                "${message}"
            </blockquote>
            <p>Our support team will review your inquiry and get back to you within 24 hours.</p>
            <p>Best regards, <br>QuickStay Support Team</p>
            `
        );

        await transporter.sendMail({
            from: `"QuickStay Support" <${process.env.SENDER_EMAIL || 'support@quickstay.com'}>`,
            to: email,
            subject: `Re: Message from ${name}`,
            html
        });

        logger.info(`Contact form confirmation sent to ${email}`);
        return successResponse(res, {}, "Message sent! We'll be in touch soon.");
    } catch (error) {
        logger.error("Contact form error:", error);
        return errorResponse(res, "Failed to send message. Please try again later.", 500);
    }
};
