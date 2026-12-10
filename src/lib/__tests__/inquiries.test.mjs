import { describe, expect, test } from 'bun:test';
import { canAccessInbox, inquirySchema } from '../inquiries.ts';
describe('Private contact inbox', () => {
  test('only administrators can access contact inquiries', () => {
    expect(canAccessInbox(['admin'])).toBe(true);
    expect(canAccessInbox(['user'])).toBe(false);
    expect(canAccessInbox(['owner', 'admin'])).toBe(true);
    expect(canAccessInbox([])).toBe(false);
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
