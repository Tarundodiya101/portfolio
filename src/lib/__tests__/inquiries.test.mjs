import { describe, expect, test } from 'bun:test';
import { canAccessInbox, inquirySchema } from '../inquiries.ts';
describe('Private contact inbox', () => {
  test('only administrators can access contact inquiries', () => {
    expect(canAccessInbox(['admin'], 'tarundodiya101@gmail.com')).toBe(true);
    expect(canAccessInbox(['user'], 'tarundodiya101@gmail.com')).toBe(false);
    expect(canAccessInbox(['admin'], 'other@example.com')).toBe(false);
    expect(canAccessInbox(['admin'], 'TARUNDODIYA101@GMAIL.COM')).toBe(true);
    expect(canAccessInbox(['admin'], undefined)).toBe(false);
    expect(canAccessInbox([], 'tarundodiya101@gmail.com')).toBe(false);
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
