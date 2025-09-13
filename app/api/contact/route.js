import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const { name, email, phone, message } = await req.json();

    // Validate input
    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), { status: 400 });
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST, // e.g., smtp.gmail.com
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false, // true for 465
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Email content
    const mailOptions = {
      from: `"${name}" <${email}>`,
      to: process.env.CONTACT_EMAIL, // Your receiving email
      subject: `New Contact Form Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "N/A"}\n\nMessage:\n${message}`,
  html: `
<div style="font-family: Arial, sans-serif; background-color: #242021; padding: 20px;">
    <div style="max-width: 600px; margin: auto; background-color: #242021; padding: 20px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0,0,0,0.5);">
        <h2 style="color: #ffd17a; text-align: center; border-bottom: 2px solid #333333; padding-bottom: 10px;">New Contact Form Submission</h2>
        <div style="padding: 10px 0;">
            <p style="font-size: 16px; color: #f0f0f0;">Hello,</p>
            <p style="font-size: 16px; color: #f0f0f0;">You have received a new message from your website's contact form. Below are the details:</p>
        </div>
        <div style="background-color: #2d2d2d; padding: 15px; border-left: 4px solid #ffd17a; margin-top: 20px;">
            <p style="margin: 0; padding: 5px 0; font-size: 16px; color: #f0f0f0;"><strong>Name:</strong> <span style="color: #ffd17a;">${name}</span></p>
            <p style="margin: 0; padding: 5px 0; font-size: 16px; color: #f0f0f0;"><strong>Email:</strong> <a href="mailto:${email}" style="color: #ffd17a; text-decoration: none;">${email}</a></p>
            <p style="margin: 0; padding: 5px 0; font-size: 16px; color: #f0f0f0;"><strong>Phone:</strong> ${phone ? `<a href="tel:${phone}" style="color: #ffd17a; text-decoration: none;">${phone}</a>` : '<span style="color: #ffd17a;">N/A</span>'}</p>
        </div>
        <div style="margin-top: 20px;">
            <h3 style="color: #ffd17a; border-bottom: 1px solid #333333; padding-bottom: 5px;">Message:</h3>
            <p style="white-space: pre-wrap; font-size: 16px; line-height: 1.6; color: #f0f0f0; background-color: #2d2d2d; padding: 15px; border-radius: 5px; border: 1px solid #383838;">${message}</p>
        </div>
        <div style="text-align: center; margin-top: 30px; padding-top: 15px; border-top: 1px solid #333333; font-size: 12px; color: #aaaaaa;">
            <p>This message was sent from Creativemark website's contact form.</p>
        </div>
    </div>
</div>
`
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return new Response(JSON.stringify({ success: true, message: "Message sent!" }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: "Failed to send message" }), { status: 500 });
  }
}


