import { describe, expect, test } from 'bun:test';
import { createWhatsAppInquiryUrl, inquirySchema } from '../inquiries.ts';

describe('WhatsApp inquiries', () => {
  test('creates a WhatsApp link with the validated inquiry details', () => {
    const request = {
      name: 'Alex',
      email: 'alex@example.com',
      subject: 'Website quote',
      message: 'I need a business website.',
    };
    const parsed = inquirySchema.parse(request);
    const url = new URL(createWhatsAppInquiryUrl(parsed));

    expect(`${url.origin}${url.pathname}`).toBe('https://wa.me/918469431768');
    expect(url.searchParams.get('text')).toBe(
      'Name: Alex\nEmail: alex@example.com\nSubject: Website quote\nMessage: I need a business website.',
    );
  });

  test('accepts valid sender information', () => {
    const request = {
      name: 'Alex',
      email: 'alex@example.com',
      subject: 'Website quote',
      message: 'I need a business website.',
    };
    expect(inquirySchema.safeParse(request).success).toBe(true);
  });
  test('rejects invalid or missing sender fields', () => {
    const request = {
      name: 'Alex',
      email: 'alex@example.com',
      subject: 'Website quote',
      message: 'I need a business website.',
    };
    expect(inquirySchema.safeParse({ ...request, email: 'invalid' }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...request, name: '   ' }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...request, subject: '' }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...request, message: '  ' }).success).toBe(false);
    expect(inquirySchema.safeParse({ name: 'Alex', email: 'alex@example.com' }).success).toBe(false);
  });
  test('rejects fields over their configured limits', () => {
    const request = {
      name: 'A'.repeat(101),
      email: 'alex@example.com',
      subject: 'S'.repeat(201),
      message: 'M'.repeat(5001),
    };
    expect(inquirySchema.safeParse(request).success).toBe(false);
  });
});
