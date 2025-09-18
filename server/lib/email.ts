// Email service using SendGrid integration
import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    await mailService.send({
      to: params.to,
      from: params.from,
      subject: params.subject,
      text: params.text,
      html: params.html,
    });
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}

// Template for contact form notifications
export async function sendContactNotification(
  contactData: { name: string; email: string; subject?: string | null; message: string; contactMethod?: string | null }
): Promise<boolean> {
  const htmlContent = `
    <h2>New Contact Form Submission</h2>
    <p><strong>Name:</strong> ${contactData.name}</p>
    <p><strong>Email:</strong> ${contactData.email}</p>
    <p><strong>Preferred Contact Method:</strong> ${contactData.contactMethod || 'email'}</p>
    ${contactData.subject ? `<p><strong>Subject:</strong> ${contactData.subject}</p>` : ''}
    <p><strong>Message:</strong></p>
    <p>${contactData.message.replace(/\n/g, '<br>')}</p>
  `;

  const textContent = `
New Contact Form Submission

Name: ${contactData.name}
Email: ${contactData.email}
Preferred Contact Method: ${contactData.contactMethod || 'email'}
${contactData.subject ? `Subject: ${contactData.subject}` : ''}

Message:
${contactData.message}
  `;

  return await sendEmail({
    to: 'hello@fabiana.com', // Replace with your actual email
    from: 'noreply@fabiana.com', // Replace with your verified sender email
    subject: `Portfolio Contact: ${contactData.subject || 'New Inquiry'} from ${contactData.name}`,
    text: textContent,
    html: htmlContent,
  });
}