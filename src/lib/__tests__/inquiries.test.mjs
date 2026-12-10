import { describe, expect, test } from 'bun:test';
import { canAccessInbox, inquirySchema } from '../inquiries.ts';
describe('Private contact inbox', () => {
  test('only administrators can access contact inquiries', () => {
    expect(canAccessInbox(['admin'])).toBe(true);
    expect(canAccessInbox(['user'])).toBe(false);
    expect(canAccessInbox([])).toBe(false);
  });
  test('a quote request accepts real sender information and rejects an invalid email', () => {
    const request = { name: 'Alex', email: 'alex@example.com', subject: 'Website quote', message: 'I need a business website.' };
    expect(inquirySchema.safeParse(request).success).toBe(true);
    expect(inquirySchema.safeParse({ ...request, email: 'invalid' }).success).toBe(false);
  });
});
