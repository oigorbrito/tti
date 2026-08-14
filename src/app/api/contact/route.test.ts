import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  createOrResolveCrmContact: vi.fn(),
  recordActivity: vi.fn(),
}));

vi.mock('@/lib/crm-contact-intake', () => ({
  createOrResolveCrmContact: mocks.createOrResolveCrmContact,
  recordCrmContactCreatedActivity: mocks.recordActivity,
}));

import { POST } from './route';

describe('POST /api/contact', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.PUBLIC_CONTACT_COMPANY_ACCOUNT_ID = 'company-public';
  });

  it('creates a CRM contact from public form payload', async () => {
    mocks.createOrResolveCrmContact.mockResolvedValue({
      contact: {
        id: 'contact-a',
        companyAccountId: 'company-public',
        assignedMemberId: null,
        sourceConversationId: null,
        phone: '+905321234567',
        phoneNormalized: '905321234567',
        email: 'lead@example.com',
        source: 'WEB_FORM',
      },
      created: true,
      resolvedBy: 'created',
    });

    const response = await POST(
      new Request('https://app.test/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: 'Lead A',
          email: 'lead@example.com',
          phone: '+90 532 123 45 67',
          message: 'Interessado no imóvel',
        }),
      })
    );

    expect(response.status).toBe(200);
    expect(mocks.createOrResolveCrmContact).toHaveBeenCalledWith(
      expect.objectContaining({
        companyAccountId: 'company-public',
        source: 'WEB_FORM',
        name: 'Lead A',
        phone: '+90 532 123 45 67',
      })
    );
    expect(mocks.recordActivity).toHaveBeenCalledTimes(1);
  });

  it('returns validation error for invalid payload', async () => {
    const response = await POST(
      new Request('https://app.test/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: 'A',
          email: 'bad',
          phone: '1',
          message: 'short',
        }),
      })
    );

    expect(response.status).toBe(400);
    expect(mocks.createOrResolveCrmContact).not.toHaveBeenCalled();
  });

  it('does not return false success when intake fails', async () => {
    mocks.createOrResolveCrmContact.mockRejectedValue(new Error('db down'));

    const response = await POST(
      new Request('https://app.test/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          name: 'Lead B',
          email: 'leadb@example.com',
          phone: '+90 532 123 45 68',
          message: 'Interessado',
        }),
      })
    );

    expect(response.status).toBe(500);
    expect(mocks.recordActivity).not.toHaveBeenCalled();
  });
});
