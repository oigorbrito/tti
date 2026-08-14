import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  contactFindUnique: vi.fn(),
  contactFindFirst: vi.fn(),
  contactCreate: vi.fn(),
  contactUpdate: vi.fn(),
  activityCreate: vi.fn(),
}));

vi.mock('@/lib/prisma', () => ({
  default: {
    crmContact: {
      findUnique: mocks.contactFindUnique,
      findFirst: mocks.contactFindFirst,
      create: mocks.contactCreate,
      update: mocks.contactUpdate,
    },
    crmActivity: {
      create: mocks.activityCreate,
    },
  },
}));

vi.mock('@/lib/digital-manager/domain', () => ({
  normalizeE164: (value: string) => value.replace(/\D/g, ''),
}));

import {
  createOrResolveCrmContact,
  recordCrmContactCreatedActivity,
} from './crm-contact-intake';

describe('createOrResolveCrmContact', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('creates a new contact and normalizes the phone', async () => {
    mocks.contactFindUnique.mockResolvedValue(null);
    mocks.contactFindFirst.mockResolvedValue(null);
    mocks.contactCreate.mockResolvedValue({
      id: 'contact-a',
      companyAccountId: 'company-a',
      assignedMemberId: 'member-a',
      sourceConversationId: null,
      phone: '+90 532 123 45 67',
      phoneNormalized: '905321234567',
      email: 'lead@example.com',
      source: 'WEB_FORM',
    });

    const result = await createOrResolveCrmContact({
      companyAccountId: 'company-a',
      assignedMemberId: 'member-a',
      name: 'Lead A',
      phone: '+90 532 123 45 67',
      email: 'lead@example.com',
      source: 'WEB_FORM',
      notes: 'Interested',
    });

    expect(result.created).toBe(true);
    expect(result.resolvedBy).toBe('created');
    expect(mocks.contactCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          companyAccountId: 'company-a',
          assignedMemberId: 'member-a',
          phoneNormalized: '905321234567',
          source: 'WEB_FORM',
        }),
      })
    );
  });

  it('reuses an existing contact by sourceConversationId before other keys', async () => {
    mocks.contactFindUnique.mockResolvedValue({
      id: 'contact-b',
      companyAccountId: 'company-a',
      assignedMemberId: null,
      sourceConversationId: 'conv-a',
      phone: null,
      phoneNormalized: null,
      email: null,
      source: 'WHATSAPP',
    });
    mocks.contactUpdate.mockResolvedValue({
      id: 'contact-b',
      companyAccountId: 'company-a',
      assignedMemberId: null,
      sourceConversationId: 'conv-a',
      phone: '+905001112233',
      phoneNormalized: '905001112233',
      email: 'lead@example.com',
      source: 'WHATSAPP',
    });

    const result = await createOrResolveCrmContact({
      companyAccountId: 'company-a',
      name: 'Lead B',
      sourceConversationId: 'conv-a',
      phone: '+90 500 111 22 33',
      email: 'lead@example.com',
    });

    expect(result.created).toBe(false);
    expect(result.resolvedBy).toBe('sourceConversationId');
    expect(mocks.contactFindFirst).not.toHaveBeenCalled();
    expect(mocks.contactCreate).not.toHaveBeenCalled();
    expect(mocks.contactUpdate).toHaveBeenCalled();
  });

  it('reuses an existing contact by phoneNormalized', async () => {
    mocks.contactFindUnique.mockResolvedValue(null);
    mocks.contactFindFirst.mockResolvedValue({
      id: 'contact-c',
      companyAccountId: 'company-a',
      assignedMemberId: 'member-b',
      sourceConversationId: null,
      phone: '+90 532 123 45 67',
      phoneNormalized: '905321234567',
      email: null,
      source: 'WHATSAPP',
    });

    const result = await createOrResolveCrmContact({
      companyAccountId: 'company-a',
      name: 'Lead C',
      phone: '+90 (532) 123 45 67',
    });

    expect(result.created).toBe(false);
    expect(result.resolvedBy).toBe('phoneNormalized');
    expect(mocks.contactCreate).not.toHaveBeenCalled();
  });

  it('records CONTACT_CREATED only for a new contact', async () => {
    mocks.contactFindUnique.mockResolvedValue(null);
    mocks.contactFindFirst.mockResolvedValue(null);
    mocks.contactCreate.mockResolvedValue({
      id: 'contact-d',
      companyAccountId: 'company-a',
      assignedMemberId: null,
      sourceConversationId: null,
      phone: null,
      phoneNormalized: null,
      email: null,
      source: 'WEB_FORM',
    });

    const result = await createOrResolveCrmContact({
      companyAccountId: 'company-a',
      name: 'Lead D',
      email: 'lead@example.com',
    });

    await recordCrmContactCreatedActivity({
      companyAccountId: 'company-a',
      contactId: result.contact.id,
      description: 'Lead D',
    });

    expect(mocks.activityCreate).toHaveBeenCalledTimes(1);
  });
});
