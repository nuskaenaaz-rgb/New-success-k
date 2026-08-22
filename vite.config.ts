import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';
import { Resend } from 'resend';

export default defineConfig(() => {
  return {
    plugins: [
      react(), 
      tailwindcss(),
      {
        name: 'local-api-contact-handler',
        configureServer(server) {
          server.middlewares.use('/api/contact', async (req, res) => {
            if (req.method === 'OPTIONS') {
              res.statusCode = 200;
              res.setHeader('Access-Control-Allow-Origin', '*');
              res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
              res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
              res.end();
              return;
            }

            if (req.method === 'POST') {
              let body = '';
              req.on('data', chunk => {
                body += chunk;
              });
              req.on('end', async () => {
                try {
                  const data = JSON.parse(body || '{}');
                  const { name, email, phone, whatsapp, service, budget, projectType, message, formType, source } = data;

                  if (!name || name.trim().length === 0) {
                    res.statusCode = 400;
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify({ success: false, error: 'Please provide your name.' }));
                    return;
                  }

                  const recipientEmail = process.env.TO_EMAIL || process.env.DESTINATION_EMAIL || 'nskda.help@gmail.com';
                  const resendApiKey = process.env.RESEND_API_KEY;

                  if (!resendApiKey) {
                    // When testing in local dev without RESEND_API_KEY, return clear error
                    res.statusCode = 500;
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify({
                      success: false,
                      error: 'RESEND_API_KEY is not configured in environment variables. Please add RESEND_API_KEY in Vercel to receive emails at nskda.help@gmail.com.'
                    }));
                    return;
                  }

                  const resend = new Resend(resendApiKey);
                  const displayFormType = formType ? formType.charAt(0).toUpperCase() + formType.slice(1) : 'Inquiry';
                  const displayService = service || 'Digital Marketing Strategy';
                  const subject = `New Website Inquiry – ${displayService} – NEW SUCCESS KEY DIGITAL AGENCY`;

                  const textContent = `
NEW SUCCESS KEY DIGITAL AGENCY - NEW INQUIRY
Form Type: ${displayFormType}
Customer Name: ${name}
Customer Email: ${email || 'Not provided'}
Phone Number: ${phone || 'Not provided'}
WhatsApp Number: ${whatsapp || phone || 'Not provided'}
Selected Service: ${displayService}
Budget Range: ${budget || 'Not specified'}
Project Type: ${projectType || 'General'}
Message: ${message || 'No message provided'}
Submitted From: ${source || 'Website'}
                  `.trim();

                  const { data: resendData, error } = await resend.emails.send({
                    from: process.env.FROM_EMAIL || 'NSK Digital Agency <onboarding@resend.dev>',
                    to: [recipientEmail],
                    replyTo: email && email.includes('@') ? email : undefined,
                    subject: subject,
                    text: textContent,
                  });

                  if (error) {
                    res.statusCode = 500;
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify({ success: false, error: error.message }));
                    return;
                  }

                  res.statusCode = 200;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({
                    success: true,
                    message: 'Thank you! Your inquiry has been submitted successfully. Our team will contact you shortly.',
                    id: resendData?.id
                  }));
                } catch (e: any) {
                  res.statusCode = 500;
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify({ success: false, error: e.message || 'Internal server error' }));
                }
              });
            } else {
              res.statusCode = 405;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: 'Method Not Allowed' }));
            }
          });
        }
      }
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
