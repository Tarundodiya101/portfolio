import { z } from 'zod';

export const inquirySchema = z.object({
  name: z.string().trim().min(1, 'Please enter your name.').max(100),
  email: z.string().trim().email('Please enter a valid email.').max(255),
  subject: z.string().trim().min(1, 'Please enter a subject.').max(200),
  message: z.string().trim().min(1, 'Please enter a message.').max(5000),
});

export function createWhatsAppInquiryUrl(inquiry: z.infer<typeof inquirySchema>) {
  const text = [
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Subject: ${inquiry.subject}`,
    `Message: ${inquiry.message}`,
  ].join('\n');

  return `https://wa.me/918469431768?text=${encodeURIComponent(text)}`;
}
