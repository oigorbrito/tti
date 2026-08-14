import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));

const mocks = vi.hoisted(() => ({
  requireFabrikaPrincipal: vi.fn(),
  enforceRateLimit: vi.fn(),
  huntingFindFirst: vi.fn(),
  outreachCreate: vi.fn(),
  evaluatePolicy: vi.fn(),
  intake: vi.fn(),
  recordActivity: vi.fn(),
  transaction: vi.fn(),
}));

vi.mock('@/lib/fabrika-session', () => ({
  requireFabrikaPrincipal: mocks.requireFabrikaPrincipal,
}));

vi.mock('@/lib/hunting-v2/api', () => ({
  principalActor: () => ({ key: 'OWNER:owner-a', type: 'OWNER', id: 'owner-a' }),
  huntingApiError: (error: unknown) =>
    Response.json(
      { error: error instanceof Error ? error.message : 'Bilinmeyen hata' },
      { status: 400 }
    ),
}));

vi.mock('@/lib/hunting-v2/rate-limit', () => ({
  enforceHuntingRateLimit: mocks.enforceRateLimit,
}));

vi.mock('@/lib/hunting-v2/contact-service', () => ({
  evaluateStoredContactPolicy: mocks.evaluatePolicy,
}));

vi.mock('@/lib/crm-contact-intake', () => ({
  createOrResolveCrmContact: mocks.intake,
  recordCrmContactCreatedActivity: mocks.recordActivity,
}));

vi.mock('@/lib/prisma', () => ({
  default: {
    huntedContact: {
      findFirst: mocks.huntingFindFirst,
    },
    huntedOutreachApproval: {
      create: mocks.outreachCreate,
    },
    huntedListing: {
      findFirst: vi.fn(),
    },
    $transaction: mocks.transaction,
  },
}));

import { POST } from './route';

describe('hunting outreach approve route', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.requireFabrikaPrincipal.mockResolvedValue({
      type: 'OWNER',
      account: { id: 'company-a' },
      member: null,
    });
    mocks.huntingFindFirst.mockResolvedValue({ id: 'contact-a' });
    mocks.outreachCreate.mockResolvedValue({ id: 'approval-a' });
    mocks.transaction.mockImplementation(async (callback) =>
      callback({
        huntedOutreachApproval: {
          create: mocks.outreachCreate,
        },
        huntedListing: {
          findFirst: vi.fn().mockResolvedValue({
            title: 'Owner Listing',
            ownerName: 'Owner Name',
          }),
        },
      })
    );
  });

  it('promotes an allowed hunted contact into canonical CRM intake', async () => {
    mocks.evaluatePolicy.mockResolvedValue({
      allowed: true,
      reasonCodes: [],
      maskedPhone: '+90 5•• ••• 22 33',
      phone: '+905551112233',
    });
    mocks.intake.mockResolvedValue({
      contact: { id: 'crm-contact-a' },
      created: true,
      resolvedBy: 'created',
    });

    const response = await POST(
      new Request('https://app.test/api/fabrika/hunting/outreach/listing-a/approve', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          contactId: 'contact-a',
          channel: 'WHATSAPP',
          purpose: 'SALES_AUTHORITY_DISCUSSION',
        }),
      }),
      { params: Promise.resolve({ listingId: 'listing-a' }) } as never
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({
      approvalId: 'approval-a',
      allowed: true,
      reasonCodes: [],
      maskedPhone: '+90 5•• ••• 22 33',
      crmContactId: 'crm-contact-a',
    });
    expect(mocks.intake).toHaveBeenCalledWith(
      {
        companyAccountId: 'company-a',
        name: 'Owner Name',
        phone: '+905551112233',
        source: 'HUNTING',
      },
      expect.any(Object)
    );
    expect(mocks.recordActivity).toHaveBeenCalledWith(
      {
        companyAccountId: 'company-a',
        contactId: 'crm-contact-a',
        description: 'Owner Listing',
      },
      expect.any(Object)
    );
  });

  it('does not promote when policy denies the contact', async () => {
    mocks.evaluatePolicy.mockResolvedValue({
      allowed: false,
      reasonCodes: ['HUMAN_APPROVAL_REQUIRED'],
      maskedPhone: '+90 5•• ••• 22 33',
      phone: null,
    });

    const response = await POST(
      new Request('https://app.test/api/fabrika/hunting/outreach/listing-a/approve', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          contactId: 'contact-a',
          channel: 'WHATSAPP',
          purpose: 'SALES_AUTHORITY_DISCUSSION',
        }),
      }),
      { params: Promise.resolve({ listingId: 'listing-a' }) } as never
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({
      approvalId: 'approval-a',
      allowed: false,
      reasonCodes: ['HUMAN_APPROVAL_REQUIRED'],
      maskedPhone: '+90 5•• ••• 22 33',
      crmContactId: null,
    });
    expect(mocks.intake).not.toHaveBeenCalled();
    expect(mocks.recordActivity).not.toHaveBeenCalled();
  });

  it('reuses an existing CRM contact without duplicating activity', async () => {
    mocks.evaluatePolicy.mockResolvedValue({
      allowed: true,
      reasonCodes: [],
      maskedPhone: '+90 5•• ••• 22 33',
      phone: '+905551112233',
    });
    mocks.intake.mockResolvedValue({
      contact: { id: 'crm-contact-a' },
      created: false,
      resolvedBy: 'phoneNormalized',
    });

    const response = await POST(
      new Request('https://app.test/api/fabrika/hunting/outreach/listing-a/approve', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          contactId: 'contact-a',
          channel: 'WHATSAPP',
          purpose: 'SALES_AUTHORITY_DISCUSSION',
        }),
      }),
      { params: Promise.resolve({ listingId: 'listing-a' }) } as never
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toEqual({
      approvalId: 'approval-a',
      allowed: true,
      reasonCodes: [],
      maskedPhone: '+90 5•• ••• 22 33',
      crmContactId: 'crm-contact-a',
    });
    expect(mocks.recordActivity).not.toHaveBeenCalled();
  });
});
