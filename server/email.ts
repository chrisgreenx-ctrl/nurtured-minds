import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export type ContactNotificationPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  gradeLevel?: string | null;
  message: string;
};

/**
 * Send contact form notification email to Cheri
 */
export async function sendContactNotification(
  payload: ContactNotificationPayload
): Promise<boolean> {
  try {
    const { data, error } = await resend.emails.send({
      from: 'Nurtured Minds <noreply@nurturedminds.net>',
      to: ['cheri@nurturedminds.net'],
      subject: `New Contact Form Submission from ${payload.firstName} ${payload.lastName}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${payload.firstName} ${payload.lastName}</p>
        <p><strong>Email:</strong> <a href="mailto:${payload.email}">${payload.email}</a></p>
        <p><strong>Phone:</strong> ${payload.phone || 'Not provided'}</p>
        <p><strong>Grade Level:</strong> ${payload.gradeLevel || 'Not provided'}</p>
        <hr />
        <h3>Message:</h3>
        <p>${payload.message.replace(/\n/g, '<br />')}</p>
        <hr />
        <p><em>This notification was sent from the Nurtured Minds website contact form.</em></p>
      `,
      text: `
New Contact Form Submission

Name: ${payload.firstName} ${payload.lastName}
Email: ${payload.email}
Phone: ${payload.phone || 'Not provided'}
Grade Level: ${payload.gradeLevel || 'Not provided'}

Message:
${payload.message}

---
This notification was sent from the Nurtured Minds website contact form.
      `.trim(),
    });

    if (error) {
      console.error('[Email] Failed to send notification:', error);
      return false;
    }

    console.log('[Email] Notification sent successfully:', data?.id);
    return true;
  } catch (error) {
    console.error('[Email] Error sending notification:', error);
    return false;
  }
}
