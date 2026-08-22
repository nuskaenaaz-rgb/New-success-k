import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';

export interface ContactRequestBody {
  name: string;
  email?: string;
  phone?: string;
  whatsapp?: string;
  service?: string;
  budget?: string;
  projectType?: string;
  message?: string;
  formType?: string;
  source?: string;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // CORS configuration
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      error: 'Method Not Allowed. Please use POST.'
    });
  }

  try {
    const {
      name,
      email,
      phone,
      whatsapp,
      service,
      budget,
      projectType,
      message,
      formType,
      source
    } = (req.body || {}) as ContactRequestBody;

    // Validate required fields
    if (!name || name.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Please provide your name.'
      });
    }

    if ((!email || !email.includes('@')) && (!phone || phone.trim().length < 5)) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid email address or phone number so we can reach you.'
      });
    }

    const recipientEmail = process.env.TO_EMAIL || process.env.DESTINATION_EMAIL || 'nskda.help@gmail.com';
    const resendApiKey = process.env.RESEND_API_KEY;

    if (!resendApiKey) {
      console.error('[API Error] Missing RESEND_API_KEY environment variable in server environment.');
      return res.status(500).json({
        success: false,
        error: 'Server email service is not configured. Please ensure RESEND_API_KEY is set in Vercel Environment Variables.'
      });
    }

    const resend = new Resend(resendApiKey);

    // Format Form Type & Subject Line
    const displayFormType = formType 
      ? formType.charAt(0).toUpperCase() + formType.slice(1)
      : 'Inquiry';
    const displayService = service || 'Digital Marketing Strategy';
    const subject = `New Website Inquiry – ${displayService} – NEW SUCCESS KEY DIGITAL AGENCY`;

    const submittedDate = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'full',
      timeStyle: 'medium'
    });

    // Plain text content for fallback
    const textContent = `
=====================================================
NEW SUCCESS KEY DIGITAL AGENCY - NEW INQUIRY
=====================================================

Form Type: ${displayFormType}
Customer Name: ${name}
Customer Email: ${email || 'Not provided'}
Phone Number: ${phone || 'Not provided'}
WhatsApp Number: ${whatsapp || phone || 'Not provided'}
Requested Service: ${displayService}
Budget Range: ${budget || 'Not specified'}
Project Type / Category: ${projectType || 'General'}

-----------------------------------------------------
PROJECT DETAILS / MESSAGE:
-----------------------------------------------------
${message || 'No additional message provided.'}

-----------------------------------------------------
METADATA:
Submitted From: ${source || 'NEW SUCCESS KEY DIGITAL AGENCY Website'}
Timestamp: ${submittedDate} (IST)
Recipient: ${recipientEmail}
=====================================================
`.trim();

    // High-converting, professional HTML email template
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; color: #1e293b; margin: 0; padding: 24px; line-height: 1.6; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); }
    .header { background: linear-gradient(135deg, #6d28d9 0%, #4f46e5 100%); color: #ffffff; padding: 32px 28px; text-align: center; }
    .header h1 { margin: 0; font-size: 20px; font-weight: 800; letter-spacing: -0.02em; }
    .header p { margin: 6px 0 0 0; font-size: 13px; color: #e0e7ff; }
    .badge { display: inline-block; background: rgba(255, 255, 255, 0.2); padding: 4px 12px; border-radius: 9999px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 10px; }
    .content { padding: 28px; }
    .section-title { font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: #6d28d9; margin-bottom: 12px; border-bottom: 2px solid #ede9fe; padding-bottom: 4px; }
    .info-table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
    .info-table td { padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
    .info-table td.label { width: 38%; font-weight: 600; color: #64748b; }
    .info-table td.value { font-weight: 700; color: #0f172a; }
    .message-box { background: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #6d28d9; border-radius: 8px; padding: 16px; font-size: 14px; color: #334155; white-space: pre-wrap; margin-bottom: 24px; }
    .cta-container { text-align: center; margin: 24px 0; }
    .cta-btn { display: inline-block; background: #22c55e; color: #ffffff !important; text-decoration: none; padding: 12px 24px; border-radius: 10px; font-weight: 700; font-size: 14px; margin: 0 6px 10px 6px; }
    .cta-call-btn { display: inline-block; background: #4f46e5; color: #ffffff !important; text-decoration: none; padding: 12px 24px; border-radius: 10px; font-weight: 700; font-size: 14px; margin: 0 6px 10px 6px; }
    .footer { background: #f1f5f9; padding: 20px 28px; font-size: 12px; color: #64748b; text-align: center; border-top: 1px solid #e2e8f0; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="badge">${displayFormType}</div>
      <h1>NEW SUCCESS KEY DIGITAL AGENCY</h1>
      <p>New Website Lead & Inquiry Notification</p>
    </div>

    <div class="content">
      <div class="section-title">Client Information</div>
      <table class="info-table">
        <tr>
          <td class="label">Customer Name:</td>
          <td class="value">${name}</td>
        </tr>
        <tr>
          <td class="label">Email Address:</td>
          <td class="value"><a href="mailto:${email || ''}" style="color: #6d28d9; text-decoration: none;">${email || 'Not provided'}</a></td>
        </tr>
        <tr>
          <td class="label">Phone Number:</td>
          <td class="value"><a href="tel:${phone || ''}" style="color: #4f46e5; text-decoration: none;">${phone || 'Not provided'}</a></td>
        </tr>
        <tr>
          <td class="label">WhatsApp Number:</td>
          <td class="value">${whatsapp || phone || 'Not provided'}</td>
        </tr>
      </table>

      <div class="section-title">Project & Service Requirements</div>
      <table class="info-table">
        <tr>
          <td class="label">Selected Service:</td>
          <td class="value" style="color: #6d28d9;">${displayService}</td>
        </tr>
        <tr>
          <td class="label">Budget Allocation:</td>
          <td class="value" style="color: #d97706;">${budget || 'Not specified'}</td>
        </tr>
        <tr>
          <td class="label">Industry / Project Type:</td>
          <td class="value">${projectType || 'General Business'}</td>
        </tr>
      </table>

      <div class="section-title">Message / Project Goals</div>
      <div class="message-box">${message ? message.replace(/</g, '&lt;').replace(/>/g, '&gt;') : 'No additional message provided.'}</div>

      <div class="cta-container">
        ${phone ? `<a href="https://wa.me/${phone.replace(/[^0-9]/g, '')}" class="cta-btn" target="_blank">📱 Reply via WhatsApp</a>` : ''}
        ${phone ? `<a href="tel:${phone}" class="cta-call-btn">📞 Call Client</a>` : ''}
      </div>
    </div>

    <div class="footer">
      <p style="margin: 0 0 4px 0;"><strong>Submitted From:</strong> ${source || 'NEW SUCCESS KEY DIGITAL AGENCY Website'}</p>
      <p style="margin: 0 0 4px 0;"><strong>Received At:</strong> ${submittedDate} IST</p>
      <p style="margin: 0; color: #94a3b8;">Destination: ${recipientEmail} • Handled by Resend Serverless Integration</p>
    </div>
  </div>
</body>
</html>
    `.trim();

    // From email: custom domain if configured or verified onboarding address
    const fromAddress = process.env.FROM_EMAIL || 'NSK Digital Agency <onboarding@resend.dev>';

    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: [recipientEmail],
      replyTo: email && email.includes('@') ? email : undefined,
      subject: subject,
      text: textContent,
      html: htmlContent,
    });

    if (error) {
      console.error('[Resend Error]', error);
      return res.status(500).json({
        success: false,
        error: error.message || 'Failed to deliver email through Resend.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Thank you! Your inquiry has been submitted successfully. Our team will contact you shortly.',
      id: data?.id
    });
  } catch (err: any) {
    console.error('[Unhandled API Exception]', err);
    return res.status(500).json({
      success: false,
      error: err.message || 'An unexpected error occurred while processing your inquiry.'
    });
  }
}
